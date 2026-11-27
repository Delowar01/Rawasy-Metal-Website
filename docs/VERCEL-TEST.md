# Vercel test deployment (the `vercel-test` branch)

A temporary, private test of the **static public website and the Admin / CMS** on Vercel, approved by the Owner's
"VERCEL TEST PREPARATION AUTHORIZATION" (V1–V6). It is not the production deployment, and not a full A9 acceptance:
database-backed public publishing and media uploads are excluded.

This branch is never merged into `claude/new-session-5eijs6` or `main`. Production stays the Namecheap release
(`server.js`, `scripts/package-namecheap.mjs`, the staging package), unchanged.

## What this branch changes, and only on Vercel

Every Vercel-only behaviour keys on `VERCEL`, which Vercel sets in its builds and functions. A Namecheap build never
sets it, so its configuration and output are unchanged.

| | What | Where |
|---|---|---|
| C1 | The 13 held-back release files never leave the computer. `.vercelignore` is an allowlist, so `.env` files, keys, docs and tests are never uploaded either; the build step deletes any held-back file it finds and fails if one remains | `.vercelignore`, `scripts/vercel-withhold.mjs`, `vercel.json` |
| C2 | `sharp` (image processing) is traced into the admin's functions | `next.config.ts` (`outputFileTracingIncludes`, Vercel builds only) |
| C3 | Verified TLS to the database (`DB_SSL=require`, `DB_SSL_CA`). The chain is checked, the certificate must name `DB_HOST`, and TLS 1.2 or later is required. On Vercel the database is refused without it | `src/server/config/env.ts`, `src/server/db/pool.ts`, `scripts/db-migrate.mjs` |
| C4 | `X-Robots-Tag: noindex, nofollow` on every answer. A database-content build is refused on Vercel | `vercel.json`, `next.config.ts` |
| C5 | Media storage is off on Vercel, whatever `RAWASY_DATA_DIR` says. Uploads answer "Media storage is not configured on this server"; release photos show as before | `src/server/media/storage.ts` |
| — | A database probe, run before anything is migrated | `scripts/vercel-db-probe.mjs` |
| — | Backups refuse a TLS database; they are not part of this test | `scripts/backup.mjs` |

## Never

- Production, DNS, a custom domain, Namecheap or the VPS.
- `vercel --prod`.
- A Git connection: `vercel.json` disables Git deployments.
- `CONTENT_SOURCE`, `RAWASY_DATA_DIR` or `MAIL_TRANSPORT` set on Vercel.
- A Namecheap or VPS password, or any production data.
- A secret in this repository, in chat or in a report.

## 1. The test database

Use a new MariaDB 11.4 server that holds nothing else, never Namecheap's or the VPS's.

1. Create it in **AWS us-east-2 (Ohio)**, beside the functions: `vercel.json` runs them in `cle1` (Cleveland, AWS
   us-east-2). MariaDB Cloud's serverless free tier runs there; AWS RDS for MariaDB offers it too.
2. Require TLS, and allow connections from anywhere. Vercel's outgoing addresses change, so an IP allowlist cannot
   name them; this is acceptable only because the database holds test data.
3. Create the database and a user with rights on it only:

   ```sql
   CREATE DATABASE rawasy_vtest CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_520_ci;
   CREATE USER 'rawasy_vt'@'%' IDENTIFIED BY '<a new long random password>' REQUIRE SSL;
   GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES ON rawasy_vtest.* TO 'rawasy_vt'@'%';
   ```

   This grant is proven sufficient: the local TLS drill ran every migration and command below with exactly these rights.
4. Download the provider's CA certificate, unless its certificates chain to a public root.

## 2. Prepare it from your computer

You need Node.js 22.22 and a clean clone of this branch, followed by `npm ci`.

Write `.env.vtest` in the clone. Never commit it; `.vercelignore` never uploads it.

