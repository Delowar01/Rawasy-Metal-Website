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
 *   (then the password is replaced);
 * - writes DB_PASSWORD=<password> into the file --write-password names, owner-only, before anything else can fail;
 * - grants exactly SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES on DB_NAME (what the
 *   migrations and the app need; proven by the TLS drill);
 * - signs in as the new user over TLS to prove it works.
 *
 * It prints what it did, never the host, a user's password or the certificate.
 * Exit 0: done. 1: refused or failed (the message says why). 2: it could not connect as the administrator.
 */
import { randomBytes } from "node:crypto";
import { chmodSync, existsSync, readFileSync, writeFileSync } from "node:fs";

const warn = process.rawListeners("warning");
process.removeAllListeners("warning");
process.on("warning", (w) => w.code === "MODULE_TYPELESS_PACKAGE_JSON" || warn.forEach((listener) => listener(w)));
const { readDbConfig } = await import("../src/server/config/env.ts");
const { CONNECTION_CHARSET, describeDbError, tlsOptions } = await import("../src/server/db/pool.ts");
const { createConnection } = await import("mysql2/promise");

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
if (!target || args.some((a) => !a.startsWith("--write-password=") && a !== "--new-password")) {
  stop("usage: node --env-file=.env.vtest --env-file=.env.vtest-admin scripts/vercel-db-setup.mjs --write-password=.env.vtest [--new-password]", 1);
}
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

const password = randomBytes(24).toString("base64url");
const savePassword = () => {
  const line = `DB_PASSWORD=${password}`;
  const text = /^DB_PASSWORD=.*$/m.test(current) ? current.replace(/^DB_PASSWORD=.*$/m, line) : `${current.replace(/\n?$/, "\n")}${line}\n`;
  writeFileSync(target, text, { mode: 0o600 });
  chmodSync(target, 0o600);
};
const step = (text) => console.log(`- ${text}`);
try {
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${app.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_520_ci`);
  step(`database ${app.database}: ready (utf8mb4 / utf8mb4_unicode_520_ci for new tables)`);
  try {
    await conn.query("CREATE USER ?@'%' IDENTIFIED BY ? REQUIRE SSL", [app.user, password]);
    step(`user ${app.user}: created, REQUIRE SSL`);
  } catch (error) {
    // ER_CANNOT_USER (1396): the user exists already.
    if (error?.errno !== 1396) throw error;
    if (!replace) stop(`user ${app.user} exists already: nothing changed (pass --new-password to replace its password).`);
    await conn.query("ALTER USER ?@'%' IDENTIFIED BY ? REQUIRE SSL", [app.user, password]);
    step(`user ${app.user}: existed; password replaced, REQUIRE SSL`);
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

try {
  const check = await connect({ ...app, password }, app.database);
  const [[row]] = await check.query("SELECT CURRENT_USER() AS who, DATABASE() AS db");
  const [[tls]] = await check.query("SHOW SESSION STATUS LIKE 'Ssl_version'");
  await check.end();
  step(`signed in as ${String(row.who).split("@")[0]} to ${row.db} over ${tls?.Value || "no TLS"}`);
} catch (error) {
  stop(`the new user could not sign in: ${why(error)}.`);
}
console.log("\nDone. Next: node --env-file=.env.vtest scripts/vercel-db-probe.mjs, then delete .env.vtest-admin.");
