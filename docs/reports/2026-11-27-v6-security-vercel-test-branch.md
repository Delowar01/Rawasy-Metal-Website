# V6 security correction and the `vercel-test` branch (2026-11-27)

**Brief:** "RAWASY METAL WEBSITE — VERCEL TEST PREPARATION AUTHORIZATION". The Owner's decisions were:
- **V1:** static public website + Admin / CMS.
- **V2:** Vercel Pro trial, subject to eligibility and billing terms.
- **V3:** uploads off.
- **V4:** import the approved website content.
- **V5:** the MariaDB Cloud free tier if it meets every requirement; no paid database without approval.
- **V6:** the Next.js security correction, after independent verification.
- **Branch:** approval to create and push `vercel-test`.

**Follow-up from you:**
- the Pro trial is active: team **Rawasy Metal**, until **11 December 2026**, $20 credit;
- the project is to be named `rawasy-vtest`;
- proceed with preparation; prefer a free, compatible MariaDB; minimize your manual work;
- no GitHub connection to Vercel, no paid services, stay within the trial credit, leave existing projects alone;
- complete verification and stop at the deployment approval gate.

**Not done, and not authorized:**
- a deployment of any kind;
- DNS, Namecheap or the VPS;
- a merge into `main`;
- an external notification;
- a subscription or a paid resource;
- any database other than local disposable ones.

**Done in Vercel, as you asked:** the `rawasy-vtest` project in the Rawasy Metal team, with its non-secret settings
(item 7). It is free in the trial, and nothing is deployed.

**This is not an A9 acceptance:** database-backed public publishing and uploads are excluded from the Vercel test.

## Summary and status

| | |
|---|---|
| Security-qualified commit | **`414a856`** on `claude/new-session-5eijs6`: Next.js 16.4.1 → **16.4.5** |
| Rollback checkpoint | GitHub branch `preserve/pre-next-16.4.5` at `8f2fc24` (16.4.1) |
| `vercel-test` | **`b3d5fb6`**, made from `414a856`, pushed, never to be merged |
| Production audit | `npm audit --omit=dev`: **0** (was 1 moderate, 7 advisories) |
| Regression of `414a856` | every suite passes. Unit 435, integration 598, admin 176, database-mode E2E 12 / 12. Public E2E 611 / 612 on the static release and 600 + 11 skipped + 1 on the database release: the one failure comes from the environment and fails the same way on 16.4.1 |
| Public website vs 16.4.1 | **unchanged**: 690 / 690 prerendered files, CSS 9 / 9, HTTP 224 / 224, visible HTML 108 / 108, optimized images 1,484 / 1,484, pixels 624 / 624. Only Next.js's own bootstrap JavaScript differs |
| `vercel-test` verification | **passes.** Admin 176 / 176 over verified TLS; Vercel's own builder on the exact upload; `sharp` runs from the admin functions; 0 held-back files; noindex on every path; database builds refused; Namecheap output unchanged |
| Database | **MariaDB Cloud serverless free tier, conditional**: its documentation leaves version, CA, privileges, proxy behaviour and connection limits unstated, so it is accepted only if the probe passes on the real database. Fallback: AWS RDS for MariaDB, paid, which needs your approval |
| Vercel project | **`rawasy-vtest` created** in Rawasy Metal (item 7). No Git connection, Vercel Authentication on all deployments, toolbar off, Node.js 22.x, 9 non-secret preview variables. Nothing deployed |
| Deployment | **NO-GO today**, waiting on the database (item 7). Then GO for one protected preview deployment, with your explicit approval |

## 1. V6: the Next.js patch, verified independently

**Correction to the feasibility report:** it named 16.4.6, which was npm's suggested fix. The **minimum patched version
is 16.4.5.**

Sources:
- npm's advisory service (the bulk endpoint `npm audit` uses):
  - 16.4.1 and 16.4.4: 7 moderate advisories, each for "<= 16.4.4";
  - 16.4.5 and 16.4.6: none.
- The seven GitHub advisories.
- The release pages from 16.4.2 to 16.4.6.

