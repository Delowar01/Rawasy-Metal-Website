/**
 * The vercel-test branch (the Owner's Vercel test authorization, C1–C5): what a Vercel test deployment uploads, builds,
 * connects with and refuses. Every Vercel-only behaviour keys on VERCEL (set by Vercel in its builds and functions), so
 * the Namecheap release is unchanged; these tests pin both halves.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { describe, test } from "node:test";
import ignore from "ignore";
import { ConfigError, readDbConfig } from "../../src/server/config/env.ts";
import { CONNECTION_SETUP, POOL_IDLE_TIMEOUT_MS, poolOptions, tlsOptions } from "../../src/server/db/pool.ts";
import { dataDirFrom, StorageConfigError } from "../../src/server/media/storage.ts";
import { heldBackMedia } from "../../src/server/migration/importer.ts";
import { staticContentSet } from "../../src/content/static-set.ts";

const ROOT = resolve(import.meta.dirname, "../..");
const { heldBackFiles, withhold } = (await import("../../scripts/vercel-withhold.mjs")) as {
  heldBackFiles: (root?: string) => Promise<string[]>;
  withhold: (root?: string, tree?: string) => Promise<{ files: string[]; removed: string[] }>;
};
type Policy = { minimalLength: number; digits: number; lettersSameCase: number; otherCharacters: number };
const dbLib = (await import("../../scripts/vercel-db-lib.mjs")) as {
  DEFAULT_POLICY: Policy;
  newDbPassword: (policy?: Partial<Policy>, length?: number) => string;
  meetsDbPasswordPolicy: (password: string, policy?: Partial<Policy>) => boolean;
  passwordPolicyFrom: (rows: { Variable_name: string; Value: string }[]) => Policy;
  strippingRefused: (ssl: unknown) => Promise<{ ok: boolean; detail: string }>;
  tlsRefusal: (error: unknown) => { kind: string; label: string } | null;
  otherAuthority: () => { pem: string; name: string };
};

const PEM = "-----BEGIN CERTIFICATE-----\nMIIBszCCAVmgAwIBAgIUTESTONLYTESTONLYTESTONLYTESTONLYwCgYIKoZIzj0EAwIw\n-----END CERTIFICATE-----\n";
const DB = { DB_NAME: "rawasy_vtest", DB_USER: "rawasy_app", DB_PASSWORD: "x", DB_HOST: "db.example.test" };

describe("C3: verified TLS to the database (DB_SSL, DB_SSL_CA)", () => {
  test("unset: no TLS, and mysql2's options are exactly as before (Namecheap's local database)", () => {
    const config = readDbConfig(DB);
    assert.equal(config.tls, undefined);
    assert.equal("tls" in config, false);
    assert.equal("ssl" in poolOptions(config), false);
  });

  test("DB_SSL=require verifies the chain and the host name, TLS 1.2 or later; public roots without DB_SSL_CA", () => {
    const config = readDbConfig({ ...DB, DB_SSL: "require" });
    assert.deepEqual(config.tls, {});
    assert.deepEqual(poolOptions(config).ssl, { rejectUnauthorized: true, verifyIdentity: true, minVersion: "TLSv1.2" });
  });

  test("DB_SSL_CA: PEM text (with written \\n too) or the path of a PEM file", () => {
    assert.equal(readDbConfig({ ...DB, DB_SSL: "require", DB_SSL_CA: PEM }).tls?.ca, PEM.trim());
    assert.equal(readDbConfig({ ...DB, DB_SSL: "require", DB_SSL_CA: PEM.trim().replace(/\n/g, "\\n") }).tls?.ca, PEM.trim());
    const dir = mkdtempSync(join(tmpdir(), "rawasy-ca-"));
    try {
      writeFileSync(join(dir, "ca.pem"), PEM);
      const config = readDbConfig({ ...DB, DB_SSL: "require", DB_SSL_CA: join(dir, "ca.pem") });
      assert.equal(config.tls?.ca, PEM);
      assert.equal((poolOptions(config).ssl as { ca?: string }).ca, PEM);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("refused: another DB_SSL value, a CA without DB_SSL, a bad CA, an IP address, a socket, and no TLS on Vercel", () => {
    const refused = (env: Record<string, string>, message: RegExp) => assert.throws(() => readDbConfig({ ...DB, ...env }), (e: unknown) => e instanceof ConfigError && message.test(e.message));
    refused({ DB_SSL: "true" }, /DB_SSL must be require/);
    refused({ DB_SSL: "prefer" }, /DB_SSL must be require/);
    refused({ DB_SSL_CA: PEM }, /DB_SSL_CA needs DB_SSL=require/);
    refused({ DB_SSL: "require", DB_SSL_CA: "not a certificate" }, /PEM certificate/);
    refused({ DB_SSL: "require", DB_SSL_CA: "/no/such/ca.pem" }, /PEM certificate/);
    refused({ DB_SSL: "require", DB_HOST: "203.0.113.7" }, /host name, not an IP address/);
    refused({ DB_SSL: "require", DB_HOST: "2001:db8::7" }, /host name, not an IP address/);
    refused({ DB_SSL: "require", DB_SOCKET_PATH: "/run/mysqld/mysqld.sock" }, /not DB_SOCKET_PATH/);
    refused({ VERCEL: "1" }, /DB_SSL must be require on Vercel/);
    assert.deepEqual(readDbConfig({ ...DB, VERCEL: "1", DB_SSL: "require" }).tls, {});
    // An error never carries a value.
    assert.throws(() => readDbConfig({ ...DB, DB_SSL: "require", DB_SSL_CA: "secret-looking-value" }), (e: unknown) => e instanceof Error && !e.message.includes("secret-looking-value"));
  });

  test("the migration tool passes the same TLS options; the backup tools refuse a TLS database", () => {
    const migrate = readFileSync(join(ROOT, "scripts/db-migrate.mjs"), "utf8");
    assert.match(migrate, /\.\.\.\(options\.ssl \? \{ ssl: options\.ssl \} : \{\}\)/);
    const backup = readFileSync(join(ROOT, "scripts/backup.mjs"), "utf8");
    assert.match(backup, /if \(config\.tls\) throw new BackupError\(/);
  });
});

describe("the test database's set-up (scripts/vercel-db-setup.mjs)", () => {
  const run = (args: string[], env: Record<string, string>) => {
    try {
      execFileSync(process.execPath, [join(ROOT, "scripts/vercel-db-setup.mjs"), ...args], {
        env: { NODE_ENV: "test", PATH: process.env.PATH ?? "", ...env },
        stdio: ["ignore", "pipe", "pipe"],
      });
      return { status: 0, stderr: "" };
    } catch (error) {
      const failed = error as { status: number; stderr: Buffer };
      return { status: failed.status, stderr: failed.stderr.toString() };
    }
  };

  test("refuses, before connecting: no file, a DB_* value from the terminal that differs from it, no verified TLS, no administrator, not a new user, an IP address, a password already saved", () => {
    const dir = mkdtempSync(join(tmpdir(), "vtsetup-"));
    try {
      const file = join(dir, ".env.vtest");
      writeFileSync(file, "DB_HOST=db.example.test\n");
      const base = { DB_HOST: "db.example.test", DB_NAME: "rawasy_vtest", DB_USER: "rawasy_vt", DB_SSL: "require", DB_ADMIN_USER: "admin", DB_ADMIN_PASSWORD: "x" };
      const cases: [string[], Record<string, string>, RegExp][] = [
        [[], base, /usage/],
        [[`--write-password=${file}`, "--other"], base, /usage/],
        // --tls-ends-at-proxy is an option of its own (D-1): it parses, and every other refusal still comes first.
        [[`--write-password=${file}`, "--tls-ends-at-proxy"], { ...base, DB_SSL: "" }, /DB_SSL=require is required/],
        [[`--write-password=${join(dir, "missing")}`], base, /does not exist/],
        [[`--write-password=${file}`], { ...base, DB_SSL: "" }, /DB_SSL=require is required/],
        [[`--write-password=${file}`], { ...base, DB_ADMIN_PASSWORD: "" }, /DB_ADMIN_USER and DB_ADMIN_PASSWORD/],
        [[`--write-password=${file}`], { ...base, DB_USER: "admin" }, /must be a new user/],
        [[`--write-password=${file}`], { ...base, DB_USER: "bad-name" }, /letters, digits and _/],
        [[`--write-password=${file}`], { ...base, DB_HOST: "other.example.test" }, /DB_HOST in this terminal differs/],
      ];
      for (const [args, env, message] of cases) {
        const result = run(args, env);
        assert.equal(result.status, 1, `${args.join(" ")} ${JSON.stringify(env)}`);
        assert.match(result.stderr, message);
      }
      writeFileSync(file, "DB_HOST=203.0.113.5\n");
      const ip = run([`--write-password=${file}`], { ...base, DB_HOST: "203.0.113.5" });
      assert.equal(ip.status, 1);
      assert.match(ip.stderr, /not an IP address/);
      writeFileSync(file, "DB_HOST=db.example.test\nDB_PASSWORD=kept\n");
      const kept = run([`--write-password=${file}`], base);
      assert.equal(kept.status, 1);
      assert.match(kept.stderr, /already holds a DB_PASSWORD: nothing changed/);
      assert.equal(readFileSync(file, "utf8"), "DB_HOST=db.example.test\nDB_PASSWORD=kept\n");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("grants exactly the rights the TLS drill proved, REQUIRE SSL unless D-1's checks pass, and never prints the password", () => {
    const source = readFileSync(join(ROOT, "scripts/vercel-db-setup.mjs"), "utf8");
    assert.match(source, /const GRANTS = "SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES";/);
    // The account's requirement: SSL by default; NONE only with --tls-ends-at-proxy, from a fixed pair, never from input.
    assert.match(source, /const requirement = tlsAtProxy \? "NONE" : "SSL";/);
    assert.match(source, /CREATE USER \?@'%' IDENTIFIED BY \? REQUIRE \$\{requirement\}/);
    assert.match(source, /ALTER USER \?@'%' IDENTIFIED BY \? REQUIRE \$\{requirement\}/);
    // D-1's two checks come before any change: the server sees no TLS, and the endpoint admits no plain text.
    const gate = source.indexOf("if (tlsAtProxy) {");
    assert.ok(gate > 0 && gate < source.indexOf("CREATE DATABASE"), "the gate runs before the first change");
    assert.match(source.slice(gate, source.indexOf("CREATE DATABASE")), /SHOW SESSION STATUS LIKE 'Ssl_version'[\s\S]*plaintextAdmission\(conn, app, tlsOptions\(app\)\)[\s\S]*if \(!gate\.ok\)/);
    assert.match(source, /ssl: tlsOptions\(config\)/);
    // D-3: the password meets the server's own policy, by construction and checked.
    assert.match(source, /password = newDbPassword\(policy\);\s*if \(!meetsDbPasswordPolicy\(password, policy\)\)/);
    assert.doesNotMatch(source, /randomBytes\(24\)/);
    assert.doesNotMatch(source, /console\.(log|error)\([^)]*password\)/);
    assert.doesNotMatch(source, /step\([^)]*\$\{password\}/);
  });
});

describe("D-3: MariaDB 12.x behaves as the 11.4 the app is tested on", () => {
  test("every connection sets the tables' collation and turns snapshot isolation off (servers from 11.4.2), and keeps UTC, strict mode and REPEATABLE READ", () => {
    assert.match(CONNECTION_SETUP, /^SET NAMES utf8mb4 COLLATE utf8mb4_unicode_520_ci, time_zone = '\+00:00', /);
    assert.match(CONNECTION_SETUP, /SESSION sql_mode = 'STRICT_ALL_TABLES,NO_ZERO_DATE,NO_ZERO_IN_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION'/);
    assert.match(CONNECTION_SETUP, /SESSION transaction_isolation = 'REPEATABLE-READ'/);
    // A MariaDB versioned comment: run by 11.4.2 and later (where the variable exists), skipped before.
    assert.match(CONNECTION_SETUP, /\/\*M!110402 , SESSION innodb_snapshot_isolation = OFF \*\/$/);
    assert.equal(CONNECTION_SETUP.includes(";"), false, "one statement");
  });

  test("the pool closes an idle connection well before the server's 30 s wait_timeout", () => {
    const config = readDbConfig({ ...DB, DB_SSL: "require" });
    assert.equal(poolOptions(config).idleTimeout, POOL_IDLE_TIMEOUT_MS);
    // mysql2 sweeps once a second: at most POOL_IDLE_TIMEOUT_MS + 1 s, with room to spare under 30 s.
    assert.ok(POOL_IDLE_TIMEOUT_MS + 1000 <= 20_000, String(POOL_IDLE_TIMEOUT_MS));
  });

  test("the test account's password meets the server's policy by construction, whatever that policy asks", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 2000; i++) {
      const password = dbLib.newDbPassword();
      assert.equal(password.length, 32);
      assert.match(password, /^[A-Za-z0-9_-]+$/, "base64url only: never quoted in an env file or a shell");
      assert.ok(dbLib.meetsDbPasswordPolicy(password), password.replace(/./g, "*"));
      seen.add(password);
    }
    assert.equal(seen.size, 2000);
    const strict = { minimalLength: 40, digits: 3, lettersSameCase: 2, otherCharacters: 2 };
    for (let i = 0; i < 500; i++) {
      const password = dbLib.newDbPassword(strict);
      assert.ok(password.length >= 40 && dbLib.meetsDbPasswordPolicy(password, strict));
    }
    // The policy read from the server: the stricter of each value and MariaDB's defaults.
    assert.deepEqual(dbLib.passwordPolicyFrom([
      { Variable_name: "simple_password_check_digits", Value: "2" },
      { Variable_name: "simple_password_check_minimal_length", Value: "4" },
      { Variable_name: "simple_password_check_other_characters", Value: "1" },
      { Variable_name: "unrelated", Value: "9" },
    ]), { minimalLength: 8, digits: 2, lettersSameCase: 1, otherCharacters: 1 });
    // The check itself refuses each missing class (what base64url alone failed about one run in three).
    for (const weak of ["abcdefgh1-", "ABCDEFGH1-", "abcdEFGHij-", "abcdEFGH12", "aB1-"]) assert.equal(dbLib.meetsDbPasswordPolicy(weak), false, weak);
    assert.equal(dbLib.meetsDbPasswordPolicy("abcdEFGH1-"), true);
  });
});

describe("D-2: the transport checks (scripts/vercel-db-lib.mjs) that need no server", () => {
  test("with the app's TLS options the client refuses a server that offers no TLS before sending a byte; offered TLS, it sends the TLS request first", async () => {
    const config = readDbConfig({ ...DB, DB_SSL: "require" });
    const result = await dbLib.strippingRefused(tlsOptions(config));
    assert.equal(result.ok, true, result.detail);
    assert.match(result.detail, /HANDSHAKE_NO_SSL_SUPPORT, 0 bytes sent/);
    assert.match(result.detail, /first packet the TLS request, then (a TLS handshake record|nothing)/);
  });

  test("a refused handshake is told by Node's own error, which mysql2 keeps under HANDSHAKE_SSL_ERROR; the host is never in the answer", () => {
    const chain = Object.assign(new Error("unable to get local issuer certificate"), { code: "HANDSHAKE_SSL_ERROR" });
    assert.deepEqual(dbLib.tlsRefusal(chain), { kind: "chain", label: 'the chain is not trusted ("unable to get local issuer certificate")' });
    const host = Object.assign(new Error("Hostname/IP does not match certificate's altnames: Host: x.invalid. is not in the cert's altnames: DNS:db.example.test"), {
      code: "HANDSHAKE_SSL_ERROR",
      reason: "Host: x.invalid. is not in the cert's altnames: DNS:db.example.test",
    });
    const told = dbLib.tlsRefusal(host);
    assert.equal(told?.kind, "host");
    assert.equal(JSON.stringify(told).includes("db.example.test"), false);
    assert.equal(dbLib.tlsRefusal(Object.assign(new Error("socket hang up"), { code: "HANDSHAKE_SSL_ERROR" })), null);
    assert.equal(dbLib.tlsRefusal(Object.assign(new Error("Access denied"), { errno: 1045 })), null);
  });

  test("the other authority is a public root outside the test database's chain (GlobalSign, GTS)", () => {
    const other = dbLib.otherAuthority();
    assert.match(other.pem, /BEGIN CERTIFICATE/);
    assert.doesNotMatch(other.name, /GlobalSign|GTS|Google/i);
  });

  test("the probe reports the server's own view as a WARN only when every transport check passed, otherwise a FAIL", () => {
    const probe = readFileSync(join(ROOT, "scripts/vercel-db-probe.mjs"), "utf8");
    assert.match(probe, /const allHeld = transport\?\.ok && authority\.ok && host\.ok && stripping\.ok && plain\?\.ok === true;/);
    assert.match(probe, /else if \(allHeld && proxy\) note\("TLS \(server view\)"/);
    assert.match(probe, /else fail\("TLS \(server view\)"/);
    // The app's own pool carries the connection whose transport is checked.
    assert.match(probe, /const first = await pool\.getConnection\(\);\s*if \(config\.tls\) transport = lib\.transportOf\(first, config\);/);
  });
});

describe("C5: media storage stays off on Vercel", () => {
  test("VERCEL refuses the store whatever RAWASY_DATA_DIR says; elsewhere unchanged", () => {
    const dir = join(tmpdir(), "rawasy-data-test");
    assert.throws(() => dataDirFrom({ VERCEL: "1", RAWASY_DATA_DIR: dir }, ROOT), (e: unknown) => e instanceof StorageConfigError && /off on Vercel/.test(e.message));
    assert.throws(() => dataDirFrom({ VERCEL: "1" }, ROOT), StorageConfigError);
    assert.equal(dataDirFrom({ RAWASY_DATA_DIR: dir }, ROOT), dir);
  });
});

describe("C1: the held-back release files never reach Vercel", () => {
  test("the build step's list is the importer's and the release baseline's: 13 files, each in public/", async () => {
    const files = await heldBackFiles(ROOT);
    assert.equal(files.length, 13, files.join(" "));
    const set = staticContentSet();
    const registry = set.mediaRegistry as Record<string, { src: string }>;
    const fromImporter = heldBackMedia(set).map((id) => `public${registry[id].src}`).sort();
    assert.deepEqual(files, fromImporter);
    for (const file of files) assert.ok(existsSync(join(ROOT, file)), file);
  });

  test("the build step removes them from the tree being built and leaves everything else", async () => {
    const files = await heldBackFiles(ROOT);
    const tree = mkdtempSync(join(tmpdir(), "rawasy-withhold-"));
    try {
      const keep = "public/media/site/laser-sparks.webp";
      for (const file of [files[0], files[12], keep]) {
        mkdirSync(dirname(join(tree, file)), { recursive: true });
        writeFileSync(join(tree, file), "x");
      }
      const result = await withhold(ROOT, tree);
      assert.deepEqual(result.removed, [files[0], files[12]]);
      for (const file of files) assert.equal(existsSync(join(tree, file)), false, file);
      assert.ok(existsSync(join(tree, keep)));
      assert.deepEqual((await withhold(ROOT, tree)).removed, []);
    } finally {
      rmSync(tree, { recursive: true, force: true });
    }
  });

  // What `vercel deploy` uploads: Vercel CLI 65.15.0's own defaults (getVercelIgnore in @vercel/client) and .vercelignore,
  // read the way it reads them (gitignore rules; .gitignore itself is not read).
  const CLI_DEFAULTS = [".hg", ".git", ".gitmodules", ".svn", "CVS", ".cache", ".next", ".now", ".vercel", ".npmignore", ".dockerignore", ".gitignore",
    ".*.swp", ".DS_Store", ".wafpicke-*", ".lock-wscript", ".env.local", ".env.*.local", ".venv", ".yarn/cache", ".pnp*", "npm-debug.log", "config.gypi",
    "node_modules", "__pycache__", "venv"];
  const vercelignore = readFileSync(join(ROOT, ".vercelignore"), "utf8");
  const uploads = (() => {
    const ig = ignore().add(`${CLI_DEFAULTS.join("\n")}\n${vercelignore.replace(/(\n|^)\.\//g, "$1")}`);
    // The CLI walks folders and drops a folder's whole content when the folder is ignored: check every parent too.
    return (path: string) => path.split("/").every((_, i, parts) => !ig.ignores(parts.slice(0, i + 1).join("/") + (i < parts.length - 1 ? "/" : "")));
  })();

  test(".vercelignore names exactly the build step's files", async () => {
    const listed = vercelignore.split("\n").filter((line) => line.startsWith("/public/")).map((line) => line.slice(1)).sort();
    assert.deepEqual(listed, await heldBackFiles(ROOT));
  });

  test("the upload holds the build's sources and public files, never a held-back file, an .env file, a key, docs or tests", async () => {
    for (const file of await heldBackFiles(ROOT)) assert.equal(uploads(file), false, file);
    for (const path of [".env", ".env.vtest", ".env.vtest-admin", "DEPLOYED_COMMIT", "scripts/vercel-db-setup.mjs", "scripts/vercel-db-probe.mjs", "scripts/vercel-db-lib.mjs", ".env.local", ".env.production", "src/.env", "public/.env", "ca.pem", "src/server/db/ca.pem", "secrets/db.key",
      ".git/config", ".vercel/project.json", "docs/reports/x.md", "docs/admin/A9-STAGING-PACKAGE.md", "tests/unit/x.test.ts", "e2e/site.spec.ts",
      "e2e-admin/server.mjs", "review.playwright.config.ts", "scripts/backup.mjs", "scripts/package-namecheap.mjs", "drizzle/0000_access_control.sql",
      "server.js", "CLAUDE.md", "README.md", "node_modules/next/package.json", ".next/BUILD_ID", "test-results/x", "rawasy-app.tar.gz"]) {
      assert.equal(uploads(path), false, path);
    }
    for (const path of ["package.json", "package-lock.json", "next.config.ts", "tsconfig.json", "postcss.config.mjs", "vercel.json", ".nvmrc",
      "scripts/vercel-withhold.mjs", "src/app/global-not-found.tsx", "src/server/media/release-baseline.json", "src/server/public/release-source.cjs",
      "src/fonts/arabic.css", "public/media/site/laser-sparks.webp", "public/media/projects/clock-tower-1.webp", "public/og/og-en.png"]) {
      assert.equal(uploads(path), true, path);
    }
  });
});

describe("C4 and the Vercel project file", () => {
  const vercel = JSON.parse(readFileSync(join(ROOT, "vercel.json"), "utf8"));

  test("vercel.json: Next.js, npm ci, the withhold step first, no Git deployments, noindex on every answer, no settings of secrets", () => {
    assert.equal(vercel.framework, "nextjs");
    assert.equal(vercel.installCommand, "npm ci");
    assert.match(vercel.buildCommand, /^node scripts\/vercel-withhold\.mjs && npm run build$/);
    assert.deepEqual(vercel.git, { deploymentEnabled: false });
    // Cleveland (AWS us-east-2), where the test database is created (MariaDB Cloud's serverless free tier runs there).
    assert.deepEqual(vercel.regions, ["cle1"]);
    assert.deepEqual(vercel.headers, [{ source: "/(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]);
    assert.equal("env" in vercel || "build" in vercel, false);
  });

  /** The configuration Next.js itself loads (its own loader compiling next.config.ts), in a process of its own. */
  const config = (env: Record<string, string>) => {
    const script = `require("next/dist/server/config.js").default("phase-production-build", ${JSON.stringify(ROOT)}).then((c) => process.stdout.write(JSON.stringify({ includes: c.outputFileTracingIncludes ?? null })))`;
    const out = execFileSync(process.execPath, ["-e", script], { cwd: ROOT, env: { ...process.env, VERCEL: "", CONTENT_SOURCE: "", ...env }, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    return JSON.parse(out.slice(out.indexOf("{"))) as { includes: Record<string, string[]> | null };
  };

  test("a Vercel build traces sharp into the admin; a Namecheap build is configured as before", () => {
    assert.equal(config({}).includes, null);
    const vercelBuild = config({ VERCEL: "1" }).includes;
    assert.ok(vercelBuild);
    for (const route of ["/admin", "/admin/**", "/api/admin/**"]) {
      assert.ok(vercelBuild[route]?.includes("./node_modules/sharp/**/*"), route);
      assert.ok(vercelBuild[route]?.includes("./node_modules/@img/sharp-libvips-linux-x64/**/*"), route);
    }
  });

  test("a database-content build is refused on Vercel (and still allowed for Namecheap)", () => {
    assert.throws(() => config({ VERCEL: "1", CONTENT_SOURCE: "database", NEXT_PUBLIC_SITE_URL: "https://x.invalid" }), /cannot be built for Vercel/);
    assert.equal(config({ CONTENT_SOURCE: "database", NEXT_PUBLIC_SITE_URL: "https://www.rawasymetal.com" }).includes, null);
  });
});
