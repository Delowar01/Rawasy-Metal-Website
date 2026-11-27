/**
 * Vercel test deployments only (the vercel-test branch): creates the test database and its least-privilege user on a new
 * MariaDB server, as the server's administrator, and writes the new user's password into the local settings file. Run
 * from a computer, once, before scripts/vercel-db-probe.mjs (never in the website):
 *
 *   node --env-file=.env.vtest --env-file=.env.vtest-admin scripts/vercel-db-setup.mjs --write-password=.env.vtest
 *
 * .env.vtest holds DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_SSL=require and DB_SSL_CA (docs/VERCEL-TEST.md §2), and no
 * DB_PASSWORD yet; .env.vtest-admin holds DB_ADMIN_USER and DB_ADMIN_PASSWORD, the provider's administrator account.
 * Delete .env.vtest-admin afterwards. Neither file is ever uploaded (.vercelignore) or committed.
 *
 * Over verified TLS (DB_SSL=require is required), it:
 * - creates DB_NAME with utf8mb4 / utf8mb4_unicode_520_ci if it does not exist;
 * - creates DB_USER@'%' with a new random password, REQUIRE SSL. If the user exists it stops, unless --new-password
 *   (then the password is replaced). The password meets the server's simple_password_check settings by construction
 *   (the Owner's decision D-3; scripts/vercel-db-lib.mjs), and is checked against them before it is used;
 * - with --tls-ends-at-proxy (the Owner's decision D-1, MariaDB Cloud's serverless tier only): REQUIRE NONE instead,
 *   because TLS ends at the provider's proxy and the server sees every session as plain (REQUIRE SSL can never sign
 *   in). Only after two checks, before anything is changed: the server must indeed see this verified TLS connection
 *   as plain, and the endpoint must admit no plain-text sign-in (a throwaway account with no rights, created, tried
 *   over TLS and without, and dropped). The client keeps verified TLS 1.2+ with the host name checked either way;
 * - writes DB_PASSWORD=<password> into the file --write-password names, owner-only, before anything else can fail;
 * - grants exactly SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES on DB_NAME (what the
 *   migrations and the app need; proven by the TLS drill);
 * - signs in as the new user over TLS to prove it works.
 *
 * It prints what it did, never the host, a user's password or the certificate.
 * Exit 0: done. 1: refused or failed (the message says why). 2: it could not connect as the administrator.
 */
import { chmodSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const warn = process.rawListeners("warning");
process.removeAllListeners("warning");
process.on("warning", (w) => w.code === "MODULE_TYPELESS_PACKAGE_JSON" || warn.forEach((listener) => listener(w)));
const { readDbConfig } = await import("../src/server/config/env.ts");
const { CONNECTION_CHARSET, describeDbError, tlsOptions } = await import("../src/server/db/pool.ts");
const { createConnection } = await import("mysql2/promise");
const { meetsDbPasswordPolicy, newDbPassword, passwordPolicyFrom, plaintextAdmission, transportOf } = await import("./vercel-db-lib.mjs");

const GRANTS = "SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES";
const why = (error) => {
  const text = describeDbError(error);
  return error?.code && error.code !== text ? `${text} (${error.code})` : text;
};
const stop = (message, code = 1) => {
  console.error(`vercel-db-setup: ${message}`);
  process.exit(code);
};

const args = process.argv.slice(2);
const target = args.find((a) => a.startsWith("--write-password="))?.slice("--write-password=".length);
const replace = args.includes("--new-password");
const tlsAtProxy = args.includes("--tls-ends-at-proxy");
if (!target || args.some((a) => !a.startsWith("--write-password=") && a !== "--new-password" && a !== "--tls-ends-at-proxy")) {
  stop("usage: node --env-file=.env.vtest --env-file=.env.vtest-admin scripts/vercel-db-setup.mjs --write-password=.env.vtest [--new-password] [--tls-ends-at-proxy]", 1);
}
// The account's own TLS requirement: SSL, or NONE only for a provider whose proxy ends TLS (checked below).
const requirement = tlsAtProxy ? "NONE" : "SSL";
if (!existsSync(target)) stop(`${target} does not exist: write it first (docs/VERCEL-TEST.md §2).`);
// `node --env-file` never overrides a variable the terminal already sets: a DB_* value left there from other work would
// point this at another server. Every DB_* line of the file must be what this process sees.
const fileValue = (raw) => {
  const text = raw.trim();
  const quoted = /^(["'`])(.*)\1$/.exec(text);
  return quoted ? quoted[2] : text.replace(/\s+#.*$/, "");
};
for (const [, name, value] of readFileSync(target, "utf8").matchAll(/^(DB_[A-Z_]+)=(.*)$/gm)) {
  if (name !== "DB_PASSWORD" && (process.env[name] ?? "") !== fileValue(value)) {
    stop(`${name} in this terminal differs from ${target} (node --env-file does not override it): open a new terminal without DB_* variables.`);
  }
}
if (process.env.DB_SSL?.trim() !== "require") stop("DB_SSL=require is required: the test database is reached over the internet.");
const adminUser = process.env.DB_ADMIN_USER?.trim();
if (!adminUser || !process.env.DB_ADMIN_PASSWORD) stop("DB_ADMIN_USER and DB_ADMIN_PASSWORD are not set (the provider's administrator, in .env.vtest-admin).");

let admin;
let app;
try {
  // The app's own reading of DB_* (host name, TLS, CA), with the administrator's account.
  admin = readDbConfig({ ...process.env, DB_USER: adminUser, DB_PASSWORD: process.env.DB_ADMIN_PASSWORD });
  app = readDbConfig({ ...process.env, DB_PASSWORD: "" });
} catch (error) {
  stop(`settings: ${error.message}`);
}
if (!/^[A-Za-z0-9_]{1,32}$/.test(app.user)) stop("DB_USER may hold letters, digits and _ only (at most 32).");
if (app.user === adminUser) stop("DB_USER must be a new user, not the administrator.");
const current = readFileSync(target, "utf8");
if (/^DB_PASSWORD=.+$/m.test(current) && !replace) stop(`${target} already holds a DB_PASSWORD: nothing changed (pass --new-password to replace it).`);

const connect = (config, database) =>
  createConnection({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    ...(database ? { database } : {}),
    charset: CONNECTION_CHARSET,
    timezone: "Z",
    connectTimeout: 15_000,
    multipleStatements: false,
    ssl: tlsOptions(config),
  });

let conn;
try {
  conn = await connect(admin);
} catch (error) {
  stop(`could not connect as the administrator: ${why(error)}.`, 2);
}

const step = (text) => console.log(`- ${text}`);
// D-1: REQUIRE NONE only where TLS ends at a proxy, and only once the endpoint is shown to admit no plain text.
if (tlsAtProxy) {
  let gate;
  try {
    const [[seen]] = await conn.query("SHOW SESSION STATUS LIKE 'Ssl_version'");
    if (seen?.Value) {
      await conn.end().catch(() => {});
      stop(`--tls-ends-at-proxy refused: the server sees this connection's TLS (${seen.Value}), so REQUIRE SSL works here. Run without it.`);
    }
    gate = await plaintextAdmission(conn, app, tlsOptions(app));
  } catch (error) {
    await conn.end().catch(() => {});
    stop(`--tls-ends-at-proxy: the plain-text check could not run: ${why(error)}. Nothing changed.`);
  }
  if (!gate.ok) {
    await conn.end().catch(() => {});
    stop(`--tls-ends-at-proxy refused: ${gate.detail}. Nothing changed; the account keeps REQUIRE SSL.`);
  }
  step(`TLS ends at the provider's proxy (the server sees this verified TLS connection as plain); plain text refused: ${gate.detail}`);
}

let password;
try {
  const policy = passwordPolicyFrom((await conn.query("SHOW VARIABLES LIKE 'simple\\_password\\_check\\_%'"))[0]);
  password = newDbPassword(policy);
  if (!meetsDbPasswordPolicy(password, policy)) throw new Error("the new password does not meet the server's policy");
  step(`password: new, random, ${password.length} characters, meets the server's policy (${policy.minimalLength}+ characters, ${policy.digits}+ digit, ${policy.lettersSameCase}+ of each case, ${policy.otherCharacters}+ other)`);
} catch (error) {
  await conn.end().catch(() => {});
  stop(`the password policy could not be read or met: ${error?.code ? why(error) : error?.message}. Nothing changed.`);
}
const savePassword = () => {
  const line = `DB_PASSWORD=${password}`;
  const text = /^DB_PASSWORD=.*$/m.test(current) ? current.replace(/^DB_PASSWORD=.*$/m, line) : `${current.replace(/\n?$/, "\n")}${line}\n`;
  writeFileSync(target, text, { mode: 0o600 });
  chmodSync(target, 0o600);
};
try {
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${app.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_520_ci`);
  step(`database ${app.database}: ready (utf8mb4 / utf8mb4_unicode_520_ci for new tables)`);
  try {
    await conn.query(`CREATE USER ?@'%' IDENTIFIED BY ? REQUIRE ${requirement}`, [app.user, password]);
    step(`user ${app.user}: created, REQUIRE ${requirement}`);
  } catch (error) {
    // ER_CANNOT_USER (1396): the user exists already.
    if (error?.errno !== 1396) throw error;
    if (!replace) stop(`user ${app.user} exists already: nothing changed (pass --new-password to replace its password).`);
    await conn.query(`ALTER USER ?@'%' IDENTIFIED BY ? REQUIRE ${requirement}`, [app.user, password]);
    step(`user ${app.user}: existed; password replaced, REQUIRE ${requirement}`);
  }
  savePassword();
  step(`${target}: DB_PASSWORD written (owner-only file; not shown)`);
  await conn.query(`GRANT ${GRANTS} ON \`${app.database}\`.* TO ?@'%'`, [app.user]);
  step(`grants: ${GRANTS} on ${app.database}.* only`);
} catch (error) {
  await conn.end().catch(() => {});
  stop(`the server refused a step: ${why(error)}. Tell the engineer; nothing is retried.`);
}
await conn.end().catch(() => {});

// A proxy in front of the server (MariaDB Cloud's serverless tier) keeps its own copy of the accounts and takes a
// changed password up after a while: "access denied" is retried for up to about 90 s, any other refusal is not.
const signIn = async () => {
  for (let attempt = 1; ; attempt++) {
    try {
      return await connect({ ...app, password }, app.database);
    } catch (error) {
      if (error?.errno !== 1045 || attempt === 7) throw error;
      if (attempt === 1) step("the new password is not taken up yet (a proxy's copy of the accounts): retrying every 15 s");
      await new Promise((resolve) => setTimeout(resolve, 15_000));
    }
  }
};
try {
  const check = await signIn();
  const transport = transportOf(check, app);
  const [[row]] = await check.query("SELECT CURRENT_USER() AS who, DATABASE() AS db");
  const [[tls]] = await check.query("SHOW SESSION STATUS LIKE 'Ssl_version'");
  await check.end();
  if (!transport.ok) stop(`the new user signed in, but not over verified TLS: ${transport.detail}.`);
  step(`signed in as ${String(row.who).split("@")[0]} to ${row.db} over ${transport.detail} (the server sees ${tls?.Value || "no TLS: the proxy's hop"})`);
} catch (error) {
  stop(`the new user could not sign in: ${why(error)}.`);
}
console.log("\nDone. Next: node --env-file=.env.vtest scripts/vercel-db-probe.mjs, then delete .env.vtest-admin.");