| Advisory | What it is about | Patched in | Applies to this site? |
|---|---|---|---|
| GHSA-mfr8-8qww-v76h | root params leak through `'use cache'` called via `unstable_cache()` | 16.4.5 | no: neither is used |
| GHSA-vc7v-qv4w-wrv8 | nested `'use cache'` leaks across root params (Cache Components) | 16.4.5 | no: Cache Components off |
| GHSA-7qx7-33qx-rqx2 | the image optimizer can be made to process an SVG | 16.4.5 (15.5.29) | not reachable as configured: the optimizer takes only the listed release folders, and the three SVGs sit in `public/brand`. Patched anyway |
| GHSA-f3mh-rxg3-f5g2 | HttpOnly cookies exposed through an internal header on Edge-runtime routes | 16.4.5 (15.5.29) | no: no Edge route; the proxy runs on Node.js |
| GHSA-pc58-hwjq-p385 | self-hosted apps forwarding fetched responses behind an HTTP/1.1 proxy | 16.4.5 (15.5.29) | no route returns a fetched response |
| GHSA-rhh4-g77r-r9qj | `'use cache'` with binary arguments | 16.4.5 | no |
| GHSA-vvgp-ww4w-46vf | fallback shells poisoned (Cache Components, `next start`) | 16.4.5 | no: Cache Components off |

