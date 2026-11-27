/**
 * Vercel test deployments only (the vercel-test branch): checks that a test database can carry the Admin / CMS before
 * anything is migrated into it. Run from a computer with the deployment's database settings (never in the website):
 *
 *   node --env-file=.env.vtest scripts/vercel-db-probe.mjs
 *   node --env-file=.env.vtest --env-file=.env.vtest-admin scripts/vercel-db-probe.mjs   (also decides plain text)
 *
 * It connects exactly as the app does (DB_* and DB_SSL / DB_SSL_CA: the app's pool, TLS options and connection setup),
 * then checks:
 * - transport (the Owner's decision D-2, scripts/vercel-db-lib.mjs): the app's own connection is TLS 1.2+, its chain
 *   verified and anchored in DB_SSL_CA, its certificate naming DB_HOST; a certificate authority that did not issue the
 *   chain, another host name and a server that offers no TLS are refused before authentication; with the
 *   administrator's settings also given, a throwaway account proves the endpoint admits no plain-text sign-in (without
 *   them that line is a WARN: a wrong password cannot decide it). What the server reports itself: behind a
 *   TLS-terminating proxy (MariaDB Cloud's serverless tier) it sees the proxy's hop, not TLS — a WARN given only when
 *   every transport check passed and the server names its proxy network, otherwise a FAIL;
 * - the account: least privilege (exactly the set-up's rights, on DB_NAME only; no other database, no CREATE DATABASE,
 *   no system table) and whether it requires TLS itself;
 * - MariaDB 12.x against the 11.4 the app is tested on (the Owner's decision D-3): the connection setup (UTC, strict
 *   sql_mode, REPEATABLE READ, utf8mb4_unicode_520_ci, snapshot isolation off) in effect, and a locking read after
 *   another connection's commit returning the latest row (with 12.x's default it fails with ER_CHECKREAD);
 * - what the app relies on: the utf8mb4_unicode_520_ci collation, the privileges the migrations need (it creates,
 *   alters and drops two tables named rawasy_probe_<random>, nothing else), foreign keys, CHECK constraints, JSON, Arabic
 *   and emoji text, prepared statements, row locks and named locks between two connections, a REPEATABLE READ snapshot;
 * - concurrent transactions through two app pools (`inTransaction`), a connection the server ends replaced, a
 *   transaction whose connection is lost failing cleanly, idle connections closed by the pool before the server's
 *   wait_timeout, and the server's connection limits.
 * It prints facts only: never the host, a user, a password or a certificate. It takes about a minute.
 * Exit 0: no FAIL. Exit 1: a FAIL (the database is not suitable as it is). Exit 2: it could not connect.
 */
import { randomBytes } from "node:crypto";
import { setTimeout as sleep } from "node:timers/promises";

const warn = process.rawListeners("warning");
process.removeAllListeners("warning");
process.on("warning", (w) => w.code === "MODULE_TYPELESS_PACKAGE_JSON" || warn.forEach((listener) => listener(w)));
const { readDbConfig } = await import("../src/server/config/env.ts");
const { CONNECTION_CHARSET, CONNECTION_SETUP, POOL_IDLE_TIMEOUT_MS, createAppPool, describeDbError, tlsOptions } = await import("../src/server/db/pool.ts");
const { inTransaction } = await import("../src/server/db/client.ts");
const { sql } = await import("drizzle-orm");
const { createConnection } = await import("mysql2/promise");
const lib = await import("./vercel-db-lib.mjs");

const results = [];
const record = (status, check, detail) => results.push({ status, check, detail: String(detail ?? "") });
const pass = (check, detail) => record("PASS", check, detail);
const fail = (check, detail) => record("FAIL", check, detail);
const note = (check, detail) => record("WARN", check, detail);
const verdict = (check, r) => (r.ok ? (r.warn ? note : pass) : fail)(check, r.detail);

