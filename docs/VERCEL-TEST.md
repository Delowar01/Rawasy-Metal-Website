# Vercel test deployment (the `vercel-test` branch)

A temporary, private test of the **static public website and the Admin / CMS** on Vercel, approved by the Owner's
"VERCEL TEST PREPARATION AUTHORIZATION" (V1–V6). It is not the production deployment, and not a full A9 acceptance:
database-backed public publishing and media uploads are excluded.

This branch is never merged into `claude/new-session-5eijs6` or `main`. Production stays the Namecheap release
(`server.js`, `scripts/package-namecheap.mjs`, the staging package), unchanged.

**Status (27 November 2026):** the protected Preview of `bab2217` (`dpl_7dHk5M1rta72jrozmVP5hp1EUekR`) is technically
accepted by the Owner within the temporary test scope, and preserved with its test database for the Owner's own
review; the database firewall is back to the Owner's computer alone. No teardown (§6) until the Owner says so. Closure
report: `docs/reports/2026-11-27-vercel-test-closure.md`.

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
| — | The test database's set-up (its database and least-privilege user) and a probe, run before anything is migrated. What they share: a password that meets the server's own policy by construction, and the transport checks of the Owner's decision D-2 (below) | `scripts/vercel-db-setup.mjs`, `scripts/vercel-db-probe.mjs`, `scripts/vercel-db-lib.mjs` |
| D-3 | MariaDB 12.x (MariaDB Cloud runs 12.3.3) behaves as the 11.4 the app is tested on: every connection sets `utf8mb4_unicode_520_ci` (the provider's proxy drops the handshake's collation) and turns `innodb_snapshot_isolation` off (12.x's default makes a locking read after another commit fail with error 1020, which the app does not retry); the pool closes idle connections after 15 s (the server's `wait_timeout` is 30 s). Not keyed on `VERCEL`: on 11.4 these change nothing | `src/server/db/pool.ts` |
| — | Backups refuse a TLS database; they are not part of this test | `scripts/backup.mjs` |

## Never

- Production, DNS, a custom domain, Namecheap or the VPS.
- `vercel --prod`.
- A Git connection. `vercel.json` disables Git deployments, and every command below runs in a copy of the branch that
  is **not a Git repository**: Vercel's CLI 65 connects the folder's Git repository to the project by itself when it
  runs without prompts (`--yes`, or any agent such as Claude Code), so a Git checkout would connect GitHub.
- `CONTENT_SOURCE`, `RAWASY_DATA_DIR`, `MAIL_TRANSPORT` or `NEXT_PUBLIC_SITE_URL` set on Vercel.
- A Namecheap or VPS password, or any production data.
- A secret in this repository, in chat or in a report. The commands below move each secret from a local file into its
  place without showing it.

## 0. Already done (by the engineer, through the Vercel connector)

- **Team:** Rawasy Metal (`rawasy-metal`), on the Pro trial.
- **Project:** `rawasy-vtest`, created without Git.
  - Vercel Authentication on **all deployments**.
  - The toolbar is off.
  - Node.js 22.x.
- **Preview variables:**

  | Variable | Value |
  |---|---|
  | `ADMIN_ENABLED` | `1` |
  | `APP_ENV` | `staging` |
  | `ADMIN_BASE_URL` | `https://rawasy-vtest-rawasy-metal.vercel.app` (the alias of step 4) |
  | `TRUSTED_PROXY_HOPS` | `1` |
  | `DB_SSL` | `require` |
  | `DB_POOL_LIMIT` | `2` |
  | `DB_NAME` | `rawasy_vtest` |
  | `DB_USER` | `rawasy_vt` |
  | `AUTH_ENCRYPTION_KEY_VERSION` | `1` |

- **Left for step 3:** `DB_HOST`, `DB_PORT`, `DB_SSL_CA` (only if needed), `DB_PASSWORD` and `AUTH_ENCRYPTION_KEY`.

## 1. The test database (the Owner, in the provider's dashboard)

Use a new MariaDB server that holds nothing else, never Namecheap's or the VPS's.

1. MariaDB Cloud's free serverless database: **AWS, us-east-2 (Ohio)**, beside the functions. `vercel.json` runs them
   in `cle1` (Cleveland, AWS us-east-2).
2. Allow your computer's address in its firewall for the set-up. A network on IPv6 with NAT64 reaches it from two
   addresses (the IPv4 one and the NAT64 one): allow both, or run the commands below with
   `NODE_OPTIONS=--network-family-autoselection-attempt-timeout=5000`, so that Node waits for the allowed path instead
   of giving up after 250 ms and timing out on the other.
3. From its Connect window, note:
   - the host name and port;
   - the administrator's user name and password;
   - the CA certificate file, if one is offered. Save it next to the copy of the branch.

The set-up script (step 2) creates the database and the app's user. No SQL needs typing.

