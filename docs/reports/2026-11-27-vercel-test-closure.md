# Vercel test — closure and consolidated report (2026-11-27)

The Owner's closure brief, which accepts the Vercel website and Admin / CMS technical testing results within the
approved temporary testing scope. On the `vercel-test` branch, docs only. Consolidates the five Vercel test reports of
27 November 2026 (section 5). Times are Riyadh time (UTC+3).

## 1. Summary and status

- **Technical acceptance recorded** for deployment `dpl_7dHk5M1rta72jrozmVP5hp1EUekR` (commit `bab2217`), within the
  temporary test scope only (section 2).
- **Final Owner acceptance: pending.** The Owner reviews the website personally. **STOPPED at the Owner review gate.**
- **Preserved and verified** between 23:42 and 23:50:
  - the protected Preview: READY, the project's only deployment;
  - the test database: unchanged;
  - the database firewall: restricted, with Vercel still locked out at 23:45:57;
  - the reports and rollback checkpoints;
  - the session's evidence: 83 files copied to a durable folder, with a hash manifest (section 3).
- **Windows Firewall:** the four temporary `mariadbd` rules were **already removed**, at 21:18 by the Owner's own
  Windows account. Nothing was left to remove, and no elevation was needed or used (section 4).
- **Corrections:** two corrections to the CMS acceptance report: the firewall rules, and one recorded failed sign-in
  instead of two. They are appended to that report as a note.
- **Untouched:** no application code, no new deployment, no Vercel project or MariaDB service deleted, no firewall
  opening. Also untouched: Namecheap, the VPS, DNS, `main` (`474f61f`), `claude/new-session-5eijs6` (`18fe9d4`),
  GitHub ↔ Vercel (no Git connection) and `D:\Rawasy Metal`.
- **Production:** the Vercel test is not a production path as built. The remaining production limitations are in
  section 7.

## 2. Acceptance record (closure item 1)

| Item | Record |
|---|---|
| Accepted | The website and the Admin / CMS technical testing results, **within the approved temporary testing scope** |
| By, when | The Owner, 27 November 2026, in reply to `2026-11-27-vercel-test-preview-cms-acceptance.md` |
| Deployment | `dpl_7dHk5M1rta72jrozmVP5hp1EUekR`, Preview (target none), created 22:02:16, region `cle1`, READY |
| Code | `bab2217e7aa3899d4eaa6e766880813cb5ab1fc1` on `vercel-test` (Next.js 16.4.5); everything after it is docs only |
| Addresses | https://rawasy-vtest-rawasy-metal.vercel.app (alias) and `rawasy-vtest-nbuyihahp-rawasy-metal.vercel.app`, both behind Vercel Authentication |
| Database | MariaDB Cloud serverless `rawasy-vtest` (AWS us-east-2, 12.3.3), database `rawasy_vtest`, app account `rawasy_vt` |
| Not covered | Final Owner acceptance; production; the database-backed public site; uploads; mail; stored enquiries; the legal pages' publication |

## 3. What is preserved (closure items 2, 3 and 5)

