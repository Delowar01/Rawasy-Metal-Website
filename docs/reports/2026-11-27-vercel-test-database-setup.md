# Vercel test — database setup and Vercel configuration (2026-11-27)

> **Correction, the same day** (report `2026-11-27-vercel-test-db-compat.md`): section 3.1's "a sign-in without TLS
> never completes" and section 6's "the endpoint accepts TLS only" rested on a test that was confounded. That computer
> reaches the database through IPv6 / NAT64, its IPv4 path is not in the firewall, and the plain-text attempt timed out
> on that path, not on TLS (section 3.4). Tested properly — TCP connected first, then a sign-in without TLS — the
> endpoint answers "access denied" whether or not the password is right. A throwaway account with a correct password
> then settled it: admitted over TLS, refused over plain text. So the conclusion stands, now on sound evidence. The
> rest of this report is as it was written.

Branch `vercel-test` at the approved commit `b3d5fb6` · isolated copy `D:\Rawasy Metal Vercel Test\rawasy-vtest` ·
MariaDB Cloud service `rawasy-vtest` (serverless, AWS us-east-2, MariaDB 12.3.3) · Vercel team Rawasy Metal, project
`rawasy-vtest` (Pro trial until 11 December 2026). Runbook: `docs/VERCEL-TEST.md` §2–§3.

## 1. Summary and status

- **Stopped before migrations: the gate "if all checks pass" is not met.** Deployment: **NO-GO** until the Owner
  decides D-1 to D-4 (section 7). Nothing was deployed.
- Done: steps 1–4 and 9–11 completely; steps 5–7 as far as the service allows; step 8 not run; step 12 assessed.
- **Root cause:** MariaDB Cloud's serverless endpoint is a proxy that terminates TLS. The database server behind it
  sees every session — the administrator's included — as plain TCP from the provider's private network
  (`proxy_protocol_networks = 10.0.0.0/8`). Therefore:
  - `rawasy_vt`, created `REQUIRE SSL` as the runbook specifies, can never sign in (the proxy hangs about 60 s and
    closes the connection);
  - the probe's server-side TLS check can never pass on this service, although the internet hop is verified TLS 1.3.
