# Vercel test — protected Preview deployment and CMS acceptance (2026-11-27)

The Owner's "FINAL VERCEL PREVIEW DEPLOYMENT" brief and the D-4 authorization that followed, on the `vercel-test`
branch. Follows `2026-11-27-vercel-test-db-compat.md`. Times are Riyadh time (UTC+3) unless marked UTC.

## 1. Summary and status

- **Deployed:** one protected **Preview** of commit `bab2217e7aa3899d4eaa6e766880813cb5ab1fc1`, deployment
  `dpl_7dHk5M1rta72jrozmVP5hp1EUekR`, region `cle1`.
  - **Website (behind Vercel login):** https://rawasy-vtest-rawasy-metal.vercel.app
  - **Admin sign-in:** https://rawasy-vtest-rawasy-metal.vercel.app/admin/login
  - **Deployment URL:** `rawasy-vtest-nbuyihahp-rawasy-metal.vercel.app`
- **Website: passed.**
  - Vercel Authentication covers every path.
  - `X-Robots-Tag: noindex, nofollow` is on every answer.
  - All 102 sitemap pages answer 200.
  - English and Arabic × light and dark × desktop and mobile all render correctly.
  - The 13 restricted assets answer 404.
- **CMS: passed.**
  - The Owner (with two-factor authentication) is set up.
  - The approved content is imported: 113 records, 111 published, the **legal pages unpublished**.
  - Edit, preview, publish and audit all work.
  - The media library works, with the 13 items restricted and uploads refused.
  - Access control holds signed out.
  - **No email, enquiry or notification was generated.**
- **Firewall (D-4):**
  - Opened by the Owner at **22:16:55**; deadline 00:16:55.
  - **Closed at 23:12:07** (55 minutes 12 seconds), back to exactly the Owner's computer address (one `/32` entry).
  - **Closure verified** from both sides (section 8).
- **Untouched:** production, Namecheap, the VPS, DNS, `main`, any custom domain, GitHub ↔ Vercel (no Git connection),
  `D:\Rawasy Metal`. No paid resource was used. No password, key or link was shown in chat or output.
- **Recommendation:** technically ACCEPTED for the temporary Vercel test. This is the Owner's decision, not
  self-approved.

## 2. Stage 1 — final verification (before deployment)

| Check | Result |
|---|---|
| Integration suite, MariaDB **12.3.3** (local, 127.0.0.1 only) | **591 / 598** |
| Integration suite, MariaDB **11.4.13** (local, 127.0.0.1 only) | **591 / 598**, the same 7 |
| The 7 failures on the **baseline `b3d5fb6`** (the six affected files, 12.3.3) | the **same 7 fail** (33 / 40) |
| Admin browser suite (Playwright, Chromium 141), 12.3.3, test server on 127.0.0.1 | **176 / 176** |
| Unit tests | 450 / 457; the same 7 fail on `b3d5fb6` on this computer (443 / 450) |
| Lint, typecheck, build, `db:check` | pass |
| Deployment copy | 960 / 960 files byte-identical to `bab2217`; not a Git repository |
| Upload list | 691 files; none of the 13 held-back; no `.env*`, key, docs, tests or migrations |
| `npm audit --omit=dev` | 0 vulnerabilities |

**The Windows-only failures**, with reproducible baseline evidence (all fail identically on `b3d5fb6`):
- **Integration (7):**
  - backup folder and file modes (expected `0700`, got `0666`: Windows has no POSIX modes);
  - five "G. `npm run db:check` passes" subtests (`spawn EINVAL`: Node 22 refuses to spawn `npm.cmd` without a
    shell). `db:check` itself passes.
- **Unit (7):**
  - GNU `tar` format missing;
  - backslash paths (two not-found-boundary tests and one sharp-import test);
  - `O_NOFOLLOW` and symlinks (two tests);
  - a POSIX absolute path becoming `D:\home\…`.

Vercel and production run Linux.

**Disclosed:**
- **Server binding:** the local MariaDB servers first listened on all interfaces for about 2 minutes. `bind-address`
  had been appended under `[client]`, not `[mysqld]`. They held no data and were protected by 27-character random
  passwords; they were stopped, fixed and verified (127.0.0.1 only) before any test ran.
- **Windows Firewall:** it holds four inbound "Allow" rules for the two `mariadbd` programs, from a Windows security
  prompt (section 11).
