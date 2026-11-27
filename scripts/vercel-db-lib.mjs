/**
 * Vercel test deployments only (the vercel-test branch): what the test database's set-up and probe share.
 *
 * - A password the server's policy accepts, always (the Owner's decision D-3): MariaDB Cloud enforces
 *   simple_password_check, which a plain base64url string failed about one run in three.
 * - The transport checks of the Owner's decision D-2 (docs/VERCEL-TEST.md): the app's own connection is verified TLS
 *   1.2+ to a certificate that chains to DB_SSL_CA and names DB_HOST, and the endpoint and the client refuse a plain-text
 *   connection, a certificate from another authority, another host name and a server that offers no TLS.
 *
 * Every check that reaches the server sends no real password: a refusal is expected before authentication, and where a
 * check gets as far as authentication it carries a random wrong password, so even a failing check discloses nothing.
 * Run on a computer only; never uploaded (.vercelignore leaves scripts/ out, except vercel-withhold.mjs).
 */
import { randomBytes, randomInt, X509Certificate } from "node:crypto";
import { createRequire } from "node:module";
import net from "node:net";
import tls from "node:tls";

const mysql = createRequire(import.meta.url)("mysql2");

// ---------------------------------------------------------------------------------------------------------------------
// Passwords (D-3)

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const DIGITS = "0123456789";
const OTHER = "-_";
/** base64url: no character needs quoting in an env file, a shell or Vercel's variable editor. */
const ALPHABET = UPPER + LOWER + DIGITS + OTHER;

/** MariaDB's simple_password_check defaults, the floor whatever the server reports. */
export const DEFAULT_POLICY = Object.freeze({ minimalLength: 8, digits: 1, lettersSameCase: 1, otherCharacters: 1 });
const POLICY_VARIABLES = {
  simple_password_check_minimal_length: "minimalLength",
  simple_password_check_digits: "digits",
  simple_password_check_letters_same_case: "lettersSameCase",
  simple_password_check_other_characters: "otherCharacters",
};

/** The policy from `SHOW VARIABLES LIKE 'simple\_password\_check\_%'` rows: the stricter of each value and the default. */
export function passwordPolicyFrom(rows = []) {
  const policy = { ...DEFAULT_POLICY };
  for (const row of rows) {
    const key = POLICY_VARIABLES[row.Variable_name];
    const value = Number(row.Value);
    if (key && Number.isInteger(value) && value > policy[key]) policy[key] = value;
  }
  return policy;
}

/**
 * A random password that meets `policy` by construction: the required upper-case, lower-case, digit and other
 * characters first, the rest from the whole alphabet, then shuffled (crypto.randomInt, no modulo bias). 32 characters
 * by default, about 190 bits.
 */