## 2. Prepare it from your computer (Claude Code can run all of this)

You need Node.js 22.22 and Git.

1. **A copy of the branch that is not a Git repository.** Do this in a folder that is not inside a Git repository:

   ```
   git -c core.autocrlf=false clone --depth 1 --branch vercel-test https://github.com/Delowar01/Rawasy-Metal-Website.git rawasy-vtest
   cd rawasy-vtest
   git rev-parse HEAD > DEPLOYED_COMMIT
   ```

   `core.autocrlf=false` keeps every file byte for byte as committed. Git for Windows otherwise writes CRLF line
   endings, and the migration runner records each SQL file's SHA-256: a CRLF copy would record other hashes than every
   later checkout, which then refuses the history (exit 3).

   Then delete the `.git` folder: `rm -rf .git` on macOS / Linux, `Remove-Item -Recurse -Force .git` in PowerShell.
   Check it worked: `git rev-parse --is-inside-work-tree` must fail. Then run `npm ci`.
2. **`.env.vtest`.** It is never committed or uploaded:

   ```
   DB_HOST=<the server's host name, not an IP address>
   DB_PORT=<the port>
   DB_NAME=rawasy_vtest
   DB_USER=rawasy_vt
   DB_SSL=require
   DB_SSL_CA=<path of the CA file; leave the line out if the provider gave none>
   APP_ENV=staging
   ADMIN_BASE_URL=https://rawasy-vtest-rawasy-metal.vercel.app
   AUTH_ENCRYPTION_KEY_VERSION=1
   ```

   Add a new key without showing it:
   `node -e "require('fs').appendFileSync('.env.vtest', 'AUTH_ENCRYPTION_KEY=' + require('crypto').randomBytes(32).toString('base64') + '\n')"`
3. **`.env.vtest-admin`**, the administrator account, deleted after the last command of step 4:

   ```
   DB_ADMIN_USER=<the administrator's user name>
   DB_ADMIN_PASSWORD=<its password>
   ```

4. Run these commands, in order, in a **new terminal where no `DB_*` variable is set**: `node --env-file` never
   overrides a variable the terminal already has. The set-up script refuses if one differs from `.env.vtest`.
   1. `node --env-file=.env.vtest --env-file=.env.vtest-admin scripts/vercel-db-setup.mjs --write-password=.env.vtest --tls-ends-at-proxy`
      - It creates the database and `rawasy_vt` (rights on that database only) with a password that meets the
        server's `simple_password_check` settings by construction (D-3).
      - `--tls-ends-at-proxy` is for **MariaDB Cloud's serverless tier only** (the Owner's decision D-1). Its endpoint
        is a proxy that ends TLS, so the server sees every session as plain and a `REQUIRE SSL` account can never sign
        in. With the option the account is `REQUIRE NONE`, but only after two checks, before anything changes: the
        server must see this verified TLS connection as plain, and the endpoint must admit no plain-text sign-in (a
        throwaway account with no rights is created, signs in over TLS, is refused without it, and is dropped). On any
        other server leave the option out: the account is `REQUIRE SSL`, and the option refuses where the server sees TLS.
        The client's verified TLS (C3) is required either way.
      - It writes the new password into `.env.vtest`, without showing it, and signs in as the user to prove it. The
        proxy takes a changed password up after a while: the sign-in is retried for up to about 90 s.
      - `--new-password` replaces the password of an existing user; then replace `DB_PASSWORD` on Vercel too (§3).
      - If the provider refuses a step, it says which one; tell the engineer.
   2. `node --env-file=.env.vtest --env-file=.env.vtest-admin scripts/vercel-db-probe.mjs`
      - No line may say FAIL; send the output to the engineer (it holds no secret). It takes about three minutes.
      - It signs in as `rawasy_vt`; the administrator's settings are used only for its plain-text check (D-2: a
        throwaway account, dropped at once). Without them that line is a WARN.
      - On MariaDB Cloud two WARNs are expected: `server` (12.3, corrected by D-3) and `TLS (server view)` (the server
        sees the proxy, not TLS — given only when every transport check passed, otherwise it is a FAIL).
      - It creates and drops two tables named `rawasy_probe_<random>`.
   3. `node --env-file=.env.vtest scripts/db-migrate.mjs up`. An empty database needs no backup file. Add
      `--set-database-default` only if the probe warned about the database default.
   4. `node --env-file=.env.vtest scripts/media-import-release.mjs`. It registers the 143 release files; the 13
      held-back ones are registered as restricted.
   5. Delete `.env.vtest-admin`.

## 3. The remaining Vercel variables (from the same folder)

1. Run `npx vercel@65.15.0 login`, then `npx vercel@65.15.0 link --yes --scope rawasy-metal --project rawasy-vtest`.
   - The folder is not a Git repository, so nothing is connected.
   - Afterwards, the project still shows no Git repository (Settings → Git).
