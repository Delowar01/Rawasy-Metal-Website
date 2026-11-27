# Vercel test deployment: feasibility, required changes, cost and steps (2026-11-27)

**Brief:** "RAWASY METAL WEBSITE — VERCEL TEST DEPLOYMENT PREPARATION". Items 1–9 are answered below in order. The brief
asks for this report before any deployment.

**This was an assessment only. Nothing was created or changed outside this report:**
- no Vercel project, deployment, setting or environment variable;
- no database;
- no new branch.

Namecheap, the production DNS, the existing VPS, `main` and every production database were not touched. Phase A on
Namecheap is still waiting for the A1–A13 evidence; this work does not change it.

## Summary and status

**Feasible, in one shape: the static public website plus the complete Admin / CMS on Vercel.** That covers every A2–A8
screen, the page builder and its preview, publishing, history and the audit log, against a separate MariaDB test database.
- It is the posture the admin was built for before the content cutover (T1 Option B): the public pages keep their static
  source, and the CMS works on its own database.
- It needs four small changes that apply to Vercel builds only (item 3).
- There is no redesign, and nothing changes for Namecheap.

**Not feasible as built: the database-backed public website (A9).** Vercel's own build, run locally, shows why.
- **It would answer 500 on every public page.** Vercel starts the app from a saved copy of the configuration and never
  runs `next.config.ts`. The A9 guard therefore never sees its fail-closed page cache, and it refuses to serve: the guard
  working as designed.
- **Even with the guard satisfied, the A9 cache guarantee would not hold.** Vercel keeps those pages in its own page cache
  (each is a `Prerender` route with a one-second expiry), and the project's cache handler does not control that cache:
  - after a publication, a visitor can get the previous version;
  - while the database is down, Vercel keeps serving the last good page.

  That is the opposite of A9's rule "database down → 500, never stale".
- **Making it work means a Vercel-only caching design**, about 2–3 days plus its own proof. It would test a path
  production never uses.
- **Recommendation:** test the database-backed public website on Namecheap staging (phase B), where the real cache
  handler runs.

**New security finding (both hosts).** Next.js 16.4.1 now has 7 moderate advisories, all fixed in 16.4.6.
`npm audit --omit=dev` reports 1 moderate (it was 0 on 16 November).
- As far as checked, none applies directly to this site's code (item 3, C6).
- Production still needs a clean audit, so the patch is the Owner's to authorize (decision V6), as the A5 patch was.

**Cost:**

| | Estimate |
|---|---|
| Vercel Pro trial | $0 for 14 days (the account shows a trial available) |
| Vercel Pro | $20 a month |
| Test database | $0 on a free tier with limits, or about $18 a month (AWS) |
| A one-month test | about $0–40 |

**Recommendation:**
- Approve the test branch, which I can prepare and prove in about half a day.
- The deployment itself waits for decisions V1–V6 and the database.

## 1. The latest GitHub branch and commit

- `claude/new-session-5eijs6` is at `89b17dd` both locally and on GitHub, with a clean working tree. That commit is the
  phase A evidence log; the code is the F-1 correction (`117478b`, tests `2813ccc`).
- `main` is at `474f61f`, unchanged, and 366 commits behind the working branch.
- This report is committed on the same branch, docs only.

## 2. Vercel compatibility

**How it was assessed:**
- **Vercel's own builder,** `vercel build` (Vercel CLI 65.15.0, installed in a scratch folder), was run on a clean clone of
  `89b17dd` with a placeholder project file. It was built twice, as the static release and as the database release, and
  its output was inspected.
- **No Vercel account was used** for this and nothing was uploaded. `vercel build` makes exactly what a deployment would
  upload.
- **Vercel's documentation** was read through the Vercel connector, and the code was read.

