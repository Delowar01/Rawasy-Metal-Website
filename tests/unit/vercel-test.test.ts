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
import { poolOptions } from "../../src/server/db/pool.ts";
import { dataDirFrom, StorageConfigError } from "../../src/server/media/storage.ts";
import { heldBackMedia } from "../../src/server/migration/importer.ts";
import { staticContentSet } from "../../src/content/static-set.ts";

const ROOT = resolve(import.meta.dirname, "../..");
const { heldBackFiles, withhold } = (await import("../../scripts/vercel-withhold.mjs")) as {
  heldBackFiles: (root?: string) => Promise<string[]>;
  withhold: (root?: string, tree?: string) => Promise<{ files: string[]; removed: string[] }>;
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

  test("grants exactly the rights the TLS drill proved, REQUIRE SSL, and never prints the password", () => {
    const source = readFileSync(join(ROOT, "scripts/vercel-db-setup.mjs"), "utf8");
    assert.match(source, /const GRANTS = "SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES";/);
    assert.match(source, /CREATE USER \?@'%' IDENTIFIED BY \? REQUIRE SSL/);
    assert.match(source, /ssl: tlsOptions\(config\)/);
    assert.doesNotMatch(source, /console\.(log|error)\([^)]*password/);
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
    for (const path of [".env", ".env.vtest", ".env.vtest-admin", "DEPLOYED_COMMIT", "scripts/vercel-db-setup.mjs", "scripts/vercel-db-probe.mjs", ".env.local", ".env.production", "src/.env", "public/.env", "ca.pem", "src/server/db/ca.pem", "secrets/db.key",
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
