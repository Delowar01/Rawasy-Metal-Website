# Vercel test — database compatibility correction (D-1 to D-4) (2026-11-27)

The Owner's "VERCEL DATABASE COMPATIBILITY CORRECTION" brief, on the `vercel-test` branch; follows
`2026-11-27-vercel-test-database-setup.md`. Free MariaDB Cloud serverless service `rawasy-vtest` (AWS us-east-2,
MariaDB 12.3.3); Vercel project `rawasy-vtest` (team Rawasy Metal, Pro trial until 11 December 2026).

## 1. Summary and status

- **D-1, D-2 and D-3 are built, verified on the real service and pushed.**
  - **Branch:** `vercel-test` = `bab2217` (code) plus this report's docs-only commit.
  - **Rollback:** `preserve/pre-vercel-test-db-compat` = `b3d5fb6`.
  - **Deployment copy:** `D:\Rawasy Metal Vercel Test\rawasy-vtest` at `bab2217` (byte-exact, no Git metadata).
- **The official probe passes**, run as `rawasy_vt`: 20 PASS, 2 WARN (both expected), 0 FAIL.
- **Migrations and media are applied.** All 13 migrations ran (483 statements, 88 tables), and the 143 release media
  items are registered; the 13 held-back items are restricted and never deliverable.
- **The administrator credential file is deleted.**
- **D-4 is prepared, not authorized** (runbook §3A). The database firewall still admits only the Owner's computer.
- **Deployment: NO-GO until D-4 is authorized.** Without it, the deployed admin cannot reach the database. With D-4
  and the deployment approval: GO for a preview deployment (section 8).
- **Correction to the earlier report:** its "the endpoint accepts TLS only" rested on a confounded test. Re-tested
  properly here: the endpoint does refuse plain text, proven with a correct password (section 3.2).
- **Not run:** the 593-test integration suite (and the admin browser suite). The permission system refused to start
  local MariaDB servers (section 4).
- **Untouched:** `D:\Rawasy Metal`, `main` (`474f61f`), production, Namecheap, the VPS, DNS, GitHub ↔ Vercel (no
  Git connection), the provider's SSL settings, the database firewall, billing.

## 2. What was done (the brief's execution steps)

1. **Corrections (D-3), in a separate Git workspace** (`D:\Rawasy Metal Vercel Test\rawasy-vtest-git`). The rollback
   checkpoint was pushed before any commit. Commits after `b3d5fb6`:
   - `c57af87` — every connection sets the tables' collation and turns snapshot isolation off; pool idle timeout
     15 s (`src/server/db/pool.ts`):
     - `SET NAMES utf8mb4 COLLATE utf8mb4_unicode_520_ci` goes in the same statement as UTC, strict `sql_mode` and
       REPEATABLE READ;
     - `innodb_snapshot_isolation = OFF` sits inside `/*M!110402 … */`, so servers before 11.4.2 (which lack the
       variable) skip it;
     - `POOL_IDLE_TIMEOUT_MS = 15000`.
   - `be56a01` — the set-up script (`scripts/vercel-db-setup.mjs`, `scripts/vercel-db-lib.mjs`):
     - the password is built to meet the server's own `simple_password_check` settings and checked before use;
     - `--tls-ends-at-proxy` (D-1) is gated, and the final sign-in retries while the proxy takes the new password up.
   - `76e20ce` — the probe: D-2's transport checks, least privilege, D-3's checks, concurrency and reconnects.
   - `5b8ed48` — unit tests for D-1 to D-3.
   - `f634418` — the runbook (`docs/VERCEL-TEST.md`), and the earlier report with its correction.
   - `189ebcd` and `bab2217` — two probe defects that the first official runs exposed:
     - on a slow link, its long-lived connection idled past `wait_timeout` and was closed;
     - its clean-up then also failed and left 6 `rawasy_probe_*` tables, which made the first migration ask for a
       backup. Fixed: fresh connections for the later checks and the clean-up, the failing step named, and a FAIL if
       a table is left. The 6 tables were dropped by hand after checking that nothing else was in the database.