**Why 16.4.5, not 16.4.6:**
- The 16.4.5 release page lists exactly these seven fixes, and nothing else.
- The 16.4.6 page reads "This release is backporting bug fixes". It has three items:
  - Tailwind pinned in `create-next-app`;
  - Turbopack development fixes;
  - "Automatically compress route handler responses if not already compressed", a behaviour change to this site's
    route handlers (`/sitemap.xml`, `/media/u/**`, the admin's files).
- It carries no security fix.

This follows the A5 precedent: the minimum patched version, nothing else upgraded.

**Earlier patch releases (16.4.2–16.4.4)** list no advisories. 16.4.5 includes their changes. Two of them touch areas
this site uses:
- 16.4.3: "Don't load the app-page runtime in proxy.ts";
- 16.4.4: the PPR resume and its CSP nonce. PPR is not used here.

The regression below covers them.

## 2. The security correction

- **Rollback checkpoint:** GitHub branch `preserve/pre-next-16.4.5` at `8f2fc24`, pushed before the change.
- **Commit `414a856`:** `next` 16.4.1 → 16.4.5 (`npm install --save-exact`, Node 22.22.2).
- **Lockfile:** exactly `next`, `@next/env` and the eight `@next/swc-*` packages changed.
  - `next` 16.4.5's own dependencies are the same versions as 16.4.1's (postcss 8.5.23, @swc/helpers 0.5.23, …).
  - `eslint-config-next` stays 16.3.6; `sharp`, `zod` and everything else are unchanged.
- **Audits:**
  - `npm audit --omit=dev`: **0**;
  - with dev dependencies: 11 moderate, all dev-only:
    - `drizzle-kit`'s `esbuild` chain (4 entries), accepted since A2;
    - `typescript-eslint`'s `minimatch` (7 entries), reported since A6.

    Neither is in the served app; `next` no longer appears.
- **The build:** no warning. Next.js's automated-agent upgrade notice no longer appears, because 16.4.5 has no advisory.

## 3. Regression and public parity of `414a856`

A fresh clone from GitHub, Node 22.22.2. Every suite was run once, on its first run.

| Check | Result |
|---|---|
| Clone, install | `git clone` from GitHub at `414a856`, `npm ci`; Next.js 16.4.5 installed, the glibc SWC binary present |
| Audits | `npm audit --omit=dev` **0**; all: 11 moderate, dev-only |
| Lint, typecheck, `db:check` | pass (13 migration files; the seeds match the registries) |
| Unit | **435 / 435** |
| Integration | **598 / 598** |
| Static build / database build | both pass, no warning; the database build left 0 route-cache files |
| Release baseline check, packaging | pass; the static and database archives pass every check (13 held back) |
| Content import (fresh local database) | 113 units, then a repeat that changed nothing |
| Database-mode publishing E2E | **12 / 12**, the three F-1 tests included |
| Admin E2E | **176 / 176** (30.3 min) |
| Static vs database release (same build) | the A9 pattern exactly, the same as on 16.4.1: visible HTML 105 identical plus the 3 known 404 metadata placements; HTTP: `Cache-Control` as designed, the same 5 error bodies |
| Public E2E, static release | **611 / 612**: one environment failure, the same on 16.4.1 (see the note below the table) |
| Public E2E, database release | **600 passed, 11 skipped, 1 failed**: the same failure. The 11 skipped are the fallback-404 checks, which skip against an outside server; run from the build's folder they pass 11 / 11 |

**The one public failure is the test environment, not the upgrade.** `site.spec.ts`, "no page loads anything of the
previous design, and nothing is prefetched", requires that no Google font is requested:
- **Why it failed:** google.com is reachable from this session now; it was blocked in every earlier session. So the
  Contact page's Google Maps frame loaded, and that frame asked Google for its own fonts.
- **Measured on both builds, the same:** 5 requests, all from the frame `https://www.google.com/maps/embed`, none from
  the website's own page.
- **With google.com blocked**, as in earlier sessions: no request.
- **On the 16.4.1 release** the test fails the same way.

The test is unchanged. It could be made to count only the page's own frame, which would be a test change for you to decide.

**Public parity against the 16.4.1 release** (`g/static-next`: the clean build of the same code at `2813ccc`, whose code
equals `8f2fc24`'s):

| Layer | Result |
|---|---|
| Prerendered public files (`server/app/{en,ar}/**`, the 404s, robots, sitemap): HTML, page data, metadata | **690 / 690 identical** once the build id, chunk names and font file names are normalised |
| Stylesheets | **9 / 9 identical**; the font file names are normalised |
| Font and media files (`static/media`) | **43 / 43 byte-identical**; 27 renamed |
| Browser JavaScript, module by module | **237 / 240 modules identical** once re-minified by one mangler (local names in scope order). A one-token negative control is caught |
| HTTP answers (102 documents, 102 page-data requests, 20 others) | **224 / 224 identical** (status, type, robots, location, cache, body) |
| Visible HTML (102 sitemap pages + 6 error addresses) | **108 / 108 identical** |
| Optimized images (`/_next/image`, every variant the pages offer) | **1,484 / 1,484 identical** (status, type and bytes, fetched with a browser's image `Accept` header) |
| Resting pixels (every sitemap page and both 404s × 1440 / 834 / 390 × light / dark) | **624 / 624 identical**, all on the first capture (104 addresses × 3 widths × 2 themes, reduced motion) |

**The 27 renamed font files** have the same bytes: 16.4.5 changed only the first part of their names (`0b1dc8ddaa74ba49-s.0e__wj8580tc5.woff2` → `12d4e8c1f08b4a66-s.0e__wj8580tc5.woff2`).

**The JavaScript that differs is Next.js's own bootstrap only:**
- three modules changed and one was removed: `app-bootstrap`, `app-index`'s `hydrate`, `app-next-turbopack`, and the
  removed `asset-prefix`;
- the cause: 16.4.5 reads the asset prefix only in development (`next/dist/client/app-bootstrap.js`, checked in the
  package);
- the Turbopack runtime chunk also changed;
- 16.4.5 moves each chunk's `"use strict"` into its modules.

None of this website's modules changed.

## 4. The `vercel-test` branch

The branch was made from `414a856` and pushed to GitHub. It is never merged into the working branch or `main`.
Every Vercel-only behaviour keys on `VERCEL`, which Vercel sets in its builds and functions. A build without it is the
Namecheap release (item 5 proves that).

| | What | Files |
|---|---|---|
| C1 | **Held-back files never reach Vercel.** See the notes below the table | `.vercelignore`, `scripts/vercel-withhold.mjs`, `vercel.json` |
| C2 | **`sharp` ships with the admin.** `outputFileTracingIncludes` adds sharp, `@img/colour`, `@img/sharp-linux-x64`, `@img/sharp-libvips-linux-x64` and `detect-libc` to `/admin`, `/admin/**` and `/api/admin/**`, in Vercel builds only | `next.config.ts` |
| C3 | **Verified TLS to the database.** See the notes below the table | `src/server/config/env.ts`, `src/server/db/pool.ts`, `scripts/db-migrate.mjs`, `scripts/backup.mjs` |
| C4 | **Never indexed, never the wrong release.** `vercel.json` sends `X-Robots-Tag: noindex, nofollow` on every answer. A database-content build is refused on Vercel, with the reason. Git deployments are off (`git.deploymentEnabled: false`) | `vercel.json`, `next.config.ts` |
| C5 | **Uploads off.** On Vercel the media store refuses to open, whatever `RAWASY_DATA_DIR` says, so a stray setting cannot make it write to a function's temporary disk. Uploads answer "Media storage is not configured on this server"; release photos and their previews work as before | `src/server/media/storage.ts` |
| — | **The database set-up:** `scripts/vercel-db-setup.mjs`. As the provider's administrator it creates the database and the `REQUIRE SSL` user with exactly the drill's rights, and writes the new password into the local file without showing it (item 5) | |
| — | **A database probe:** `scripts/vercel-db-probe.mjs`, run before migrating (item 6) | |
| — | **The operator guide** (`docs/VERCEL-TEST.md`), a branch note in `CLAUDE.md`, and `.env.example` | |
| — | **Tests:** `tests/unit/vercel-test.test.ts` (15). The admin suite's harness can run over TLS (`TEST_DB_SSL_CA`, test files only) | |

**C1, the held-back files:**
- `.vercelignore` is an **allowlist**. Vercel's CLI does not read `.gitignore`, a fact verified in its source, so a
  deny-list would have uploaded `.env` files.
- Only the sources, `public/`, the package files, the configuration and the one build script are uploaded. Never `.env*`,
  keys or certificates, docs, tests, other scripts, `server.js` or `drizzle/`.
- The 13 held-back files are named in `.vercelignore`.
- The build command runs `scripts/vercel-withhold.mjs` first. It works out the 13 with the packaging script's rule and
  requires the release baseline's restricted items to be the same list. It deletes any of them it finds and fails the
  build if one remains.

**C3, verified TLS:** `DB_SSL=require` and optionally `DB_SSL_CA` (PEM text or a file path).
- The chain is verified: `rejectUnauthorized`.
- The certificate must name `DB_HOST`. That needs mysql2's `verifyIdentity`: without it mysql2 checks no host name. An
  IP address or a socket is refused.
- TLS 1.2 or later is required. mysql2 refuses a server that offers no TLS.
- On Vercel, a database configuration without `DB_SSL` is refused.
- The migration CLI uses the same options.
- The backup tools refuse a TLS database rather than read it unencrypted. Backups are not part of the test.
- Unset, every option is byte for byte as before.

**Not implemented, as instructed:** a Vercel-specific A9 cache and object storage.

**The public design and the Namecheap architecture are not changed.** `server.js`, the packaging script, the README and
the staging package are untouched.

## 5. Verification of `vercel-test`

**What was verified, and on which commit.**
- The deployable code is that of **`94432ee`**: everything a Vercel build reads.
- The branch's final commit **`b3d5fb6`** adds only files that are never uploaded:
  - the database set-up script;
  - its tests;
  - the guide and the branch note.
- It is proven to upload exactly the same 691 files, byte for byte.

| Check | Result |
|---|---|
| Fresh clone of `b3d5fb6` from GitHub | `npm ci`, `npm audit --omit=dev` **0**, lint, typecheck, `db:check`; unit **450 / 450** (the branch's 15 included) |
| Fresh clone of `94432ee` | `npm ci`, audit 0, lint, typecheck, `db:check`; unit 448 / 448; integration **598 / 598** |
| The branch's Namecheap build (no `VERCEL`) against `414a856`'s | Builds with no warning. **Public output identical:** 690 / 690 prerendered public files, CSS 9 / 9, fonts and media 43 / 43, browser modules 240 / 240. No public page's server entry changed; the differences are the admin's server code, its API, the preview, and the server bundle of `/media/u` (only through the TLS option and the storage guard, both inactive without `VERCEL`). The packaging check passes (13 held back) |
| Admin E2E over verified TLS | **176 / 176** (30.5 min), against a TLS-only MariaDB 11.4: CA checked, the certificate's host name `db.rawasy-tls.test`, the harness user `REQUIRE SSL`. No test database left behind |
| TLS drill (10 cases) | **Connects:** verified TLS (TLSv1.3) with the CA as a file and as PEM text. **Refused, each with its reason:** another CA, a wrong host name, no CA, no TLS asked, an IP address, a server without TLS, MariaDB's own self-signed certificate, and Vercel without `DB_SSL` |
| The least-privilege user over TLS | 13 migrations, 143 release media registered, the Owner set-up; the content import published 113 documents |
| The set-up script's drill (11 cases, on the fresh clone of `b3d5fb6`) | Creates the database and the user, `REQUIRE SSL`, with exactly `SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES` on that database. The probe then passes as that user. **Refused:** a rerun with the password saved, a rerun for an existing user, no `DB_SSL`, bad arguments, a `DB_HOST` left in the terminal. **Not connected:** another CA, a wrong host name. `--new-password` replaces the password (the old one is refused). No password in any output |
| What `vercel deploy` would upload (CLI 65.15.0's rules, `.vercelignore`) | **691 files:** `src` 548, `public` 135, and 8 configuration files and the build script. 0 held-back files. `.env.vtest`, `.env.vtest-admin`, `DEPLOYED_COMMIT`, a CA file and `.env.local`, planted in the tree, are left out. `b3d5fb6`'s upload equals `94432ee`'s, file for file |
| Vercel's own builder (`vercel build`, CLI 65.15.0, Node.js 22) on that upload after `npm ci` | **Passes.** 241 static files, 0 held back. 5 functions plus 789 linked to them, all `nodejs22.x`. 0 secret-like files. `X-Robots-Tag: noindex, nofollow` on a route for every path, and no route before it ends the match. Builder input = the upload exactly (only the build's own `next-env.d.ts` added) |
| `sharp` in the admin's functions (C2) | sharp, its native binary and libvips are traced into both admin functions (33.5 and 30.2 MiB). **Loaded from each function's own file set** and encoded a WebP image. **Control:** the same function without the C2 includes fails with "Cannot find module 'sharp'" |
| Negative 1: two held-back files planted in the tree (as a Git-connected build would have them) | The build step removed them. The output holds none of the 13 |
| Negative 2: a database-content build on Vercel | Refused: "A database-content release cannot be built for Vercel: build the static release (leave CONTENT_SOURCE unset)." |

**On the commits after `94432ee`:**
- `0d40186`: the set-up script and the guide.
- `bfa8aa3`: **pushed by mistake while the typecheck still failed** (a test's types). The branch has no Git connection
  and nothing was deployed.
- `7b441a8`: fixes it.
- `b3d5fb6`: the guard for a `DB_*` value left in the terminal.

`node --env-file` never overrides a variable the terminal already has, which a local drill showed. The guard now
refuses that case, and the guide says to use a new terminal.

**C1, C2 and C4 seen in Vercel's own output, C3 and C5 in code and tests:** the held-back files, `sharp`, noindex and
the database refusal show in the builder's output. The TLS options and the storage guard are covered by the unit tests
and the TLS drills. A real Vercel deployment is not part of this verification: it waits for your approval.

## 6. The database (V5)

### MariaDB Cloud serverless free tier: what its documentation says

Sources: mariadb.com's MariaDB Cloud pages, read today. Serverless, Service Tiers, Pricing, FAQ, Connection Overview,
Firewall, Region Choices, Uptime SLA, Node.js, MariaDB CLI and Server Versions.

| Requirement | Documented | Status |
|---|---|---|
| Cost | "Free Developer Tier"; "No credit card is required"; one free serverless database per account | **meets** ($0) |
| Resource limits | "capped at 10 MCU-hours per month. Once this threshold is reached, the database will remain inactive for the remainder of the month"; 0.5 vCPU / 2 GB baseline, autoscaling to 2. Storage cap and metering not stated | **a real risk** (below) |
| MariaDB 11.4 | 11.8, 11.4, 10.11, 10.6 and 10.5 are offered, but "on a trial with no payment method … only the default version is offered", and the default is not named | **unverified** |
| TLS | on by default; the CLI connects with `--ssl-verify-server-cert`; the Node.js example passes a CA chain file. The CA's issuer and download location are not stated | **likely**, unverified: the probe decides |
| Connection limits, timeouts | not stated ("Always-On Connections … even when database scales to zero") | **unverified** |
| Users and privileges | a default user; `CREATE USER` / `GRANT` not documented | **unverified** (least privilege may not be possible) |
| SQL behind its proxy | "Preserves variables, prepared statements, and transaction state"; nothing on `GET_LOCK`, REPEATABLE READ, row locks | **unverified** (the app relies on all three) |
| Network | an IP allowlist (at most 30 entries on AWS); "Using 0.0.0.0/0 will disable the firewall" | Vercel's addresses change, so `0.0.0.0/0` (test data only, behind TLS, `REQUIRE SSL` and a long password) |
| Region | serverless on AWS only in us-east-2 (Ohio) and eu-west-2. us-east-1 is not offered | **meets**: the branch runs its functions in `cle1` (Cleveland = us-east-2) |
| SLA, backups | the SLA excludes free and single-node services | acceptable for a test |

### The 10 MCU-hour cap

How it is metered is not stated. Ten MCU-hours is about ten hours at the baseline size. A two-week test with regular
admin sessions can reach it, and the database then stays off until the next month. On the dates: the month resets on
1 December, so a trial started now spans two monthly allowances.

When the database stops:
- the admin stops working;
- **the public website is unaffected:** it is the static release and never reads the database.

### Recommendation

1. **Try the MariaDB Cloud free tier first** (your preference; $0, no card).
2. Create it in **AWS us-east-2**. Then:
   - `scripts/vercel-db-setup.mjs` makes the database and its least-privilege user;
   - `scripts/vercel-db-probe.mjs` checks every unverified row above in one command, before anything is migrated.

   Neither prints a secret.
3. **Accept the database only if no line says FAIL.** If the free tier gives a version other than 11.4, the probe says
   WARN; I'll judge it from the output.
4. **If the probe fails** (for example named locks through its proxy, or no user can be created), or the compute cap
   stops the test, the alternative is **AWS RDS for MariaDB 11.4**:
   - `db.t4g.micro`, 20 GB, us-east-2;
   - about $18 a month as estimated in the feasibility report. Confirm on AWS's pricing page; new AWS accounts may get
     free credits;
   - verified TLS with AWS's published CA bundle.

   **It is paid, so it needs your approval first.** Nothing has been purchased.
5. **Never Namecheap's database or the VPS.**

**The probe and the set-up are proven locally on a TLS-only MariaDB 11.4** (item 5):
- a least-privilege user (`SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, DROP, REFERENCES` on one database,
  `REQUIRE SSL`) ran all 13 migrations, the release media registration and the Owner set-up;
- the content import published 113 documents.

## 7. The Vercel project and the remaining steps

### Done through the Vercel connector, after you approved its access to the new team

- **Team:** Rawasy Metal (`rawasy-metal`). It had no projects; your other team was not touched.
- **Project:** `rawasy-vtest`, created with:
  - no Git repository;
  - Vercel Authentication for **all deployments**;
  - the toolbar off (preview and production);
  - framework Next.js;
  - **Node.js 22.x.** New projects default to 26.x; the app is built and tested on 22.22.
- **Nine non-secret Preview variables:** `ADMIN_ENABLED=1`, `APP_ENV=staging`, `TRUSTED_PROXY_HOPS=1`,
  `DB_SSL=require`, `DB_POOL_LIMIT=2`, `DB_NAME=rawasy_vtest`, `DB_USER=rawasy_vt`,
  `AUTH_ENCRYPTION_KEY_VERSION=1`, and `ADMIN_BASE_URL=https://rawasy-vtest-rawasy-metal.vercel.app`, the alias planned
  for the deployment.
- **Nothing deployed, no domain, no integration, no paid feature.** Password Protection, the paid one, is off.

### Found while preparing: the Vercel CLI would connect GitHub by itself

Vercel's CLI 65.15.0 connects a folder's Git repository to the project automatically when it runs without prompts. That
means `--yes`, or any agent such as Claude Code: `resolveGitConnectIntent` in its set-up code takes the `origin` remote
whenever prompts are skipped. Run in a Git checkout, `vercel link --yes` would have connected GitHub, against your
instruction.

**The fix:**
- every computer step now runs in a copy of the branch whose `.git` folder is deleted, outside any repository, so
  there is nothing to connect;
- the commit is kept in a `DEPLOYED_COMMIT` file, which is never uploaded;
- `vercel.json` still disables Git deployments, as a second guard;
- `docs/VERCEL-TEST.md` §2 says so, with the check (`git rev-parse --is-inside-work-tree` must fail).

### What remains

**A. The database (you; about 10 minutes, in the browser).** Signing up is an account login, so it is yours:
1. Sign up at MariaDB Cloud (app.skysql.com), the free developer tier. No card is needed.
2. Create the free serverless database in **AWS, us-east-2 (Ohio)**. Note the server version it shows.
3. Allow your computer's address in its firewall.
4. Keep its Connect window open: host, port, administrator name and password, and the CA file if offered.

No SQL needs typing: the set-up script does it.

**B. On your computer, with Claude Code (it runs everything; you paste two values into a file).**

Open Claude Code in an empty folder that is not inside a Git repository, and paste:

> Follow `docs/VERCEL-TEST.md` sections 2 and 3 of the `vercel-test` branch of
> https://github.com/Delowar01/Rawasy-Metal-Website exactly, in this folder:
> - clone the branch, keep its commit in `DEPLOYED_COMMIT`, delete `.git` and confirm the folder is not a Git
>   repository, then `npm ci`;
> - write `.env.vtest` and `.env.vtest-admin` with placeholders, generate `AUTH_ENCRYPTION_KEY` into `.env.vtest`, and
>   stop for me to fill in the host, the port, the CA path and the administrator's name and password;
> - then run `vercel-db-setup.mjs`, delete `.env.vtest-admin`, run the probe and stop if any line says FAIL;
> - then migrate and register the release media;
> - then `vercel login` (I sign in), `vercel link --yes --scope rawasy-metal --project rawasy-vtest`, and add
>   `DB_HOST`, `DB_PORT`, `DB_SSL_CA` if used, `DB_PASSWORD` and `AUTH_ENCRYPTION_KEY` with the section 3 commands.
>
> Never print or echo a password, key or `.env` file. Never connect Git to Vercel, deploy, or use `--prod`. Show me the
> probe's output and stop.

Send me the probe's output.

**C. Your deployment approval (the gate).** After it:
1. `vercel deploy` (a preview), then `alias set` to `rawasy-vtest-rawasy-metal.vercel.app`.
2. The Owner set-up within 30 minutes (bootstrap link, password, two-factor), then the content import (V4).
3. The smoke checks in `docs/VERCEL-TEST.md` §5. I can read the deployment's state and logs through the connector.

**Trial and credit:**
- the trial ends on **11 December**;
- no payment method is needed or wanted, so nothing is charged;
- one preview deployment and a few admin sessions use a small fraction of the trial's included limits; I'll check the
  usage through the connector after the deployment.
- If you keep the project past the trial, decide then: teardown is in §6 of the guide.

## 8. Deployment GO / NO-GO

**NO-GO today.** These are still open:
1. the test database does not exist yet; MariaDB Cloud's unverified points stay open until the probe passes on it;
2. the five database values and secrets are not yet in the project (step B);
3. you have not approved the deployment.

**GO for one protected preview deployment** once:
- A and B are done;
- the probe reports no FAIL;
- you approve.

It would be the build of `vercel-test` at `b3d5fb6`, verified as in item 5. It is never production, never a custom
domain and never `--prod`.

## 9. Items needing your confirmation

1. **The Pro trial (V2):** active (Rawasy Metal, until 11 December). Add no payment method.
2. **The test database (V5).** Accept MariaDB Cloud's terms. Its firewall is open to `0.0.0.0/0` on deployment day,
   because Vercel's addresses change. That is acceptable only because the database holds test data, behind verified TLS,
   `REQUIRE SSL` and a long new password.
3. **The probe's output.** Send it to me. The database is accepted only with no FAIL; I'll read any WARN with you.
4. **The RDS fallback.** Only if the free tier fails the probe or its cap stops the test. It is paid, so it needs your
   approval. Nothing has been bought.
5. **The Vercel project:** created as you named it, with the settings in item 7. Tell me if anything there should
   differ.
6. **The legal pages in the import (V4).** Following the A9 Owner default, the import leaves Privacy and Terms
   unpublished in the admin unless a named legal reviewer is given (`--legal-reviewer`). The public pages are the static
   release either way.
7. **Optional, a test change:** count only the website's own frame in `site.spec.ts`'s Google-font check, so that a
   session where google.com is reachable does not fail it (item 3). Not done.
8. **The deployment itself:** your explicit approval (item 8).

## 10. Known limitations

- **This is not A9 acceptance.**
  - On Vercel the public website is the static release: a publication in the admin changes the admin's database only,
    never the public pages.
  - Uploads are off.
  - A database-backed public site on Vercel would need Vercel-specific caching, which the brief excludes.
- **The free tier's cap.** At 10 MCU-hours a month, the admin can stop mid-test until the next month begins. The public
  pages are unaffected.
- **Connection limits on serverless.** Each Vercel function instance opens its own pool of up to 2 connections, so the
  database's `max_user_connections` limits how many instances can work at once. The probe reports it.
- **No mail.** SMTP stays off, so invitations, password resets and security notices are not emailed. The Owner account
  comes from the bootstrap CLI.
- **No backups of the test database.** The backup tools refuse a TLS database. It holds test data only.
- **Canonical addresses.** With `NEXT_PUBLIC_SITE_URL` unset, the public pages' canonical addresses name the production
  domain, as in the approved release. Every answer is `noindex, nofollow` and behind Vercel Authentication.
- **Local proof only.** Vercel's own builder was run locally (CLI 65.15.0) on exactly what `vercel deploy` would upload.
  Vercel's hosted build machines were not used.
- **The public suite's Google-font check** fails in a session where google.com is reachable, on 16.4.1 and 16.4.5 alike
  (item 3).

## 11. How to run

- **The security-qualified release (Namecheap path), unchanged:** README "Namecheap Stellar Plus deployment".
  `npm run build`, `node scripts/package-namecheap.mjs`, `npm start`.
- **The checks:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e`, plus the admin suites
  (`test:unit`, `test:integration`, `test:admin`, `test:dbmode`) with a local MariaDB 11.4.
- **The Vercel test:** `docs/VERCEL-TEST.md` on the `vercel-test` branch, sections 1–6, in order. Section 4 (deploy)
  waits for your approval.
- **The branch's own test:** `node --test tests/unit/vercel-test.test.ts`, also part of `npm run test:unit`.

## 12. Next steps

1. **You:** step A of item 7 (the MariaDB Cloud free database).
2. **Claude Code on your computer:** step B, with you filling in two files. Send me the probe's output.
3. **Me:** read the probe. If it passes, confirm the project's variables through the connector (names only, never
   values) and give a final GO for your approval.
4. **You:** the deployment approval.
5. **Then:**
   - the deployment, the Owner set-up, the content import and the smoke checks;
   - a short report;
   - the teardown when the test ends (`docs/VERCEL-TEST.md` §6).
6. **Unchanged and separate:** the Namecheap phase A still waits for your A1–A13 evidence (the phase A log
   `2026-11-16-admin-a9-phase-a-hosting-assessment.md`). Production stays blocked (O3–O10).