| Item | State | Verified |
|---|---|---|
| Vercel project `rawasy-vtest` | 1 deployment (the Preview, READY), no domains, Vercel Authentication on all deployments, no password protection, no trusted IPs, Node 22.x, no Git connection | Vercel API, 23:43 |
| Billing | "costs not found" for 25–28 November (no charges); Pro trial until 11 December 2026 | Vercel API, 23:48 |
| Test database | 88 tables, about 10 MiB; 112 published documents (page 12, project 34, client 21, …); `public_media` 108; Privacy and Terms **not published**; `email_outbox` and every enquiry table 0 rows | as `rawasy_vt`, 23:45 |
| Database firewall | Exactly the Owner's computer address (one `/32` entry) since 23:12:07, **not reopened** | the deployed sign-in at 23:45:57 answered "The admin could not load this page. If the database is unavailable …" (11 s); the Owner's computer signed in over verified TLS at 23:45 |
| Deployment copy | `D:\Rawasy Metal Vercel Test\rawasy-vtest` (`bab2217`, `.env.vtest` owner-only), kept for the review and the teardown | listing, 23:42 |
| Git checkpoints | `vercel-test` (contains `bab2217`); `preserve/pre-vercel-test-db-compat` = `b3d5fb6`; the 28 `preserve/*` branches; `main` and `claude/new-session-5eijs6` unchanged | `git ls-remote`, 23:43 |
| Reports | the five reports of section 5, and `docs/VERCEL-TEST.md` (now with a status line) | this commit |
| Evidence | `D:\Rawasy Metal Vercel Test\evidence\2026-11-27-vercel-test` (see below) | 0 hash mismatches |
| Local MariaDB packages | `D:\Rawasy Metal Vercel Test\local-mariadb` (802 MB; binaries only, servers stopped, data removed): kept, the Owner's to delete | listing, 23:42 |

**Evidence folder:** 83 files plus `MANIFEST-sha256.txt` (SHA-256 of each) and a `README.txt`.
- **Contents:**
  - `logs` (11): the Stage 1 suites, the three deployment logs, the content-import report, the D-4 window record and a
    runbook snapshot;
  - `task-outputs` (22);
  - `tools` (40 read-only check scripts);
  - `commit-messages` (9).
- **Scanned before copying:** no password, key, token, setup link or authenticator secret. Every match was code that
  reads a variable, and the one literal is the word "placeholder".
- **Private:** it contains the Owner's computer address and e-mail address in places, so it is kept private and not
  committed.

**Test data in the test database:**
- the Owner account;
- the imported content;
- the test page `vercel-smoke-test` (published in the CMS only);
- **one** failed sign-in for `closure-check@example.invalid`, at 23:08:52;
- the audit trail.

The database holds 2 sign-in attempts in all (1 succeeded).

## 4. Windows Firewall review (closure item 4)

- **Before:** four inbound Allow rules named `mariadbd`, two for each local server program
  (`…\local-mariadb\srv-12.3.3\…\mariadbd.exe` and `…\srv-11.4.13\…\mariadbd.exe`).
  - They were added at 18:59:17 by Windows' security prompt (`svchost.exe`, event 2097) and modified at
    18:59:27–29 (`dllhost.exe`, event 2099).
- **Removed:**
  - **When and how:** at 21:18:22 and three at 21:18:31 (event 2052), by **this computer's Windows account**, through
    `WmiPrvSE.exe`, which is how `Remove-NetFirewallRule` works. That matches the elevated command the Stage 1 report
    gave the Owner.
  - **Not by this session:** a parse of the session's 592 tool calls found none that removes a firewall rule or
    elevates.
- **Now:**
  - 0 rules naming MariaDB, by name or program, in the persistent store (670 rules read) and in the active store;
  - `netsh advfirewall … verbose` agrees (671 rule blocks, 0 matches);
  - 0 `mariadbd` processes. Checked 23:42–23:44.
- **Result:** nothing to remove, so no elevation was requested. No other rule was touched: the `node.exe` inbound rules
  on the Public profile predate the test and stay, as the brief limits this item to the four.

## 5. Consolidated history