2. **The official probe as `rawasy_vt`**, from the deployment copy at `bab2217`: section 3.1.
3. **The account's rights and TLS:** section 3.1 (least privilege; the transport lines).
   - The administrator's view: `GRANT USAGE … ` (no REQUIRE SSL) plus exactly
     `SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, REFERENCES, INDEX, ALTER ON rawasy_vtest.*`.
   - No throwaway account is left.
4. **The 13 migrations:** section 5.
5. **The release media:** section 5.
6. **The 13 restricted assets:** section 5. Also, `.vercelignore` would upload none of them.
7. **The administrator credential:** `.env.vtest-admin` deleted after the last step that needed it. No copy is left in
   the test folder or the session scratchpad.
8. **The Vercel Preview variables:** section 6.
9. **Regression and security tests:** section 4.
10. **The deployment copy:** re-made from the pushed commit with `git -c core.autocrlf=false clone`, `.git` removed
    (`git rev-parse --is-inside-work-tree` fails). `.env.vtest` and `.vercel/` were moved in (owner-only ACL kept).
    `npm ci`: 395 packages; `npm audit --omit=dev`: 0. `DEPLOYED_COMMIT` = `bab2217e7aa3899d4eaa6e766880813cb5ab1fc1`.

**D-1, applied** by the new set-up script (`--tls-ends-at-proxy --new-password`). Before any change:
- the server saw the administrator's verified TLS connection as plain;
- a throwaway account with no rights signed in over TLS and was refused over plain text, then was dropped.

Then `rawasy_vt` was altered: a new 32-character password meeting the server's policy, REQUIRE NONE, and the same grants.
- The script's own final sign-in was refused at first, because the proxy still had the old password.
- A sign-in a little later succeeded. The committed script now retries this for up to about 90 s; that retry path has
  not been exercised against the server.
- `DB_PASSWORD` on Vercel was replaced from `.env.vtest` (sensitive, Preview, one entry).

## 3. Final compatibility results

### 3.1 The official probe (`scripts/vercel-db-probe.mjs` at `bab2217`, as `rawasy_vt`)

```
WARN  server                  MariaDB 12.3.3 (the app is built and tested on 11.4; D-3 corrects the differences checked below)
PASS  TLS (app connection)    TLSv1.3 TLS_AES_256_GCM_SHA384; chain verified; certificate names DB_HOST; anchored in DB_SSL_CA; chain DB_HOST < WR1 < GTS Root R1 < GlobalSign Root CA
PASS  other authority         trusting only "ISRG Root X1": refused before authentication, the chain is not trusted ("unable to get local issuer certificate")
PASS  other host name         as "rawasy-wrong-host.invalid": the server presented its certificate and the client refused it before authentication, the certificate does not carry that name (ERR_TLS_CERT_ALTNAME_INVALID)
PASS  no-TLS server           a server offering no TLS: HANDSHAKE_NO_SSL_SUPPORT, 0 bytes sent; one offering TLS (control): first packet the TLS request, then a TLS handshake record
PASS  plain text              a throwaway account (no rights) signed in over verified TLS in 1008 ms and was refused over plain text in 539 ms (ER_ACCESS_DENIED_ERROR 1045); dropped
WARN  TLS (server view)       the server sees the provider's proxy (PROXY protocol from 10.0.0.0/8), not TLS: TLS ends at that proxy and the last hop is the provider's private network; the internet hop is the verified TLS above
PASS  least privilege         ALTER, CREATE, DELETE, DROP, INDEX, INSERT, REFERENCES, SELECT, UPDATE on DB_NAME only; refused CREATE DATABASE (1044), the system tables and every other database; the account leaves TLS to the endpoint and the client (D-1)
PASS  connection setup        time zone +00:00, strict sql_mode, REPEATABLE-READ, utf8mb4_unicode_520_ci, snapshot isolation off
PASS  collation               utf8mb4_unicode_520_ci available
PASS  database default        utf8mb4 / utf8mb4_unicode_520_ci
PASS  privileges              CREATE, ALTER, INDEX, REFERENCES (and DROP, below) on this database
PASS  text and JSON           Arabic and emoji round trip; JSON functions; prepared statements
PASS  CHECK constraints       enforced
PASS  foreign keys            enforced
PASS  row locks               FOR UPDATE holds LOCK IN SHARE MODE off another connection
PASS  REPEATABLE READ         a transaction keeps its snapshot
PASS  snapshot conflicts      a locking read after another connection's commit returns the latest row; with snapshot isolation on (12.x's default) the same read fails with ER_CHECKREAD (1020)
PASS  named locks             GET_LOCK is exclusive between connections (the migration lock)
PASS  concurrent transactions 12 read-then-lock transactions through two app pools all committed (7679 ms)
PASS  reconnects              a pooled connection the server ended was dropped and replaced; a transaction whose connection the server ended failed (closed) and the next one ran; the pool closed its idle connections after 15 s (none left) while a connection idle 17.5 s stayed open, below the server's wait_timeout 30 s; a new one opened
PASS  limits                  max_connections 1200, max_user_connections unlimited, wait_timeout 30 s, max_allowed_packet 32 MiB

No check failed (read any WARN above).
```