```
DB_HOST=<the server's host name, not an IP address>
DB_PORT=3306
DB_NAME=rawasy_vtest
DB_USER=rawasy_vt
DB_PASSWORD=<the password>
DB_SSL=require
DB_SSL_CA=<path of the CA file; omit if the certificate chains to a public root>
APP_ENV=staging
ADMIN_BASE_URL=https://<alias>.vercel.app
AUTH_ENCRYPTION_KEY=<new: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))">
AUTH_ENCRYPTION_KEY_VERSION=1
```

Then, in order:

1. `node --env-file=.env.vtest scripts/vercel-db-probe.mjs`
   - Every line must be PASS (read any WARN). It prints no host, user or password.
   - It creates and drops two tables named `rawasy_probe_<random>`.
2. `node --env-file=.env.vtest scripts/db-migrate.mjs up`
   - An empty database needs no backup file.
   - Add `--set-database-default` only if the probe warned about the database default.
3. `node --env-file=.env.vtest scripts/media-import-release.mjs` registers 143 release files; the 13 held-back ones are
   registered as restricted.

## 3. The Vercel project

1. `npx vercel@65.15.0 login`, then `npx vercel@65.15.0 link` in the clone. Create a project, for example
   `rawasy-vtest`, and do not connect Git.
2. Settings:
   - **Deployment Protection:** Vercel Authentication for **All Deployments**, which also covers the generated
     `*.vercel.app` addresses and aliases. Vercel lists it on all plans; if it is not offered, use Standard Protection,
     and check the alias's sign-in wall in step 5.
   - **Vercel Toolbar:** off.
   - **Environment Variables (Preview):** mark the password and the key **Sensitive**.

     | Variable | Value |
     |---|---|
     | `ADMIN_ENABLED` | `1` |
     | `APP_ENV` | `staging` |
     | `ADMIN_BASE_URL` | `https://<alias>.vercel.app` |
     | `TRUSTED_PROXY_HOPS` | `1` (Vercel sets the visitor's own address) |
     | `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | as in `.env.vtest` |
     | `DB_SSL` | `require` |
     | `DB_SSL_CA` | the CA certificate's PEM text (paste the whole file), only if needed |
     | `DB_POOL_LIMIT` | `2` |
     | `AUTH_ENCRYPTION_KEY`, `AUTH_ENCRYPTION_KEY_VERSION` | as in `.env.vtest` |

   - Leave `CONTENT_SOURCE`, `RAWASY_DATA_DIR`, `MAIL_TRANSPORT` and `NEXT_PUBLIC_SITE_URL` unset. The public pages
     then stay byte for byte the approved release, and their canonical addresses stay the production domain, which is
     never indexed from here.

## 4. Deploy (only with the Owner's approval)

```
npx vercel@65.15.0 deploy
npx vercel@65.15.0 alias set <deployment address> <alias>.vercel.app
```

`deploy` makes a preview deployment. Never add `--prod`.

## 5. Smoke checks

- **Not signed in to Vercel:** every address shows Vercel's sign-in wall.
- **Signed in:**
  - `x-robots-tag: noindex, nofollow` is on every answer;
  - the 13 held-back addresses (`node scripts/vercel-withhold.mjs --list`) answer 404;
  - the public pages are the approved site in EN / AR, light / dark;
  - the quote form only prepares an email or a WhatsApp message.
- **The Owner**, once the alias answers:
  - run `node --env-file=.env.vtest scripts/admin-bootstrap.mjs --email <owner email> --name "<name>"`. It prints a
    one-time set-up link, valid for 30 minutes; `--reset` issues a new one;
  - open the link, choose a password and set up two-factor authentication.
  Then, from the computer:
  `node --env-file=.env.vtest scripts/content-import.mjs --owner=<owner email>`
  - The legal pages stay unpublished without `--legal-reviewer`.
- **In the admin:**
  - edit, preview and publish a test page; it appears in the audit log. The public pages do not change: the static
    release, as designed;
  - the media library shows the release photos;
  - an upload says storage is not configured.

## 6. Teardown

1. Delete the Vercel project.
2. Delete the database server.
3. Discard the test key and `.env.vtest`.
4. End the Pro trial, or downgrade.