| Step | Time | Result | Report |
|---|---|---|---|
| Assessment (read-only) | 27 Nov | Feasible with Vercel-only changes C1–C5; Owner decisions V1–V6; the database-backed public site not as built | `2026-11-27-vercel-test-deployment-assessment.md` |
| Database set-up | 27 Nov | First run, stopped before migrations; its plain-text evidence later corrected | `2026-11-27-vercel-test-database-setup.md` |
| Compatibility correction | 27 Nov | D-1 `rawasy_vt` REQUIRE NONE (TLS ends at MaxScale; plain text refused by the endpoint, proven with a throwaway account); D-2 transport checks; D-3 connection setup and policy-proof passwords; probe 20 PASS, 2 WARN, 0 FAIL; 13 migrations, 143 media (13 restricted) | `2026-11-27-vercel-test-db-compat.md` |
| Stage 1 (local) | 19:00–20:30 | Integration 591 / 598 on 12.3.3 and 11.4.13 (the 7 Windows-only failures equal on `b3d5fb6`); admin 176 / 176; unit 450 / 457 (baseline-equal); lint, typecheck, build, `db:check`, audit 0 | `2026-11-27-vercel-test-preview-cms-acceptance.md` §2 |
| Administrator password | about 21:30–21:50 | Rotation not possible on this tier; the Owner kept the old password | same, §2 |
| Deployment | about 21:55–22:05 | Staged unpromoted Production deployment (removed), then the Preview; alias; 102 / 102 pages, noindex, 13 restricted files 404, EN/AR × light/dark × desktop/phone | same, §3–4 |
| D-4 window | 22:16:55–23:12:07 | Owner with 2FA; import 113 / 111 published, legal unpublished; edit, preview, publish, audit; media; access control; no mail or enquiries; closure verified | same, §5–8 |
| Closure | 23:42–23:50 | This report | `2026-11-27-vercel-test-closure.md` |

## 6. Results at a glance

| Area | Result |
|---|---|
| Website | Passed. Behind Vercel Authentication; `X-Robots-Tag: noindex, nofollow` on every answer; 102 / 102 pages; restricted assets absent |
| Admin / CMS | Passed. Within the D-4 window |
| Security | Verified TLS to the database; signed-out admin pages go to the sign-in form; admin APIs 401; MFA enforced for the Owner; restricted media never delivered |
| Outgoing traffic | None: 0 mail, 0 enquiries, 0 notifications |
| Cost | No charges; free MariaDB tier; Vercel Pro trial |
| Firewall | Opened 55 min 12 s; closed and verified twice (23:13:17, 23:45:57) |

## 7. Remaining production limitations

**A. The Vercel test as built** (why it is a test, not a production path):
1. **The public site is the static release.** CMS publishing reaches only the database's public read model. A
   `CONTENT_SOURCE=database` build is refused on Vercel (C4), so nothing published in the admin appears on the public
   pages (the test page answers 404, by design).
2. **No uploads (C5).** Vercel functions have no persistent disk and `RAWASY_DATA_DIR` is unset. Production uploads on
   Vercel would need object storage, which is a code change.
3. **Database reachability.** Vercel's functions connect from changing addresses, so the admin works only while the
   database firewall admits every address. A fixed egress costs extra (Static IPs: $100 per project per month;
   Secure Compute: Enterprise only). Production must never rely on `0.0.0.0/0`.
4. **No mail.** `MAIL_TRANSPORT` is unset, so invitations, password resets and notifications are not sent; the
   Owner's set-up link came from the bootstrap CLI.
5. **No stored enquiries.** The quote form is the mail / WhatsApp handoff. Public enquiry collection, SMTP, attachments
   and retention stay off without the Owner's decision.