The `TLS (server view)` WARN is not a suppressed failure: the probe gives it only when every transport check above
passed and the server names its proxy network; otherwise it is a FAIL (pinned by a unit test).

### 3.2 What the service turned out to be (measured)

- **TLS ends at a MariaDB MaxScale proxy** (the provider's `*_maxscale_*` accounts; `proxy_protocol_networks =
  10.0.0.0/8`). The server sees every session as plain, the administrator's too, so `REQUIRE SSL` can never sign in.
- **The endpoint admits no plain-text sign-in**, but it answers one with "access denied" whatever the password, so a
  wrong-password test cannot decide it. A throwaway account with a correct password settled it: admitted over TLS,
  refused over plain text. Run four times (the diagnosis, the D-1 gate, two probe runs), with the same result each
  time; every throwaway account dropped, 0 left.
- **MariaDB 12.3 against 11.4:**
  - `innodb_snapshot_isolation` defaults ON: error 1020 reproduced, and session OFF is allowed.
  - The connection collation came up `utf8mb4_uca1400_ai_ci`, because the proxy drops the handshake's collation.
    `SET NAMES` fixes it.
  - `wait_timeout` is 30 s, and a connection used every 10 or 25 s stays open (watched for 8 minutes).
  - `simple_password_check`: 8+ characters, a digit, both cases and one other character.
  - `explicit_defaults_for_timestamp` OFF and `old_mode` `UTF8_IS_UTF8MB3`: no effect on this app.
- **Behind the proxy:**
  - `KILL CONNECTION` is answered but ends nothing (the app never uses it).
  - `SHOW DATABASES` needs a privilege (1227).
  - A changed password is taken up after a short while.
- **The Owner's computer** reaches the service over IPv6 / NAT64 from the allowed address; its direct IPv4 address is
  not in the firewall. Local commands use `NODE_OPTIONS=--network-family-autoselection-attempt-timeout=5000` (runbook §1).
- **Git for Windows (`core.autocrlf=true`)** checks text files out with CRLF line endings. The migration runner
  hashes each SQL file, so migrations applied from such a copy would record other hashes than any LF checkout.
  The copy was therefore made with `core.autocrlf=false`, and the migrations were applied from LF files (`status`:
  no problems).

## 4. QA run and results

| Check | Result |
|---|---|
| Unit tests, `npm run test:unit` on the final code | **450 / 457**. The 7 failures (the archive's members; A9 F-1; the sharp module graph; storage keys; files written once; `RAWASY_DATA_DIR`) also fail on `b3d5fb6` on this computer (443 / 450): Windows-environment tests (POSIX paths, hard links, `tar`), not this change. The 7 new tests pass. |
| `tests/unit/vercel-test.test.ts` | 22 / 22 (on an LF checkout; its `.vercelignore` test fails on a CRLF checkout, `b3d5fb6` too) |
| `npm run lint`, `npm run typecheck` | 0 errors |
| `npm run db:check` | 13 migration files OK; the seed migrations match the registries |
| `npm run build` (static release, no database) | exit 0 |
| `npm audit --omit=dev` (deployment copy) | 0 vulnerabilities |
| The probe against MariaDB Cloud (official run above, plus 3 passing runs from the workspace) | 0 FAIL |
| Upload simulation (`.vercelignore` with gitignore rules) | 691 files; `scripts/vercel-withhold.mjs` the only script; none of the 13 held-back files; no `.env*`, key, certificate, docs, tests, migrations or `.vercel` |
| **Integration suite (593) and admin browser suite** | **NOT RUN.** The permission system refused to start the downloaded MariaDB servers (official Windows packages 12.3.3 and 11.4.13, SHA-256 checked, in `D:\Rawasy Metal Vercel Test\local-mariadb`). Not worked around. |

## 5. Migration and media results

**Migrations** (`scripts/db-migrate.mjs up`, as `rawasy_vt`, 148 s):

- "no backup needed (the database has no table yet)".
- 13 applied, 0 already applied. Statements per file: `0000_access_control` 49, `0001_seed_access_control` 4,
  `0002_core_cms` 183, `0003_seed_core_cms` 3, `0004_media_library` 74, `0005_page_builder` 29, `0006_site_controls` 63,
  `0007_seed_site_controls` 4, `0008_forms_enquiries` 51, `0009_seed_forms_enquiries` 1, `0010_publishing` 17,
  `0011_seed_publishing` 1, `0012_menu_positions` 4.
- `status` afterwards: `utf8mb4 / utf8mb4_unicode_520_ci`, 88 tables, applied 13, pending 0, no problems.

**Release media** (`scripts/media-import-release.mjs`):

- The dry run would register 143.
- The import registered 143 items (716 s).
- A repeat run registered 0, with 143 unchanged.
- Result: 108 approved (108 `public_media` rows), 22 pending review, 13 restricted. No `public_media` row exists for an
  item that is not approved, public, untrashed and unflagged.

**The 13 held-back items** are each `restricted`, flagged, and have **0** `public_media` rows:

| Items | Flags |
|---|---|
| `projects/billboard-structure-1`, `projects/stainless-landmark-1`, `projects/wheat-monument-1` | `ai_watermark` |
| `projects/canopy-tree-1`, `projects/lattice-cubes-1`, `projects/seed-sculpture-1` | `authorship_unconfirmed` |
| `projects/laser-cut-bench-1`, `projects/litter-bins-1/2/3`, `services/engraving-rotary`, `services/engraving-wood` | `product_render` |
| `services/engraving-nameplates` | `contains_identifiers`, `rights_pending`, `third_party_branding` |

`.vercelignore` uploads none of them, and the build step removes any it finds.

## 6. Vercel configuration status

- **Project settings, unchanged:**
  - `rawasy-vtest` (`prj_WHim5nmieVKKuLibSbzhS2CZJ1TT`), team `rawasy-metal`;
  - no Git repository, Git deployments disabled;
  - Vercel Authentication on all deployments, no bypass secret, toolbar off;
  - Node 22.x; `vercel.json`'s build (withhold step, region `cle1`, `noindex`);
  - no domains, **0 deployments**.
- **Preview variables:** 14, none outside Preview, none branch-scoped. `DB_PASSWORD` and `AUTH_ENCRYPTION_KEY` are
  sensitive; a pull returns placeholders only.
- **Value checks:**
  - every readable value equals `.env.vtest` (`DB_SSL_CA` equals the CA file);
  - the app's own config reader accepts the pulled values with `VERCEL=1` (TLS required, CA pinned, port 4008, pool 2);
  - `CONTENT_SOURCE`, `RAWASY_DATA_DIR`, `MAIL_TRANSPORT` and `NEXT_PUBLIC_SITE_URL` are not set.
- **`DB_PASSWORD`** was replaced after D-1's password change. It is write-only, so its value cannot be compared; it
  was piped from `.env.vtest` right after the change, and the account has not changed since.

## 7. Remaining network-access requirements (D-4, not authorized)

- Vercel's functions reach the database from changing AWS addresses, and today the firewall admits only the Owner's
  computer. **Without D-4, the deployed admin cannot reach the database.** The static public pages need no database.
- **Options:** Vercel Static IPs cost $100 per project per month (excluded: no paid services), and Secure Compute is
  Enterprise only. That leaves opening the firewall to `0.0.0.0/0` for the test window only.
- **Procedure:** prepared in `docs/VERCEL-TEST.md` §3A.
  - **Preconditions:** written approval with a time window (at most two hours), given with the deployment approval.
  - **Before opening:** rotate the administrator's password in the dashboard and keep it off the computer and Vercel;
    the app account stays as it is; screenshot the current entries.
  - **Then:** open, deploy, smoke-test, and close at once.
  - **Prove it is closed:** the computer still connects, and the deployment's admin reports the database unavailable.
  - **Afterwards:** rotate the administrator's password again and review the connection history.
  - **Stop and close at once** on anything unexpected.
- **What protects the database while it is open** (all measured):
  - the endpoint admits no plain-text sign-in;
  - the client refuses anything but verified TLS 1.2+ to `DB_HOST`;
  - the app account has a 32-character random password, rights on `rawasy_vtest` only and no system access;
  - the data is test data only.

## 8. Deployment GO / NO-GO

**NO-GO today, on one blocker: D-4.** The database, the migrations, the media and the Vercel configuration are ready.

**GO for a preview deployment** (runbook §4, never `--prod`) as soon as the Owner gives:
1. D-4, with a time window; and
2. the deployment approval.

Recommended before deploying: the integration suite on MariaDB 12.3.3 and 11.4.13. It needs the Owner's permission
to start the local servers from the verified packages already downloaded.

## 9. Items needing the Owner's confirmation

1. **D-4:** the time-boxed firewall opening (§3A), with the deployment approval.
2. **Local test servers:** permission to run the official MariaDB 12.3.3 and 11.4.13 packages, bound to 127.0.0.1
   with random throwaway passwords, for the 593 integration tests. Or accept the deployment without that run.
3. **The administrator password:** rotate it in MariaDB Cloud's dashboard. It passed through the clipboard once (the
   clipboard and its Win+V entry were cleared), and §3A asks for a rotation anyway.
4. **Optional:** a `.gitattributes` (`* text=auto eol=lf`) on `vercel-test`, so that no Windows clone can apply
   migrations from CRLF files. Not done: outside D-3's list.
5. **Optional:** two-factor authentication for the Vercel account (the CLI's advice).

## 10. Known limitations

- **D-1 rests on the provider:** the app account's TLS requirement now depends on the endpoint refusing plain text.
  If the provider ever changed that, the probe's `plain text` line would FAIL.
- **One query can fail when the server ends its connection:** `inTransaction` retries deadlocks only, so the request
  fails once and the next succeeds (proven). An instance frozen for more than 30 s may meet one such stale
  connection on its first request.
- **The probe takes 1.5 to 3 minutes,** and it needs the administrator for its decisive plain-text check (a WARN
  without it).
- **The set-up's sign-in retry was added after the live D-1 run.** Its first, non-retrying version proved the rest;
  the retry has not been run against the server.

## 11. How to run

`docs/VERCEL-TEST.md`:
- §2 (copy, settings, set-up with `--tls-ends-at-proxy`, probe, migrations, media);
- §3 (Vercel variables);
- §3A (network access, once authorized);
- §4 (deploy, with approval);
- §5 (smoke checks);
- §6 (teardown).

## 12. Next steps

1. The Owner decides D-4 and the deployment, and optionally allows the local integration run.
2. With both approvals: the §3A procedure and the §4 deployment from `D:\Rawasy Metal Vercel Test\rawasy-vtest`
   (`bab2217`).
3. Then the §5 smoke checks, and the Owner's bootstrap.