- **Test harness:** the admin suite's test server ran with `HOSTNAME=127.0.0.1` through one temporary, uncommitted
  line in `e2e-admin/server.mjs`, reverted after the run, because `node.exe` is allowed inbound on the Public profile.
- **Build workers:** the local build ran with 4 workers (`CIRCLE_NODE_TOTAL=4`), because 31 workers ran out of memory.

The local servers, their data and the test credentials were removed afterwards.

**Administrator password:**
- **The rotation was not possible on this provider.** The dashboard offers none. An `ALTER USER CURRENT_USER()` over
  verified TLS was accepted and written to the binary log, but not applied: the stored hash is still the old one.
- **The Owner chose to keep the old password.**
- **The never-active generated password is in the binary log in clear** (worthless; the Owner deleted it).
- **The current password also appears in clear in an earlier, provider-written binary-log event.**
- All temporary credential files were deleted.

## 3. Deployment

- **Vercel's first-deployment rule:** Vercel assigns a project's first deployment to Production, and CLI 65 refused a
  first Preview. With the Owner's decision ("Staged, then remove"):
  1. `deploy --prod --skip-domain` created `dpl_eS5bYj2AA54AhaYY6JiYgHaq4DRk`: `productionUrl: null` (no domain), built
     with the empty Production environment, protected.
  2. The approved **Preview** followed: `environment: preview`, target `null`.
  3. The staged deployment was then **removed**. The project holds **1 deployment, the Preview**, and no Production
     deployment.
- **Build:**
  - `npm ci` installed 403 packages;
  - `node scripts/vercel-withhold.mjs`: "**Held back 13 release files: 0 removed …, 13 already absent**";
  - `next build`: 156 static pages; Ready in about 1 minute.
- **Alias:** `rawasy-vtest-rawasy-metal.vercel.app` → the Preview (equals `ADMIN_BASE_URL`).
- **Project settings:** no Git repository and Git deployments disabled; Vercel Authentication on all deployments, no
  bypass secret; toolbar off; Node 22.x; 14 Preview-only variables (`DB_PASSWORD`, `AUTH_ENCRYPTION_KEY` sensitive).
  No share link or protection bypass was created: the authenticated checks used the Owner's own signed-in Chrome.

## 4. Website verification

- **Outside the login** (no Vercel login): every path on both addresses answers `302` to `vercel.com/sso-api`, with
  no site content. That covers `/`, `/en`, `/ar`, `/admin/login`, media, `robots.txt`, `sitemap.xml` and
  `/api/admin/…`.