let config;
try {
  config = readDbConfig();
} catch (error) {
  console.error(`Database settings: ${error.message}`);
  process.exit(2);
}
const open = () =>
  createConnection({
    host: config.host,
    port: config.port,
    socketPath: config.socketPath,
    user: config.user,
    password: config.password,
    database: config.database,
    charset: CONNECTION_CHARSET,
    timezone: "Z",
    connectTimeout: 15_000,
    multipleStatements: false,
    ...(config.tls ? { ssl: tlsOptions(config) } : {}),
  });

// The app's own pool first: its first connection is a full TLS handshake (mysql2 resumes TLS sessions per pool).
const pools = [];
const appPool = () => {
  const pool = createAppPool(config);
  pools.push(pool);
  return pool;
};
let a;
let b;
let transport = null;
try {
  const pool = appPool();
  const first = await pool.getConnection();
  if (config.tls) transport = lib.transportOf(first, config);
  first.release();
  a = await open();
  b = await open();
} catch (error) {
  console.error(`Could not connect: ${describeDbError(error)}${error?.code ? ` (${error.code})` : ""}.`);
  console.error(config.tls ? "With DB_SSL=require the server's certificate must chain to DB_SSL_CA (or a public root) and name DB_HOST." : "");
  await Promise.all(pools.map((p) => p.end().catch(() => {})));
  process.exit(2);
}
const one = async (conn, query, params = []) => (await conn.query(query, params))[0];
const value = async (conn, query, params = []) => Object.values((await one(conn, query, params))[0] ?? {})[0];
const errno = async (conn, query) => {
  try {
    await conn.query(query);
    return 0;
  } catch (error) {
    return error?.errno ?? -1;
  }
};
// Where the probe is, for a failure that stops it; and an error without a code told by its message, with the host,
// user and database masked (a driver's message can name them).
let stage = "server";
const told = (error) => {
  const { code, errno: number } = error ?? {};
  if (code || number) return `${describeDbError(error)}${code && code !== describeDbError(error) ? ` (${code})` : ""}`;
  const text = String(error?.message ?? error ?? "unknown error");
  return [config.host, config.user, config.database].filter(Boolean).reduce((s, v) => s.replaceAll(v, "<masked>"), text).slice(0, 160);
};
// The provider may end a connection after a while however busy it is (MariaDB Cloud's serverless tier does): the
// later checks start on fresh connections, set up as the app's are, rather than on ones opened minutes before.
const reopen = async () => {
  await a.end().catch(() => {});
  await b.end().catch(() => {});
  a = await open();
  b = await open();
  await a.query(CONNECTION_SETUP);
  await b.query(CONNECTION_SETUP);
};
const suffix = randomBytes(4).toString("hex");
const parent = `rawasy_probe_${suffix}_p`;
const child = `rawasy_probe_${suffix}_c`;
const probeDb = `rawasy_probe_${suffix}_db`;