- Two genuine MariaDB 12.3 vs 11.4 differences were found and measured: `innodb_snapshot_isolation = ON` (a locking
  read after another connection's commit fails with error 1020, which the app does not retry) and the connection
  collation (`utf8mb4_uca1400_ai_ci` instead of the requested `utf8mb4_unicode_520_ci`).
- Untouched: the original project `D:\Rawasy Metal`, `main`, production, DNS, Namecheap, the VPS, GitHub (no Git
  connection), the database firewall, billing (no paid resource). No password, key or env file content was shown.

## 2. What was done, by step

1. **Clone and verify.** `git clone --depth 1 --branch vercel-test`; HEAD `b3d5fb694f357e753b88d3f05a37a551c6e547da`
   = the approved commit; clean tree. The parent folders are not Git repositories.
2. **Isolated copy.** `DEPLOYED_COMMIT` written; `.git` removed; `git rev-parse --is-inside-work-tree` fails (128).
3. **Dependencies.** `npm ci`: 395 packages, exit 0 (deprecation warnings only). `next` 16.4.5, `zod` 4.6.6.
   `npm audit --omit=dev`: **0 vulnerabilities**.
4. **Local settings.** `.env.vtest` (the runbook's 9 lines + `AUTH_ENCRYPTION_KEY`, 32 random bytes, generated
   without being shown) and `.env.vtest-admin`; both readable by the Owner's Windows account only (ACL).
   - `DB_SSL_CA` = `D:/Rawasy Metal Vercel Test/Certificates/globalsignrootca.pem`: GTS Root R1 cross-signed by
     GlobalSign, plus GlobalSign Root CA; both valid to 28 January 2028.
   - The administrator password went from the Owner's clipboard into `.env.vtest-admin` by a helper that prints no
     value. Node's env-file parser read it back exactly. Then the clipboard was cleared and its Win+V history entry
     removed (clipboard history is on).
   - No `DB_*` variable is set in the terminal, the user scope or the machine scope.
5. **Connectivity and compatibility:** section 3.
6. **Set-up script** (approved, unchanged; `vercel-db-setup.mjs --write-password=.env.vtest`):
   - **Run 1:** database `rawasy_vtest` ready; `CREATE USER` refused with `ER_NOT_VALID_PASSWORD`. The server enforces
     `simple_password_check` (one non-alphanumeric character required). The script's base64url password has none
     about 36 % of the time. Nothing else was written.
   - **Run 2:** `rawasy_vt` created `REQUIRE SSL`, `DB_PASSWORD` written into `.env.vtest` (not shown), grants
     `SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES` on `rawasy_vtest.*` only. Its last
     step, signing in as `rawasy_vt`, failed with `PROTOCOL_CONNECTION_LOST` after about 60 s.
   - **Four further sign-in attempts:** the same each time.
   - **A wrong password** for `rawasy_vt` is refused in 1.5 s, so the service knows the user: the failure comes after
     authentication, at the REQUIRE SSL check behind the proxy.
7. **Probes:** the approved probe, run as the administrator for diagnosis, and extra 12.3 checks (section 3).
8. **Migrations and release media: not run** (section 4).
9. **Vercel CLI 65.15.0.**
   - Login: device flow, approved by the Owner in the browser, account `delowarhossain098216-6983`.
   - `link --yes --scope rawasy-metal --project rawasy-vtest` in the non-Git copy: linked, no Git repository connected.
   - The `.env.local` the link wrote held only `VERCEL_OIDC_TOKEN`; it was deleted (not needed, and never uploaded).
10. **Preview variables added**, each piped from `.env.vtest` into the CLI, never displayed:
    - `DB_HOST`, `DB_PORT`, `DB_SSL_CA` (the PEM text): config;
    - `AUTH_ENCRYPTION_KEY`, `DB_PASSWORD`: sensitive.
11. **Verification:** section 5.
12. **Network assessment:** section 6.

## 3. Database compatibility probe results

### 3.1 Transport (pre-check, dummy user, no credential)

- TLS 1.3 (`TLS_AES_256_GCM_SHA384`); `rejectUnauthorized`, `verifyIdentity`, minimum TLS 1.2 (the app's own
  `tlsOptions`).
- The chain verifies against `DB_SSL_CA`: leaf → WR1 → GTS Root R1 → GlobalSign Root CA. The certificate names
  `DB_HOST`; the leaf is valid to 10 January 2027.
- A sign-in without TLS never completes (it times out): the endpoint accepts only TLS.
- Server: `12.3.3-MariaDB-log`.

### 3.2 The approved probe (`scripts/vercel-db-probe.mjs`), run as the ADMINISTRATOR

This is a diagnostic run, not the official one: `rawasy_vt` cannot sign in, and the privileges line reflects the
administrator, not the app user. It created and dropped its two `rawasy_probe_*` tables; none are left.

```
WARN  server             MariaDB 12.3.3 (the app is built and tested on 11.4)
FAIL  TLS                the session reports no TLS
PASS  connection setup   UTC, strict sql_mode, REPEATABLE READ
PASS  collation          utf8mb4_unicode_520_ci available
PASS  database default   utf8mb4 / utf8mb4_unicode_520_ci
PASS  privileges         CREATE, ALTER, INDEX, REFERENCES (and DROP, below) on this database
PASS  text and JSON      Arabic and emoji round trip; JSON functions; prepared statements
PASS  CHECK constraints  enforced
PASS  foreign keys       enforced
PASS  row locks          FOR UPDATE holds LOCK IN SHARE MODE off another connection
PASS  REPEATABLE READ    a transaction keeps its snapshot
PASS  named locks        GET_LOCK is exclusive between connections (the migration lock)
PASS  limits             max_connections 1200, max_user_connections unlimited, wait_timeout 30 s, max_allowed_packet 32 MiB
```

The **TLS FAIL is a false negative of the architecture**: the probe reads `Ssl_version` on the server, which sees the
proxy's plain connection. The client hop is verified TLS 1.3 (3.1). It will read FAIL on this service whoever signs
in, so the runbook's rule "no line may say FAIL" can never be met here without decision D-2.

### 3.3 MariaDB 12.3.3 vs 11.4: what the probe does not check (measured as the administrator)

| Item | Here (12.3.3) | Effect on the app | Option |
|---|---|---|---|
| `innodb_snapshot_isolation` | **ON** (the default since 11.6.2; OFF on 11.4) | **Reproduced:** in a REPEATABLE READ transaction, a locking read of a row another connection changed and committed after the snapshot fails with `ER_CHECKREAD` (1020). `inTransaction` retries only deadlocks (1213), so an admin save can fail under concurrent edits. Rare in a one-person test. | `SESSION innodb_snapshot_isolation = OFF` is allowed and restores 11.4's behaviour (measured). One line in `CONNECTION_SETUP`; the variable exists since 11.4.2, so it is harmless on 11.4 too. |
| Connection collation | **`utf8mb4_uca1400_ai_ci`**, although mysql2 asks for 246 (`utf8mb4_unicode_520_ci`) | Tables and the database use `utf8mb4_unicode_520_ci` explicitly, so column comparisons are unchanged. Only expressions on bound values alone use the connection collation. The samples tested (`é`=`e`, `ß`=`ss`) give the same result in both. | `SET NAMES utf8mb4 COLLATE utf8mb4_unicode_520_ci` gives exactly the app's collation (measured). Optional. |
| `wait_timeout` / `interactive_timeout` | **30 s** | The pool's `idleTimeout` is also 30 s, so a connection idle for just under 30 s can be handed out as the server closes it: an occasional "connection lost". | `idleTimeout` below 30 s (code), or accept for the test. |
| Password policy | `simple_password_check`: 8+ characters, 1 digit, mixed case, 1 other character; strict validation ON | The set-up script's password fails about 36 % of runs (run 1 above). | Make the generator always include each character class (code), or re-run as done. |
| `REQUIRE SSL` | The server sees no TLS for any session (`have_ssl` YES, no server certificate in use, `require_secure_transport` OFF) | `rawasy_vt` cannot sign in. | D-1. |
| `explicit_defaults_for_timestamp` | OFF | None: no migration uses `TIMESTAMP` (the app uses `DATETIME(3)`). | — |
| `old_mode` | `UTF8_IS_UTF8MB3` | None: the app names `utf8mb4` everywhere. | — |
| Others | `transaction_isolation` REPEATABLE-READ, `sql_mode` strict, time zone UTC, `lower_case_table_names` 0, `innodb_strict_mode` ON, `max_statement_time` 0 | As on 11.4. | — |

### 3.4 This computer's network path (local only, not Vercel)

- **IPv4:** TCP to the endpoint was dropped 3 times out of 3. The computer's direct IPv4 address is not in the
  provider's allowlist.
- **IPv6 / NAT64:** connects in about 0.3 s, 3 times out of 3, from the allowlisted address.
- Node gives IPv6 only 250 ms before switching to IPv4, so local commands fail at random.
- Fix used: `NODE_OPTIONS=--network-family-autoselection-attempt-timeout=5000`. Alternative: also allowlist the direct
  IPv4 address.

## 4. Migration results

- **Not run.** The approved condition was "if all checks pass": `rawasy_vt` cannot sign in, and the probe has a FAIL.
- `rawasy_vtest` holds **0 tables**; no probe table is left.
- `media-import-release.mjs` was not run (it needs the migrated schema).
- The database (`utf8mb4` / `utf8mb4_unicode_520_ci`) and the user with its grants exist. `.env.vtest` holds the
  user's password.

## 5. Vercel configuration status

- **Project:** `rawasy-vtest` (`prj_WHim5nmieVKKuLibSbzhS2CZJ1TT`), team `rawasy-metal` (`team_BBP4KWVysP1eB0U7sHhGL3xx`),
  plan Pro (trial).
- **Git:** no repository linked; `gitProviderOptions.createDeployments` = disabled. `vercel.json` has
  `git.deploymentEnabled: false`.
- **Access:** Vercel Authentication on **all** deployments; no protection-bypass secret; no password protection; no
  trusted IPs.
- **Toolbar:** off (preview and production feedback both false).
- **Build:** Node 22.x, framework Next.js; no dashboard build overrides, so `vercel.json` applies: `npm ci`,
  `node scripts/vercel-withhold.mjs && npm run build`, region `cle1`, `X-Robots-Tag: noindex, nofollow`. The
  project's default function region is `iad1`; `vercel.json` sets `cle1` for each deployment.
- **Domains and deployments:** no domains, 0 deployments.
- **Preview variables (14; none in Production or Development):**
  - config: `ADMIN_BASE_URL`, `ADMIN_ENABLED`, `APP_ENV`, `AUTH_ENCRYPTION_KEY_VERSION`, `DB_HOST`, `DB_NAME`,
    `DB_POOL_LIMIT`, `DB_PORT`, `DB_SSL`, `DB_SSL_CA`, `DB_USER`, `TRUSTED_PROXY_HOPS`;
  - sensitive: `AUTH_ENCRYPTION_KEY`, `DB_PASSWORD`.
- **Values checked** by a pull into a temporary file, compared as match / differ only, then deleted:
  - every config value equals `.env.vtest` (`DB_SSL_CA` equals the CA file);
  - the sensitive values come back as placeholders (write-only);
  - the app's `readDbConfig` accepts the pulled values with `VERCEL=1`: TLS required, CA pinned, port 4008, pool 2.
- **Never set:** `CONTENT_SOURCE`, `RAWASY_DATA_DIR`, `MAIL_TRANSPORT`, `NEXT_PUBLIC_SITE_URL`.
- **Restricted-asset exclusion** (`.vercelignore` simulated with gitignore rules, plus Vercel's fixed exclusions):
  - 691 files would upload: `src` 548, `public` 135 (`public/media` 130 = 143 − 13), the 7 config files, and
    `scripts/vercel-withhold.mjs` only.
  - None of the 13 held-back files (`vercel-withhold.mjs --list` = the 13 entries of `.vercelignore`); the build step
    also deletes any it finds and fails if one remains.
  - No `.env*`, key or certificate, docs, tests, migrations, `.vercel` or `DEPLOYED_COMMIT`.

## 6. Vercel to MariaDB network access (step 12)

Vercel Functions reach the internet from changing AWS addresses, and the database admits only allowlisted addresses
(today the Owner's computer). Without a change, the deployed admin cannot reach the database. The static public pages
need no database.

| Option | Cost | Assessment |
|---|---|---|
| A. Allow all addresses (`0.0.0.0/0`) in the MariaDB Cloud firewall for the test window only | free | Needs the Owner's separate approval. What protects it: the endpoint accepts TLS only (3.1); the app requires verified TLS with the host name checked (C3); a 192-bit random password; a user with rights on `rawasy_vtest` only; test data only; the firewall closed again after the test. |
| B. Vercel Static IPs | $100 per project per month, from $0.15 per GB (`vercel pricing`, Pro) | Paid: excluded. |
| C. Vercel Secure Compute | Enterprise only | Not available. |
| D. Allowlist AWS us-east-2's published address ranges | free | Hundreds of ranges, not guaranteed by Vercel, nearly as open as A: not recommended. |

Recommendation: **A, time-boxed**, opened just before the approved deployment and closed at teardown.

## 7. Items needing the Owner's decision

- **D-1 (needed): `ALTER USER rawasy_vt REQUIRE NONE`.** `REQUIRE SSL` cannot work behind this provider's
  TLS-terminating proxy. The internet hop stays TLS-only: the endpoint refuses plain text, and the app refuses an
  unverified connection. The proxy-to-server hop is the provider's private network for every account, the
  administrator's included; `REQUIRE SSL` could not protect it anyway. The alternative is a provider or tier with
  end-to-end TLS, which is probably paid.
- **D-2 (needed): record the probe's TLS line as a known false negative** on this service, with 3.1 as the evidence,
  or approve a probe change that recognises the proxy. Otherwise the migration gate can never open here.
- **D-3 (recommended before deployment): `innodb_snapshot_isolation = OFF` per connection**, optionally with
  `SET NAMES … utf8mb4_unicode_520_ci`. Both go in `CONNECTION_SETUP`, on `vercel-test` only. This is a commit after
  `b3d5fb6`, so a new approved commit and a fresh copy. Alternative without code: set the variable in the provider's
  dashboard if this serverless tier allows server parameters. Or accept the error-1020 risk for a one-person test.
- **D-4 (needed for the admin on Vercel): option A of section 6.**
- Then, as the runbook says: **the deployment approval** (§4).

## 8. Known limitations and risks

- A sign-in refused behind the proxy takes about 60 s to fail, not a fast error.
- The set-up script's password fails this server's policy about 36 % of the time (D-3 could carry the fix).
- The pool's `idleTimeout` (30 s) equals the server's `wait_timeout` (30 s).
- `.env.vtest-admin` is **kept** (owner-only ACL): D-1's `ALTER USER` needs the administrator. It is deleted right
  after, or now if the Owner prefers to copy the password again later.
- The Vercel CLI stays signed in on this computer until teardown. Vercel recommends turning on two-factor
  authentication for the account.

## 9. How to resume (after D-1 and D-2)

1. As the administrator (a small script over the same verified TLS): `ALTER USER 'rawasy_vt'@'%' REQUIRE NONE`; then
   delete `.env.vtest-admin`.
2. `node --env-file=.env.vtest scripts/vercel-db-probe.mjs` as `rawasy_vt`. Expected: the TLS line (D-2) and the
   server WARN only.
3. `node --env-file=.env.vtest scripts/db-migrate.mjs up`. No backup file is needed: the database is empty. Its
   default is already `utf8mb4_unicode_520_ci`, so `--set-database-default` is not needed.
4. `node --env-file=.env.vtest scripts/media-import-release.mjs`. Expected: 143 registered, the 13 held back as
   restricted.
5. Local commands use `NODE_OPTIONS=--network-family-autoselection-attempt-timeout=5000` (3.4).
6. D-4 just before deploying; then the runbook's §4, only with the deployment approval.

## 10. Next steps

The Owner answers D-1 to D-4. The engineer then runs section 9's steps 1–5 and reports the official probe and
migration output. The deployment waits for its own approval. This report is saved in the deployment copy, which is not
a Git repository; it was not committed, because a commit to `vercel-test` would move the branch past the approved
`b3d5fb6`.