6. **Indexing.** `robots.txt` (the static release's) reads "Allow". `noindex` comes only from `vercel.json`'s header
   and the login wall.
7. **Plan.** The Pro trial ends on 11 December 2026. Vercel's Hobby plan is for non-commercial use, so a business site
   there would need a paid plan.

**B. The test database service** (MariaDB Cloud free serverless; never for production data):
1. **TLS ends at the provider's MaxScale proxy**, so the app account is REQUIRE NONE. Transport security rests on the
   client's verified TLS and on the endpoint refusing plain text, which the probe re-checks.
2. **The administrator password can't be rotated** on this tier, and it appears in clear in a provider-written binary
   log event. The never-active generated one is there too.
3. **Idle connections end after 30 s;** the pool's idle limit is 15 s. A request that meets a connection the server has
   already ended fails once, and the next one succeeds.
4. **Long transactions over a slow link block the admin.** The content import ran from the Owner's computer over
   IPv6 / NAT64 for 33 minutes in one transaction, and three admin requests meanwhile ended in
   `ER_LOCK_WAIT_TIMEOUT`. Run imports while nobody edits, and close to the database.
5. **No backup** of the test database was taken or scheduled (test data only).

**C. The production path (Namecheap), unchanged by this test:**
1. **Production stays the Namecheap static release.** A9 is ready for staging and blocked for production.
   - Hosting checks H1–H14 stay UNVERIFIED; phase A is in progress (A14 done).
   - P-1: the live domain serves the server's shared certificate.
   - Owner decisions O3–O10 are open (O10: protecting the homepage from being taken offline).
   - Staging needs D2–D8.
2. **The legal pages** (Privacy and Terms) need a verified legal review and explicit approval before launch; they
   block launch.
3. **Media questions:**
   - 21 client logos await review;
   - the 13 held-back files stay restricted;
   - the image-rights questions are in `docs/ASSET_INVENTORY.md`.
4. **Branches.** `vercel-test` is never merged into `claude/new-session-5eijs6` or `main`. Its Vercel-only changes key
   on `VERCEL`.
5. **Dependencies.** `npm audit --omit=dev` was 0 on `bab2217` (Next.js 16.4.5, also on `claude/new-session-5eijs6`)
   on 27 November. New advisories need a fresh audit before any release.
6. **Windows-only test failures** (7 integration, 7 unit; baseline-equal) concern local development on Windows, not
   the Linux hosts.

## 8. QA run for this closure

| Check | Result |
|---|---|
| Vercel deployments and project settings | 1 deployment READY, target none; Vercel Authentication `all`; no domains, password or trusted IPs |
| Vercel billing | `costs_not_found` (no charges) |
| Test database as `rawasy_vt` from the allowed computer | signed in over verified TLS (2.1 s); counts as in section 3 |
| Vercel → database (firewall) | still refused at 23:45:57 (11 s, "could not load … database unavailable") |
| Sign-in attempts in the database | 2 in all; 1 without an account (the 23:08:52 baseline check) |
| Windows Firewall | 0 MariaDB rules (three views); deletions in the firewall log at 21:18 |
| Git | remote `vercel-test`, the 28 `preserve/*` branches, `main` and `claude/new-session-5eijs6` as listed; no code after `bab2217` |
| Evidence | 83 files copied, secret scan clean, 0 manifest mismatches |

Not run: the application suites (no code changed since Stage 1) and the MariaDB Cloud dashboard's usage page (not
readable from here).

## 9. Items for the Owner (the Owner review gate)

1. **Personal review of the website** at https://rawasy-vtest-rawasy-metal.vercel.app, signed in to Vercel. Check:
   - English and Arabic, light and dark, desktop and phone;
   - the quote form's handoff;
   - the 404 pages;
   - that the restricted images are absent.
2. **The admin answers "database unavailable" by design** while the firewall is restricted. Reviewing the CMS needs a
   new, time-boxed D-4 window, which only the Owner can open.
3. **Final Owner acceptance**, or the corrections wanted.
4. **After that, teardown** (runbook §6) when the Owner says so, ideally before the trial ends on 11 December 2026. The
   project and the service are kept until then.
5. **Optional:**
   - delete `D:\Rawasy Metal Vercel Test\local-mariadb` (802 MB);
   - review the pre-existing `node.exe` inbound rules on the Public profile;
   - turn on two-factor authentication for the Vercel account;
   - keep the evidence folder private.

## 10. Known limitations of this closure

- The rules' removal is attributed to the Owner from the firewall log (this Windows account, through WMI), not
  observed.
- The MariaDB dashboard's usage (compute units) was not read.
- The CMS acceptance report keeps its original text; its two corrections are an appended note.

## 11. How to run, next steps

- **Runbook:** `docs/VERCEL-TEST.md`:
  - §3A to open and close a D-4 window, with the exact restoration check;
  - §5 for smoke checks;
  - §6 for teardown.
- **Next:** the Owner's personal review, then final acceptance and the teardown decision. Nothing further is done
  until then.