try {
  // Server.
  const version = String(await value(a, "SELECT VERSION()"));
  const [major, minor] = version.split(/[.-]/).map(Number);
  if (!/mariadb/i.test(version)) fail("server", "not MariaDB");
  else if (major === 11 && minor === 4) pass("server", `MariaDB ${version.split("-")[0]}`);
  else if (major > 10 || (major === 10 && minor >= 11)) note("server", `MariaDB ${version.split("-")[0]} (the app is built and tested on 11.4; D-3 corrects the differences checked below)`);
  else fail("server", `MariaDB ${version.split("-")[0]} (older than 10.11)`);

  stage = "transport";
  // Transport (D-2).
  const ssl = Object.fromEntries((await one(a, "SHOW SESSION STATUS WHERE Variable_name IN ('Ssl_version', 'Ssl_cipher')")).map((r) => [r.Variable_name, r.Value]));
  if (config.tls) {
    verdict("TLS (app connection)", transport);
    const options = tlsOptions(config);
    const authority = await lib.wrongAuthorityRefused(config, options, config.user);
    verdict("other authority", authority);
    const host = await lib.wrongHostRefused(config, options, config.user);
    verdict("other host name", host);
    const stripping = await lib.strippingRefused(options);
    verdict("no-TLS server", stripping);
    let plain = null;
    if (process.env.DB_ADMIN_USER && process.env.DB_ADMIN_PASSWORD) {
      const adminConfig = readDbConfig({ ...process.env, DB_USER: process.env.DB_ADMIN_USER, DB_PASSWORD: process.env.DB_ADMIN_PASSWORD });
      const admin = await createConnection({ host: adminConfig.host, port: adminConfig.port, user: adminConfig.user, password: adminConfig.password, charset: CONNECTION_CHARSET, connectTimeout: 15_000, ssl: tlsOptions(adminConfig) });
      try {
        plain = await lib.plaintextAdmission(admin, config, tlsOptions(config));
      } finally {
        await admin.end().catch(() => {});
      }
      verdict("plain text", plain);
    } else {
      note("plain text", "not decided: give the administrator's settings too (--env-file=.env.vtest-admin) for the throwaway-account check; a wrong password is refused over TLS and plain text alike");
    }
    // The checks above can take a while on a slow link, longer than the server's wait_timeout: fresh connections on.
    await reopen();
    const proxy = String((await value(a, "SELECT @@GLOBAL.proxy_protocol_networks").catch(() => "")) ?? "");
    const allHeld = transport?.ok && authority.ok && host.ok && stripping.ok && plain?.ok === true;
    if (/^TLSv1\.[23]$/.test(ssl.Ssl_version ?? "")) pass("TLS (server view)", `${ssl.Ssl_version} ${ssl.Ssl_cipher}`);
    else if (allHeld && proxy) note("TLS (server view)", `the server sees the provider's proxy (PROXY protocol from ${proxy}), not TLS: TLS ends at that proxy and the last hop is the provider's private network; the internet hop is the verified TLS above`);
    else fail("TLS (server view)", `the session reports ${ssl.Ssl_version || "no TLS"}${proxy ? `; a proxy at ${proxy}` : ""}${allHeld ? "" : "; not every transport check passed"}`);
  } else {
    note("TLS", "DB_SSL is not set: this connection is not encrypted (required on Vercel)");
  }

  stage = "least privilege";
  // The account: least privilege.
  const grants = (await one(a, "SHOW GRANTS FOR CURRENT_USER()")).map((r) => String(Object.values(r)[0]));
  const problems = [];
  const global = grants.filter((g) => / ON \*\.\* TO /.test(g));
  const onDb = grants.filter((g) => g.includes(` ON \`${config.database}\`.* TO `));
  if (global.length !== 1 || !/^GRANT USAGE ON \*\.\* TO /.test(global[0])) problems.push("rights on every database");
  if (grants.some((g) => /WITH GRANT OPTION/.test(g))) problems.push("GRANT OPTION");
  const rights = onDb.length === 1 ? /^GRANT (.+) ON /.exec(onDb[0])[1].split(",").map((s) => s.trim()).sort() : [];
  const expected = ["ALTER", "CREATE", "DELETE", "DROP", "INDEX", "INSERT", "REFERENCES", "SELECT", "UPDATE"];
  if (rights.join() !== expected.join()) problems.push(`rights on the database: ${rights.join(", ") || "none"}`);
  if (grants.length !== global.length + onDb.length) problems.push(`${grants.length - global.length - onDb.length} other grant(s)`);
  const createDb = await errno(a, `CREATE DATABASE \`${probeDb}\``);
  if (createDb === 0) {
    problems.push("may create databases");
    await a.query(`DROP DATABASE IF EXISTS \`${probeDb}\``).catch(() => {});
  }
  if ((await errno(a, "SELECT COUNT(*) FROM mysql.global_priv")) === 0) problems.push("may read mysql.global_priv");
  // The schemas the account can reach (SHOW DATABASES itself may need a privilege of its own, as on MariaDB Cloud).
  const visible = (await one(a, "SELECT SCHEMA_NAME AS name FROM information_schema.SCHEMATA")).map((r) => r.name).filter((n) => n !== "information_schema" && n !== config.database);
  if (visible.length) problems.push(`sees ${visible.length} other database(s)`);
  const requiresTls = /REQUIRE SSL/.test(global[0] ?? "");
  if (problems.length) fail("least privilege", problems.join("; "));
  else pass("least privilege", `${expected.join(", ")} on DB_NAME only; refused CREATE DATABASE (${createDb}), the system tables and every other database; the account ${requiresTls ? "requires TLS itself" : "leaves TLS to the endpoint and the client (D-1)"}`);

  stage = "connection setup";
  // The app's connection setup takes effect (D-3 included).
  await a.query(CONNECTION_SETUP);
  await b.query(CONNECTION_SETUP);
  const session = (await one(a, "SELECT @@session.time_zone AS tz, @@session.sql_mode AS mode, @@session.transaction_isolation AS iso, @@collation_connection AS co"))[0];
  let snapshot;
  try {
    snapshot = Number(await value(a, "SELECT @@SESSION.innodb_snapshot_isolation"));
  } catch {
    snapshot = undefined;
  }
  const setupOk = session.tz === "+00:00" && /STRICT_ALL_TABLES/.test(session.mode) && session.iso === "REPEATABLE-READ" && session.co === "utf8mb4_unicode_520_ci" && snapshot !== 1;
  const setupDetail = `time zone ${session.tz}, ${/STRICT_ALL_TABLES/.test(session.mode) ? "strict" : "NOT strict"} sql_mode, ${session.iso}, ${session.co}, snapshot isolation ${snapshot === undefined ? "not on this server" : snapshot ? "ON" : "off"}`;
  (setupOk ? pass : fail)("connection setup", setupDetail);
  const collation = await one(a, "SHOW COLLATION WHERE Collation = 'utf8mb4_unicode_520_ci'");
  if (collation.length) pass("collation", "utf8mb4_unicode_520_ci available");
  else fail("collation", "utf8mb4_unicode_520_ci missing");
  const dbDefault = (await one(a, "SELECT DEFAULT_CHARACTER_SET_NAME AS cs, DEFAULT_COLLATION_NAME AS co FROM information_schema.SCHEMATA WHERE SCHEMA_NAME = DATABASE()"))[0];
  if (dbDefault?.co === "utf8mb4_unicode_520_ci") pass("database default", `${dbDefault.cs} / ${dbDefault.co}`);
  else note("database default", `${dbDefault?.cs} / ${dbDefault?.co} (run the first migration with --set-database-default)`);

  stage = "privileges";
  // Privileges the migrations need, by doing what they do.
  await a.query(`CREATE TABLE \`${parent}\` (id INT PRIMARY KEY, label VARCHAR(100) NOT NULL, doc JSON NOT NULL CHECK (JSON_VALID(doc)), n INT NOT NULL DEFAULT 0, CONSTRAINT ck_${suffix} CHECK (n >= 0)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci`);
  await a.query(`CREATE TABLE \`${child}\` (id INT PRIMARY KEY, parent_id INT NOT NULL, CONSTRAINT fk_${suffix} FOREIGN KEY (parent_id) REFERENCES \`${parent}\` (id) ON DELETE CASCADE) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci`);
  await a.query(`ALTER TABLE \`${parent}\` ADD INDEX ix_${suffix} (label)`);
  pass("privileges", "CREATE, ALTER, INDEX, REFERENCES (and DROP, below) on this database");
  const text = "نص عربي ✓ 🧪";
  await a.execute(`INSERT INTO \`${parent}\` (id, label, doc, n) VALUES (?, ?, ?, ?)`, [1, text, JSON.stringify({ a: [1, 2] }), 1]);
  const back = (await one(a, `SELECT label, JSON_LENGTH(doc, '$.a') AS len FROM \`${parent}\` WHERE id = 1`))[0];
  if (back.label === text && Number(back.len) === 2) pass("text and JSON", "Arabic and emoji round trip; JSON functions; prepared statements");
  else fail("text and JSON", "a value did not come back as written");
  let checkHeld = false;
  try {
    await a.execute(`UPDATE \`${parent}\` SET n = -1 WHERE id = 1`);
  } catch (error) {
    checkHeld = error?.errno === 4025;
  }
  if (checkHeld) pass("CHECK constraints", "enforced");
  else fail("CHECK constraints", "not enforced");
  let fkHeld = false;
  try {
    await a.execute(`INSERT INTO \`${child}\` (id, parent_id) VALUES (1, 99)`);
  } catch (error) {
    fkHeld = error?.errno === 1452;
  }
  if (fkHeld) pass("foreign keys", "enforced");
  else fail("foreign keys", "not enforced");

  stage = "locks";
  // Locks and snapshots between two connections (the admin's transactions rely on them).
  await b.query("SET SESSION innodb_lock_wait_timeout = 1");
  await a.query("START TRANSACTION");
  await a.query(`SELECT id FROM \`${parent}\` WHERE id = 1 FOR UPDATE`);
  let waited = false;
  try {
    await b.query("START TRANSACTION");
    await b.query(`SELECT id FROM \`${parent}\` WHERE id = 1 LOCK IN SHARE MODE`);
  } catch (error) {
    waited = error?.errno === 1205;
  }
  await b.query("ROLLBACK");
  await a.query("ROLLBACK");
  if (waited) pass("row locks", "FOR UPDATE holds LOCK IN SHARE MODE off another connection");
  else fail("row locks", "a locked row was read with a lock by another connection");
  await a.query("START TRANSACTION");
  const before = await value(a, `SELECT n FROM \`${parent}\` WHERE id = 1`);
  await b.execute(`UPDATE \`${parent}\` SET n = n + 1 WHERE id = 1`);
  const during = await value(a, `SELECT n FROM \`${parent}\` WHERE id = 1`);
  await a.query("COMMIT");
  if (Number(before) === Number(during)) pass("REPEATABLE READ", "a transaction keeps its snapshot");
  else fail("REPEATABLE READ", "a transaction saw another connection's commit");

  stage = "snapshot conflicts";
  // D-3: a consistent read opens the snapshot, another connection commits a change, then a locking read of that row.
  const lockingAfterCommit = async () => {
    await a.query("START TRANSACTION");
    await a.query(`SELECT n FROM \`${parent}\` WHERE id = 1`);
    await b.execute(`UPDATE \`${parent}\` SET n = n + 1 WHERE id = 1`);
    try {
      const n = Number(await value(a, `SELECT n FROM \`${parent}\` WHERE id = 1 FOR UPDATE`));
      await a.query("COMMIT");
      return { n };
    } catch (error) {
      await a.query("ROLLBACK").catch(() => {});
      return { errno: error?.errno ?? -1 };
    }
  };
  const latest = async () => Number(await value(b, `SELECT n FROM \`${parent}\` WHERE id = 1`));
  const afterCommit = await lockingAfterCommit();
  const newest = await latest();
  let control = "";
  if (snapshot !== undefined) {
    await a.query("SET SESSION innodb_snapshot_isolation = ON");
    const on = await lockingAfterCommit();
    await a.query("SET SESSION innodb_snapshot_isolation = OFF");
    control = on.errno === 1020 ? "; with snapshot isolation on (12.x's default) the same read fails with ER_CHECKREAD (1020)" : on.errno ? `; with it on: errno ${on.errno}` : "; with it on: no conflict on this server";
  }
  if (!afterCommit.errno && afterCommit.n === newest) pass("snapshot conflicts", `a locking read after another connection's commit returns the latest row${control}`);
  else fail("snapshot conflicts", `${afterCommit.errno ? `errno ${afterCommit.errno}` : `read ${afterCommit.n}, latest ${newest}`}${control}`);

  const lock = `rawasy_probe_${config.database}_${suffix}`;
  const got = Number(await value(a, "SELECT GET_LOCK(?, 0)", [lock]));
  const other = Number(await value(b, "SELECT GET_LOCK(?, 0)", [lock]));
  const released = Number(await value(a, "SELECT RELEASE_LOCK(?)", [lock]));
  if (got === 1 && other === 0 && released === 1) pass("named locks", "GET_LOCK is exclusive between connections (the migration lock)");
  else fail("named locks", `GET_LOCK ${got} / ${other}, RELEASE_LOCK ${released}`);

  stage = "concurrent transactions";
  await reopen();
  // Concurrent transactions through two app pools (two instances), the read-then-lock pattern of the admin's saves.
  await a.execute(`INSERT INTO \`${parent}\` (id, label, doc, n) VALUES (2, 'counter', '{}', 0)`);
  const instances = [appPool(), appPool()];
  const TRANSACTIONS = 12;
  const failures = {};
  const started = Date.now();
  await Promise.all(
    Array.from({ length: TRANSACTIONS }, (_, i) =>
      inTransaction(instances[i % 2], async (tx) => {
        await tx.execute(sql.raw(`SELECT n FROM \`${parent}\` WHERE id = 2`));
        await tx.execute(sql.raw(`SELECT n FROM \`${parent}\` WHERE id = 2 FOR UPDATE`));
        await tx.execute(sql.raw(`UPDATE \`${parent}\` SET n = n + 1 WHERE id = 2`));
      }).catch((error) => {
        const key = describeDbError(error);
        failures[key] = (failures[key] ?? 0) + 1;
      }),
    ),
  );
  // Read through the pool: on a slow link the transactions can outlast the server's wait_timeout, and a idled meanwhile.
  const counted = Number(await value(instances[0], `SELECT n FROM \`${parent}\` WHERE id = 2`));
  const failed = Object.entries(failures).map(([k, v]) => `${v} × ${k}`).join(", ");
  if (counted === TRANSACTIONS && !failed) pass("concurrent transactions", `${TRANSACTIONS} read-then-lock transactions through two app pools all committed (${Date.now() - started} ms)`);
  else fail("concurrent transactions", `${counted} of ${TRANSACTIONS} committed${failed ? `; ${failed}` : ""}`);

  stage = "reconnects";
  await reopen();
  // Reconnects, with the app's pool settings (DB_POOL_LIMIT, POOL_IDLE_TIMEOUT_MS). The server ends a connection by
  // its own idle timeout, shortened for that one session: KILL is no use here — behind MariaDB Cloud's proxy it is
  // answered but ends nothing (and the app never uses it).
  const rp = appPool();
  const wait = Number(await value(a, "SELECT @@wait_timeout"));
  const id = async () => Number(await value(rp, "SELECT CONNECTION_ID()"));
  const free = () => rp.pool?._freeConnections?.length;
  const c1 = await rp.getConnection();
  const id1 = Number(await value(c1, "SELECT CONNECTION_ID()"));
  await c1.query("SET SESSION wait_timeout = 2");
  c1.release();
  await sleep(4000);
  let id2 = 0;
  let replaceError = "";
  try {
    id2 = await id();
  } catch (error) {
    replaceError = describeDbError(error);
  }
  const c2 = await rp.getConnection();
  await c2.query("SET SESSION wait_timeout = 2");
  await c2.query("START TRANSACTION");
  await sleep(4000);
  let lost = "";
  try {
    await c2.query("SELECT 1");
  } catch (error) {
    lost = error?.code ?? "closed";
  }
  c2.destroy();
  let next = false;
  try {
    next = await inTransaction(rp, async (tx) => {
      await tx.execute(sql.raw("SELECT 1"));
      return true;
    });
  } catch {
    next = false;
  }
  // Idle as long as the pool ever keeps a connection: the pool has closed its own, and the server (and its proxy) kept
  // ours open — so the pool never hands out one the server has closed.
  await value(a, "SELECT 1");
  await sleep(POOL_IDLE_TIMEOUT_MS + 2500);
  const idleLeft = free();
  let survived = true;
  try {
    await value(a, "SELECT 1");
  } catch {
    survived = false;
    a = await open();
  }
  let id3 = 0;
  try {
    id3 = await id();
  } catch {
    id3 = 0;
  }
  const idleBelow = POOL_IDLE_TIMEOUT_MS / 1000 + 1 < wait;
  const reconnected = id2 && id2 !== id1 && !replaceError && lost && next && idleLeft === 0 && survived && id3 && idleBelow;
  const reconnects = [
    `a pooled connection the server ended was ${id2 && id2 !== id1 ? "dropped and replaced" : `NOT replaced (${replaceError || "same connection"})`}`,
    `a transaction whose connection the server ended failed (${lost || "it did NOT fail"}) and the next one ${next ? "ran" : "did NOT run"}`,
    `the pool closed its idle connections after ${POOL_IDLE_TIMEOUT_MS / 1000} s (${idleLeft === 0 ? "none left" : `${idleLeft} left`}) while a connection idle ${(POOL_IDLE_TIMEOUT_MS + 2500) / 1000} s ${survived ? "stayed open" : "was CLOSED by the server or its proxy"}, ${idleBelow ? "below" : "NOT below"} the server's wait_timeout ${wait} s; a new one ${id3 ? "opened" : "did NOT open"}`,
  ].join("; ");
  (reconnected ? pass : fail)("reconnects", reconnects);

  stage = "limits";
  // Limits the deployment must fit (A1: P × L + R ≤ U).
  const limits = (await one(a, "SELECT @@max_connections AS max, @@max_user_connections AS user, @@wait_timeout AS idle, @@max_allowed_packet AS packet"))[0];
  const user = Number(limits.user);
  const detail = `max_connections ${limits.max}, max_user_connections ${user || "unlimited"}, wait_timeout ${limits.idle} s, max_allowed_packet ${Math.round(Number(limits.packet) / 1048576)} MiB`;
  if (user > 0 && user < 10) note("limits", `${detail} (few connections for Vercel's instances at DB_POOL_LIMIT 2)`);
  else pass("limits", detail);
  if (Number(limits.packet) < 16 * 1048576) note("packet size", "max_allowed_packet under 16 MiB (large layouts and imports)");
} catch (error) {
  fail("probe", `stopped at ${stage}: ${told(error)}`);
} finally {
  // The clean-up on a fresh connection: the probe's own may be the one that failed (a table left behind makes the
  // first migration ask for a backup). Whatever remains is a FAIL that says so.
  const cleaner = await open().catch(() => null);
  for (const table of [child, parent]) await (cleaner ?? a).query(`DROP TABLE IF EXISTS \`${table}\``).catch(() => {});
  const left = cleaner ? Number(await value(cleaner, "SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME IN (?, ?)", [child, parent]).catch(() => -1)) : -1;
  if (left !== 0) fail("clean-up", `${left > 0 ? `${left} probe table(s)` : "the probe's tables may be"} left (rawasy_probe_${suffix}_*): drop them before migrating`);
  await cleaner?.end().catch(() => {});
  await a.end().catch(() => {});
  await b.end().catch(() => {});
  await Promise.all(pools.map((p) => p.end().catch(() => {})));
}

for (const r of results) console.log(`${r.status.padEnd(4)}  ${r.check.padEnd(23)} ${r.detail}`);
const failedCount = results.filter((r) => r.status === "FAIL").length;
console.log(failedCount ? `\n${failedCount} check(s) FAILED: this database is not suitable as it is.` : "\nNo check failed (read any WARN above).");
process.exit(failedCount ? 1 : 0);