- **Behind the login:**
  - **102 / 102** sitemap pages answer 200, each with `X-Robots-Tag: noindex, nofollow`.
  - The localized 404s in English and Arabic are correct, `robots.txt` and `sitemap.xml` load, and the image
    optimizer serves allowed images.
  - `robots.txt` itself still reads "Allow" (the static release's file); the header and the login wall both apply on
    top of it.
- **Matrix:**
  - **Desktop:** English light and dark, Arabic dark and light, at 1707 px wide.
  - **Mobile:** 390 px frames in English and Arabic, in light and dark.
  - `lang` / `dir`: `en` / `ltr`, `ar-SA` / `rtl`, the layout mirrored, and the theme kept across pages.
  - **No horizontal overflow** anywhere; the phone menu button and quote button are present.
  - No console errors, and no runtime errors during the checks.
- **Quote form:** `action="mailto:…"` handoff with WhatsApp as the alternative. No server action, and no form posts
  to the site.

## 5. CMS verification (inside the D-4 window)

| Area | Result |
|---|---|
| **Vercel → database** | Proven by the Owner's password setup on the deployed site (the token read and written in the database), then the dashboard and every admin page |
| **Owner account** | the Owner's address (as given), "Rawasy Metal", role Owner, active, the only user. Created by `admin-bootstrap.mjs` as `rawasy_vt`; the one-time link went only into an owner-only file, opened by the Owner, then deleted |
| **Two-factor authentication** | **Enabled** (10 recovery codes). The brief said to skip it, but the app requires it for Owners by design, and it was not bypassed. The Owner enrolled an authenticator at the first sign-in |
| **Content import** | `content-import.mjs --owner=…` **without `--legal-reviewer`**: 113 created, **111 published**, 33 minutes over this link. **Privacy and Terms imported as working copies, not published** (verified in `published_documents`). 33 referenced release media left out because the library doesn't deliver them: the 12 restricted, plus 21 client logos pending review |
| **Editing, preview, publishing** | A test page `vercel-smoke-test` ("Vercel smoke test (temporary)", hidden from menus, not indexed, not in the sitemap). The publication checks first refused it, correctly (languages not complete, no layout). Then: both languages marked complete; the layout set up in the page builder with its live preview; the section filled in English and Arabic; the private preview checked (English light, Arabic dark, `noindex`); **published as revision 5 at 23:06** |
| **Audit log** | `page.create`, `page.update`, `layout.initialize`, `section.update`, `page.publish` "without review (revision 5)"; the bootstrap, setup, sign-in, two-factor, content import, media import and migrations, each with its actor |
| **Public site unchanged** | `/en/vercel-smoke-test` and `/ar/…` answer **404** (the static release serves no CMS pages, by design); `/en`, `/ar` and the sitemap are unchanged |
| **Media** | 143 items, thumbnails generated on Vercel (sharp, C2); **13 restricted**, with no thumbnails, preview hidden and "Deliverable now: No"; **upload refused**: "Media storage is not configured on this server (RAWASY_DATA_DIR)" (C5) |
| **Admin headers** | `Cache-Control: private, no-store`, `X-Robots-Tag: noindex, nofollow`, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy: same-origin`, a CSP |
| **Access control (signed out)** | Sign-out → `/admin/login?signed_out=1`. Dashboard, pages, media, users, audit, enquiries and the private preview all → the sign-in form. An unknown admin address → 404. Admin APIs (thumbnail, original file, opening an upload) → **401** |
| **Enquiries and forms** | Inbox: "No enquiry yet". Quote form: "Handoff (today): the visitor sends the prepared request; nothing is stored" |

## 6. Database and security verification

- **No outgoing traffic:** `email_outbox` **0** rows, and enquiries, files, notes and status history **0**, after
  setup, sign-ins, two-factor, the import, edits and publishing. Mail is unconfigured on Vercel (`MAIL_TRANSPORT` not
  set).
- **Published documents:** 112 (certificate 3, client 21, form 1, industry 8, machine 6, menu 4, ordering 7, page 12,
  project 34, project category 9, service 6, site settings 1). `public_media` holds 108.
- **Restricted assets:**
  - in the database: 13 `restricted`, flagged, with 0 `public_media` rows;
  - on the website: 404 directly and through the image optimizer, and referenced by no page;
  - in the build: "13 already absent".
- **Transport:** the app's connections use verified TLS 1.3 to `DB_HOST`, anchored in the pinned CA (official probe,
  previous report).
- **Vercel runtime errors** during the window:
  - 3 × "admin database unavailable (ER_LOCK_WAIT_TIMEOUT)", at 22:33, 22:51 and 22:59, on `POST /admin/settings`,
    `/admin/login` and `/admin`: someone used the admin while the 33-minute import held the Owner's account row
    (section 10);
  - 1 × `ETIMEDOUT` at 23:13:16, from the deliberate post-closure check.

## 7. Vercel and MariaDB usage

- **Vercel:**
  - Pro trial; the billing API returns "costs not found" for 25–28 November (no charges);
  - 2 builds (about 2.5 and 1 minutes), 1 live Preview deployment;
  - no paid add-on (no Static IPs, no Secure Compute).
- **MariaDB Cloud** (free serverless):
  - `rawasy_vtest` is about **10 MiB** in 88 tables;
  - `rawasy_vt` has no open connections now;
  - no paid feature used.
  - The dashboard's own usage page (compute units) was not readable from here: the Owner can glance at it.

## 8. Firewall: the window and its restoration

| Event | Time | Verified by |
|---|---|---|
| Opened (`0.0.0.0/0` added beside the Owner's computer address (one `/32` entry)) | **22:16:55** (19:16:55 UTC) | the Owner's password setup on the deployed site |
| Baseline before closure | 23:10 | the deployed sign-in with a made-up account answered "Sign-in failed. Check the email address and password" (the database reached) |
| **Closed** (`0.0.0.0/0` removed) | **23:12:07** | — |
| Vercel locked out | 23:13:17 | the same sign-in took 11 s and answered "The admin could not load this page. If the database is unavailable …"; runtime log `AdminUnavailableError … (ETIMEDOUT)` |
| The Owner's computer still allowed | 23:13:19 | `rawasy_vt` signed in over verified TLS through the Owner's computer address |

**Exact restoration procedure** (for any future window):
1. In MariaDB Cloud → service `rawasy-vtest` → IP allowlist, delete `0.0.0.0/0`.
2. Check that exactly one entry remains: the Owner's computer address (one `/32` entry).
3. Verify the closure:
   - the deployed admin's sign-in with a made-up account must answer "could not load … database unavailable" (not
     "Sign-in failed"), with `ETIMEDOUT` in Vercel's runtime log;
   - from the computer, `node --env-file=.env.vtest scripts/vercel-db-probe.mjs` (or a sign-in) must still connect.

## 9. Test data now in the test database

- the Owner account;
- the imported content;
- the test page `vercel-smoke-test` (published in the CMS only);
- 2 failed sign-ins for `closure-check@example.invalid` (the closure checks);
- the audit trail of all of it.

All of it goes at teardown with the database (runbook §6).

## 10. Remaining limitations

1. **The admin works on Vercel only while the firewall admits Vercel.** It is closed now, so the deployed admin shows
   "database unavailable". The public static site needs no database and keeps working behind the login.
2. **The import holds the admin's locks over a slow link.** The content import is one transaction (all or nothing);
   over this link it held the Owner's account row for 33 minutes, and the Owner's sign-ins and saves failed meanwhile
   (`ER_LOCK_WAIT_TIMEOUT`). Run imports when nobody is editing (now in the runbook). On a database near the app it
   takes seconds.
3. **The administrator password can't be rotated on this serverless tier**, and it is in an earlier binary-log event
   in clear (provider-written). Only binlog-privileged accounts can read it; `rawasy_vt` cannot.
4. **Two-factor authentication is enforced** for Owners; it was not, and cannot be, skipped without weakening the app.
5. **`robots.txt` reads "Allow"** (the static release); `noindex` comes from the header and the login wall.
6. **Windows-only test failures** (section 2) are not fixed: they are outside the vercel-test scope and are
   baseline-identical.
7. **This computer's direct IPv4 path to the database is blocked by its network**, not by the firewall: it stayed
   blocked while `0.0.0.0/0` was open, so it could not be used to judge the firewall. Local commands use IPv6 / NAT64
   with `NODE_OPTIONS=--network-family-autoselection-attempt-timeout=5000`.

## 11. Items for the Owner

1. **Acceptance** of this report.
2. **Teardown when finished** (runbook §6): delete the Vercel project, delete the MariaDB Cloud service, discard
   `.env.vtest` and the test folders, end or downgrade the Pro trial (expires 11 December 2026).
3. **Windows Firewall:** remove the four `mariadbd` Allow rules in an elevated PowerShell:
   `Get-NetFirewallApplicationFilter | Where-Object Program -like '*local-mariadb*' | Get-NetFirewallRule | Remove-NetFirewallRule`.
   And, if no longer wanted, delete `D:\Rawasy Metal Vercel Test\local-mariadb` (802 MB).
4. **Owner session:** sign in again only when the firewall is opened again; the browser session was signed out at
   the end of the tests.

## 12. Next steps

The Owner reviews the site behind the Vercel login. Any further admin use needs a new, time-boxed D-4 window. Then
teardown.

## Correction (closure, 27 November 2026, 23:50)

Found during the closure (`2026-11-27-vercel-test-closure.md`, section 4); the text above is kept as written.
- **Windows Firewall** (section 2 "Disclosed" and section 11 item 3): the four `mariadbd` Allow rules no longer
  existed when this report was written. The firewall log shows them deleted at 21:18:22 and 21:18:31 by the Owner's
  Windows account through WMI (the elevated `Remove-NetFirewallRule` given in the Stage 1 report); none of this
  session's tool calls removed them. Nothing is left to remove.
- **The closure checks' sign-ins** (sections 8 and 9): the database records **one** failed sign-in for
  `closure-check@example.invalid`, at **23:08:52** (the baseline, written "23:10" above), not two. The checks after the
  closure (23:13:17 and, at the closure, 23:45:57) never reached the database, so they left no row.