2. On macOS / Linux, each value goes from `.env.vtest` straight to Vercel, never on screen:

   ```
   v() { sed -n "s/^$1=//p" .env.vtest | tr -d '\r\n'; }
   for k in DB_HOST DB_PORT; do v $k | npx vercel@65.15.0 env add $k --environment preview --no-sensitive --yes --scope rawasy-metal; done
   for k in DB_PASSWORD AUTH_ENCRYPTION_KEY; do v $k | npx vercel@65.15.0 env add $k --environment preview --sensitive --yes --scope rawasy-metal; done
   ```

   Only if a CA file is used:
   `npx vercel@65.15.0 env add DB_SSL_CA --environment preview --no-sensitive --yes --scope rawasy-metal < <the CA file>`
   (the variable holds the PEM text).
   In PowerShell, read each value with `Select-String` and pipe it the same way. Or paste the two secrets in the
   dashboard (Settings → Environment Variables, Preview, **Sensitive**).
   After a new password (`--new-password`), replace it: the same pipe into
   `npx vercel@65.15.0 env add DB_PASSWORD --environment preview --sensitive --force --yes --scope rawasy-metal`.

## 3A. Network access for the deployment (the Owner's decision D-4: prepared, NOT authorized)

Vercel's functions reach the database from changing AWS addresses; the database admits only the addresses in its
firewall (today the Owner's computer). Vercel's fixed addresses (Static IPs) cost $100 per project per month and Secure
Compute is Enterprise-only, so the free way is to open the firewall to every address for the test, and only for the
test. **Do none of this without the Owner's written approval, given together with the deployment approval and a time
window.**

Before opening:
1. The checks of §2 passed (no FAIL), the Preview variables are verified (§3), and the deployment is approved (§4).
2. **The administrator account**: keep its password nowhere on the computer (`.env.vtest-admin` is deleted) and never
   in Vercel; the app never uses it. MariaDB Cloud's serverless tier offers no rotation in its dashboard, and an
   `ALTER USER` by the administrator is accepted but not applied (measured 27 November 2026), so it cannot be rotated
   there: keep the window short.
3. **The app account** stays as it is: rights on `rawasy_vtest` only, a 32-character random password, and the endpoint
   admits no plain-text sign-in (the probe's `plain text` line). The client refuses anything but verified TLS 1.2+.
4. Note the firewall's current entries (a screenshot), so that they can be put back exactly.

Open, test, close — in one sitting, at most two hours:
1. Add `0.0.0.0/0` to the firewall and note the time.
2. Deploy (§4) and run the smoke checks (§5).
3. **Remove `0.0.0.0/0` as soon as the checks are done**, and note the time. Leave only the entries noted before.
4. Prove it is closed: from the computer, `node --env-file=.env.vtest scripts/vercel-db-probe.mjs` still connects
   (the computer's address is still allowed); from the deployment, the admin's sign-in page now reports that the
   database is unavailable (Vercel's addresses are refused again).
5. Look at the dashboard's connection history for anything that was not the test.

Run the content import (§5) while nobody edits in the admin: it is one transaction, and over a slow link it holds the
Owner's account row for its whole length (33 minutes on 27 November 2026), so the Owner's sign-ins and saves meanwhile
fail with "the admin database is unavailable (ER_LOCK_WAIT_TIMEOUT)".

Stop at once and close the firewall if anything unexpected shows: connections nobody made, errors naming another
account, or a check that fails.

## 4. Deploy (only with the Owner's approval)

```
npx vercel@65.15.0 deploy --scope rawasy-metal
npx vercel@65.15.0 alias set <the deployment address it prints> rawasy-vtest-rawasy-metal.vercel.app --scope rawasy-metal
```

- `deploy` makes a preview deployment. Never add `--prod`.
- **A project's first deployment**: Vercel assigns it to Production whatever the target, and CLI 65 refuses a first
  Preview ("ask the user before deploying to Production"). With the Owner's approval only: first
  `npx vercel@65.15.0 deploy --prod --skip-domain --scope rawasy-metal` (unpromoted: no domain points at it; built with
  the empty Production environment, so no admin and no database), then the Preview above, then
  `npx vercel@65.15.0 remove <the staged deployment's address> --scope rawasy-metal --confirm-name <the same> --yes`.
  Done on 27 November 2026; the project keeps no Production deployment.
- If the alias is refused, choose another `*-rawasy-metal.vercel.app` name. Then set `ADMIN_BASE_URL` to it (and in
  `.env.vtest`), and deploy again: the admin accepts changes only from that address.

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
2. Close the database firewall if it was opened (§3A), then delete the database server.
3. Discard the test key, `.env.vtest` and the folder.
4. End the Pro trial, or downgrade.