| Part | On Vercel | Evidence |
|---|---|---|
| Public website (static release) | **Works**, with one hard fix | builds (156 pages prerendered); the proxy runs as Node.js middleware (`nodejs22.x`); the image optimizer gets the same allowed folders. **But all 13 held-back photos would be published** (13 / 13 in the static output) |
| Admin / CMS (A2–A8) | **Works with changes** | password hashing (Argon2) and the MariaDB driver are shipped in the admin function; three gaps follow |
| Image processing (`sharp`) | **Missing** | in none of the 5 functions: A4 loads it outside the bundler on purpose, so Vercel's file tracer never sees it. Uploads and image processing would fail |
| Database connection | **Missing TLS** | neither connection pool (`src/server/db/pool.ts`, the cache handler's) can use TLS, which a database reached over the internet needs |
| Uploaded files | **No persistent disk** | Vercel functions have no lasting filesystem; `RAWASY_DATA_DIR` cannot point anywhere that survives |
| Visitor address (rate limits, audit) | Works | Vercel overwrites `x-forwarded-for` with the visitor's own address: `TRUSTED_PROXY_HOPS=1` |
| Admin sign-in cookies (`__Host-`, Secure) | Works | every Vercel address is HTTPS |
| Request size | Works | Vercel takes up to 4.5 MB a request; upload parts are 4 MiB; a Server Action stays at Next's 1 MB |
| Scheduled jobs | Not needed | no cron job, outbox run or retention run is active (all by hand, all off) |
| Mail | Off | the mail transport is disabled unless set (`sink` is refused outside local) |
| `server.js` | Not used | Vercel runs the app its own way; the Namecheap adapter is untouched |
| Database-backed public website (A9) | **Not as built** | see the summary: 500 on every page, and Vercel's own page cache in front |

## 3. The minimum required changes

All of them live on the test branch, and every Vercel-specific part only takes effect in a Vercel build (`VERCEL` is set
there). A Namecheap build stays byte-identical; the proof is in the branch plan below.

- **C1 — Held-back photos never leave your computer.**
  - `.vercelignore` lists the 13 files, so the Vercel CLI never uploads them.
  - A build step, `scripts/vercel-withhold.mjs`, computes the same 13 files with the Namecheap packaging script's rule
    (`withheldMedia`, every photo `projectDetailMedia` leaves out, and `HELD_BACK_MEDIA`). It deletes any it finds before
    `next build` and fails the build if one remains.
  - Without this, all 13 are published as ordinary files, and the admin function's file list carries all 143 release
    photos, held-back ones included.
- **C2 — Ship `sharp` with the admin.** `outputFileTracingIncludes` adds `sharp` and its native `@img` packages to the
  admin and API functions, in Vercel builds only.
- **C3 — TLS to the database.** New optional settings `DB_SSL=require` and `DB_SSL_CA` (the provider's certificate) are
  read in `src/server/config/env.ts` and used by `pool.ts`:
  - the server certificate is verified, with TLS 1.2 or later;
  - the command-line tools inherit it;
  - unset keeps today's behaviour, so Namecheap's local database is unaffected;
  - unit tests come with it.
- **C4 — Never indexed, never the wrong release.**
  - Vercel builds send `X-Robots-Tag: noindex, nofollow` on every answer. Vercel already marks preview deployments
    `noindex`; this makes it unconditional.
  - A database-content build on Vercel is refused at build, with the reason, so nobody deploys the release that answers
    500.
- **C5 — Uploads off for this test.** `RAWASY_DATA_DIR` stays unset, so the upload routes give their existing answer:
  "Media storage is not configured on this server".
  - The media library still lists and previews the release photos.
  - Persistent uploads on Vercel would need a new storage back end behind A4's store (object storage), about 2–4 days with
    tests. I don't recommend that for a temporary test: uploads are better tested on Namecheap staging, on a real disk.
- **C6 — Next.js 16.4.6 (decision V6, a separate correction).** The seven advisories, against this site:
  - the four `'use cache'` / `unstable_cache` / Cache Components ones: the app uses none of those;
  - the SVG one: the image optimizer takes only the listed `/media/…` release folders, and the three SVGs live in
    `public/brand`;
  - the Edge-runtime cookie one: no route runs on the Edge runtime, and the proxy runs on Node.js;
  - the forwarded-fetch one: no route returns a fetched response.

  The audit must be 0 before production anyway. The patch would follow the A5 pattern: the minimum patched version, then
  a freeze proof.

**Not changed:** the design, the public pages, the admin's code paths and its security controls (roles and permissions,
two-factor sign-in, step-up, same-origin checks, audit, rate limits, the admin's nonce CSP).

## 4. The isolated Vercel testing branch (designed, not created yet)

**The branch:**
- **Name:** `vercel-test`, made from `claude/new-session-5eijs6` at the approved commit.
- **Contents:** C1–C5, plus `vercel.json`: framework Next.js, `npm ci`, the build command with the C1 step, and region
  `iad1` (Vercel's default, US East), so the database can sit in the same region.
- **Isolation:** never merged into the working branch or `main`. The Namecheap packaging, `server.js`, the README and the
  staging package stay as they are.

**The proof before it is pushed:**
- unit tests;
- lint and typecheck;
- the static Namecheap build compared file by file with `89b17dd`'s (identical without `VERCEL`);
- the local `vercel build` probe again: 0 held-back files in the output and in any function's file list, and `sharp` in
  the admin function.

**Why it isn't created yet:**
- your answers to V1 and V3 change what it holds;
- this session pushes only to its working branch unless you approve another.

## 5. Preserving the approved design, functionality and security controls

- **The public website** is the static release, the approved design unchanged.
- **The admin** runs its own code unchanged; only the database connection gains TLS. The security controls listed in item 3
  apply unchanged on Vercel.
- **Vercel's preview toolbar** draws over pages and is turned off for the project, so visual checks see the real pages.
- **Known differences on Vercel, not defects:**
  - publishing in the admin does not change the public pages (the static release, as designed before the cutover; the
    admin says so in its own words);
  - uploads answer "not configured" (C5).

## 6. Restricted assets

- The 13 held-back photos stay off Vercel entirely (C1). The smoke check confirms each of their addresses answers 404, and
  that the image optimizer refuses them.
- The certificate files are the redacted ones already in the repository, byte-identical.
- The release photo baseline registers the 13 as restricted media in the test database, as on every environment.

## 7. Separate test database, synthetic data, protected preview access

**The database** is a new MariaDB 11.4 instance, never Namecheap's and never the VPS.
- It has its own database (`rawasy_vtest`) and its own user with rights on that database only.
- It requires TLS and a long random password.
- Vercel's outgoing addresses change, so the database must accept TLS connections from anywhere. That is acceptable only
  because it holds test data.

| Option | Cost (estimate; verify on the live pricing page) | Notes |
|---|---|---|
| AWS RDS for MariaDB 11.4, `db.t4g.micro`, 20 GB, us-east-1 | about $18 a month (instance, storage, public address) | the closest to production; verified TLS with AWS's certificate bundle; automatic snapshots |
| MariaDB Cloud serverless, free tier | $0 | TLS by default; its documentation mentions a monthly compute cap (10 MCU-hours), which may stop a longer test; IP allowlist to open |
| A hobby database container (e.g. Railway) | about $5 a month | **not recommended**: no verified TLS on its public port |

**The data:**
- the migrations and the release photo baseline;
- one Owner made with the bootstrap command;
- test users as needed. Mail is off, so set-up links are copied from the command or the admin and never emailed.
- Content (V4): import the approved website content (it is the site's own text, with no customer or personal data, and it
  makes editing and publishing realistic), or start with empty "Test …" records.
- No enquiries exist anywhere: the public quote form is the unchanged email / WhatsApp handoff.

**Access:**
- **Vercel Authentication, "Standard Protection".** Every deployment and every `*.vercel.app` address asks for a signed-in
  Vercel user with access to the project.
- **No custom domain.** No RAWASY address and no DNS record are involved.
- **Reviewers without a Vercel account** can get Vercel's time-limited share links.
- **Not Password Protection:** it is a paid add-on and is not needed.

## 8. SMTP, real enquiries and external notifications stay off

- **Mail:** `MAIL_TRANSPORT` stays unset (disabled). The outbox, retention and notification jobs never run, because no
  schedule exists.
- **Enquiries:** the public quote form is unchanged (it prepares an email or WhatsApp message on the visitor's device),
  and the enquiry storage service stays unreachable from any route.
- **Other Vercel services:** no analytics, log drains, webhooks or integrations are added.

## 9. The easiest and most cost-effective procedure

**Recommended path:** deploy with the Vercel CLI from a clean clone of `vercel-test`, with no Git connection.
- **Vercel never gets access to the GitHub repository,** so it never builds `main` or any other branch.
- **The 13 held-back files never leave your computer.**
- **Builds run on Vercel's Linux machines,** so deploying from Windows is fine.

**Steps (after V1–V6 and the branch):**

1. **Database** *(you, at the provider, about 20 minutes)*:
   - create MariaDB 11.4 in US East (N. Virginia, the same region as Vercel's `iad1`), the smallest size, 20 GB;
   - require TLS and allow public access on port 3306;
   - create the database `rawasy_vtest` and a user with rights on it only;
   - download the provider's CA certificate;
   - never reuse a Namecheap password.
2. **Prepare it from your computer** *(Node.js 22, a clean clone of `vercel-test`)*:
   - Write a local `.env.vtest` file, never committed: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`,
     `DB_SSL=require`, `DB_SSL_CA`, `APP_ENV=staging`, a new test `AUTH_ENCRYPTION_KEY`, and
     `NEXT_PUBLIC_SITE_URL=https://<alias>.vercel.app`.
   - Then run, in order:
     - `node --env-file=.env.vtest scripts/db-migrate.mjs up` (an empty database needs no backup file);
     - `node --env-file=.env.vtest scripts/media-import-release.mjs`;
     - `node --env-file=.env.vtest scripts/admin-bootstrap.mjs --email <owner email> --name "<name>"`, which prints the
       Owner set-up link;
     - (V4) `node --env-file=.env.vtest scripts/content-import.mjs --owner=<owner email>`.
3. **Vercel project** *(you, about 10 minutes)*:
   - `npx vercel@65.15.0 login`, then `npx vercel@65.15.0 link` in the clone: create a project `rawasy-vtest` and do not
     connect Git.
   - In the dashboard settings:
     - Deployment Protection: Vercel Authentication, Standard Protection;
     - Vercel Toolbar: off;
     - Environment Variables (Preview): the same values as `.env.vtest`, plus `ADMIN_ENABLED=1`, `TRUSTED_PROXY_HOPS=1`
       and `DB_POOL_LIMIT=2`. Mark the password and key "Sensitive".
   - Leave `CONTENT_SOURCE`, `RAWASY_DATA_DIR` and `MAIL_TRANSPORT` unset.
4. **Deploy:**
   - `npx vercel@65.15.0 deploy` (a preview deployment; never `--prod`);
   - then `npx vercel@65.15.0 alias set <deployment address> <alias>.vercel.app`.
5. **Smoke checks** *(about 15 minutes)*:
   - Without signing in to Vercel, every address shows Vercel's sign-in wall.
   - Signed in:
     - `x-robots-tag: noindex` is on every answer;
     - the 13 held-back addresses answer 404;
     - the public pages look like the approved site in EN / AR, light / dark;
     - the Owner completes set-up with two-factor sign-in;
     - an admin test page is edited, previewed, published and appears in the audit log;
     - the media library shows the release photos, and an upload says storage is not configured;
     - the quote form still only prepares an email or WhatsApp message.
6. **Testing:** as long as you need, within the trial.
7. **Teardown:**
   - delete the Vercel project;
   - delete the database instance;
   - discard the test key;
   - cancel the trial, or downgrade.

**Cost summary:**

| Item | Lowest | Recommended |
|---|---|---|
| Vercel | $0: the Pro trial (14 days); Hobby is $0 too, but Vercel's terms limit it to personal, non-commercial use | Pro trial, then $20 a month only if testing runs longer |
| Database | $0: MariaDB Cloud free tier (limits) | about $18 a month: AWS RDS for MariaDB |
| Upload storage | $0 (off) | $0 (off) |
| **One month** | **about $0** | **about $20–40** |

These are estimates from the providers' public pages; confirm each price when ordering. Vercel bills image optimization and
function use beyond Pro's included $20 credit; a test's traffic stays far below it.

## Decisions for you

- **V1 — scope:** static website + Admin / CMS on Vercel (recommended), or also build a Vercel-only caching path for the
  database-backed public website (about 2–3 days; a path production never uses).
- **V2 — Vercel plan:** the Pro trial (recommended), or Hobby (free, but limited by Vercel's terms to non-commercial use).
- **V3 — uploads:** off for this test (recommended), or an object-storage back end (about 2–4 days).
- **V4 — content:** import the approved website content (recommended), or empty test records.
- **V5 — database:** AWS RDS for MariaDB (recommended), or the MariaDB Cloud free tier.
- **V6 — Next.js 16.4.1 → 16.4.6:** authorize it as its own correction before staging or production. The Vercel test can
  run on 16.4.1, or wait for it.
- **Branch:** approve creating `vercel-test` (item 4).

## QA actually run

- **Git:** the branch, its head and `main` were compared with GitHub; the tree was clean.
- **Vercel's builder, run locally** (CLI 65.15.0, clean clone of `89b17dd`, Node.js 22.22.2):
  - **Static release:** the first attempt stopped at Next.js's one-time upgrade notice, which it shows when an automated
    agent runs the build (no upgrade was made: V6). The retry built it (exit 0).
  - **Database release:** the same notice on the first attempt, then built (exit 0).
- **Output checks on those builds:**
  - held-back photos: 13 / 13 in the static output;
  - `sharp`: in 0 of the 5 functions;
  - Argon2 and the MariaDB driver: present in the admin function;
  - the admin function lists all 143 release photos;
  - database pages are `Prerender` routes with a one-second expiry;
  - the cache handler is shipped, `next.config.ts` is not, and the launcher embeds the configuration (the mark is never
    set).
- **Audit:** `npm audit --omit=dev` reports 1 moderate (`next`, 7 advisories, fixed in 16.4.6).
- **Not done:** any deployment, Vercel project, database, branch, or test against a live Vercel address; quotes from the
  providers.
- **The Vercel connector:** it reads the account (Hobby, Pro trial available) but was refused the project list for the
  account's scope. Creating the project through it would first need you to authorize that scope.

## Known limitations

- Prices are estimates; confirm them when ordering.
- `iad1` (US East) serves Saudi visitors more slowly than production will. That is fine for functional testing, but it
  gives no performance figures.
- On Vercel, image optimization is Vercel's own service, not Next.js's optimizer in the app. The Namecheap image-cache
  notes and warm-up don't apply there, and Vercel's image behaviour says nothing about Namecheap.
- A Vercel test verifies the application, not the Namecheap account: H1–H14 still need phase A and phase B.

## How to repeat the probe

On a clean clone with `node_modules`:

1. Write `.vercel/project.json` with a placeholder `projectId` / `orgId` and the setting `"framework": "nextjs"`.
2. Run `npx vercel@65.15.0 build --yes`, and again with `CONTENT_SOURCE=database` and
   `NEXT_PUBLIC_SITE_URL=https://<any>.invalid`.
3. Read `.vercel/output`: `static/media/**` for the held-back files, each function's `.vc-config.json` (`filePathMap`) for
   `node_modules/sharp`, and `functions/[locale]/about.prerender-config.json` for the cache settings.

## Next steps

1. You choose V1–V6 and approve the branch.
2. I create `vercel-test` with C1–C5, run the proofs in item 4, and push it.
3. You create the database (step 1); then steps 2–5 above. I can run the smoke checks with you.
4. Phase A on Namecheap continues in parallel: the A1–A3 screenshots are the next evidence.