export function newDbPassword(policy = DEFAULT_POLICY, length = 32) {
  const p = { ...DEFAULT_POLICY, ...policy };
  const chars = [];
  const take = (set, n) => {
    for (let i = 0; i < n; i++) chars.push(set[randomInt(set.length)]);
  };
  take(UPPER, p.lettersSameCase);
  take(LOWER, p.lettersSameCase);
  take(DIGITS, p.digits);
  take(OTHER, p.otherCharacters);
  take(ALPHABET, Math.max(length, p.minimalLength, chars.length) - chars.length);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

/** simple_password_check's rule: length, digits, upper- AND lower-case letters, other characters. */
export function meetsDbPasswordPolicy(password, policy = DEFAULT_POLICY) {
  const p = { ...DEFAULT_POLICY, ...policy };
  const count = (re) => (password.match(re) ?? []).length;
  return (
    [...password].length >= p.minimalLength &&
    count(/[0-9]/g) >= p.digits &&
    count(/[A-Z]/g) >= p.lettersSameCase &&
    count(/[a-z]/g) >= p.lettersSameCase &&
    count(/[^A-Za-z0-9]/g) >= p.otherCharacters
  );
}

// ---------------------------------------------------------------------------------------------------------------------
// Transport (D-2)

/** A password no account has: what every check that reaches authentication sends. */
export const wrongPassword = () => `${randomBytes(18).toString("base64url")}Aa1-`;
const ACCESS_DENIED = new Set([1045, 1698]);

/**
 * Why a TLS handshake was refused. mysql2 relabels every TLS failure HANDSHAKE_SSL_ERROR but keeps Node's error (its
 * message and, for a host name, `reason`), so the cause is read there. The host name is never part of the answer.
 */
export function tlsRefusal(error) {
  const text = `${error?.message ?? ""} ${error?.reason ?? ""}`;
  if (error?.code === "ERR_TLS_CERT_ALTNAME_INVALID" || /altnames|does not match certificate/i.test(text)) return { kind: "host", label: "the certificate does not carry that name (ERR_TLS_CERT_ALTNAME_INVALID)" };
  const chain = /unable to get (local )?issuer certificate|self[- ]signed certificate|unable to verify the first certificate|certificate signature failure|certificate has expired|certificate is not yet valid/i.exec(text);
  if (chain) return { kind: "chain", label: `the chain is not trusted ("${chain[0].toLowerCase()}")` };
  return null;
}

/** TCP first, on its own, so a network failure is never mistaken for a refusal; one retry for a flaky path. */
export async function openTcp(host, port, timeoutMs = 15_000) {
  const first = await tcpOnce(host, port, timeoutMs);
  return first.error ? tcpOnce(host, port, timeoutMs) : first;
}

function tcpOnce(host, port, timeoutMs) {
  return new Promise((resolve) => {
    const started = Date.now();
    // A NAT64 network can take longer than Node's 250 ms per address; give each address time.
    const socket = net.connect({ host, port, autoSelectFamilyAttemptTimeout: 2500 });
    const timer = setTimeout(() => {
      socket.destroy();
      resolve({ error: "TCP timed out" });
    }, timeoutMs);
    socket.once("error", (e) => {
      clearTimeout(timer);
      resolve({ error: `TCP ${e.code ?? e.message}` });
    });
    socket.once("connect", () => {
      clearTimeout(timer);
      resolve({ socket, ms: Date.now() - started });
    });
  });
}

/** One mysql2 connection over a socket already open; resolves with the outcome, never throws. */
function mysqlOver(socket, options) {
  return new Promise((resolve) => {
    let received = 0;
    socket.on("data", (d) => {
      received += d.length;
    });
    const started = Date.now();
    const conn = mysql.createConnection({ ...options, stream: socket });
    conn.on("error", () => {});
    conn.connect((error) => {
      const ms = Date.now() - started;
      conn.destroy();
      resolve({ error: error ?? null, ms, received });
    });
  });
}

const errorName = (e) => (e ? `${e.code ?? "error"}${e.errno && e.code !== String(e.errno) ? ` ${e.errno}` : ""}` : "none");

/** The certificates of a PEM bundle. */
function pemCertificates(text) {
  return (String(text).match(/-----BEGIN CERTIFICATE-----[\s\S]+?-----END CERTIFICATE-----/g) ?? []).map((p) => new X509Certificate(p));
}

/**
 * The TLS facts of an open mysql2 connection (core, promise or pooled): protocol, cipher, chain verification, the
 * certificate naming DB_HOST, and — with DB_SSL_CA — the chain reaching one of its certificates. `ok` only when all hold.
 */
export function transportOf(connection, config) {
  const core = connection?.connection ?? connection;
  const s = core?.stream;
  if (!(s instanceof tls.TLSSocket) || !s.encrypted) return { ok: false, detail: "the connection is not TLS" };
  const protocol = s.getProtocol() ?? "unknown";
  const cipher = s.getCipher()?.name ?? "unknown";
  const resumed = s.isSessionReused();
  const cert = s.getPeerCertificate(true);
  const hasCert = cert && Object.keys(cert).length > 0;
  const identityError = hasCert ? tls.checkServerIdentity(config.host, cert) : undefined;
  const chain = [];
  for (let c = cert, i = 0; hasCert && c && i < 6; i++) {
    chain.push(c);
    if (!c.issuerCertificate || c.issuerCertificate === c) break;
    c = c.issuerCertificate;
  }
  const label = (c) => (c.subject?.CN === config.host ? "DB_HOST" : c.subject?.CN ?? c.subject?.O ?? "?");
  let anchored = null;
  if (config.tls?.ca && hasCert) {
    const fingerprints = new Set(pemCertificates(config.tls.ca).map((x) => x.fingerprint256));
    anchored = chain.some((c) => fingerprints.has(c.fingerprint256));
  }
  const versionOk = /^TLSv1\.[23]$/.test(protocol);
  const ok = versionOk && s.authorized === true && (resumed || (hasCert && !identityError && anchored !== false));
  const parts = [
    `${protocol} ${cipher}`,
    s.authorized ? "chain verified" : `chain NOT verified (${s.authorizationError})`,
    resumed ? "session resumed (verified when it was first established)" : `certificate ${identityError ? "does NOT name" : "names"} DB_HOST`,
    anchored === null ? (config.tls?.ca ? "" : "public roots") : anchored ? "anchored in DB_SSL_CA" : "NOT anchored in DB_SSL_CA",
    chain.length ? `chain ${chain.map(label).join(" < ")}` : "",
  ];
  return { ok, protocol, detail: parts.filter(Boolean).join("; ") };
}

/** A sign-in over an open TCP socket, with TLS (the app's options) or without; resolves with the outcome. */
async function signInOver(config, { user, password, ssl }) {
  const tcp = await openTcp(config.host, config.port);
  if (tcp.error) return { inconclusive: tcp.error };
  return new Promise((resolve) => {
    const started = Date.now();
    const conn = mysql.createConnection({ stream: tcp.socket, host: config.host, port: config.port, user, password, connectTimeout: 15_000, ...(ssl ? { ssl: { ...ssl } } : {}) });
    conn.on("error", () => {});
    conn.connect((error) => {
      if (error) {
        conn.destroy();
        return resolve({ error, ms: Date.now() - started });
      }
      conn.query("SELECT 1 AS one", (queryError) => {
        conn.destroy();
        resolve({ error: queryError ?? null, signedIn: !queryError, ms: Date.now() - started });
      });
    });
  });
}

/**
 * The endpoint admits no plain-text sign-in — decided with a CORRECT password, which a wrong-password test cannot do:
 * MariaDB Cloud's endpoint answers a plain-text sign-in "access denied" whether or not the password is right. Needs
 * the administrator (`admin`, an open mysql2/promise connection over verified TLS): a throwaway account with no rights
 * (USAGE only, REQUIRE NONE) and a fresh random password is created, signs in over verified TLS (the control) and is
 * tried without TLS, then dropped in every case. Its password crosses plain text and is worthless by then.
 */
export async function plaintextAdmission(admin, config, ssl) {
  const name = `rawasy_tls_canary_${randomBytes(2).toString("hex")}`;
  const policy = passwordPolicyFrom((await admin.query("SHOW VARIABLES LIKE 'simple\\_password\\_check\\_%'"))[0]);
  const password = newDbPassword(policy);
  let result;
  try {
    await admin.query("CREATE USER ?@'%' IDENTIFIED BY ? REQUIRE NONE", [name, password]);
    const control = await signInOver(config, { user: name, password, ssl });
    const plain = await signInOver(config, { user: name, password });
    if (control.inconclusive || plain.inconclusive) result = { ok: false, detail: `inconclusive: ${control.inconclusive ?? plain.inconclusive}` };
    else if (!control.signedIn) result = { ok: false, detail: `inconclusive: the throwaway account could not sign in over TLS either (${errorName(control.error)})` };
    else if (plain.signedIn) result = { ok: false, detail: "the endpoint ADMITTED a correct password over plain text" };
    else result = { ok: true, detail: `a throwaway account (no rights) signed in over verified TLS in ${control.ms} ms and was refused over plain text in ${plain.ms} ms (${errorName(plain.error)})` };
  } finally {
    await admin.query("DROP USER IF EXISTS ?@'%'", [name]);
  }
  const [[left]] = await admin.query("SELECT COUNT(*) AS n FROM mysql.global_priv WHERE User = ?", [name]);
  if (Number(left.n) !== 0) return { ok: false, detail: `${result?.detail}; the throwaway account was NOT dropped` };
  return { ...result, detail: `${result.detail}; dropped` };
}

/** What the endpoint answers to a plain-text sign-in with a wrong password (informational: it cannot decide). */
export async function plaintextWrongPassword(config, user) {
  const r = await signInOver(config, { user, password: wrongPassword() });
  if (r.inconclusive) return { detail: `inconclusive: ${r.inconclusive}` };
  return { detail: r.signedIn ? "a wrong password SIGNED IN" : `no session (${errorName(r.error)} after ${r.ms} ms)`, signedIn: Boolean(r.signedIn) };
}

/** A root certificate that is not in the server's chain (a public root of another authority). */
export function otherAuthority() {
  const roots = tls.rootCertificates.map((pem) => ({ pem, cert: new X509Certificate(pem) }));
  const pick = roots.find((r) => /ISRG Root X1/.test(r.cert.subject)) ?? roots.find((r) => !/GlobalSign|GTS|Google/i.test(r.cert.subject));
  return { pem: pick.pem, name: /CN=([^\n]+)/.exec(pick.cert.subject)?.[1] ?? "another root" };
}

/** The client refuses the server when DB_SSL_CA is a certificate authority that did not issue the server's chain. */
export async function wrongAuthorityRefused(config, ssl, user) {
  const other = otherAuthority();
  const tcp = await openTcp(config.host, config.port);
  if (tcp.error) return { ok: false, detail: `inconclusive: ${tcp.error}` };
  const r = await mysqlOver(tcp.socket, { host: config.host, port: config.port, user, password: wrongPassword(), connectTimeout: 15_000, ssl: { ...ssl, ca: other.pem } });
  if (!r.error) return { ok: false, detail: `a chain not issued by "${other.name}" was ACCEPTED` };
  const why = tlsRefusal(r.error);
  if (why?.kind === "chain") return { ok: true, detail: `trusting only "${other.name}": refused before authentication, ${why.label}` };
  return { ok: false, detail: `trusting only "${other.name}": ${why?.label ?? errorName(r.error)} (not a chain refusal)` };
}

/**
 * The client refuses the server's certificate for another host name: the same server, reached by its real address,
 * as if it had been asked for by a name its certificate does not carry.
 */
export async function wrongHostRefused(config, ssl, user) {
  const wrong = "rawasy-wrong-host.invalid";
  const tcp = await openTcp(config.host, config.port);
  if (tcp.error) return { ok: false, detail: `inconclusive: ${tcp.error}` };
  const r = await mysqlOver(tcp.socket, { host: wrong, port: config.port, user, password: wrongPassword(), connectTimeout: 15_000, ssl: { ...ssl } });
  if (!r.error) return { ok: false, detail: `a certificate for DB_HOST was ACCEPTED as "${wrong}"` };
  if (ACCESS_DENIED.has(r.error.errno)) return { ok: false, detail: `as "${wrong}": the TLS session was accepted (${errorName(r.error)})` };
  const why = tlsRefusal(r.error);
  if (why?.kind === "host") return { ok: true, detail: `as "${wrong}": the server presented its certificate and the client refused it before authentication, ${why.label}` };
  return { ok: true, warn: true, detail: `as "${wrong}": refused before the certificate check (${why?.label ?? errorName(r.error)})` };
}

/** A MySQL protocol greeting (HandshakeV10), with or without the TLS capability. */
export function greetingPacket({ offersTls }) {
  const u16 = (n) => Buffer.from([n & 0xff, (n >> 8) & 0xff]);
  const u32 = (n) => Buffer.from([n & 0xff, (n >> 8) & 0xff, (n >> 16) & 0xff, (n >>> 24) & 0xff]);
  // LONG_PASSWORD, LONG_FLAG, CONNECT_WITH_DB, PROTOCOL_41, TRANSACTIONS, SECURE_CONNECTION, PLUGIN_AUTH (+ SSL).
  const caps = 0x1 | 0x4 | 0x8 | 0x200 | 0x2000 | 0x8000 | 0x80000 | (offersTls ? 0x800 : 0);
  const body = Buffer.concat([
    Buffer.from([0x0a]),
    Buffer.from("5.5.5-11.4.0-stand-in\0", "latin1"),
    u32(1),
    randomBytes(8),
    Buffer.from([0]),
    u16(caps & 0xffff),
    Buffer.from([45]),
    u16(0x0002),
    u16(caps >>> 16),
    Buffer.from([21]),
    Buffer.alloc(10),
    randomBytes(12),
    Buffer.from([0]),
    Buffer.from("mysql_native_password\0", "latin1"),
  ]);
  return Buffer.concat([Buffer.from([body.length & 0xff, (body.length >> 8) & 0xff, (body.length >> 16) & 0xff, 0]), body]);
}

/**
 * A stand-in server on 127.0.0.1 that greets like MariaDB and records every byte the client sends. `offersTls: false`
 * is a stripped (downgraded) server; `answer`, if given, is written back after the client's first packet.
 */
export function standIn({ offersTls, answer } = {}) {
  const seen = { bytes: 0, first: Buffer.alloc(0) };
  const server = net.createServer((socket) => {
    socket.on("error", () => {});
    socket.write(greetingPacket({ offersTls }));
    socket.on("data", (d) => {
      seen.bytes += d.length;
      if (seen.first.length < 64) seen.first = Buffer.concat([seen.first, d]).subarray(0, 64);
      if (answer) socket.end(answer);
      else if (offersTls && seen.first.length >= 37) socket.destroy();
    });
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve({ port: server.address().port, seen, close: () => new Promise((r) => server.close(() => r())) })));
}

/** An ERR packet (sequence 2: the answer to a handshake response). */
export function errPacket(errno, sqlState, message) {
  const body = Buffer.concat([Buffer.from([0xff, errno & 0xff, (errno >> 8) & 0xff]), Buffer.from(`#${sqlState}${message}`, "latin1")]);
  return Buffer.concat([Buffer.from([body.length & 0xff, (body.length >> 8) & 0xff, (body.length >> 16) & 0xff, 2]), body]);
}

/**
 * The client never falls back to plain text: against a stand-in that offers no TLS, the app's TLS options refuse
 * before sending anything (HANDSHAKE_NO_SSL_SUPPORT, 0 bytes); against one that offers TLS (the control), the client's
 * first packet is the 32-byte TLS request (sequence 1, the SSL capability set) and what follows is a TLS record — the
 * sign-in only ever travels inside TLS.
 */
export async function strippingRefused(ssl) {
  const run = async (offersTls) => {
    const s = await standIn({ offersTls });
    const tcp = await openTcp("127.0.0.1", s.port, 5000);
    const r = tcp.error ? { error: { code: tcp.error } } : await mysqlOver(tcp.socket, { host: "127.0.0.1", port: s.port, user: "rawasy_probe", password: wrongPassword(), connectTimeout: 5000, ssl: { ...ssl } });
    await new Promise((resolve) => setTimeout(resolve, 50));
    await s.close();
    return { code: r.error?.code, bytes: s.seen.bytes, first: s.seen.first };
  };
  const stripped = await run(false);
  const control = await run(true);
  const f = control.first;
  const tlsRequest = f.length >= 36 && f[0] === 32 && f[1] === 0 && f[2] === 0 && f[3] === 1 && (f.readUInt32LE(4) & 0x800) !== 0;
  const thenTls = f.length === 36 || f[36] === 0x16;
  const ok = stripped.code === "HANDSHAKE_NO_SSL_SUPPORT" && stripped.bytes === 0 && tlsRequest && thenTls;
  return {
    ok,
    detail: `a server offering no TLS: ${stripped.code ?? "accepted"}, ${stripped.bytes} bytes sent; one offering TLS (control): first packet ${tlsRequest ? "the TLS request" : "NOT the TLS request"}, then ${f.length === 36 ? "nothing" : f[36] === 0x16 ? "a TLS handshake record" : "plain bytes"}`,
  };
}
