/**
 * Vercel test deployments only (the vercel-test branch): checks that a test database can carry the Admin / CMS before
 * anything is migrated into it. Run from a computer with the deployment's database settings (never in the website):
 *
 *   node --env-file=.env.vtest scripts/vercel-db-probe.mjs
 *
 * It connects exactly as the app does (DB_* and DB_SSL / DB_SSL_CA: verified TLS, the certificate checked against
 * DB_HOST), then checks what the app relies on: MariaDB 11.4, TLS 1.2+, the connection setup (UTC, strict sql_mode,
 * REPEATABLE READ) taking effect, the utf8mb4_unicode_520_ci collation, the privileges the migrations need (it creates,
 * alters and drops two tables named rawasy_probe_<random>, nothing else), foreign keys, CHECK constraints, JSON, Arabic
 * and emoji text, prepared statements, row locks and named locks between two connections, a REPEATABLE READ snapshot,
 * and the server's connection limits. It prints facts only: never the host, user, password or certificate.
 * Exit 0: no FAIL. Exit 1: a FAIL (the database is not suitable as it is). Exit 2: it could not connect.
 */
import { randomBytes } from "node:crypto";

const warn = process.rawListeners("warning");
process.removeAllListeners("warning");
process.on("warning", (w) => w.code === "MODULE_TYPELESS_PACKAGE_JSON" || warn.forEach((listener) => listener(w)));
const { readDbConfig } = await import("../src/server/config/env.ts");
const { CONNECTION_CHARSET, CONNECTION_SETUP, describeDbError, tlsOptions } = await import("../src/server/db/pool.ts");
const { createConnection } = await import("mysql2/promise");

const results = [];
const record = (status, check, detail) => results.push({ status, check, detail: String(detail ?? "") });
const pass = (check, detail) => record("PASS", check, detail);
const fail = (check, detail) => record("FAIL", check, detail);
const note = (check, detail) => record("WARN", check, detail);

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

let a;
let b;
try {
  a = await open();
  b = await open();
} catch (error) {
  console.error(`Could not connect: ${describeDbError(error)}${error?.code ? ` (${error.code})` : ""}.`);
  console.error(config.tls ? "With DB_SSL=require the server's certificate must chain to DB_SSL_CA (or a public root) and name DB_HOST." : "");
  process.exit(2);
}
const one = async (conn, sql, params = []) => (await conn.query(sql, params))[0];
const value = async (conn, sql, params = []) => Object.values((await one(conn, sql, params))[0] ?? {})[0];
const suffix = randomBytes(4).toString("hex");
const parent = `rawasy_probe_${suffix}_p`;
const child = `rawasy_probe_${suffix}_c`;

try {
  // Server and transport.
  const version = String(await value(a, "SELECT VERSION()"));
  const [major, minor] = version.split(/[.-]/).map(Number);
  if (!/mariadb/i.test(version)) fail("server", "not MariaDB");
  else if (major === 11 && minor === 4) pass("server", `MariaDB ${version.split("-")[0]}`);
  else if (major > 10 || (major === 10 && minor >= 11)) note("server", `MariaDB ${version.split("-")[0]} (the app is built and tested on 11.4)`);
  else fail("server", `MariaDB ${version.split("-")[0]} (older than 10.11)`);
  const ssl = Object.fromEntries((await one(a, "SHOW SESSION STATUS WHERE Variable_name IN ('Ssl_version', 'Ssl_cipher')")).map((r) => [r.Variable_name, r.Value]));
  if (config.tls) {
    if (/^TLSv1\.[23]$/.test(ssl.Ssl_version ?? "")) pass("TLS", `${ssl.Ssl_version} ${ssl.Ssl_cipher}; certificate chain and host name verified`);
    else fail("TLS", `the session reports ${ssl.Ssl_version || "no TLS"}`);
  } else {
    note("TLS", "DB_SSL is not set: this connection is not encrypted (required on Vercel)");
  }

  // The app's connection setup takes effect.
  await a.query(CONNECTION_SETUP);
  await b.query(CONNECTION_SETUP);
  const session = (await one(a, "SELECT @@session.time_zone AS tz, @@session.sql_mode AS mode, @@session.transaction_isolation AS iso"))[0];
  if (session.tz === "+00:00" && /STRICT_ALL_TABLES/.test(session.mode) && session.iso === "REPEATABLE-READ") pass("connection setup", "UTC, strict sql_mode, REPEATABLE READ");
  else fail("connection setup", `time_zone ${session.tz}, isolation ${session.iso}`);
  const collation = await one(a, "SHOW COLLATION WHERE Collation = 'utf8mb4_unicode_520_ci'");
  if (collation.length) pass("collation", "utf8mb4_unicode_520_ci available");
  else fail("collation", "utf8mb4_unicode_520_ci missing");
  const dbDefault = (await one(a, "SELECT DEFAULT_CHARACTER_SET_NAME AS cs, DEFAULT_COLLATION_NAME AS co FROM information_schema.SCHEMATA WHERE SCHEMA_NAME = DATABASE()"))[0];
  if (dbDefault?.co === "utf8mb4_unicode_520_ci") pass("database default", `${dbDefault.cs} / ${dbDefault.co}`);
  else note("database default", `${dbDefault?.cs} / ${dbDefault?.co} (run the first migration with --set-database-default)`);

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
  const lock = `rawasy_probe_${config.database}_${suffix}`;
  const got = Number(await value(a, "SELECT GET_LOCK(?, 0)", [lock]));
  const other = Number(await value(b, "SELECT GET_LOCK(?, 0)", [lock]));
  const released = Number(await value(a, "SELECT RELEASE_LOCK(?)", [lock]));
  if (got === 1 && other === 0 && released === 1) pass("named locks", "GET_LOCK is exclusive between connections (the migration lock)");
  else fail("named locks", `GET_LOCK ${got} / ${other}, RELEASE_LOCK ${released}`);

  // Limits the deployment must fit (A1: P × L + R ≤ U).
  const limits = (await one(a, "SELECT @@max_connections AS max, @@max_user_connections AS user, @@wait_timeout AS idle, @@max_allowed_packet AS packet"))[0];
  const user = Number(limits.user);
  const detail = `max_connections ${limits.max}, max_user_connections ${user || "unlimited"}, wait_timeout ${limits.idle} s, max_allowed_packet ${Math.round(Number(limits.packet) / 1048576)} MiB`;
  if (user > 0 && user < 10) note("limits", `${detail} (few connections for Vercel's instances at DB_POOL_LIMIT 2)`);
  else pass("limits", detail);
  if (Number(limits.packet) < 16 * 1048576) note("packet size", "max_allowed_packet under 16 MiB (large layouts and imports)");
} catch (error) {
  fail("probe", `${describeDbError(error)}${error?.code ? ` (${error.code})` : ""}`);
} finally {
  for (const table of [child, parent]) await a.query(`DROP TABLE IF EXISTS \`${table}\``).catch(() => {});
  await a.end().catch(() => {});
  await b.end().catch(() => {});
}

for (const r of results) console.log(`${r.status.padEnd(4)}  ${r.check.padEnd(18)} ${r.detail}`);
const failed = results.filter((r) => r.status === "FAIL").length;
console.log(failed ? `\n${failed} check(s) FAILED: this database is not suitable as it is.` : "\nNo check failed (read any WARN above).");
process.exit(failed ? 1 : 0);
