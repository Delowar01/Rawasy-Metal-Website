@AGENTS.md

# RAWASY Metal Website — project memory

## How the user wants reports

- When a task or stage is finished, send a **complete report inside one copyable code block**. Use a
  four-backtick markdown fence (````markdown) so it copies cleanly in one go.
- Cover: summary and status, what was delivered, QA actually run and its results (say plainly if
  something failed or was skipped), items needing RAWASY's confirmation, known limitations, how to
  run, and next steps.
- Also save the report as `docs/reports/YYYY-MM-DD-<topic>.md`, then commit and push it with the work.
- Latest report: `docs/reports/2026-11-27-v6-security-vercel-test-branch.md` (the Owner's V1–V6: Next.js 16.4.1 →
  16.4.5 verified and done, `414a856`; the `vercel-test` branch with C1–C5, `b3d5fb6`, verified locally; the MariaDB
  Cloud free tier conditional on the probe; deployment NO-GO until the account steps and the Owner's approval)
  (earlier: `2026-11-27-vercel-test-deployment-assessment.md` (a temporary Vercel test deployment, read-only assessment:
  the static site + the Admin / CMS feasible with Vercel-only changes C1–C5; the database-backed public site not as
  built; Next.js 16.4.1's 7 new moderate advisories; decisions V1–V6; nothing created or deployed),
  `2026-11-16-admin-a9-phase-a-hosting-assessment.md` (the phase A evidence log, in progress: A14 done, P-1),
  `2026-11-16-admin-a9-f1-correction-hosting-preflight.md` (Admin / CMS program, A9 F-1
  correction and Namecheap preflight assistance — a fixed page that is not live gets the localized 404 in database
  releases, the static release byte-identical; the read-only phase A checklist `A9-STAGING-PACKAGE.md` §1A; H1–H14 still
  UNVERIFIED pending the account's evidence; staging NOT yet authorizable, phase A is; production BLOCKED),
  `2026-11-16-admin-a9-staging-preflight.md` (A9 acceptance and Namecheap staging preflight, read-only — H1–H14
  all UNVERIFIED, the proposed staging configuration, the Owner decisions D1–D8, the 13-item staging GO/NO-GO, the legal
  pages unpublished rehearsed locally; finding F-1),
  `2026-11-15-admin-a9-final-acceptance-staging-readiness.md` (Admin / CMS program, A9 final
  acceptance review and staging readiness — the independent review's findings corrected, the database-mode publishing
  E2E, the five investigations, the fresh-clone regression and parity, the hosting checklist, the staging execution
  package `docs/admin/A9-STAGING-PACKAGE.md`, the Owner decisions O1–O9, READY for staging / BLOCKED for production),
  `2026-11-13-admin-a9-migration-database-site.md` (Phase A9 — the static content import, publication through
  A8, the database-content website behind `CONTENT_SOURCE`, public media and redirects in database mode, local
  implementation only; the A8 closure; the security review; the static-vs-database parity proof; the drills; the hosting
  checklist and the cutover runbook for approval),
  `2026-11-06-admin-a8-publishing-revisions-audit-backup.md` (Phase A8 — publishing, revisions, the reference
  index, slug redirects, the audit log viewer, backup and restore tools, carried hardening; the restore drill),
  `2026-11-06-admin-a7-forms-enquiries.md` (Phase A7 — forms and enquiries; its last section, "A7 FINAL
  CORRECTION AND CLOSURE": the inbox search kept out of every address, the keyboard walkthrough, the closure QA and
  freeze), `2026-10-30-admin-a6-global-site-controls.md` (Phase A6 — global site controls; its last section, "A6 FINAL
  CORRECTION AND CLOSURE": the Contact preview correction, the closure QA and freeze),
  `2026-10-30-admin-a5-final-correction.md` (Phase A5 — final security and data-preservation correction:
  Next.js 16.4.1 / Zod 4.6.6, unsaved builder work when a session ends),
  `2026-10-30-admin-a5-acceptance-review.md` (Phase A5 — acceptance review, readiness and the A6 plan),
  `2026-10-16-admin-a5-page-builder.md` (Phase A5 — Page builder, local implementation only; its "A5 FINAL CORRECTION"
  section is at the end),
  `2026-10-16-admin-a4-media-library.md` (Phase A4 — Media library),
  `2026-10-15-admin-a3-core-cms.md` (Phase A3 — Core CMS; its "A3 CORRECTION 1" section is at the end),
  `2026-10-09-admin-a2-auth-rbac-shell.md` (Phase A2 — authentication, RBAC, database foundation and admin
  shell; its "A2 CORRECTION 1", "A2 CORRECTION 2" and "A2 FINAL VISUAL CORRECTION" sections are at the end),
  `2026-10-09-admin-a1-architecture.md` (Phase A1, design only; its "A1 CORRECTION 1" section is at the end),
  `2026-10-09-namecheap-stellar-plus-adapter.md` (its Correction 1 and 2 sections are at the end),
  `2026-10-09-stage-1j-release-candidate.md`, `2026-10-08-stage-1i-correction-3.md`, `2026-10-06-stage-1i-correction-2.md` with its census `2026-10-06-stage-1i-correction-2-census.md`,
  `2026-10-05-stage-1i-correction-1.md`, `2026-10-05-stage-1i-motion-polish.md`,
  `2026-10-04-stage-1f-project-details.md`,
  `2026-10-03-stage-1e-capabilities-machinery.md`, `2026-10-02-tm3-correction-2.md`,
  `2026-10-02-tm3-correction-1.md`, `2026-10-02-tm3-shared-polish.md`, `2026-10-02-tm2-6-retirement.md`, `2026-10-02-tm2-5-projects.md`, `2026-10-02-tm2-4-services.md`,
  `2026-10-01-tm2-3-about-industries-clients-certificates.md`, `2026-10-01-tm2-2-contact.md`, `2026-10-01-tm2-1-correction-1.md`,
  `2026-10-01-tm2-1-inner-kit-legal-404.md`,
  `2026-09-30-tm2-decision-register.md`,
  `2026-09-29-tm2-migration-plan.md`,
  `2026-09-29-tm1-navigation-correction.md`,
  `2026-09-28-tm1-homepage-migration.md`, `2026-09-28-a-v2-hero-loop.md`,
  `2026-09-28-a-v2-background-optimization.md`, `2026-09-27-a-v2-background-motion.md`, `2026-09-26-a-v2-refinement-pass-2.md`, `2026-09-25-a-v2-signature-correction.md`, `2026-09-25-modern-commerce-a-v2.md`, `2026-09-25-modern-commerce-theme-lab.md`, `2026-09-25-stage-1D-service-pages.md`, `2026-09-25-visual-redesign-v2.md`,
  `2026-09-24-stage-1C-V-visual-enhancement.md`,
  `2026-09-24-stage-1C-core-inner-pages.md`,
  `2026-09-24-stage-1B-typography-correction.md`, `2026-09-24-phase-1-stages-1A-1B.md`).
- The user's stage briefs list numbered report items; answer every one of them, in order.

## Where the project stands

- Phase 1 is the public website only. Work is pushed on `claude/new-session-5eijs6`.
- **Stages 1A (foundation) and 1B (homepage) are approved.** Stage 1C (core inner pages: about,
  services overview, industries, clients, certificates, contact / quote, privacy, terms) is built
  (commit `74bf5c3`). The user found it too flat; Stage 1C-V (commit `ed4a622`) followed and was
  **not approved**. The **Visual Redesign V2** correction pass followed (report
  `2026-09-25-visual-redesign-v2.md`): new palette, borders, shadows, cards, Sora/Manrope, the
  Projects overview brought forward from 1F, a rebuilt About page, an expanded homepage intro, an
  unnumbered clients wall and a contact map. **The user approved V2 with conditions** (in the 1D
  brief): keep the V2 visual system, leave the contact map as it is, and keep the open items (RAWASY's
  Google Maps place link, image rights, the two moderate shell accessibility findings for 1I/1J).
- **Stage 1D (the six service detail pages)**: TM-2 decision D3 kept 1D's content and structure; its visual approval
  was given on the migrated Modern Commerce versions, built in TM-2.4 ("TM-2.4 APPROVED — BEGIN TM-2.5"). Never
  self-approve a stage. **Stage 1E (Capabilities & Machinery) is approved** (the user's "STAGE 1E APPROVED — BEGIN STAGE
  1F"; report `2026-10-03-stage-1e-capabilities-machinery.md`; rollback checkpoint `preserve/pre-stage-1e` at `ca672d7`);
  Capabilities stays `review`. **Stage 1F (the project pages: source-strict project records, not case studies) is
  approved** (the user's "STAGE 1F APPROVED — BEGIN STAGE 1I"; report `2026-10-04-stage-1f-project-details.md`; rollback
  checkpoint `preserve/pre-stage-1f` at `c2aed58`); the project pages stay `review`. Stages 1G and 1H needed no batch
  (Clients, Certificates, Contact and both languages were already built). **Stage 1I (motion and interaction polish: one
  coherent motion system, no redesign, no new content) is built** (report `2026-10-05-stage-1i-motion-polish.md`;
  implementation commit `c2fb607`, test-only fix `528f53a`; rollback checkpoint: GitHub branch `preserve/pre-stage-1i` at
  `b1f4fe1`, the last commit before 1I). It passed the user's independent review except one accessibility condition: text
  passed through a contrast-breaking opacity in the Capabilities machine change and the certificate dialog's opening and
  closing. **Stage 1I correction 1** fixes that (report `2026-10-05-stage-1i-correction-1.md`; implementation commit
  `1f7b9fc`, CSS only, plus `e2e/commerce-motion-contrast.spec.ts`) and **is approved and locked** (the user's "Stage 1I
  Correction 1 is independently APPROVED"). **Stage 1I correction 2** closes the same defect everywhere else words faded:
  the homepage machinery, the scroll reveals, the homepage entrance, the Services dropdown, the phone menu sheet and the
  homepage project cards' label (census `2026-10-06-stage-1i-correction-2-census.md`, taken before those changes; report
  `2026-10-06-stage-1i-correction-2.md`; implementation commit `75d7f73`, CSS only, plus the extended spec; a separate
  lockfile-only commit `f492577` patched `sharp` 0.35.5 and `source-map-js` 1.2.2 for two production advisories published
  after correction 1, proven to change nothing served) and **is approved and locked** (the user's Stage 1I correction 3
  brief). Its one measured worsening, left for the user: the Arabic homepage's CLS at 1440 rose 0.0390 → 0.0459 (the same
  late Arabic-font shift, now counted on hero words that no longer fade in; the fix is the 1J Arabic font preload).
  **Stage 1I correction 3** closes the last two colour transitions that swapped a label or an icon with its own fill: the
  Projects filter toggle (`.pj-chip`, its label against its fill, AA; about 1:1 at 53 ms before) and the certificate
  preview's open indicator (`.ct-plate-open`, an aria-hidden plus icon — graphical, not text, held to 3:1; 1.016:1 at 70 ms
  before, light theme). Both swap colours at once; the toggle's border still eases and the preview still lifts (report
  `2026-10-08-stage-1i-correction-3.md`; implementation commit `64f9e60`, CSS only, plus the extended spec). **Stage 1I is
  fully approved** (the user's "STAGE 1I FULLY APPROVED — BEGIN STAGE 1J").
- **Stage 1J (the release candidate: security, accessibility, SEO, performance and publication QA) is built** (report
  `2026-10-09-stage-1j-release-candidate.md`; rollback checkpoint: GitHub branch `preserve/pre-stage-1j` at `f69e2fa`, the
  last commit before 1J) and awaits the user's independent approval. Its commits, each on its own: `f299bb9` Next.js
  16.3.6 → 16.3.8 (the user's brief authorized exactly this patch; `npm audit --omit=dev` 0); `ffd8c93` the Arabic faces
  preloaded on Arabic pages only; `86bb8ac` the Projects toggles' forced-colours focus ring (`Highlight`); `7abd622` the
  theme switch, page changes and the gallery's joining/leaving cards without a fade; `e5b89b0` the theme lab retired and
  `0eefcd8` the strings and exports nothing read removed; `1158a5e` the share images regenerated in the MC design;
  `caf01fb` every route `review` → `published`; `65e6eed` Node 22.22.2 (`.nvmrc`, `engines`), the README's Windows
  commands and `.env.example`; `bfda6b0` keyboard focus inside sideways rows (see "Motion system"); `ace4bed` the project
  pages' wrapped related-service links 24 px apart (WCAG 2.5.8; `.pd-inline` row gap 0.35rem). Final QA: a fresh clone of
  `e1f85f0` (the last tree with code, docs only after it) passed `npm ci`, lint, typecheck, build, 612 / 612 E2E and
  `npm start`, and builds the same output as the QA build. **Open for the user:** the
  frozen homepage's cards enlarge some profile photos (`object-fit: cover` in fixed frames: up to 1.40× on desktop, 1.84×
  on a phone card) — the TM-1-approved design, left unchanged; every other page stays ≤ 1.0×. Also for the user: on a
  throttled phone link (1.6 Mbit/s, 4× CPU) the 8 Arabic preloads share the link with the stylesheet, so Arabic pages
  without a large first-screen picture paint later (+60 to +288 ms; others earlier, worst LCP 2,668 → 2,320 ms, CLS 0);
  preloading fewer files is the offered option (report item 40), not done. Never self-approve; **do not
  deploy** (no hosting, DNS, tunnel or external publication) until the user says so. Do not start Phase 2 (admin panel)
  during Phase 1.
- **The production host is Namecheap Stellar Plus** (cPanel → Setup Node.js App, Phusion Passenger, Node 22.x). The
  user's "PRODUCTION RELEASE ACTIVATION" brief stopped at an unidentified host; their "NAMECHEAP STELLAR PLUS — HOSTING
  ADAPTER" brief followed. **The hosting adapter is built and proven locally** (report
  `2026-10-09-namecheap-stellar-plus-adapter.md`; implementation commit `2043981`; rollback checkpoint: GitHub branch
  `preserve/pre-namecheap-adapter` at `422c397`, the approved RC) and awaits independent review: root `server.js` (see
  "Where things live") and `"start": "node server.js"`; README section "Namecheap Stellar Plus deployment" (local Linux
  build, the archive's `tar` command, cPanel settings, Run NPM Install, smoke checklist, logs, DNS warning, rollback).
  Proof: a clean clone of `2043981` passed `npm ci`, audit `--omit=dev` 0, lint, typecheck, build and the full E2E suite
  against `server.js` (612 / 612); the README flow rehearsed on a fresh clone (archive, production-only install in
  another folder) started in 482 ms, passed the smoke checks (36 / 36) and the full suite (610 / 612 on a cold image
  cache — the Next.js image-optimizer defect in "Gotchas learned" — then 612 / 612 after a restart and a warm-up);
  `server.js` and `next start` gave 184 / 184 identical HTTP answers and 1,484 / 1,484 identical optimized images; the
  build equals the RC's. **Correction 1 (archive safety + image warm-up) is built** (the user's "NAMECHEAP ADAPTER —
  CORRECTION 1" brief; section "Correction 1" at the end of the same report; commits `e0d62b0` and `79cdff5` (the route
  cache left out), scripts and README only) and awaits independent review: `scripts/package-namecheap.mjs` packs the
  archive without the ten held-back photos and checks it, `scripts/warm-images.mjs` warms the image cache after a start
  (see "Where things live"); the README's packaging, update, smoke and warm-up steps follow them. Proof: clean clones
  of both commits passed `npm ci`, audit `--omit=dev` 0, lint, typecheck, build (equal to `2043981`'s) and the
  packaging check; the first clone's first E2E run (cold image cache) hit the image defect again (610 / 612), then
  612 / 612 after a restart and the warm-up; each package (extracted, production install, `server.js`): the ten
  held-back addresses 404, 138 / 138 public files and 102 / 102 pages, 1,484 / 1,484 WebP sizes, 612 / 612 after its
  warm-up; warm-up at most 2 requests open (counting proxy), peak 471 MiB (436 at 1 at a time). The image defect's fix
  (a Next.js upgrade) needs the user's authorization. **Correction 1 is approved** (the user's Correction 2 brief).
  **Correction 2 (the three held-back Laser Engraving images) is built** (section "Correction 2" at the end of the same
  report; implementation commit `c1841ef`, script and README only) and awaits independent review: `HELD_BACK_MEDIA` in
  `scripts/package-namecheap.mjs` lists `services/engraving-nameplates`, `services/engraving-wood` and
  `services/engraving-rotary` by media ID (resolved through the registry; an unknown ID or missing file fails the run),
  13 files held back in all. Proof: a clean clone of `c1841ef` passed `npm ci`, audit `--omit=dev` 0, lint, typecheck,
  build (equal to Correction 1's) and the packaging check (the archive is Correction 1's minus exactly those three); the
  package: the 13 addresses 404 (`/_next/image` 400), the Laser Engraving page 200 with its drawn plate and no image,
  135 / 135 public files, 102 / 102 pages, 68 / 68 project pages, warm-up 1,484 / 1,484, E2E 612 / 612 after the warm-up.
  **Still not allowed:** uploading to Namecheap, connecting the domain, DNS or nameserver changes, installing
  SSL, fast-forwarding `main`, removing the legal pages' pending notes (they block launch), external publication — each
  needs the user's explicit go-ahead.
- **Admin / CMS program (A1 → A9, roadmap locked by the user).** Locked phases: A1 Architecture & Database Foundation ·
  A2 Authentication, RBAC & Admin Shell · A3 Core CMS · A4 Media Library · A5 Page Builder / Visual Editor · A6 Global Site
  Controls · A7 Forms & Enquiries · A8 Publishing, Versions, Audit & Backup Safety · A9 Full Content Migration & Complete
  QA — never merge, reorder, skip or silently expand them; report any scope change for the user's approval first.
  **A1 (design, with Correction 1) is approved and closed** (the user's A2 brief: "A1 IS APPROVED AND CLOSED"; report
  `2026-10-09-admin-a1-architecture.md`; rollback checkpoint `preserve/pre-admin-a1` at `74220ea`). **Phase A2 is built —
  local implementation only** (the user's "PHASE A2 — AUTHENTICATION, RBAC, DATABASE FOUNDATION & ADMIN SHELL — LOCAL
  IMPLEMENTATION ONLY" brief; report `2026-10-09-admin-a2-auth-rbac-shell.md`; rollback checkpoint: GitHub branch
  `preserve/pre-admin-a2` at `ed6b652`) and awaits independent review. Its commits, each on its own: `00ec00b` database,
  dependencies and migration CLI; `240607e` authentication, sessions, invitations, password reset; `58adaf8` two-factor,
  user management, server CLIs; `d50d5da` proxy admin branch, nonce CSP, admin/API headers; `36dcda6` admin shell and UI;
  `e82ba0e` unit, MariaDB integration and admin browser tests; `1677a48` the reset page without the database; `0275c7c`
  the unused CONTENT_SOURCE reader dropped; `45ec91e` README, `.env.example`, project memory; `ce6a63b` the eight
  findings of an independent code review fixed, each with a test that fails on the code before (see "Phase A2
  implementation" below); `7f97207` docs; `20bef7a` the API headers scoped to `/api/admin/**` and `/api/internal/**` (the
  full public suite's one A2 failure). Final QA on a fresh clone of `20bef7a`: `npm ci`, audit `--omit=dev` 0, lint,
  typecheck, build with no database settings, public 612 / 612 (one earlier run 611 / 612 on a pre-existing race of the
  frozen homepage showcase, the same rate on the baseline: see the gotcha), unit 15 / 15, integration 83 / 83, admin
  24 / 24. The public site is frozen and proven unchanged against `preserve/pre-admin-a2` (report, item "public freeze
  proof"): files, stylesheets, modules, 102 pages over HTTP and 238 screens. The user's review did not approve A2 yet:
  **A2 Correction 1 is built and accepted** (the user's "PHASE A2 — CORRECTION 1" brief; section "A2 CORRECTION 1" at the
  end of the A2 report; checkpoint `preserve/pre-admin-a2-correction1` at `b47d8e5`; the Correction 2 brief: "The
  Correction-1 architecture and the four requested fixes are accepted"). Its commits, each
  on its own: `0a7a3c9` a rotated or revoked token never authenticates (the 30-second grace alias is gone); `7d55e4a`
  100-bit recovery codes; `c844c27` at most 5 password checks per email before any hash; `d09cb4b` the `ADMIN_ENABLED`
  gate; `ba53a3e` the fixes of a focused security review (no session from a password replaced during the sign-in, no
  change by a session revoked mid-request, idempotent email normalisation, invitations withdrawn with their inviter's
  authority); `4eab6d3` credential-check slots freed, never deleted; `d9bec5a` a second review pass (the acting user
  checked under its own row lock, the rank rule re-decided under the lock for unlock and sign-out, `lockActor`,
  `rotateIfDue` locks the user first, a lost hash upgrade re-checked, re-enabling retires reset links); `ddf7b71` a third
  pass (an invitation link carries its issuer's authority, never more; credential-check slots inserted in key order);
  `6ac8c55` a fourth pass (nothing decided on an older state of an account; one snapshot per request; only the newest
  Owner setup link, none once an Owner is active); `89edcc5` a fifth pass (every user-management change decided on the
  account's fingerprint as its page showed it; a sign-out also ends the session it rotated into; REPEATABLE READ set per
  connection; removing 2FA withdraws reset links; expired rows revoked too; recovery codes at step-up audited); `b66468d` a
  sixth pass (the role boxes rebuilt with the page's fingerprint; the unlock decided on the lock and the attempts the page
  showed; the access fingerprint holds only what its decisions depend on); `da3e5a3` a seventh pass (a fingerprint per kind
  of decision: a 2FA reset also on the password, an unlock also on the access; the roles form `autocomplete="off"`);
  `98735f9` an eighth pass (the 2FA reset no longer refused by wrong passwords alone; the emergency 2FA CLI locks the user
  first); `d21e222` a ninth pass (the 2FA reset also sees every sign-in and session since the page; the emergency CLI reports
  each user and goes on). A tenth pass reviewed `d21e222`'s diff: no High or Medium defect, no old-credential path; its Low
  and Info items are in the report's item 32. Final QA on a fresh clone of `d21e222`: `npm ci`, audit `--omit=dev` 0, lint,
  typecheck, build with no database settings, `db:check`, unit 26 / 26, integration 157 / 157, admin 44 / 44, public
  611 / 612 then 612 / 612 in a second full run (the one failure a Chromium view-transition timeout under load: 20 / 20 on
  this build and on the baseline), and the public site proven unchanged against `preserve/pre-admin-a2` again (files,
  stylesheets, modules, 102 pages over HTTP in three gate-off settings, 237 screens).
  **A2 Correction 2 passed the independent security review and is locked** (the user's "PHASE A2 — FINAL VISUAL
  CORRECTION" brief: `f0498dd`, the role-promotion boundary, `addsPrivilege`, `rolesVersion`, recovery-code protection,
  role removals, the `ConfirmAction` freeze and every Correction 1 protection approved; do not redesign them) (the
  "PHASE A2 — CORRECTION 2 / STALE PASSWORD / ROLE-PROMOTION BOUNDARY" brief; section "A2 CORRECTION 2" at the end of
  the A2 report; checkpoint `preserve/pre-admin-a2-correction2` at `bca33aa`). Its commits: `6ccd43a` a role change that
  adds privilege is decided on the account's credentials as its page showed them (see "Security invariants from A2
  Correction 2"); `f0498dd` the final review's one fix (a confirmation dialog sends the fingerprint it opened with).
  Final QA on a fresh clone of `f0498dd`: `npm ci`, audit `--omit=dev` 0, lint, typecheck, build with no database
  settings, `db:check`, unit 30 / 30, integration 164 / 164, admin 47 / 47, public 612 / 612 in the first full run, and
  the public site proven unchanged against `preserve/pre-admin-a2` (files, stylesheets, modules, 102 pages over HTTP in
  three gate-off settings, 236 screens). Owner decision, final for A2: Editor → Reviewer stays privilege-adding (refused
  after a password change until the page is reloaded). **The A2 final visual correction is built** (the "PHASE A2 —
  FINAL VISUAL CORRECTION" brief; section "A2 FINAL VISUAL CORRECTION" at the end of the A2 report; `b4bf194`,
  `admin.css` only: `.adm-entry-card .adm-btn { white-space: normal; text-align: center }`, so entry-page button labels
  wrap on phones instead of pushing the card and the page past the screen).
  QA on a fresh clone of `b4bf194`: `npm ci`, audit `--omit=dev` 0, lint, typecheck, build, admin 47 / 47 (and
  `db:check`, unit 30 / 30, integration 164 / 164; public build output identical to `f0498dd`'s apart from the build id;
  no second public E2E run, per the brief). Evidence `rawasy-a2-final-evidence.zip` (not committed): 127 captures, 9
  contact sheets, 0 horizontal overflow (8 before), desktop control boxes identical.
  **A2 is approved and closed**, final visual signoff included (the user's A3 brief: "A2 … is independently FULLY
  APPROVED and CLOSED").
  **Phase A3 (Core CMS) is built — local implementation only** (the user's "PHASE A3 — CORE CMS / … / DO NOT START A4"
  brief; report `2026-10-15-admin-a3-core-cms.md`; rollback checkpoint: GitHub branch `preserve/pre-admin-a3` at
  `dcd089d`) and awaits independent review: see "Phase A3 implementation" below. Its commits, each on its own: `d85d2f2`
  schema, migrations 0002/0003, permission and CMS registry; `c6b70e0` the Core CMS services and their integration
  tests; `a4c9d5c` unit tests; `861c6e7` the shared editor, list, order and restriction UI and the Server Actions;
  `1465ecd` Pages and Services; `921e47f` Projects, categories and restrictions; `eb9cd7c` Machinery and Industries;
  `af9439b` Clients and Certificates; `e3c7239` the CONTENT navigation and dashboard counts; `f24f870` browser tests;
  `221fea7` README; `a7e501e` the focused security review's fixes (4 Low, 4 Info; no High or Medium); `e2c67db` phone
  list rows keep the title cell's lines apart. Final QA on a fresh clone of `e2c67db`: `npm ci`, audit `--omit=dev` 0,
  lint, typecheck, build with no database settings, `db:check`, unit 90 / 90, integration 243 / 243, admin 63 / 63,
  public 612 / 612 in the first full run, and the public site proven unchanged against `preserve/pre-admin-a3` (files,
  stylesheets, modules, 102 pages over HTTP in three gate-off settings, no public database connection with the admin on,
  237 screens); evidence `rawasy-a3-evidence.zip` (not committed): 108 captures, 0 horizontal overflow.
  The independent review substantially approved A3 but did not close it: **A3 Correction 1 is built — local only** (the
  user's "PHASE A3 — CORRECTION 1 / CROSS-RECORD RELATION INTEGRITY + LANGUAGE-COMPLETENESS SINGLE SOURCE" brief; section
  "A3 CORRECTION 1" at the end of the A3 report; checkpoint `preserve/pre-admin-a3-correction1` at `a7e6637`) and awaits
  independent review. Its commits: `b7038b1` a project keeps a service that features it (the featured-project invariant,
  see "Phase A3 implementation"); `6e531f9` its tests; `1237f86` one definition of language completeness
  (`src/server/cms/translated.ts`); `ded2734` the drift tests. Final QA on a fresh clone of `ded2734`: `npm ci`, audit `--omit=dev` 0, lint, typecheck,
  build with no database settings, `db:check`, unit 132 / 132, integration 258 / 258, admin 64 / 64, public 612 / 612 in
  the first full run, and the public site proven unchanged against `preserve/pre-admin-a3` (files, stylesheets, modules,
  102 pages over HTTP in three gate-off settings, no public database connection with the admin on, 238 screens); evidence
  `rawasy-a3-final-evidence.zip` (not committed): 143 captures, 0 horizontal overflow. Offered to the Owner, not done:
  relation rows written as a diff (overlapping saves of related records deadlock once, then retry: see the gotcha).
  **A3 is approved and closed**, Correction 1 and its final evidence included (the user's A4 brief: "A3 Core CMS +
  Correction 1 + final visual evidence are independently FULLY APPROVED and CLOSED").
  **Phase A4 (Media library) is built — local implementation only** (the user's "PHASE A4 — MEDIA LIBRARY / … / DO NOT
  START A5" brief; report `2026-10-16-admin-a4-media-library.md`; rollback checkpoint: GitHub branch
  `preserve/pre-admin-a4` at `37a1e67`) and awaits independent review: see "Phase A4 implementation" below. Its commits,
  each on its own: `905dc48` schema and migration 0004; `c764e83` storage root, signatures and limits; `a6e6c2b` image
  processing (sharp 0.35.5 pinned: the version Next already installed); `29a2eb2` rights, approval, restriction, Trash,
  versions and delivery; `6ed79c7` the chunked upload protocol; `bc1ab82` the release media importer; `e6701f7` folders,
  library queries, usage and maintenance; `4d952e4` server tests; `a0c5553` the admin UI; `b2331db` content media slots,
  project photos, service gallery, certificate previews; `4e382b7` certificate private originals; `fab0ef3` content
  media tests; `a074415` item page fixes; `b7a4c8b` browser tests; `fc98e21` README and `.env.example`; `74dcae1` the
  security review's fixes (3 Medium, 3 Low, 4 Info; no High); `3a7bbc1` picker labels wrap at 320 px; `83b1ba7` the
  fixes' tests and the maintenance tool's tests; `29c4178` non-uploaders refused before the body is read; `ead98a9` the
  completeness unit test pins A3's child-text rule by name again (test only); `a6cd373` sharp loaded by Node at run
  time, never bundled (the freeze proof found every public page's runtime chunk changed); `a50a96c` its test; `66de7be`
  the media code's file tracing scoped (two new build warnings); `a1f562e` the original file's download button wraps at
  320 px (found by the evidence capture). Final QA on a fresh clone of `a1f562e`: `npm ci`, audit `--omit=dev` 0, lint,
  typecheck, build (no warning, no database settings), `db:check`, the packaging script's own check (the 13 held back),
  unit 167 / 167 (A2 30, A3 102, A4 35), integration 360 / 360 (A2 164, A3 94, A4 102), admin 82 / 82 (A2 47, A3 17, A4
  18), public 611 / 612, 611 / 612, then 612 / 612 in a third full run (the two failures: a Chromium renderer crash in a
  tracing test, 20 / 20 alone on both builds, and the pre-existing reduced-motion press transition below). Public freeze
  against `preserve/pre-admin-a4`: 0 file differences beyond the router's sibling entry (408 files: `["admin"]` →
  `["admin","api","media"]`; 49 new route files), stylesheets, scripts and modules identical on all 104 pages, 102 pages
  over HTTP in three gate-off settings, 143 / 143 release files byte-identical, 1,484 / 1,484 `/_next/image` answers
  identical, no public database connection with the admin on, 235 screens (228 identical, 7 proven noise), all 44 page
  heights equal once loaded. Evidence `rawasy-a4-final-evidence.zip` (not committed): 133 captures of 37 screens, 14
  contact sheets, 0 horizontal overflow; synthetic uploads and approved release photos only (the pickers searched for
  "Test"). **Open for the user** (public site, not changed in A4): with reduced motion, pressed buttons still shrink to
  98 % over 180 ms (`.mc .btn:active { scale: 0.98 }` with `scale` in `.mc .btn`'s transition list; the reduced-motion
  block stills the lift and arrow only). It is the same on `preserve/pre-admin-a4`. `commerce-motion.spec.ts`'s
  reduced-motion test catches it under load (report item 49), and the fix changes the public CSS, so it waits for the
  user.
  **A4 is approved and closed**, final visual evidence included (the user's A5 brief: "A4 Media Library is independently
  FULLY APPROVED and CLOSED, including final visual evidence").
  **Phase A5 (Page builder) is built — local implementation only** (the user's "PHASE A5 — PAGE BUILDER / VISUAL
  EDITOR / … / DO NOT START A6" brief; report `2026-10-16-admin-a5-page-builder.md`; rollback checkpoint: GitHub branch
  `preserve/pre-admin-a5` at `cc0cae2`) and awaits independent review: see "Phase A5 implementation" below. Its commits,
  each on its own: `277a379` schema and migration 0005; `b863a4e` block registry, rich text, links, design tokens and
  structure policy; `d5af882` layout and reusable-section services, editor model and Server Actions; `8f0aef9` the
  private preview and the generic blocks' renderers; `606b575`, `15783d6`, `5c498ec`, `df41e77` the bespoke blocks'
  adapters (homepage; preview composition and service pages; inner pages; About, Capabilities, Projects, project page,
  404); `f1b3737` the reusable editor's model and preview notes; `b3f9f82` the builder's client; `ac2fef1` the screens;
  `a739644` styles; `45c2798` unit and `b5bc3cf` integration tests; `bc174eb` a save waits for the stored version;
  `6ae169b` the Pages list points to the builder; `30245bb` browser tests; `a0f381b` preview parity tests; `6da85c2` and
  `eee94f3` the security review's fixes (1 Medium, 5 Low, 4 of 6 Info; no High), `1f006e1` their tests, `96c3ebb` the
  canvas sandbox checked in the browser; `eeead56` the final security pass's fixes (no High or Medium; 2 of 3 Low and
  the link part of one Info fixed: certificate copy read as drawn, Unicode format characters, link targets; the third
  Low, a retried deadlock, documented) and `40ee741` their tests; `8f72332` the inspector's rich text inside a 320 px
  screen (found by the evidence capture: one `minmax(0, 1fr)` column for the editor's grids) and `3cc3aa4` its test;
  `b4f61f9` the homepage machinery preview notes where the frozen showcase draws a selection otherwise; `f2b73c9` the
  preview parity spec in a browser of its own (both fresh-clone admin runs on `b4f61f9` timed out at a 390 px page:
  Chromium's renderer froze — see the gotcha; test and config only). Public components, each on its own and each "the
  pages are unchanged": `1b95e9c` (Contact's quote-form words in one place), `595f50c` (the homepage showcase orders in
  `getHomeView`; `unoptimized` images), `07325a3` (`cardImages()`), `0401824` (service sections), `dac8c57`, `99f981b`,
  `d65912c` (the inner pages' sections as exported components), `fc51705` (`home/Machinery.tsx` back to its TM-3 bytes,
  which a public test pins: the fresh-clone public run on `3cc3aa4` failed on it, 611 / 612). Final QA on a fresh clone
  of `f2b73c9`: `npm ci`, audit `--omit=dev` 0, lint, typecheck, build (no warning, no database settings), `db:check`,
  the packaging script's own check (the 13 held back), unit 294 / 294 (A2 30, A3 102, A4 35, A5 127), integration
  425 / 425 (A2 164, A3 94, A4 102, A5 65), admin 112 / 112 (A2 47, A3 17, A4 18, A5 30), public 612 / 612 after the
  image warm-up (1,484 / 1,484). Public freeze against `preserve/pre-admin-a5`: 939 / 939 files, none added, all equal
  once normalised except `/en/terms`'s three (the same drawn page and resolved payload: its Flight rows renumbered),
  stylesheets identical on all 104 pages, scripts identical on 94 (on the other 10, five client modules differ only by
  the `unoptimized` spread: equal once it is removed, `minproof.mjs` with a negative control), 102 pages over HTTP in
  three gate-off settings, 143 / 143 release files byte-identical, 1,484 / 1,484 `/_next/image` answers identical, no
  public database connection with the admin on, 238 screens (233 identical, 5 proven noise), all 44 page heights equal
  once loaded. Evidence `rawasy-a5-final-evidence.zip` (not committed): 108 captures of 37 screens, 13 contact sheets, 0
  horizontal overflow; test content and approved release photos only.
  **The A5 acceptance review is done and awaits the Owner** (the user's "A5 FINAL REVIEW, ACCEPTANCE READINESS & A6
  PREPARATION" brief; report `2026-10-30-admin-a5-acceptance-review.md`). It started at `959d399` (docs only, on
  `f2b73c9`). Four genuine A5 defects corrected, each in its own commit with a test that fails on `959d399`: `6ce90ed`
  (the certificate digit guard also reads past default-ignorable characters outside Cf: U+034F, variation selectors,
  Hangul fillers …), `a215f74` (a stored section duplicated with unsaved edits stores those edits), `f8a439e` (the
  builder is inert, Undo / Redo wait, while a save or an immediate action is under way), `9296266` (a generic block's
  photo keeps its source-width cap when an entrance is set). Final QA on a fresh clone of `9296266`: `npm ci`, lint,
  typecheck, build (no warning, no database settings), `db:check`, the packaging check (13 held back), unit 295 / 295,
  integration 425 / 425, admin 115 / 115, public 612 / 612; public output identical to `959d399`'s and, against
  `preserve/pre-admin-a5`, only A5's documented differences (files, resolved payloads, CSS on 104 / 104 pages, JS on 94
  / 104 with the `unoptimized` spread, 229 HTTP answers, resting pixels). **`npm audit --omit=dev` now reports 2**
  (`next` 16.3.8: GHSA-2464-fhr4-w9xw, GHSA-p3m5-59mp-jv5r, GHSA-673q-mjm6-r5xr; `zod` 4.6.5: GHSA-mrhx-c7xc-m3w5;
  published 22–23 October, after A5's QA): the patch (`next` 16.4.1 + `zod` 4.6.6) needs the Owner's authorization ("no
  Next.js upgrade" is locked) — not done. Measured in a throwaway clone: production audit 0, lockfile change limited to
  next, @next/* and zod, unit 295 / 295; but it is no drop-in — 16.4.1 shortens `next/font`'s CSS-module class names
  (every public page's bytes change: CSS on 103 / 104 pages, JS on all) and warns of whole-project tracing at
  `src/server/media/storage.ts:81` (`resolve(cwd)` needs `turbopackIgnore`), so it needs its own correction with a
  freeze proof that normalises those class names. Recommendation: READY, on the condition of that patch (BLOCKED on it
  alone if the Owner counts the audit as an A5 criterion); not Owner-approved. Open for the Owner: the dependency patch;
  a session that ends with unsaved builder edits loses them (A2's stale-tab rule: options in the report's item 2.2); the
  A5 decisions carried (item 6.2); the A6 decisions (item 8.7); a Low / Info backlog (item 2.4). The A6 plan is the
  report's item 8.
  **The A5 final correction is built — local only** (the user's "A5 FINAL SECURITY & DATA-PRESERVATION CORRECTION"
  brief; report `2026-10-30-admin-a5-final-correction.md`; rollback checkpoint: GitHub branch
  `preserve/pre-admin-a5-final-correction` at `2e01a1f`) and awaits the Owner's review. Both items above are closed: (1)
  the Owner's authorized exception — `a116222` (the tracing fix: `resolve(/* turbopackIgnore: true */ cwd)` in
  `dataDirFrom`, `src/server/media/storage.ts`), `0613fe5` (`next` 16.3.8 → **16.4.1**, `@next/env` and the eight
  `@next/swc-*` with it, `zod` 4.6.5 → **4.6.6**: GHSA-2464-fhr4-w9xw, GHSA-p3m5-59mp-jv5r, GHSA-673q-mjm6-r5xr,
  GHSA-mrhx-c7xc-m3w5; the minimum patched versions — 16.4.2 / 16.4.3 carry no security fix, zod 4.6.7 is 4.6.6's code;
  nothing else upgraded; `npm audit --omit=dev` **0**); (2) unsaved builder work — `bbb53f2`, tests `96e9ded`, `eb2119a`
  (see "From the A5 final correction" under "Phase A5 implementation"). Final QA on a fresh clone of `eb2119a`:
  `npm ci`, audit `--omit=dev` 0 (all: the 4 accepted dev-only moderates), lint, typecheck, build (no warning, no database
  settings), `db:check`, the packaging check (13 held back), unit 311 / 311, integration 425 / 425, admin 122 / 122,
  public 612 / 612 in the first run. Public freeze against the 16.3.8 baseline (the clean build of `9296266` =
  `2e01a1f`'s sources): no public source changed; 890 / 890 public files, none added or missing; visible HTML equal on
  104 / 104 pages; page data equal by content on 104 / 104 (16.4 re-encodes Flight: see the gotcha); JSON-LD and the
  boot script equal on 104 / 104; the 43 font files byte-identical; CSS: exactly 3 rules differ, written by 16.4's
  minifier (`.rounded-full` `3.40282e38px` → `2147483647px`; `@keyframes sk-bend-a/b` `rotate: none` → `0deg`, the
  source's own value), measured equal in 40 held frames of the press-brake sketch (computed rotation and boxes; pixels
  within the baseline's own 3-pixel noise); client JS: every module of ours equal once the compiler's encoding is
  normalised, the rest Next's runtime; HTTP 231 / 231 answers equal (102 documents, 102 page-data requests, 27 others);
  1,484 / 1,484 optimized images byte-identical; resting pixels equal: 357 / 398 captures identical at once, the other
  41 identical on recapture or a browser cache-timing choice of one gallery photo's srcset candidate that both builds
  make at the same rate (5 : 3 in 8 loads each); page heights equal in all 136 views.
  **A5 is approved and closed** (the user's "OWNER ACCEPTANCE OF A5 & AUTHORIZATION TO EXECUTE A6" brief: the final
  implementation is A6's baseline; never reopen A5 or expand its work unless a genuine regression or security defect is
  found; its Low / Info backlog stays allocated to the later milestones named in the A5 reports).
  **Phase A6 (Global site controls) is built — local implementation only** (that brief; report
  `2026-10-30-admin-a6-global-site-controls.md`; rollback checkpoint: GitHub branch `preserve/pre-admin-a6` at `7722640`)
  and is closed (below): see "Phase A6 implementation" below. Its commits, each on its own: `87343f0` registry;
  `ea9bb20` schema, migration 0006 and seed 0007; `6a07830` services; `70ecf6c` the interface text saved as one form;
  `920e4fa` Server Actions; `9a98a43` admin screens; `e44266a` the preview reads the working copy; `b35d173` service
  tests; corrections `d7bb07b` (hidden characters in redirect addresses, readable addresses), `a9cb651` (the preview's
  WhatsApp number and link), `90d473a` (a save reopens its screen at the stored version), `4f01999` (refused redirect
  saves audited under the change's name); tests `d1264c5`, `0b2fd6e` (the A3–A5 migration tests take 0006/0007),
  `c13920f` (A6 migration proofs A–G); the independent security review (no High or Medium; 5 Low, 7 Info) fixed in
  `a81f7de` (settings: L1 delivered share image, L5 A3's status plan, I3 the map link), `748ecff` (redirects: L2 conflict
  warnings, L3 default-ignorables + NFC, L4 the emoji search, I2 no table-wide lock, I7 audit), `aa89611` (navigation: L5
  label stamps, I4 Projects after Services), tests `10f862b` (each fails on `c13920f`); `4f2b69b` README. Final QA on a
  fresh clone of `4f2b69b`: `npm ci`, audit `--omit=dev` 0 (all: the 4 accepted dev-only moderates), lint, typecheck,
  build (no warning, no database settings), `db:check` (8 files), the packaging check (13 held back), unit 336 / 336,
  integration 470 / 470, admin 146 / 146 (A5's 122 + A6's 24, first run), public 612 / 612 in the first run (after the image warm-up, 1,484 / 1,484). Public freeze against `preserve/pre-admin-a6`: no public
  source changed; 890 / 890 public files, none added or missing, every prerendered output equal (114 identical, 601
  once normalised); CSS and JS identical on 104 / 104 pages; the 16 public server entries built from the same 299 source
  files with identical content (only chunk grouping differs); HTTP 229 / 229 answers equal (102 documents, 102 page-data requests, 25 others); resting pixels 358 / 398
  identical at once, the other 40 (the Arabic phone Projects gallery) the browser's timing choice of one photo's srcset
  candidate (`tulip-roundabout-1.webp` `w=384` / `w=640`) that both builds make — the same choice gave 0 differing pixels
  across builds in 12 recaptures; page heights equal in all 136 views. Evidence `rawasy-a6-evidence.zip`
  (not committed): 64 captures, 8 contact sheets, 0 horizontal overflow.
  **The A6 final correction and closure** (the user's "A6 FINAL ACCEPTANCE & A7 FORMS / ENQUIRIES IMPLEMENTATION" brief;
  section "A6 FINAL CORRECTION AND CLOSURE" at the end of the A6 report): `fcc37c9` makes the admin preview's Contact
  location card, map and quote form read the A6 working copy (optional `place` / `reach` inputs only the preview passes;
  the public page unchanged). QA on a fresh clone of `fcc37c9`: `npm ci`, audit `--omit=dev` 0 (all: 12 moderate,
  dev-only — the 4 accepted plus GHSA-g3hv-75wg-m249, `minimatch` in the lint toolchain, published after A6; no
  non-breaking fix, nothing changed, offered to the Owner), lint, typecheck, build (no warning), `db:check` (8 files),
  packaging (13 held back), unit 338 / 338, integration 470 / 470, admin 147 / 147 (first run), public 611 / 612 in the
  first run (a `commerce-transitions` reduced-motion timeout while integration tests ran alongside; 20 / 20 alone on
  this build and on the baseline) and 612 / 612 in a second full run. Public freeze against `preserve/pre-admin-a6`:
  build output (890 / 890 files, CSS and JS on 104 / 104 pages), server sources (only the Contact entry, by the three
  files), HTTP 229 / 229, pixels 378 / 398 identical at once and the other 20 the Arabic phone gallery's srcset choice
  (0 pixels between same-choice captures, both builds). **A6 is closed** (formal closure authorized by that brief once
  the checks passed); rollback checkpoint: GitHub branch `preserve/pre-admin-a7` at the closure docs commit, pushed
  before any A7 commit.
  **Phase A7 (Forms & Enquiries) is built — local implementation only** (the same brief; report
  `2026-11-06-admin-a7-forms-enquiries.md`; rollback checkpoint `preserve/pre-admin-a7` at `da1fe11`) and awaits the
  Owner's review: see "Phase A7 implementation" below. Its commits, each on its own: `476bf2f` schema, migration 0008
  and seed 0009; `f6a845c` the form's working copy and validation; `230c715` storage (the prepared submission service),
  inbox and workflow; `02cf850` outbox and attachments; `ca33ed0` export and retention; `67e3054` admin screens;
  `06a90a4` tests; `e3071c1` the independent security review's corrections (no High or Medium; 6 Low, 5 Info) and
  `7f0d2ca` their tests (each fails on `06a90a4`); `c1ed475` README; `19c08c7` the project type's label and who assigned
  by name (found by the evidence capture). QA on a fresh clone of `19c08c7`, every suite in its first run: `npm ci`,
  audit `--omit=dev` 0 (all: 12 moderate, dev-only), lint, typecheck, build (no warning), `db:check` (10 files),
  packaging (13 held back), unit 364 / 364, integration 529 / 529, admin 164 / 164, public 612 / 612. Public freeze
  against `preserve/pre-admin-a7`: no public source changed; 890 / 890 files (0 different), CSS and JS on 104 / 104
  pages, 16 / 16 public entries from identical sources, HTTP 229 / 229, pixels 377 / 398 identical at once (the other
  21: the Arabic phone gallery's srcset choice, 0 pixels between same-choice captures, and one desktop capture that did
  not reproduce in 8 recaptures). Evidence `rawasy-a7-evidence.zip` (not committed): 64 captures, 8 contact sheets, 0
  overflow. The public quote form is unchanged (handoff); nothing public stores an enquiry. Never activate public
  enquiry collection, a public storage endpoint, SMTP, real email, stored attachments, automatic retention or a legal
  retention period without the Owner's explicit decision (A7's technical closure authorizes none of them).
  **The A7 final correction and closure** (the user's "A7 FINAL ACCEPTANCE & A8 IMPLEMENTATION AUTHORIZATION" brief;
  section "A7 FINAL CORRECTION AND CLOSURE" at the end of the A7 report): `2ce4889` keeps the inbox search out of every
  address (a Server Action seals it into its own `__Host-` cookie; see "Phase A7 implementation"), tests `db587d2` (the
  privacy walkthrough and the keyboard walkthrough of the A7 screens; the privacy test fails on the code before). QA on a
  fresh clone of `db587d2`, every suite in its first run: `npm ci`, audit `--omit=dev` 0 (all: 12 moderate, dev-only),
  lint, typecheck, build (no warning), `db:check` (10 files), packaging (13 held back), unit 369 / 369, integration
  529 / 529, admin 166 / 166, public 612 / 612. Public freeze against `preserve/pre-admin-a7`: no public source changed
  (`git diff 19c08c7 db587d2` over the public paths empty); 890 / 890 files (0 different), CSS and JS on 104 / 104
  pages, HTTP 229 / 229, pixels 396 / 398 identical at once (the other two, the Projects page on a dark desktop: Arabic
  0 pixels in 8 recaptures; English, one photo's drawing, 23 of 24 recaptures identical across builds, the photo's bytes
  identical on both servers). **A7 is technically closed** (formal closure authorized by that brief once
  the checks passed); rollback checkpoint: GitHub branch `preserve/pre-admin-a8` at the closure docs commit, pushed
  before any A8 commit.
  **Phase A8 (Publishing, revisions, references, audit & backup safety) is built — local implementation only** (the same
  brief; report `2026-11-06-admin-a8-publishing-revisions-audit-backup.md`; rollback checkpoint `preserve/pre-admin-a8`
  at `c0e1074`) and awaits the Owner's review — not Owner-approved: see "Phase A8 implementation" below. Its commits,
  each on its own: `10f19e8` schema, migrations 0010–0012 and their proofs; `5ead275` revisions, comparison, restore and
  the reference index; `c5ea813` publication checks, the projection, the cache record, taking content offline; `7852a17`
  slug-change redirects; `6b514b0` the workflow; `2da6e00` the audit log's query and sealed search; `47d67ca` admin
  screens; `c3e0b68` backups and the runbook; `8628d63` carried hardening; `d123462` tests; the independent security
  review (no High; 1 Medium, 7 Low, Info) corrected in `84ed520` (M1 the legal step-up, L1–L4, Info) and `cd9ef74`
  (backups L5–L7), tests `08b309d` (each fails on `d123462`); `9b8b7f6` and `d2803b9` found by the admin suite (nothing
  listed twice next to "Used by"; 24 px targets in the A8 tables), `13c5c29` and `361aefc` found by the evidence capture
  (hints that said publishing comes later; phone labels). Every commit typechecks and lints on its own. QA on a fresh
  clone of `361aefc` (from GitHub), every suite once (public twice): `npm ci`, audit `--omit=dev` 0 (all: 12 moderate,
  dev-only), lint, typecheck, build (no warning), `db:check` (13 files), packaging (13 held back), unit 392 / 392,
  integration 578 / 578, admin 176 / 176, public 611 / 612 in the first run (the homepage showcase race: its 12 tests ×
  10 at 8 workers failed 1 / 120 on this build and 1 / 120 on the A7 baseline) and 612 / 612 in a second full run.
  Restore drill (local, disposable): 84 / 88 tables identical (the 4 intended), files identical, new cache epoch, every
  refusal as designed. Public freeze against `preserve/pre-admin-a8`: no public source changed; 890 / 890 files (0
  different), 16 / 16 public entries from identical sources, CSS and JS on 104 / 104 pages, HTTP 229 / 229, pixels 378 /
  398 identical at once (the other 20: the Arabic phone gallery's srcset choice; both builds make both choices, 0 pixels
  between same-choice captures), heights equal in 136 views. Evidence `rawasy-a8-evidence.zip` (not committed): 64
  captures on the final build, 8 contact sheets, 0 overflow. **Do not start A9** (the database-backed public site, the
  content import, the cache handler, redirects resolving, `/media/u` decoupled from the gate, the public enquiry route)
  and never activate public enquiry collection, SMTP, real email, stored attachments, automatic retention, a backup
  schedule or off-site copies, or claim a key escrowed, without the Owner's explicit decision.
  **A8 is technically closed** (the user's "A8 ACCEPTANCE & A9 IMPLEMENTATION AUTHORIZATION" brief: closure on its
  reported implementation and evidence; its Low / Info backlog and the business decisions of its report's item 12 stay
  open); rollback checkpoint: GitHub branch `preserve/pre-admin-a9` at the closure docs commit, pushed before any A9
  commit. **Owner defaults for A9 development** (that brief §2, binding): required linked records must resolve and
  meet the publication rules, optional ones may warn only where the approved renderer leaves them out; no revision
  pruning; scheduled publishing stays off; no automatic production backups without a verified off-site location,
  retention and key custody; audit export and automated retention off; unpublishing per the permission registry; a
  slug rollback is checked for redirect conflicts before publication; legal pages need verified review and explicit
  approval before production; stored enquiries, SMTP, attachments and automated retention off; staging content is not
  imported into the final website without an explicit Owner decision. A9 may not deploy, merge into `main`, touch
  hosting, DNS, staging or production databases, enable SMTP or cut over.
  **Phase A9 (static-to-CMS migration and the database-backed public website) is built — local implementation only**
  (that brief; report `2026-11-13-admin-a9-migration-database-site.md`; rollback checkpoint `preserve/pre-admin-a9` at
  `babf932`) and awaits the Owner's review — not self-approved: see "Phase A9 implementation" below. Commits: `d4c5dec`
  (earlier phases' defects found by the import), `f49898b` importer, `c20540a` database content source and page cache,
  `ccce85e` media, `bcae91f` redirects, `f59e19f` import CLI, `17f4c7b` tests, `25b3c13` packaging, `2f668d5` read
  limits, `83a1892` A2's timing test, `1daf089` docs; the first independent review (3 Medium, 4 Low, 2 Info) in
  `a53cc85` + tests `d9dbe64`; `c9d9121` and `4a6a539` admin test races; `5b770ee` the dry run's audit; found by the
  drills: `f2f3ddf` + `f37d048` (High: a server takes its build's content source), `4404741` + `879c39c` (stalled reads
  fail in time; the in-use mark), `1eb7a30` (a comment's `.static` utility); the second independent review (no High;
  2 Medium, 4 Low, 3 Info) in `0eb0dcb`, `0f330dc`, `7e8d490`, `cdcfa18` + tests `d72413a`. QA on a clone of `d72413a`,
  every suite in its first run: audit `--omit=dev` 0 (all: 12 moderate, dev-only), lint, typecheck, static and
  database builds (no warning), `db:check` (13 files), the release baseline check, packaging of both builds (13 held
  back), unit 422 / 422, integration 593 / 593, admin 176 / 176, public 612 / 612 on the static release and 601 passed + 11 skipped on the database release (the 11 fallback-404 checks, which skip against an outside server, 11 / 11 from the build's folder). Drills (disposable local databases
  only): the import through the real CLIs (113 created, 111 published; the legal pages only with a named reviewer; a
  repeat changes nothing), fail-closed (every page 500 within 5 s while the database is paused, back 31 s after),
  marker (15,074 of 17,690 text nodes from published documents, the rest the 86 code-owned texts), fixed spot, guard,
  mismatch, blank `CONTENT_SOURCE`, burst. Parity: visible HTML 102 / 102 sitemap pages (three 404s stream their
  metadata), HTTP 224 (status, type, robots, location equal; `Cache-Control` as intended), browser files (the 16 admin
  chunks equal once re-mangled), pixels 624 / 624 (on `1eb7a30`). The static release is A8's (stylesheets
  byte-identical, HTML and HTTP equal): it stays the rollback. **Do not deploy, stage, import into a real database or cut
  over** without the Owner's authorization for that environment (report items 10–13; runbook
  `docs/admin/A9-CUTOVER-RUNBOOK.md`).
  **The A9 final acceptance review is done — local only** (the user's "A9 FINAL ACCEPTANCE REVIEW & STAGING READINESS"
  brief; report `2026-11-15-admin-a9-final-acceptance-staging-readiness.md`; started at `94662c9`) and awaits the Owner —
  not self-approved: recommendation **READY for a staging rehearsal, BLOCKED for production** (its items 8–10). Commits:
  `cec9404` (A-1: the admin's public-website texts by release kind, `src/server/admin/public-effect.ts`), `4ea9744` (the
  database-mode publishing E2E `npm run test:dbmode`), `fc31364` (the loader logs "local queue"), `a77582c` (the media
  library's database text), `da06ba5` (review M-1 + A-2: `src/server/public/drawable.ts`), `2398bc2` (M-2: the release
  files the library no longer delivers, `--withhold`), `2c4cb3c` (L-1 `breaker.ts`, L-3 `liveAddressesOf`), `4601919`
  (L-2: bounded pending stamps), `0de9452` and `038906d` (the staging package). Fresh-clone QA of `0de9452`: unit 431,
  integration 598, admin 176, dbmode 9, public 612 (static) and 601 + 11 (database), pixels 624 / 624, every suite in its
  first run. See "From the A9 final acceptance review" under
  "Phase A9 implementation". **Do not start staging** without the Owner's separate authorization (O1, O2).
  **The A9 acceptance and Namecheap staging preflight is done — read-only** (the user's "A9 ACCEPTANCE & NAMECHEAP
  STAGING PREFLIGHT" brief, which accepts A9's local implementation as technically ready for staging; report
  `2026-11-16-admin-a9-staging-preflight.md`; docs only, on `19494ce`). H1–H14 are all UNVERIFIED: no session has the
  account, and Namecheap's pages are blocked here; never mark one passing without the operator's recorded output. The
  staging package gained §0.1 (proposed staging defaults, each the Owner's: host `staging.rawasymetal.com` as a proposal,
  admin only behind the allowlist, Privacy and Terms unpublished, no enquiries / SMTP / notifications, no production data,
  `X-Robots-Tag: noindex, nofollow` from `.htaccess` — the app itself sends none on public pages and `robots.ts` allows
  all), H1's Node-patch and not-standalone notes, H5 / H7's budget (`P ≤ 2` by memory), §10.2 (parity on staging and
  the measured differences while the legal pages wait: 4 legal 404s, sitemap 98, footer links into the 404, the public
  tests that open them) and §12's in-place rollback. Owner decisions D1–D8 (report item 5): D1 phase A (read-only checks)
  is the only thing authorizable now; a staging deployment needs D2–D7 and the written D8 after phase A passes.
  **Finding F-1 (new, not fixed):** in a database release, a fixed page that is not live answers 404 with Next.js's
  bare default page ("404: This page could not be found.", English, no `lang`, no shell; blank without JavaScript), not
  the localized 404. The 11 fixed routes call `notFound()` through `ensureContent(page)`, and only `(missing)`,
  `services/[slug]` and `projects/[slug]` have a not-found boundary (kept out on purpose: a boundary rides in every
  page's payload). It hits the legal pages until reviewed and any fixed page unpublished or archived (nothing refuses
  that; the composition guard covers records only). It blocks production: Owner decision O10 (refuse offline, a
  localized boundary with a freeze proof, or both). Production decisions O3–O10 stay open. No staging, DNS, SSL,
  cPanel or hosting database action without D8.
  **F-1 is corrected — local only** (the user's "A9 F-1 CORRECTION & STAGING PREFLIGHT ASSISTANCE" brief, which
  approves A9 for staging-readiness purposes only; report `2026-11-16-admin-a9-f1-correction-hosting-preflight.md`;
  commits `117478b` correction, `2813ccc` tests): see "From the F-1 correction" under "Phase A9 implementation". The
  staging package gained §1A, the read-only phase A pass on the real account in order (A1–A14: what to open, what to
  send back, what never to share or click); H1–H14 stay UNVERIFIED until the Owner's evidence arrives. Still not
  authorized: staging or production deployment, DNS, a migration on hosting, merging into `main`. O10 (protecting the
  homepage from being taken offline) is the Owner's decision, not implemented.
  **Phase A (read-only hosting verification) is authorized and in progress** (the user's "AUTHORIZE NAMECHEAP PHASE A"
  brief; evidence log `docs/reports/2026-11-16-admin-a9-phase-a-hosting-assessment.md`, updated per round of evidence:
  round 0 = A14 by the engineer, 1 = A1–A3, 2 = A4–A5, 3 = A6–A13). Mark each H row PASS / FAIL / UNVERIFIED only
  from the account's recorded evidence, per §1A's status rules; never ask for or record a credential. A14 found
  (P-1) that the live domain answers HTTPS with the server's shared `*.web-hosting.com` certificate (no certificate for
  `rawasymetal.com`: a production SSL matter for the Owner, a risk to H14), the zone on the hosting nameservers (a
  cPanel subdomain adds its DNS record), mail on the account, and an `envoy` edge on port 80. The live site is an
  earlier static Next.js export (Nov 2025), not this repository's release. Still not authorized: any hosting, DNS, SSL
  or security change, creating an app or database, a deployment, merging into `main`, and phase B without the Owner's
  separate written authorization.
  **A temporary Vercel test deployment is assessed — read-only, nothing created** (the user's "VERCEL TEST DEPLOYMENT
  PREPARATION" brief; report `2026-11-27-vercel-test-deployment-assessment.md`). Feasible: the static release + the full
  Admin / CMS on a separate MariaDB test database, with changes on a `vercel-test` branch only (designed, not created —
  waits for the Owner's V1–V6 and approval): C1 the 13 held-back files excluded (`.vercelignore` + a build step that
  fails if one remains), C2 `sharp` traced into the admin functions, C3 `DB_SSL` / `DB_SSL_CA` for TLS to the database,
  C4 `X-Robots-Tag: noindex, nofollow` and a database-content build refused on Vercel, C5 uploads off
  (`RAWASY_DATA_DIR` unset). Not as built: the database-backed public site (see the Vercel gotchas). Deploy by CLI
  from a clean clone, no Git connection, preview only, Vercel Authentication, no custom domain, toolbar off. The
  account is on Hobby with a Pro trial available. **Next.js 16.4.1 has 7 new moderate advisories** (the report said
  16.4.6; the minimum patched version is 16.4.5): done in V6, below.
  **V6 and the Vercel test branch** (the user's "VERCEL TEST PREPARATION AUTHORIZATION" brief: V1 static website +
  Admin / CMS, V2 Pro trial, V3 uploads off, V4 import the approved content, V5 MariaDB Cloud free tier if it meets
  every requirement — no paid database without approval —, V6 the Next.js correction, the branch approved; report
  `2026-11-27-v6-security-vercel-test-branch.md`). **Security-qualified commit `414a856`**: `next` 16.4.1 → **16.4.5**
  (the seven GHSAs' patched version; 16.4.6 adds no security fix and compresses route-handler answers, so not taken),
  lockfile `next`, `@next/env`, `@next/swc-*` only, `npm audit --omit=dev` 0; rollback checkpoint
  `preserve/pre-next-16.4.5` at `8f2fc24`. Fresh-clone regression and public parity against the 16.4.1 release: see the
  report (690 / 690 prerendered public files equal once normalised, CSS 9 / 9, fonts 43 / 43 by bytes, browser modules
  237 / 240 — the other 3 + 1 removed are Next's bootstrap —, HTTP 224 / 224, visible HTML 108 / 108). **`vercel-test`
  (`b3d5fb6`, from `414a856`, pushed, never merged)**: C1 `.vercelignore` as an allowlist (Vercel ignores `.gitignore`)
  + `scripts/vercel-withhold.mjs` (the packaging rule, cross-checked with the release baseline; deletes and fails),
  C2 `outputFileTracingIncludes` for sharp (Vercel builds only), C3 `DB_SSL=require` / `DB_SSL_CA` (chain, host name via
  mysql2's `verifyIdentity`, TLS 1.2+; refused on Vercel without it; the migration CLI too; backups refuse TLS), C4
  `vercel.json` (X-Robots-Tag noindex on every answer, Git deployments off, region `cle1` = AWS us-east-2) and a
  database-content build refused on Vercel, C5 the media store refuses to open on Vercel; `scripts/vercel-db-probe.mjs`;
  `scripts/vercel-db-setup.mjs` (the database and its REQUIRE SSL user as the provider's administrator, the password
  written into the local file unseen); `docs/VERCEL-TEST.md` (operator steps). Everything keys on `VERCEL`: the
  branch's Namecheap build has the same public output as `414a856`. **The Vercel project exists** (the user's follow-up:
  Pro trial active, team Rawasy Metal `rawasy-metal` / `team_BBP4KWVysP1eB0U7sHhGL3xx`, until 11 December 2026, $20
  credit): `rawasy-vtest` (`prj_WHim5nmieVKKuLibSbzhS2CZJ1TT`), created through the Vercel connector without Git,
  Vercel Authentication on all deployments, toolbar off, Node.js 22.x, nine non-secret Preview variables
  (`ADMIN_BASE_URL` = `https://rawasy-vtest-rawasy-metal.vercel.app`, the planned alias); the database values and the
  two secrets come from the Owner's computer (guide §2–§3). Never modify the account's other team or projects, connect
  Git, use paid features or exceed the trial credit. **Deployment NO-GO** until the test database exists, the probe
  passes on it, the remaining variables are set, and the Owner approves the deployment: never `--prod`, a custom
  domain, DNS, Namecheap or the VPS.
  **Recorded for later, not done in A5** (the A5 brief): A9 must decouple public uploaded-media delivery (`/media/u/**`)
  from `ADMIN_ENABLED` before public content uses it — the gate is unchanged; the Owner-approved fix for the
  reduced-motion press is `scale: none` for pressed `.btn` in the reduced-motion rule — the public stylesheet is frozen
  in A5, so it waits.
  Never connect to Namecheap's MariaDB or ask for production credentials; no deployment. Admin work must not redesign
  the public site (A1–A6 change no appearance, and nothing from the admin reaches production before the A9 cutover: since
  Correction 1 a release built from this branch carries the admin code but serves none of it unless `ADMIN_ENABLED=1`;
  production and staging leave it unset, so `/admin` is the public localized 404 there, as before A2).
- **The theme exploration is over: A V2 is the approved master design** (the user's "STAGE TM-1 — MODERN
  COMMERCE A V2 THEME MIGRATION" brief). The target was modern commerce × premium industrial B2B × manufacturing (a
  company selling capabilities, not ecommerce). Source of truth was `/theme-lab/{en,ar}/modern-commerce-a-v2` (the lab
  was retired in Stage 1J; git history and `preserve/pre-stage-1j` keep it). Never create another theme or reinterpret
  the direction (A, B and C were comparison options only). Everything the A V2 briefs settled is accepted and binding for the migrated pages:
  - hero plate (`commerce/hero/HeroPlate.tsx`, the website's plate geometry): the whole sequence (dimensions, holes,
    star, slot, perforation, head, readout, finished plate) repeats every 10 s start to start — cut 0–5.26 s, hold
    to 9.40 s, reset to 9.85 s — only while on screen and the page is visible, resting where it is otherwise, never
    looping with reduced motion (static finished plate), no drift. Never restore the one-time playback. The plate's
    rise plays in cycle 1 only; the user has not decided whether it should repeat, so leave it until they say.
  - signatures: animate the service pages' own drawings (the Laser Cutting nesting sheet, the Laser Engraving brass
    plate), never a decorative star, logo, game look, big sparks, lifted part, medallion or new concept.
  - ambient: "visible + minimal", micro-dots, soft warm/steel colour with restrained teal and ONE precision motif
    (the periodic light sweep); never a blueprint, CAD, technical-grid or architecture look; no canvas, WebGL,
    particles or animated filters. Two moving full-screen layers at most (never the five-layer build), ≥ 55 fps in
    the software-compositing scroll benchmark at 1440 px, no ambient under body text below AA per pixel. Keep it
    visible; never go back to a static background.
  - pointer (desktop mouse only), softer light/dark themes (dark = blue-charcoal), modern cards/borders/shadows.
- **Stage TM-1 (homepage + design foundation) is visually approved** (the user's "TM-1 VISUALLY APPROVED — BEGIN
  TM-2.1"; reports `2026-09-28-tm1-homepage-migration.md` and `2026-09-29-tm1-navigation-correction.md`): `/en` and
  `/ar` run the Modern Commerce design on the website's real routes, with the navigation correction (the project
  cards open the Projects gallery, "Start a Project" opens the quotation form). **The homepage is frozen**: it is the
  regression baseline of every TM-2 batch and must not change. After each batch prove it against the batch's
  checkpoint build (normalised prerendered files and resolved payloads, CSS rules "additions only", pixel captures,
  the hero loop, signatures, ambient, cursor, header, footer and its links). Rollback checkpoint for TM-1: local tag
  `pre-tm1-a-v2-migration` and GitHub branch `preserve/pre-tm1-a-v2-migration` (both at `3260415`, the last commit
  before TM-1). Do not start 1E. Do not deploy.
- **TM-2 (migrating every inner page to Modern Commerce) is approved with conditions and runs batch by batch.** Baseline:
  `2026-09-29-tm2-migration-plan.md` (six batches, each approved before the next: 2.1 kit + Privacy + Terms + 404,
  2.2 Contact, 2.3 About + Industries + Clients + Certificates, 2.4 services overview + six service pages, 2.5
  Projects overview, 2.6 retire the previous design). The user's decisions D1–D13, seven extra requirements and the
  reconciled points are in `2026-09-30-tm2-decision-register.md`; follow both. **TM-2.1 (the inner-page kit, Privacy,
  Terms and the localized 404) is built** (report `2026-10-01-tm2-1-inner-kit-legal-404.md`; rollback checkpoint:
  GitHub branch `preserve/pre-tm2` at `5cfeaed`, the last commit before TM-2). It passed the user's independent review
  with two corrections, applied in correction 1 (report `2026-10-01-tm2-1-correction-1.md`: the 404's phone-menu
  language switch, and the TM-2.1 report's status matrix). **TM-2.1 is approved** (the user's "TM-2.1 APPROVED — BEGIN
  TM-2.2"). Keep TM-2.1's documented limitations as they are unless the user asks (no-JS 404 body, header blur, 44 rem
  legal measure, the 320 px 404 label wrap, the A V2 chunk count). **TM-2.2 (Contact) is approved** (the user's
  "TM-2.2 APPROVED — BEGIN TM-2.3"; report `2026-10-01-tm2-2-contact.md`; rollback checkpoint `preserve/pre-tm2.2` at
  `e5a3834`). **TM-2.3 (About, Industries, Clients, Certificates) is approved** (the user's "TM-2.3 APPROVED — BEGIN
  TM-2.4"; report `2026-10-01-tm2-3-about-industries-clients-certificates.md`; rollback checkpoint `preserve/pre-tm2.3`
  at `2026047`). **TM-2.4 (the services overview and the six service pages) is approved** (the user's "TM-2.4 APPROVED —
  BEGIN TM-2.5"; report `2026-10-02-tm2-4-services.md`; implementation commit `ffe62b9`; rollback checkpoint
  `preserve/pre-tm2.4` at `4b28ad2`).
  **TM-2.5 (the Projects overview, D4's exact project anchors and the shared first-jump fix) is approved** (the user's
  "TM-2.5 APPROVED — BEGIN TM-2.6"; report `2026-10-02-tm2-5-projects.md`; rollback checkpoint `preserve/pre-tm2.5` at
  `304a277`). **TM-2.6 (retiring the previous design) is approved** (the user's "TM-2.6 APPROVED — BEGIN TM-3"; report
  `2026-10-02-tm2-6-retirement.md`; rollback checkpoint `preserve/pre-tm2.6` at `9c7d2af`). **TM-3 (shared polish of the
  Modern Commerce design: the five deferred items) is built** (report `2026-10-02-tm3-shared-polish.md`; rollback
  checkpoint: GitHub branch `preserve/pre-tm3` at `de62bc5`, the last commit before TM-3). It passed the user's independent
  review with two corrections, applied in **TM-3 correction 1** (report `2026-10-02-tm3-correction-1.md`, on `2cec1b0`): the
  homepage's Industries cards stack in one column below 22.5 rem (the 320 px overflow), and the fallback 404's logo takes
  `CanvasText` in forced colours. Correction 1 passed review ("TM-3 Correction 1 passed independent review"); its one new
  finding (English Industries names past their card at 360–421 px) is fixed in **TM-3 correction 2** (report
  `2026-10-02-tm3-correction-2.md`; correction commit `0f53145` on `9e194e9`): the one-column rule moved to 27 rem. **TM-3
  and corrections 1–2 are approved and locked** (the user's "TM-3 FULLY APPROVED — BEGIN STAGE 1E"). Never self-approve.
  **No deployment until the user says so** (Stage 1J did the theme-lab removal, OG regeneration and publication). TM-3 fixed four of the five deferred items, CSS only (served HTML, page data and JS identical to TM-2.6): the
  colour switch's forced-colours drawing on every switch; the inner pages' hero shown with the first paint; the brand
  logo and the header's marks in forced colours; the phone menu sheet's pages scrolling above its foot (see "Modern
  Commerce design in production"). Still open, for the user to decide: (5) without JavaScript a font that swaps in after
  the first layout can still move an address's anchor landing (re-measured in TM-3; two standards-based CSS fixes were
  tried and rejected: root scroll snapping pulls a reader back to the section, and an `overflow-anchor` exclusion built
  on `:has(~ :target)` added 2.6–4.1 ms (+8–11 %) to each full style recalculation of the homepage, for every visitor);
  on desktop the About and services overview pages' largest paint is in the section under
  the hero, which keeps its reveal, so their LCP stays about 1.1–1.3 s; Arabic pages' CLS (the Arabic fonts swapping in while the hero
  was visible) was fixed in Stage 1J by preloading the Arabic faces on Arabic pages (CLS 0); below 320 CSS px (a phone at 200 % page zoom) and with doubled text on phones the header overflows (pre-existing,
  outside the 320 px boundary). Stage 1J regenerated the OG share images in the MC design and removed, after a usage
  audit, the dictionary keys and exports only retired code read.
  Decisions in short:
  - project cards on About and the service pages open their project's place in the migrated gallery,
    `/projects#<slug>` (since TM-2.5, still "View in the gallery"); the landing clears the header and the sticky filter
    bar. The homepage's six links stay on `#gallery`, unchanged.
  - machine links (`/capabilities#<slug>`, the homepage showcase and the service pages) land on the 1E page's machine
    panels since Stage 1E; About links the page itself (D5).
  - the services overview uses the `LaserEngrave` drawing; the flagged engraving photos go.
  - no floating WhatsApp button.
  - the previous design's blueprint/editorial decoration retires.
  - the four other service drawings are restyled, with no new sequences.
  - the Google Maps embed and URLs stay byte-identical, and only the frame is restyled.
  - the project placeholders moved to MC in TM-2.6; Capabilities left `PlannedPage` in Stage 1E and the project pages in
    Stage 1F, which retired `PlannedPage` and `planned.css` (no route used them any more).
  - the theme lab was retired in Stage 1J (the user's brief).
  - every page is `published` since Stage 1J (`caf01fb`).

  Required:
  - validate the MC 404 and catch-all: real status codes, localization, SEO, unknown service/project slugs.
  - quote-form logic, validation, the prepared email/WhatsApp text and the no-backend note stay exact.
  - certificate redactions stay at the file level (byte-identical files).
  - the homepage stays visually unchanged.
  - every existing test assertion is kept or replaced by equivalent coverage.
  - no deployment.
- Every route is `published` in `src/lib/page-meta.ts` since Stage 1J (`caf01fb`: indexable, in the sitemap — 102
  addresses — with `en` / `ar` / `x-default` alternates); the 404s stay `noindex`. Publishing in code is not deployment:
  nothing goes online until the user approves the release and says so. A new route starts as `planned` or `review`.
- Approved pages are frozen: after any shared change, compare them with the batch's checkpoint build (a `git worktree`
  of the checkpoint with `cp -al node_modules`): visible server HTML (scripts removed, `/_next/static` paths and the
  `next-size-adjust` meta position normalised), the CSS bytes and each page's stylesheet list, the RSC payloads resolved
  into one tree (Flight rows get renumbered and re-chunked when any prop changes, so compare resolved trees, not files),
  JS by module set (`jsalpha`-style token comparison) and screenshots in EN/AR, light/dark.
- Open questions for RAWASY (photos, image rights, AI-watermarked images, licence renewal, registration
  numbers and so on) are listed in `docs/ASSET_INVENTORY.md`.

## Admin / CMS program (A1 specification; A2–A9 implemented locally, A8 closed; A9 accepted as ready for staging, not deployed)

- Documents: `docs/admin/A1-ARCHITECTURE.md` (start here), `A1-DATABASE-SCHEMA.md` (84 tables since Correction 1;
  catalogue and Mermaid ERDs were generated from a spec in a session scratch folder, which is not in the repository —
  an edit by hand must keep §6's numbered list, §7's catalogue and §8's ERDs in step), `A1-CONTENT-MODEL.md`,
  `A1-MIGRATION-PLAN.md`, `A1-SECURITY-RBAC.md`, `A1-MEDIA-STORAGE.md`, `A1-PUBLISHING-VERSIONS.md`.
- Key decisions (all awaiting review; Owner decisions listed in the report, item 30): MariaDB as hosted (11.4 listed by
  Namecheap) + Drizzle **core query builder only** + mysql2 (pool per process, `DB_POOL_LIMIT` production default 2;
  budget `P × L + R ≤ U` with R = 5 reserved and U, P measured — never assume a process count); `utf8mb4_unicode_520_ci`
  everywhere, ASCII `ascii_bin` keys, ULID ids, `DATETIME(3)` UTC; translation tables with per-locale status; the public
  site reads only `published_documents` (public projections), `public_media` and `redirects`; working copy + immutable
  revision snapshots; approved sections become bespoke, structure-locked block types fed the same data (no redesign);
  in database mode pages render at runtime (root `generateStaticParams` → `[]`) and are cached by a **fail-closed** custom
  `cacheHandler` (invalidations numbered in commit order by `cache_generation`, one row per tag in `cache_invalidations`,
  entries stamped before the render reads content; no cached entry is served without a successful read of the shared
  state — default for every request, `CACHE_SYNC_INTERVAL_MS = 0`; database down → 500, never stale; breaker 5 → 60 s;
  logs name error codes only; new epoch on restore; the 1 h `revalidate` is defence in depth only); uploads in
  `RAWASY_DATA_DIR` outside the release, served by `/media/u/…`; private
  certificate originals in a separate private root, never publishable; DB sessions in a `__Host-` cookie; Server Actions
  for admin mutations, Route Handlers for uploads/files/preview/cron; cron every 5 min calls `/api/internal/*`.
- Proxy (Correction 1): `/admin/**` pages pass through `src/proxy.ts` only in an admin branch checked first (per-request
  CSP nonce on request and response, admin headers) — never the locale redirect, public routing, session or permission
  checks (the DAL checks session and RBAC in every page, action and handler); `/api/**` (uploads at
  `/api/admin/media/uploads/**` included) stays outside the proxy with static `no-store` headers.
- Secrets (Correction 1): no `AUTH_PEPPER`; `AUTH_ENCRYPTION_KEY` (TOTP) is versioned (`user_mfa.key_version`), escrowed
  offline outside the hosting account (never Git, database or backups), rotated with retired versions kept until no row
  and no retained backup needs them; emergency 2FA reset CLI; DB, SMTP, `CRON_SECRET` and
  `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` are replaceable (A1-SECURITY-RBAC §12).
- **T1 is locked to Option B** (Correction 1): A2–A8 are built and used locally and in authenticated staging; the
  production public site stays on its static source with **no** per-domain switch; A9 runs the complete import, the full
  parity proof and one controlled cutover (`CONTENT_SOURCE=static|database`, one switch fixed into a release at build),
  with the static release as immediate rollback until A9 is accepted. Today's media move to persistent storage only at
  that cutover (T7). Staging content is test content unless the Owner decides otherwise (B16).
- Hosting (Correction 1): official Namecheap pages (KB 129, 1127, 9331, 9453, 157) confirm LiteSpeed 6.2.2, MariaDB
  11.4.9, Node.js 22.22, Stellar Plus 2 GB memory / maxEntryProc 30 / I/O 50 MB/s, 300,000 inodes, cron no more often than
  every 5 minutes and at most 5 at once, no daemons — platform facts, never account facts. Account checks (process count
  and lifecycle, `max_user_connections`, `wait_timeout`, auth plugin, grants, SSH/Terminal, resource use, upload limits,
  mail/DNS) come before staging (A1-ARCHITECTURE §7.3); A2 itself runs locally (Node 22.22.x, a local MariaDB compatible
  with 11.4, no production credentials).
- The 13 held-back media become restricted media items (flags), and the packaging script keeps excluding them.

### Phase A2 implementation (local only; report `2026-10-09-admin-a2-auth-rbac-shell.md`)

- Stack: `drizzle-orm` 0.45.3 (core query builder only: `db.query`, `drizzle(…, { schema | mode })` and `drizzle-kit`
  imports outside `drizzle.config.ts` fail lint), `mysql2` 3.24.4, `@node-rs/argon2` 2.2.1, `zod` 4.6.6 (4.6.5 until the
  A5 final correction), `qrcode-generator` 2.0.4; dev `drizzle-kit` 0.31.11 (generate / check only, never push / pull).
  Exact pins.
- Server code in `src/server/` (framework-free where the CLIs and tests use it: explicit `.ts` imports, Node type
  stripping, `tsconfig` `allowImportingTsExtensions`): `config/env.ts` (every variable; values never in errors),
  `db/` (`schema.ts` the 13 A2 tables, `columns.ts`, `pool.ts` lazy pool per process, `DB_POOL_LIMIT` default 2 max 4,
  UTC + strict `sql_mode` per connection, `BuildPhaseDatabaseError` during `next build`; `client.ts` `inTransaction` on
  its own connection with one deadlock retry; `migrate.ts` the migration runner), `security/` (TOTP, AES-256-GCM, client
  IP, password hashing and policy, ids, QR), `auth/` (sign-in, sessions, tokens, invitations, passwords, MFA, user admin,
  bootstrap, rate limits, accounts), `policy/` (`registry.ts` roles, 129 permissions, the A1 matrix; `rbac.ts` rank
  rules), `audit/audit.ts` (insert only; `redactChanges`), `mail/mailer.ts` (`disabled` | `sink`, local only),
  `admin/` (Next.js side: `context.ts` session state per request and the `__Host-rawasy_admin` cookie, `guards.ts`
  `requireActor` / `actionContext` (same origin, permission, 10-minute step-up, refusals audited), `actions/*` the Server
  Actions), `cli/runtime.ts`.
- Migrations: `drizzle/0000_access_control.sql` (13 tables) and `0001_seed_access_control.sql` (locales, roles, 129
  permissions, 296 role permissions; generated from `registry.ts` by `scripts/generate-access-seed.mjs`, checked by
  `npm run db:check`). Applied only by `scripts/db-migrate.mjs` (check | status | up): named lock, journal order, applied
  hashes, charsets verified, a backup required outside `APP_ENV=local`, exit codes 0–6.
- CLIs (server only, never at app start): `scripts/admin-bootstrap.mjs` (first Owner; `--reset` recovery),
  `scripts/admin-2fa-reset.mjs` (lost key), `scripts/admin-keys.mjs` (status | rekey).
- Routes: `src/app/(admin)/admin/` — its own root layout (`admin.css`, English, `noindex`, dynamic), `(entry)` pages
  (login, login/verify, login/enrol, invite/[token], reset, reset/[token]) and the `(shell)` (dashboard, account,
  account/security, account/sessions, users, users/invite, users/[id], users/roles); components in
  `src/components/admin/` (client components may import only `@/server/admin/actions/*` — lint rule). Links inside the
  admin use `next/link`; links to the public site stay plain `<a>`.
- The admin gate (Correction 1, `src/lib/admin-gate.ts` `isAdminEnabled`): `ADMIN_ENABLED=1` on; any other value off;
  unset, on only in local development (`APP_ENV=local`, or no `APP_ENV` outside a production build). Staging and
  production are off unless explicitly `1`; never inferred from `DB_*`. Off: the proxy takes no admin branch, so
  `/admin/**` gets the public locale redirect and localized 404 (as before A2), and `assertAdminEnabled()` (`notFound()`)
  stops every admin layout (after `connection()`, so never at build), `getAdminState`, `authDeps`, `actionContext` and
  `publicActionContext` before any cookie or database access. `e2e-admin/gate.spec.ts` starts `server.js` per setting
  with a connection-counting stand-in database; `.env.example` documents the variable; no production value exists.
- Proxy: `src/proxy.ts` runs the admin branch first when the gate is on (`isAdminPath`): a 16-byte nonce, the nonce CSP
  on the request (`x-nonce`) and the response, `ADMIN_PAGE_HEADERS` (`src/lib/admin-headers.ts`); no session check there. The API
  namespaces where every A1-planned endpoint lives, `/api/admin/**` and `/api/internal/**`, get static headers from
  `next.config.ts` (no-store, noindex, nosniff, no-referrer, CSP `default-src 'none'; frame-ancestors 'none'; sandbox`);
  any other `/api/…` address keeps Next's own 404 unchanged — A1 §4 said `/api/**`, but its sandbox CSP stopped Next's
  client-built 404 there, which `commerce-inner.spec.ts` pins (a deviation reported in the A2 report). Public files may
  not import `src/server/**` (lint rule).
- Tests: `npm run test:unit` (`tests/unit`), `npm run test:integration` (`tests/integration`, a fresh `rawasy_t_*`
  database per file; `TEST_DB_HOST/PORT/USER/PASSWORD`), `npm run test:admin` (`playwright.admin.config.ts`,
  `e2e-admin/`; `e2e-admin/server.mjs` makes a `rawasy_e2e_*` database, migrates it and starts `server.js` on 3401 with a
  throwaway key and the mail sink). Local MariaDB in this session: Docker `rawasy-mariadb` (11.4.13) on 127.0.0.1:3307,
  user `rawasy` with `ALL ON rawasy\_%.*`; credentials only in the session scratchpad, never in the repository.
- Locked A2 defaults (the user's brief §35): English admin; 2FA required for Owner/Admin, optional for Editor/Reviewer;
  idle 2 h, absolute 12 h, no remember-me; no `AUTH_PEPPER`; `DB_POOL_LIMIT` production default 2; no CAPTCHA; no
  shareable preview links; no long-lived recovery key created locally. A full sign-in counts as the step-up
  confirmation for 10 minutes.
- Security invariants from the A2 code review (keep them; each has a test that failed on the code before the fix):
  - 2FA set-up stores nothing until confirmed: `beginEnrolment` returns the new secret sealed (`sealPendingEnrolment`:
    AES-256-GCM with the active key, bound to user, session, 10-minute expiry and the replace flag); the browser sends
    it back with the first code (hidden `pending` field); `confirmEnrolment` writes the confirmed row in one transaction
    holding the user row. A replacement leaves the current authenticator working until then; a first set-up never
    overwrites one confirmed meanwhile. `user_mfa.confirmed_at` is therefore always set on rows A2 writes.
  - Second-factor codes (sign-in and step-up) are checked inside one transaction holding the user row
    (`SELECT … FOR UPDATE`): lock read, code, `registerFailureLocked` or the completed rotation — 12 concurrent wrong
    codes check exactly 5. In a session a password is never checked while the account is locked (`isAccountLocked`,
    result `{ kind: "locked" }`, "temporarily locked"); a failure that locks the account or comes during a lock ends the
    session it came from.
  - `rotateSession` claims the old row first (`UPDATE … WHERE revoked_at IS NULL`) and throws `SessionEndedError` if it
    was revoked meanwhile; `guarded()` turns that into `/admin/login?session_ended=1`; `rotateIfDue` treats it as
    nothing to do.
  - A password change opens the step-up window only for accounts without 2FA. The sign-in rehash is written only over
    the hash that was verified. `X-Forwarded-For` is indexed by raw position, then validated (an invalid entry at the
    trusted position gives no address, never a client-written one).
  - Enrolment refusals (other origin, replacement without a recent step-up) are audited through `auditDenied`
    (`guards.ts`), like every `actionContext` refusal.
- Security invariants from A2 Correction 1 (keep them; each has a test that fails on `b47d8e5`):
  - A revoked token never authenticates, whatever `revoked_reason` says: `lookupSession` answers live / ended / none,
    `replaced_by_id` is lineage only (never followed), no grace window. A stale request or tab goes to
    `/admin/login?session_ended=1` and recovers only with the new cookie its own response delivered (since the A5 final
    correction the builder's own actions and the media picker answer `signedOut` in the page instead of redirecting —
    nothing is done either way; the tab recovers with the cookie of a full sign-in in another tab).
  - `signIn` creates its session (pending or full) in one transaction holding the user row, only while the account is as
    it was checked: the same password hash (or the rehash it wrote; a rehash that lost to another sign-in's upgrade
    re-checks the password against the stored hash), active, not deleted, not locked; otherwise `failed`, audited, and
    never counted towards the lockout (a password replaced meanwhile is not recorded as an attempt at all). Re-enabling
    an account revokes any session left from before the disable and retires its reset, email-change and set-up links.
  - Every change made by a signed-in user that does not rotate the session proves, inside its transaction, that the
    acting user is still active and the acting session still live (`SessionEndedError` otherwise). Changes to one's own
    account start with `lockActor` (`sessions.ts`: the user's row, then the session); user-on-user changes with
    `lockForChange` (`user-admin.ts`: both user rows in id order, the actor active, then the acting session, then the
    target and its roles as they are now) — the rank rule (status, roles, unlock, sign-out) and the role diff are decided
    there. `rotateIfDue` locks the user's row before claiming the session. Lock order everywhere: a user's row, then its
    sessions (a self-service change that locked its session first deadlocked with "sign out everywhere": 24 / 13 / 15
    deadlocks per 60 rounds of the review's probe, 0 since).
  - Credential-check slots (`rate-limit.ts`): 5 rows per email, keyed by SHA-256 of `login:credential:<hex SHA-256 of the
    normalised email>#<slot>`, each claimed by one conditional UPDATE (`expires_at <= now`), reserved before the account
    lookup and before any Argon2 or dummy hash (sign-in, step-up, password change, 2FA set-up); with all 5 taken nothing is
    hashed (`failed`, or "temporarily locked" in a session). Freed — never deleted — by a successful password check, a
    reset, an unlock, the bootstrap recovery reset and an accepted invitation. The per-address limit stays outside.
  - Recovery codes (`security/recovery-codes.ts`): 20 Crockford Base32 characters (100 bits), `xxxxx-xxxxx-xxxxx-xxxxx`,
    10, single use, SHA-256 of the normalised code only.
  - `normalizeEmail` is NFKC → lower-case → NFKC → trim (idempotent; `tests/unit/email.test.ts`).
  - Disabling a user, or taking a role from them, withdraws the unused invitations they sent.
  - An invitation link carries its issuer's authority, never more (third review): `inspectInvitation` and
    `acceptInvitation` require the issuer (`auth_tokens.created_by`) to be active and allowed to invite, manage and grant
    every role the invited account holds now (`linkRefusal`; re-checked in the accept transaction with the
    token and the account locked, withdrawn and audited `user.invite_withdrawn` on failure); any role change of an
    invited account withdraws its own pending link (`setUserRoles`); `resendInvitation` decides under `lockForChange`;
    re-enabling retires `invitation` links too. The Owner setup link (bootstrap, no issuer) works only while no Owner
    is active (fourth review, below).
  - Credential-check slot rows are inserted in key order (`reserveCredentialCheck`), the order the freeing UPDATE locks
    them: slot order deadlocked with it (21 / 26 per 600 probe rounds; 0 since; `admission.test.ts`).
  - One snapshot per request (fourth review): `readSessionState` (`session-state.ts`, used by `getAdminState`) reads the
    session, user, roles and second factor in one transaction, the time read once the connection is held; every
    connection runs at REPEATABLE READ (`CONNECTION_SETUP`, fifth review: with a READ COMMITTED server default the two
    snapshot tests fail on `6ac8c55`).
  - Nothing decided on an older state of an account (fourth to ninth reviews): `getUserDetail` reads the account in one
    snapshot (`readAccountFacts`) and returns a fingerprint per kind of decision (`accountVersion(facts, scope)`): `version`
    ("access": status, `disabled_at`, roles, `user_mfa.confirmed_at`) for roles, enable and a new invitation link;
    `unlockVersion` ("unlock": access + `locked_until`, `failed_login_count`; nothing is counted while a lock holds);
    `mfaResetVersion` ("mfa_reset": access + `password_changed_at` + `passwordUse` — the sessions the account has ever had
    and the newest `mfa_failed` attempt, read only while it has a second factor: a 2FA reset hands the account to whoever
    holds the password, so any use of the password or a session after the page refuses it, while wrong passwords alone,
    which anyone can send, never do). Only what a decision depends on is in its scope, so the user's own failed sign-ins
    never refuse an Owner's role or status change, and their own password change never refuses a status change or a role
    change that adds nothing (since A2 Correction 2 it refuses one that adds privilege: below). Each form sends its
    fingerprint back; the change is refused (`changed`, "reload and check") under `lockForChange` when it differs
    (`accountUnchanged(tx, locked,
    expected, scope)`); disable and sign-out never are; a caller without a fingerprint (CLIs, internal) compares
    nothing. Every write those facts read happens under the user's row lock (sessions, `mfa_failed` attempts, second
    factors; `emergencyMfaReset` locks the user first since the eighth review and reports each user, going on after a
    failure, since the ninth). `UserRolesForm` rebuilds its boxes with the fingerprints
    (`<Fragment key={`${version}:${rolesVersion}`}>`, both since Correction 2) and carries `autoComplete="off"`: see the
    gotcha on uncontrolled inputs. The integration
    tests' clock stands still, so tests of it advance the clock between changes.
  - Links are minted for the account as it was: a role change withdraws its invitation, owner-setup, password-reset and
    email-change links; removing a second factor (`removeMfa`, `disableMfa`) withdraws reset and email-change links (the
    CLIs issue their own link afterwards); only the newest Owner setup link works (`bootstrapOwner` retires the others),
    and none once an Owner is active (`linkRefusal`, again under lock in `acceptInvitation`, audited
    `auth.owner_setup_withdrawn`); a 2FA reset of an account removed meanwhile is `not_found`.
  - Ending one session ends what it rotated into (fifth review): the own sessions list, an Owner's per-session sign-out, a
    lockout's "the session it came from" and `signOut` (now under the user's row lock) call `revokeSessionLineage`, which
    follows `replaced_by_id` from a `rotated` row to the live successor under the user's row lock — the only place
    `replaced_by_id` is followed, and never to authenticate (a sign-out that already carries an ended token ends nothing).
    `revokeUserSessions` ends every unrevoked row, expired ones too (it counts the live ones).
  - A recovery code used for a step-up is audited (`auth.recovery_code_used`) and notified, as at sign-in.
- Security invariants from A2 Correction 2 (keep them; each has a test that fails on the code before):
  - A role change that adds privilege — `addsPrivilege(before, after)` (`rbac.ts`): a permission (`permissionsOf`), a
    higher rank (`rankOf`) or the Owner role the account did not hold, judged on the roles read under `lockForChange`,
    never on the page's word — is also decided on the account's credentials as its page showed them: the "roles"
    fingerprint (`accountVersion(facts, "roles")`: access + `password_changed_at` + the recovery-code row ids;
    `getUserDetail`'s `rolesVersion`), with or without a second factor. The roles form sends `version` and `rolesVersion`;
    `setUserRolesAction` requires both. A change that adds nothing (removing roles, Admin → Editor, Owner → Admin) is
    decided on the access fingerprint only, so the account being contained cannot hold it off by changing its password.
    Editor → Reviewer adds privilege (a Reviewer's `review` / `publish_reviewed`): refused after a password change until
    the page is reloaded — the Owner's decision, final for A2 (final visual correction brief). Only real replacements
    move `password_changed_at` (own change, reset link, accepted invitation); the sign-in rehash writes the hash only.
    `addsPrivilege` must read the same authority source as the runtime checks (the static registry today): keep it so if a
    later phase makes the matrix editable. Tests: `tests/unit/privilege.test.ts` (all 256 pairs of role sets against a
    capability model), `tests/integration/promotion-boundary.test.ts` (A–D), the "A2 Correction 2" tests in
    `e2e-admin/admin.spec.ts`.
  - `ConfirmAction` (the user page's dialogs: Reset two-factor, Unlock, Enable, Disable, sign-outs) sends `fields` as they
    were when the dialog opened (`useState`, set by the button that opens it): a refresh behind an open dialog must not
    swap in a newer fingerprint (final review L1: a 2FA reset went through after the password was replaced). Any new
    client form that carries a fingerprint must keep it with the decision it goes with (key the inputs, or freeze at open).
- Owner decisions locked by the Correction 1 brief (do not ask again): certificate edit Owner + Admin, certificate publish
  Owner only, `media.view` all four roles, A3 adds a "project flags — add" permission (all four roles may add restrictive
  flags; only Owner / Admin clear blocking flags or approve public media); a full sign-in with password and required 2FA
  counts as the step-up for 10 minutes; mail stays disabled / local sink (no SMTP); drizzle-kit's dev-only advisory is
  accepted (no forced downgrade; production audit must stay 0); the homepage showcase race: component and tests unchanged;
  API headers stay on `/api/admin/**` and `/api/internal/**`; host/account checks and key escrow are pre-staging work; no
  Next.js upgrade (one exception since, authorized by the A5 final correction brief: the security patch 16.3.8 → 16.4.1;
  any other version change is again the Owner's).

### Phase A3 implementation (local only; report `2026-10-15-admin-a3-core-cms.md`)

- Scope: database working copies of pages, services, projects (+ categories, restrictions), machinery, industries,
  clients and certificate metadata, edited at `/admin/{pages,services,projects,projects/categories,machinery,industries,
  clients,certificates}` (list, `new`, `[id]`, `order`; pages have no order). The public site never reads them (T1 Option
  B): no Publish button, no public route, no media (A4), no sections (A5), no settings or menus (A6), no revisions in use
  (A8), no content import (A9). Test data only ("Test …", "Demo …").
- Schema: `src/server/db/schema-cms.ts` → `drizzle/0002_core_cms.sql` (32 tables) and `0003_seed_core_cms.sql` (the seven
  `entity_orderings` rows and the permission `projects.add_flags` for all four roles, generated by
  `scripts/generate-access-seed.mjs` from `src/server/cms/registry.ts` and the policy registry; `npm run db:check`).
  Three additions beyond A1's catalogue, because the A3 brief asks for them: `machine_attributes` (+ translations, like
  `certificate_facts`), `industry_projects` (like `industry_services`), `clients.is_featured` (like `projects.is_featured`).
  No media columns (A4). `revisions` exists (the publication columns refer to it) and stays empty.
- Server code `src/server/cms/` (framework-free, `.ts` imports): `registry.ts` (types, paths, limits, system pages,
  flags, icons), `kinds.ts` (one `KindSpec` per type: fields, Zod root shapes, relations, children), `engine.ts`
  (`createItem` / `updateItem` / `setItemArchived` / `loadEditorItem`, `parseInput`), `store.ts` (`contentTransaction`
  = `inTransaction` + A2's `lockActor`, `lockRoot`, relations, orderings, search rows, `contentAudit`, `instantOf`),
  `pages.ts`, `flags.ts` + `restrictions.ts`, `ordering.ts` + `reorder.ts`, `list.ts` (lists, filters, dashboard counts),
  `lookups.ts` (pickers, "used by"), `translated.ts` (Correction 1: the eight types' translated fields, translation and
  child tables and title field — the one definition `kinds.ts` spreads and `list.ts` / `lookups.ts` derive their SQL from,
  `COMPLETENESS`), `completeness.ts`, `permissions.ts`, `slug.ts` + `src/i18n/reserved-slugs.ts`,
  `text.ts` (plain text, paragraph documents, URLs, digit guard, Arabic search normalization), `form.ts`. Next.js side:
  `src/server/admin/actions/cms.ts` (Server Actions), `cms-model.ts` (types shared with client components),
  `src/server/admin/cms.ts` (editor models), `src/components/admin/cms/*` (client), `src/app/(admin)/admin/_components/
  cms.tsx` (`ContentList`, `ContentEdit`, `ContentNew`, `ContentOrder`; route files are thin wrappers).
- Rules to keep (each has tests in `tests/unit/cms-*.test.ts`, `tests/integration/cms-*.test.ts`, `e2e-admin/cms.spec.ts`):
  - Authority from the session only: no actor, status, version or translation status is read from a form; each Zod
    schema reads only its fields (no mass assignment). Every change runs in `contentTransaction` and re-decides its
    permission there from the registry, on the stored record (a legal page needs `legal.edit`, recognized from its
    stored `page_type`; fixed pages are registered with `pages.edit` + `pages.archive`; certificates `certificates.*`;
    robots/canonical/sitemap `seo.advanced`; order `orderings.edit`). Refusals are audited (`denied` / `failed`).
  - Optimistic concurrency: the form sends `lockVersion`; `updateItem` / `setItemArchived` lock the root row and refuse a
    different version as `stale` ("This content changed after you opened it. Reload and review the latest version before
    saving."; typed values stay in the browser). Orderings have their own `lock_version`. Restriction clears are decided
    on the flag instance (`flagToken`: the time it was added). Flags never change an item's version.
  - Archived items are read-only, keep slug, place and links, can't be added to a new relation, restore to a draft.
    Fixed pages are never archived; a category in use by active projects can't be.
  - Plain text only (no HTML, markup, control or bidi-override characters); longer copy is A1's paragraph document edited
    as plain text. Child lists (attributes, facts) are exact `{ id, en: {label, value}, ar: {label, value} }` arrays; a
    child id must belong to the item. Client websites https only with a public host name; canonical overrides a same-site
    path only. The certificate digit guard applies to every public certificate text, facts included.
  - Slugs: ASCII lowercase, unique per type (archived items keep theirs); generic pages never take a reserved route
    (`reserved-slugs.ts`, tested against `src/i18n/routes.ts`, the app's top-level folders and metadata files); machine,
    project and certificate slugs are anchors and refuse their page's own ids.
  - English and Arabic are equals: missing / incomplete / draft / complete / needs review (`completeness.ts`; the lists'
    `localeStateSql` is derived from the same field definition, below); neither language is required to save; a form is
    the full state (emptying a language removes its row). Arabic inputs `dir="rtl" lang="ar"`.
  - One definition of language completeness (A3 Correction 1, `1237f86`): the translated fields, their tables, the title
    field and the child tables live in `translated.ts` only. `KindSpec extends TranslatedSpec` and each spec spreads
    `TRANSLATED.<type>` (children: `MACHINE_ATTRIBUTE_TABLES`, `CERTIFICATE_FACT_TABLES`); `list.ts` and `lookups.ts` read
    `COMPLETENESS` (required columns by kind — text `<> ''`, rich `JSON_LENGTH(…, '$.content') > 0`, lines
    `JSON_LENGTH(…) > 0` — the title column, the child tables), derived from the Drizzle columns. Never write a second
    list of required fields; required and title columns must be NOT NULL (a NULL reads as filled in that SQL).
    `tests/unit/cms-completeness.test.ts` (42) and `tests/integration/cms-completeness.test.ts` (the list and picker SQL
    state equals the editor's on 47 items over all eight types) fail on drift.
  - A service features only projects that list it, at every commit (A3 Correction 1, `b7038b1`): every
    `service_featured_projects (S, P)` row has its `project_services (P, S)` row. A project's save that removes a service
    still featuring it is refused on `rel.services` ("This project is currently featured by …"; audited as a failed
    `project.update`), never changing the service's curated list: `keepsFeaturingServices` reads the removed services'
    featured rows `LOCK IN SHARE MODE` under the project's root lock, before any write (only removals: a reorder or an
    unchanged list never triggers it). The service side reads its featured projects' `project_services` rows
    `LOCK IN SHARE MODE` (`featuredListService`), never the snapshot (race B: a snapshot taken before the project's save
    still showed the pair). The project's root row is the pair's mutex: a new feature share-locks it (`targetStates`), and
    so does InnoDB's foreign-key check of every inserted featured row. A relation `check` may return a `RelationRefusal`
    (message + audit summary + changes); `checkRelations` collects them and the save writes one failed audit event. The
    project editor marks a featuring service "Features this project" (with a hint); its Used-by panel lists it. Lock order:
    the comment on `contentTransaction` (actor, session, root, newly linked targets, cross-record pairs, own rows,
    ordering). Tests: `tests/integration/cms-featured-invariant.test.ts` (sequential; races A and B made deterministic
    with a held translation row; ten unscripted races; controls; the brief's invariant query after every test) and the
    "A3 Correction 1" test in `e2e-admin/cms.spec.ts`.
  - Restrictions: every role adds (`projects.add_flags`); only Owner / Admin clear (`projects.clear_flags`), with a
    reason, never on an archived project; an unknown flag blocks (fail-closed).
  - Lists: server-side, 25 a page (10–100), state in the address, bound parameters only, table and column names from
    fixed maps; the slug is compared only for ASCII queries (an `ascii_bin` column LIKE a non-ASCII literal is a collation
    error).
  - From the A3 security review (`a7e501e`; each with a test that fails on `221fea7`): newly linked relation targets
    and references are read with a share lock (`targetStates(…, { lock: true })`), so nothing is linked anew while it is
    being archived; a project is not restored while one of its categories is archived (`LIFECYCLE_RULES` in `kinds.ts`,
    used by the Server Action and the tests); a create reads the order's last position `FOR UPDATE`, and duplicate keys
    are told by the index they name (`duplicateResult`); archive and restore bump the collection's order version; every
    A3 Server Action calls `actionContext` before it reads or answers its input; moving a certificate needs
    `certificates.edit` too; a client's website is stored as `URL.href` (backslashes and control characters refused);
    certificate slugs pass the digit guard (`hasRegistrationNumber`), which counts every digit script and separator.
- UI notes: the editor is keyed `${id}:${lockVersion}` (remounts with the stored values after a save's redirect to
  `?saved=1` / `?created=1`); controlled fields submit through `startTransition`; `useUnsavedChanges` warns on
  `beforeunload` and on same-origin link clicks (capture phase; in-page `#` links pass; Back/Forward are not intercepted).
  Admin pages stream after a loading skeleton: tests wait for `main :is(h1, h2)`. Inline `style` attributes are refused by
  the CSP: classes only. On phones (below 48rem) A2's stacked table (`.adm-table.is-stack`) makes every cell
  `display: block`; the list's title cell (`.adm-cell-title`: title, Arabic title, slug) keeps its grid through
  `.adm-table.is-stack .adm-cell-title` (`e2c67db`), or its lines run together; `cms.spec.ts` checks them at 390 / 320 px.
  `.adm-editor-alert .adm-btn` wraps (the stale message's buttons at 320 px).
- Tests: `e2e-admin/seed-user.mjs` (test only; refused outside `APP_ENV=local` and a `rawasy_e2e_<hex>` database) seeds one
  user per role for `e2e-admin/cms.spec.ts`.

### Phase A4 implementation (local only; report `2026-10-16-admin-a4-media-library.md`)

- Scope: the media library at `/admin/media` (library, `[id]`, `folders`), uploads, versions, rights / flags /
  approval / restriction / archive / Trash, certificate documents (redacted public previews and the Owner's private
  originals), the A1 media references of the A3 records (pickers), the release importer, maintenance, and the public
  route `/media/u/**` for approved uploads. The public site still reads nothing of it (T1): `public/media` and every
  page are unchanged, the 13 held-back files stay excluded from the package, no page refers to `/media/u`.
- Schema: `src/server/db/schema-media.ts` → `drizzle/0004_media_library.sql` (11 tables: `media_assets`, `media_files`,
  `media_variants`, `media_translations`, `media_flags`, `media_folders`, `public_media`, `project_media`,
  `service_gallery_items` (+ translations), `certificate_documents` with roles `public_preview` / `private_original`;
  and the A3 records' A1 media columns). No new permission (A2's registry:
  `media.*`, `private_documents.*`).
- Storage (`src/server/media/storage.ts`): one root `RAWASY_DATA_DIR` (absolute, outside the app, never in `public` /
  `public_html`; `media/originals/YYYY/MM/<file>.<ext>`, `media/derived/<media>/<variant>-<hash8>.webp`,
  `media/private/<media>/<file>.<ext>`, `tmp/uploads/<upload>/…`); keys only from ULIDs and hashes, checked against a
  grammar, resolved under the real root, opened `O_NOFOLLOW`, 0700 / 0600. Release files stay in `public/media`
  (`storage_area` `release`, key = the address), served by Next as before.
- Upload protocol (`uploads.ts`, Route Handlers outside the proxy): POST `/api/admin/media/uploads` (open) → PUT
  `…/{upload}/parts/{n}` (4 MiB parts, exact `Content-Length`) → POST `…/complete` (or DELETE). An upload belongs to its
  user and session lineage (others get 404); 20 MiB, 40 MP, 5 parts, 5 open uploads, 60 an hour, 1 h expiry. The bytes
  decide the type (`signature.ts`: JPEG, PNG, WebP, AVIF, PDF; SVG refused); pixel limit before decoding; duplicates
  offered for reuse only among items the person may know of. Processing (`versions.ts`, `images.ts`, sharp 0.35.5):
  widths 320 / 640 / 1080 / 1600 / 2048 never above the source, WebP, EXIF orientation applied, no metadata copied, a
  256 px admin thumbnail and a blur placeholder; the file row is `processing` before any byte moves; a failure keeps the
  previous version live.
- One deliverability rule (`deliverability.ts`): public, approved, no blocking flag (unknown flags block), not in the
  Trash, a ready current file with its delivery files. `public_media` is written only by `syncPublicMedia`, in the same
  transaction as every change of those inputs (A4 brief §68 invariant; `assertPublicMediaInvariant` after every media
  integration test). Statuses: pending_review, approved, restricted, archived, internal (private).
- Service (`service.ts`): each change in one transaction (the actor's rows, then the item's row FOR UPDATE), permission
  re-decided there (`access.ts`; private items "not found" to anyone without `private_documents.view`, never
  approvable), audited. Safety-increasing (flag, restrict, archive, Trash) never need the page's version;
  safety-decreasing (approve, clear a flag — on the flag instance the page showed —, unrestrict, unarchive, untrash,
  restore a version) are decided on the locked state and the page's version. Approval needs a note, the alt decision
  (text or decorative `''`) in both languages (a document: its title), no blocking flag, the files on disk. A
  replacement returns an approved item to review and never lifts a restriction; Trash restores into review.
- Delivery: `/media/u/{id}/{w}-{hash8}.webp` and `…/document-{hash8}.pdf` (`public-delivery.ts`): only the current
  file's variants while deliverable, ETag + a year immutable, nosniff, documents as attachments, 503 when the database is
  down, 404 before any database access when the admin gate is off. Admin previews `/api/admin/media/{id}/preview/
  thumb|large` (public-class images only). Originals `/api/admin/files/{id}[?version=]`: public-class for
  `media.view_original` (Owner, Admin); private only for the Owner with a step-up in the last 10 minutes; audited
  (`media.original_download` / `media.private_download`, refusals `media.download`); the served `Cache-Control` is
  `no-store` (next.config's static `/api/admin/**` headers win over the handler's `private, no-store`).
- Admin UI: `src/app/(admin)/admin/_components/media.tsx` (library, item, folders), `src/components/admin/media/*`
  (`MediaUploader` with `<progress>` and a polite status line, `MediaPicker` (a `<dialog>` inside the content form: no
  nested form, `type="button"`, Enter in its search searches), `MediaFields` / `GalleryRows` (Up / Down / Remove, no
  dragging), `MediaDetailForms`, `FolderManager`, `PrivateOriginalUpload`), Server Actions in
  `src/server/admin/actions/media.ts`, cards in `src/server/media/cards.ts` (no thumbnail for a blocking-flagged,
  private or unready item; a private id is "Not available", exactly like an unknown one). The item page's preview is
  keyed on the flag state (a blocking flag added on the page hides it at once).
- Narrow phones: `.adm-btn` is `nowrap`, and a long label inside a grid card (`.adm-subset`) widens the grid's `auto`
  track and the page. A4's long buttons wrap and centre (`.adm-media-slot`, `.adm-media-list`, `.adm-children`,
  `.adm-uploader` since `3a7bbc1`; the item page's original-file block `.adm-original` since `a1f562e`: "Download the
  private original" made the page 338 px wide at 320). Give any new long-labelled button the same rule;
  `media.spec.ts`'s 320 px Owner sweep opens every content editor and both kinds of item page.
- Content media (`src/server/cms/media-refs.ts`, engine `mediaSlots` / `mediaLists` / the service gallery): a newly
  chosen item is read with a share lock and must be public-class, not trashed, not archived, ready and of the slot's
  kind; kept items may stay; private and unknown ids get the same message (`MEDIA_UNAVAILABLE`); no duplicates; saves
  never touch `certificate_documents` rows with role `private_original` (only the Owner's upload writes them). Alt
  fields of content are three-state (`<locale>.<key>Mode`: unset / decorative / text).
- CLIs (by hand, never at app start): `npm run media:import-release` (143 release files: 108 used → approved baseline,
  22 unused → pending, 13 held back → restricted with their documented flags; idempotent, fails closed, `--refresh=<key>`
  only on purpose), `node scripts/media-release-baseline.mjs --write|--check` (the baseline from the repository, after a
  build), `npm run media:maintenance` (report; repairs only when asked; never deletes a media file; no schedule).
- Tests: `tests/unit/media-*.test.ts`, `tests/integration/media-*.test.ts` (+ `media-helpers.ts`: synthetic files only;
  `hookedStore` runs something — a Trash, an archive — in the middle of a real processing), `media-maintenance.test.ts`
  (the maintenance tool), `tests/integration/cms-media.test.ts`, `e2e-admin/media.spec.ts` (18; the E2E server has a
  temporary `RAWASY_DATA_DIR`, `run().dataDir`). Inherited tests that A4 had to widen keep their A3 rule pinned by name
  (`cms-completeness.test.ts`: an attribute or a fact needs label and value, a gallery photo its caption).
- Security invariants from the A4 review (keep them; each has a test that fails on the code before, `fc98e21`):
  - The image optimizer never takes an uploaded item's address: `images.localPatterns` in `next.config.ts` lists the
    release's pictures only (`/media/{certificates,clients,machines,projects,services,site}/**`, `/og/**`,
    `/apple-icon.png`, no query string); anything else answers 400. Next 16.3.8 caches an optimized local image for
    max(4 h, the source's max-age) — a year for `/media/u/**` — and would keep serving it after a withdrawal. A new
    public picture folder must be added there (the page then shows a broken image, never a leak).
  - A derivative's name hash is SHA-256 of the file version's id and the bytes (`derivedNameHash`), so two versions
    never share a name, even with identical pixels; generated files are written once (`MediaStore.writeNew`: a hard link
    never replaces a name; the same bytes again are "same", other bytes refused), and a failed upload or regeneration
    removes only the files it created (`created`). Before, an identical-pixel replacement collided on the unique storage
    key and its clean-up deleted the delivered version's files.
  - The upload routes' JSON bodies are read as a stream with a byte cap (`src/server/media/json-body.ts`; chunked bodies
    included); the stream is cancelled past the cap. Someone who may upload nothing (a Reviewer) is refused (403) before
    the opening request's body is read (`29c4178`).
  - An upload slot is freed only by the upload that holds it (`freeUploadSlot(…, heldUntil)`: the row's `expires_at` is
    the claim's mark); opening an upload first removes the person's own expired, unlocked uploads (`sweepExpired`).
  - A private item is never filed in a folder (folders and their counts are seen by every role), and its audit label is
    always "private document" (`mediaLabel`). The dashboard's storage-check summary goes through `publicView` for roles
    without `private_documents.view`.
  - `contentDisposition` shortens names by code points and replaces lone surrogates (it can never throw); the file route
    builds its headers before it opens the file and records the download.
  - In the Trash nothing changes: a replacement finishing there fails (`finishUpload`), lifting a restriction or leaving
    the archive is refused. A private original's finish share-locks and re-checks its certificate first (archived or
    removed meanwhile: failed, no link; the lock order of a certificate's own save).
- From the A4 public freeze proof (`a6cd373`, with `tests/unit/media-bundle.test.ts`, which fails on the code before):
  sharp is never bundled. `loadSharp()` in `images.ts` loads it on first use with `import(/* turbopackIgnore: true */
  "sharp")`, and applies its libvips settings (one thread, no cache) then. A static import, or an `import("sharp")` the
  bundler resolves, makes sharp an external ES module (an async module), and Turbopack then adds its async-module code
  to every public page's runtime chunk (`turbopack-*.js` 9,721 → 10,946 bytes on all 104 pages, measured on `ead98a9`).
  Other files may import sharp's types only. File accesses on run-time paths (`MediaStore.areaRoot`, the release-file
  `realpath` check in `presence.ts`) carry `/* turbopackIgnore: true */` (`66de7be`): without it the build warns and the
  media routes' file traces list the whole project.
- A8 / pre-production hardening candidate (A4 brief §88): A3's relation rows written as a diff (update kept rows'
  positions, insert and delete only the changes) instead of delete-and-reinsert, which removes the overlapping-save
  deadlock between a project and a service (settled today by `inTransaction`'s one retry; A3's retry and invariant
  behaviour stay accepted). Not implemented in A4.
- Pre-staging, never guessed (A4 brief §93): the real `RAWASY_DATA_DIR` path, filesystem quotas, process count, upload /
  body limits, ModSecurity, glibc / sharp on the account, MariaDB limits, cron, backup location and off-site backups.

### Phase A5 implementation (local only; report `2026-10-16-admin-a5-page-builder.md`)

- Scope: the page builder at `/admin/pages/[id]/builder` and `/admin/services/[id]/builder` (outline · preview ·
  inspector; where the builder is narrower than 60 rem — a container query — the tabs Outline / Preview / Edit),
  reusable sections at `/admin/reusable-sections` (list, `new`, `[id]`) and the private preview
  `/admin/preview/{page|service|reusable}/[id]`. A3's page and service editors link the builder ("Edit page layout").
  Working layouts only (T1 Option B): the public site reads none of it, there is no Publish button, today's pages were
  not imported into `page_sections` (A9), no settings or menus (A6), no revisions in use (A8). Test data only ("Test …",
  "Demo …").
- Schema: `src/server/db/schema-builder.ts` → `drizzle/0005_page_builder.sql` (4 tables: `page_sections`,
  `page_section_translations`, `reusable_sections`, `reusable_section_translations`; A1's columns; no rows, no new
  permission). A section belongs to exactly one owner (`page_id` or `service_id`, CASCADE), shows on at least one device,
  carries a block key (`^[a-z][a-z_]*\.[a-z][a-z_]*$`), a schema version, a position and an anchor
  (`^[a-z][a-z0-9]*(-[a-z0-9]+)*$`), both unique per owner; `reusable_section_id` is RESTRICT (a linked reusable section
  can't be removed); `detached_from_id` is provenance only. Settings are one validated JSON column; texts one `content`
  JSON per language. The owner's root `lock_version` (pages, services) is the layout's version.
- The registry (`src/server/builder/`, framework-free, `.ts` imports): `block.ts` (a block type: owners, max, locked,
  h1, anchor policy, reusable, storable, structure policy, `renderedIds`, `recordIds`, fields, design controls,
  upcasters), `blocks/*` (87 types: 59 bespoke — today's approved sections of the homepage, the inner pages, the service
  pages, the project page template and the 404, which the preview draws with the approved components — and 28 generic;
  `generic.reusable` is a library entry only), `registry.ts` (`validate`: strict schemas, repeated items matched across
  languages, the block's own rules, depth 16, 48 KB a section; `read`: a newer schema version is never shown or edited,
  an older one is upcast step by step — a missing step fails closed — and validated again; stored JSON is never rewritten
  in place), `fields.ts` (the field language: schemas, defaults, completeness, references, `shownValuesOf`, item ids),
  `richtext.ts` (paragraph, heading 3 / 4, lists, line break; marks bold, italic, link, language; A3's paragraph
  documents read unchanged), `links.ts` (typed targets: a site page by key, a generic page, a service, a project, a
  machine, an anchor, `https:`, `mailto:` / `tel:` where the field allows; no free URL kind), `design.ts` (token
  vocabulary only: words never fade, reduced motion wins, logical alignment, no letter-spacing, every surface × tone
  ≥ 4.5:1 in both themes), `structure.ts` (owner contracts and permissions), `references.ts`, `texts.ts` (A3's
  translation states), `view.ts`, `preview.ts`, `preview-data.ts`, `editor.ts`, `store.ts`, `sections.ts`,
  `reusable.ts`, `input.ts`. Next.js side: `src/server/admin/actions/builder.ts` (Server Actions; `builder-model.ts`
  types for client components; `preview-protocol.ts`), `src/app/(admin)/admin/_components/builder.tsx` (the screens;
  route files are thin), `src/components/admin/builder/*` (client), `src/components/builder/*` (the preview's renderers).
- Owner contracts (`structure.ts`): one main-heading block per owner (first, visible on every device, locked); the
  registry's `FIXED` blocks it owns are required (never moved, hidden, removed or duplicated); `initial` is today's order
  (an empty layout is "not set up" until **Set up this layout** inserts it with empty texts); `additions` lists the
  generic blocks it may take (the Certificates page: no Contact details, F1); a closing call to action stays last; the
  legal pages, the 404 and the project page template are locked whole. `layoutIssues` checks a save's final layout
  (owners, maxima, one h1 first, required parts present and visible, anchors valid and unique against every id the
  components render — `renderedIds`, and `recordIds` built from record slugs such as `m-<machine>`, `line-<service>`,
  `<service>-title` —, the legal sections today's); `changeIssues` checks what changed (structure needs the structure
  permission and the block's policy; content and settings do not).
- Permissions (keys only, never role names): texts and settings of generic, system and home pages and the service
  template `pages.edit`, legal pages `legal.edit`, services `services.edit`; structure of generic pages `pages.edit`, of
  the site's own pages and the template `pages.edit` + `pages.archive` (Owner, Admin), of services `services.edit` +
  `services.archive`; set-up needs the structure keys (legal pages: `legal.edit`); reusable sections
  `reusable_sections.edit` / `reusable_sections.archive`; the builder page `content.view`; the preview `content.view` +
  `preview.use`. A Reviewer changes nothing (every refusal audited).
- Changes (`sections.ts`, `reusable.ts`): each one transaction (`contentTransaction`): the owner's root FOR UPDATE and
  the version the builder opened ("This page layout changed after you opened it. Reload and review the latest version
  before saving."), then the reusable sections the change shows anew, share-locked in id order with locking reads of
  every column a decision uses (`lockLinkedReusables`, `readReusable(…, { lock })`), then the owner's sections FOR
  UPDATE; every changed section validated in full (registry, references — A4 media by A4's content rule, A3 records,
  new ones share-locked —, language states); the change and the final layout checked; positions renumbered through a
  free range; the root's version bumped; one audit event per operation (`layout.save`, `layout.initialize`,
  `layout.reorder`, `section.*`, `reusable_section.*`: block names, ids, states — never texts or JSON). A save
  share-locks the reusable sections it links before the owner's sections; a reusable section's archive locks its row,
  then the sections linking it, so those two never cross. Archive only while unused (a locking read under its row lock,
  the RESTRICT key behind it). An edit of a reusable section that newly links a page or service (a button to it)
  share-locks that root after its own row, the reverse of a save linking the section there: the two can deadlock —
  InnoDB ends one, `inTransaction` retries it once and every attempt decides again under its locks (A3's accepted class;
  final pass L3; reordering offered as pre-production hardening). A section saved at a newer block version
  stores its texts at that version too (F3). Link, detach and "Make it reusable" are immediate actions that need a clean
  builder (no unsaved changes) and the same version check.
- Inputs: every action calls `actionContext` (gate, session, same origin) before it parses its input or answers anything
  about it (the archive action reads only its `archived` flag first, to name the refusal it audits, as A3's); a layout save is one JSON string, refused unread
  past 900 KB (the global Server Action body limit is not raised), ≤ 60 sections, strict schemas (`input.ts`); who acts,
  a section's lock, its block type, block versions and translation statuses are never read from input; a reusable
  section's name is A3 plain text (`reusableNameSchema`, F4).
- Certificate copy (`references.ts`, F1 and the final pass): A3's digit guard on each text piece of both languages as it
  is drawn (`shownTextsOf`: a text or paragraph field whole with line breaks as spaces, each line, each paragraph, heading
  or list item — never texts joined across fields, never split at a field's own line breaks), on every value shown as
  text (`shownValuesOf`; values marked `technical` — a video id, a map's place search — are never shown) and on every
  link target's address, anchor, email and phone (`CERTIFICATE_LINK`), for a section on the Certificates page or a
  certificate block anywhere (`home.compliance`, `about.compliance`, `generic.certificates`); a reusable section is
  checked for every page linking it (a locking read of its links) when linked, duplicated, detached or edited; an anchor
  on certificate copy holds no 7-digit run. A3's guard (`cms/text.ts` `guardText`) reads past Unicode format characters
  (`\p{Cf}`: zero-width spaces and joiners, LRM / RLM, ALM, soft hyphen, word joiner, BOM), which plain text accepts.
  Not read: the A4 media item's alt text an image falls back to (A8's rendered-page check, final pass I4).
- The preview: route group `src/app/(preview)/admin/preview/` with its own root layout (the MC stylesheets, the page
  sheets, faces, `Ambient`, `Cursor`, `Motion`; its own boot script, without the stored theme) and
  `[kind]/[id]/page.tsx` (`requireActor` — otherwise the sign-in page; no bearer link —, `content.view` + `preview.use`,
  kind and id checked, a trashed owner "not found"; `locale`, `theme`, `device`, `frame` from the address). The proxy's
  admin branch gives `/admin/preview/**` its own policy (`previewContentSecurityPolicy`: the nonce rules plus
  `style-src-attr 'unsafe-inline'` for the components' custom properties, `frame-src` YouTube-nocookie / Vimeo /
  Google, `form-action 'self' mailto:`, `frame-ancestors 'self'`) and `X-Frame-Options: SAMEORIGIN`, and sets
  `x-preview-locale` / `x-preview-theme` from the address (a client's header is replaced); every other admin page keeps
  the admin's policy. `render.tsx` maps every registered key to a renderer (a missing one fails typecheck); bespoke
  blocks draw the approved components through `adapters/*` with views of the same types the static pages build; generic
  blocks (`generic/*`) sit in `frame.tsx` (design values → `data-*` attributes styled by `blocks.css` from the MC
  tokens); `compose.tsx` does what the pages do around their sections (absent parts, numbering, surfaces, shared
  frames); a section that throws is an admin-only placeholder (`SectionBoundary`). Media: an image only with a
  `public_media` row, otherwise a placeholder that says why; a private item says "Not available". `PreviewBridge`
  (frame) finds the sections, outlines the chosen one and talks to the builder by `postMessage` (`preview-protocol.ts`:
  the other window and this origin only, shapes checked; nothing it sends saves anything).
- Frames: the builder's canvas is `sandbox="allow-scripts allow-same-origin"`, the generic map block's frame
  `allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox`, the generic video player sandboxed (F6);
  no frame may navigate the window above it (`builder-review.test.ts` checks every `<iframe>` of the builder's
  components). The bespoke Contact block draws today's map frame unchanged (the public component).
- Public components (commits `1b95e9c`, `595f50c`, `07325a3`, `0401824`, `dac8c57`, `99f981b`, `d65912c`, `fc51705`;
  "the pages are unchanged"): the pages' sections became exported components fed the same data (the homepage's
  selected-work order moved into `getHomeView`, `cardImages()`, `quoteFormText()`, the services overview, clients,
  certificates, industries, contact, legal, Capabilities, Projects, project page, About and 404 parts), and a
  `CommerceImage` may carry `unoptimized` (a conditional spread: an uploaded `/media/u/**` item, which the optimizer never
  takes, is drawn as it is; static data never sets it). Keep new section components exported the same way; the freeze
  proof covers them. Never edit `home/Machinery.tsx` or `home/MachineShowcase.tsx`: `commerce-capabilities.spec.ts` pins
  their bytes to TM-3 (`595f50c` had moved the showcase's order out of `Machinery.tsx`; the fresh-clone public run failed
  on it and `fc51705` put the file back). The showcase draws only its six machines, in its own order, whatever the
  `home.machinery` block's selection holds; the preview notes the difference (`showcaseNotes`, `HOME_SHOWCASE_MACHINES` in
  `view.ts`, kept equal to the component's list by `tests/unit/builder-renderers.test.ts`).
- Editor UI: `Builder` (working copy, undo / redo for the session, explicit **Save layout**, states Saved / Unsaved
  changes / Saving / Error; keyed `${owner}:${lockVersion}`; after a save it waits for the stored version, `bc174eb`),
  `SectionEditor`, `Fields`, `RichTextEditor` (no markup typed; paste converted to the model), `LinkChooser`, `Canvas`,
  `ReusableEditor`; styles `adm-bld-*` in `admin.css`. The inspector's repeaters and rich text are grids of one
  `minmax(0, 1fr)` column (`8f72332`): an implicit `auto` column took a paragraph's kind menu's longest choice as its
  minimum and pushed the editor 4 px past a 320 px screen; `page-builder.spec.ts` opens a rich text at 390 and 320 px
  and checks every element of `main` (the canvas aside) against the screen. Give a new grid there the same column.
- Tests: `tests/unit/builder-*.test.ts` (registry, content, structure, renderers, tokens, editing, review),
  `tests/integration/builder-*.test.ts` (+ `builder-helpers.ts`: migration A–G, sections, reusable, preview data,
  review), `e2e-admin/page-builder.spec.ts` (15) and `e2e-admin/preview-parity.spec.ts` (15; `e2e-admin/seed-parity.mjs`
  lays out today's approved words in the run's throwaway database — refused outside `APP_ENV=local` and a
  `rawasy_e2e_*` database — and each part the preview draws is compared with the public page's: 30 of the 59 bespoke
  blocks; the others need project, client, industry and certificate records the seed does not create). The parity spec
  is the `parity` project of `playwright.admin.config.ts`: it runs after the other specs in a new worker (a new
  browser), closes its tabs after each test and scrolls a page only once its images are decoded (`f2b73c9`; the
  Chromium freeze in "Gotchas learned").
- From the A5 final correction (keep them; each has a test that fails on `0613fe5`; report
  `2026-10-30-admin-a5-final-correction.md`, item 4):
  - The five builder actions (`saveLayoutAction`, `initializeLayoutAction`, `detachSectionAction`,
    `createReusableFromSectionAction`, `saveReusableAction`) take the editor's user id as a second argument and start
    with `editorContext` (`builder.ts`): `actionContext(action, { signedOut: "answer" })` — without a fully signed-in
    session it answers `{ signedOut: true }` (→ `signed_out`, reason `ended`) instead of redirecting, nothing done — then
    the editor must be the session's user (else `signed_out`, reason `other_user`, audited as denied on the user
    entity), before the payload is read; a `SessionEndedError` inside the transaction answers the same (`orEnded`). The
    builder passes `viewer` (`actor.user.id`, from `BuilderScreen` / `ReusableEdit`). `pickMediaAction` answers in its
    dialog too. Every other action keeps A2's redirect. No keep-alive: nothing calls the server while an editor is idle.
  - Kept copies (`src/components/admin/builder/draft.ts`, framework-free, `useDraft.ts`): `sessionStorage` key
    `rawasy-draft:v1:<user>:<page|service|reusable>:<id>`, value `{ v: 1, user, kind, id, base (the version it was made
    on), savedAt, payload }`; a layout's payload `{ sections (no server model; data only where the save sends it),
    media (cards of public items it names; thumbnail only `/api/admin/media/<id>/preview/thumb?file=<id>`) }`, a
    reusable section's `{ name, data, media }`. Never a credential, token, file or private item. Read once at mount
    (`useState` initializer: the purity lint refuses `Date.now()` in render) and shown only once hydrated (no SSR
    mismatch); the editor is inert (`locked`) until **Restore** or **Discard**; restored only when `base` equals the
    version opened and every stored section and block it names is there (`restoreLayout`), else **Download** / Discard.
    Written 500 ms after a change and on `pagehide` / unmount; removed by `saved()` (only when a new version was
    stored — a save at the same version does not remount), discard, `drop()` (the leave guard's confirmed leave:
    `useUnsavedChanges(dirty, message, onLeave)`), `forgetDrafts()` (sign-out: the `rawasy:forget-drafts` event stops
    open editors first, so their unmount flush can't write the copy back; a `BroadcastChannel` `rawasy-admin-drafts`
    tells the admin's other tabs), `DraftJanitor` (shell: another user's and expired copies), 12 h (`DRAFT_TTL_MS` =
    `SESSION_ABSOLUTE_MS`). A reload, Back / Forward and a redirect keep it.
  - Tests: `tests/unit/builder-draft.test.ts` (16), "A5 final correction" in `e2e-admin/page-builder.spec.ts` (7). A
    test that ends a session sets `idle_expires_at = created_at` for that user's live sessions (its own seeded users,
    never the cached role pages).
- From the A5 acceptance review (keep them; each has a test that fails on `959d399`):
  - The certificate guard reads text with `[\p{Cf}\p{Default_Ignorable_Code_Point}]` removed (`cms/text.ts`
    `INVISIBLE`; the union, for the guard's reading only — stored text unchanged).
  - A stored section's duplicate carries its data when the source has unsaved edits (`dataChanged` in `duplicate`);
    otherwise the server clones what is stored.
  - `Builder`'s `locked` (`reloading || save.status === "saving" || busy`) makes the grid `inert` and holds Undo / Redo
    (buttons and Ctrl+Z): a change made while a save or an immediate action runs would be dropped by the reload.
  - `BlockImage` merges the reveal's `style` into the frame's `max-width` cap: `motionProps` returns a `style` (the reveal
    delay), so never spread it after a `style` prop.
- Security invariants from the A5 review (keep them; each has a test that fails on `a0f381b`): F1–F6 above, and
  - I1: ids the approved components build from record slugs are taken on their page (`recordIds`).
  - I3: an email target holds no `%` or `#` (`EMAIL_RE`).
  - I5: defaults are functions (Zod 4.6.5 copies value defaults one level deep, so a default array or rich document was
    shared between parses).
  - I6: `jsonDepth` 16 (the deepest valid value is 13: a link in a list item of a question's answer).
  - Accepted, not changed: copies (the template set-up, "Make it reusable", detach) keep media and records the source
    already named, as a kept reference may stay (I2; private media can't reach them, a save refuses them); a reusable
    section's edit needs `reusable_sections.edit` only, not each linking owner's permission (I4; no owner with a stricter
    permission can link one today: the legal pages take no additions).

### Phase A6 implementation (local only; report `2026-10-30-admin-a6-global-site-controls.md`)

- Scope (the A6 brief, A6.1–A6.6): working copies of the company & website settings (`/admin/settings`), the four menu
  slots (`/admin/navigation`), the registered interface text (`/admin/interface-text`), the theme (`/admin/theme`, the
  Owner's alone) and redirects (`/admin/redirects`, `new`, `[id]`); the admin preview draws them
  (`/admin/preview/site/shell?locale=&theme=` and every page preview). T1 Option B: the public site reads none of it —
  `getShellView`, `src/content/*` and the dictionaries are unchanged; no publishing (A8), no redirect resolves before A9.
  Owner defaults D-A6-1…7 and "Google Maps: never a guessed place link" (the brief §4) are binding.
- Schema: `src/server/db/schema-site.ts` → `drizzle/0006_site_controls.sql` (11 tables: `site_settings` (+
  `site_setting_translations`, `company_phones`), `ui_strings` (+ translations), `menus` (+ `menu_items`,
  `menu_item_translations`), `theme_settings` (+ `design_token_overrides`), `redirects`; A1 §7, plus `menu_items.link_type
  'route'` + `route_key`, `redirects.lock_version`, an ASCII `target_path`, checks: singleton ids, positions, E.164, the
  redirect source's form, 307/308, one target) and `0007_seed_site_controls.sql` (the singletons, the four slots, the 34
  interface-text keys; generated by `scripts/generate-access-seed.mjs` from `src/server/site/registry.ts`; no company
  fact). A1's `uq_menu_items_position (menu_key, parent_id, position)` admits repeated NULL parents: the menu service
  (root lock + renumbering) keeps top-level positions unique.
- Code `src/server/site/` (framework-free, `.ts` imports): `registry.ts` (site routes, `MENU_SLOTS` with the header's
  positional rules — Services pinned third, the first three always shown, `pageMarkOnly: 2` with `SECTION_ROUTES`, the
  34 `UI_STRINGS` with lengths by rule, `APPROVED_TOKENS = []`, `REFERENCE_TOKENS`, `tokenValueProblem`, `tokenStyle`),
  `common.ts` (results, audit, root locks, stale / refuse), `static-source.ts` (today's values in the working shapes: what
  set-up copies), `paths.ts` (`normalizeSitePath`, `readablePath`, `answeredBy`, `isLiveAddress`), `settings.ts`,
  `menus.ts`, `ui-text.ts`, `theme.ts`, `redirects.ts`, `working.ts` (`readWorkingSite`, `overlayShell`,
  `workingCompany`, `workingDictionary`, `workingWhatsappPhone/Href`). Next side: `src/server/admin/actions/site.ts` (+
  `site-model.ts`), `src/app/(admin)/admin/_components/site.tsx`, `src/components/admin/site/*`, the preview's
  `src/components/builder/site.ts` and `SiteShellPreview.tsx`; tests `tests/unit/site-*.test.ts`,
  `tests/integration/site-*.test.ts`, `e2e-admin/site.spec.ts`.
- Permissions (keys only): read `content.view` (redirects `redirects.view`); settings and interface text
  `settings.edit`; menus `menus.edit`; redirects `redirects.manage`; theme `theme.edit` + a step-up within 10 minutes.
  Every action calls `actionContext` before reading its input (the two redirect actions read only `id` / `active` first,
  to name the audited refusal, as A3/A5 do); every service re-decides the key in `contentTransaction`, locks its root FOR
  UPDATE and compares the version the form showed (stale → refused, audited `failed`).
- Rules to keep (each has tests; those from the review fail on `c13920f`):
  - Set-up copies today's website once (`static-source.ts`); nothing invented: the map's place link, a site SEO
    description and the share image start empty. The settings' languages are required; each language's status is A3's
    `planTranslationStatus` from what changed and the form's "<language> is complete" / "does not affect the other
    language" boxes — never a status from the browser; completion is stamped only when confirmed (A6 review L5). Menu
    labels and interface-text values are written and stamped only when they change.
  - A newly chosen default share image must be one A4 delivers: its `public_media` row, share-locked after the item
    (a blocking flag refuses it; L1). Kept references may stay (A3/A4 rule).
  - Addresses (website, Facebook, the map link) are decided on the parsed URL (https, a public host on the allow-list,
    no credentials, `httpsUrlProblem`) and stored as typed (trimmed). The map link: up to 500 characters
    (`httpsUrlProblem(value, max)`), maps.google.com / maps.app.goo.gl as they come, google.com / goo.gl only under
    `/maps` (I3).
  - Navigation: the frozen header destructures `[home, about, servicesNav, ...rest]` — Services stays third, the first
    three always show, Projects (pages of its own) stays after Services (`pageMarkOnly`; I4); the Services menu is
    fixed (its collection lists the live services; only its link's label changes). `site-registry.test.ts` pins these
    to `Header.tsx`.
  - Interface text: only the 34 registered keys (every dictionary text but `notFound.code`, plus the footer company
    title); one form, one save, the site root's version; an empty value means today's text.
  - Theme: `APPROVED_TOKENS` is empty (D-A6-3) — no field, and no screen imports `setTokenOverrideAction`, so the build
    registers no action for it; `tokenStyle` draws only approved, valid #rrggbb values (never called while the list is
    empty). Adding a token is the Owner's decision, one by one, with its contrast rule.
  - Redirects: sources normalised (`normalizeSitePath`: the language first, one %-encoding, NFC, no part that decodes to
    a control, formatting or default-ignorable character — L3), unique, never an address a page answers (static routes
    and files, today's and the working records' slugs, share-locked); targets a page of today's website or a working
    page / service / project (share-locked, not archived); no loop, no onward chain (point lookup); the inward check is
    a plain read (a locking scan made two edits wait on each other; I2). Later changes elsewhere are marked in the list
    and on the redirect (`warning`: a page now answers its old address; its target became another active source; L2);
    A8's slug redirects and the A9 cutover must re-check every redirect, resolve visitor addresses through
    `normalizeSitePath`, and let pages win.
  - The preview: `overlayShell` lays a set-up part over `getShellView`'s output (menus, labels, the "every service"
    label, contact details, statement, legal name, interface strings); a part not set up shows today's. Set up from
    today's website, the shell preview equals the public shell word for word (`site.spec.ts`). Since the A6 final
    correction (`fcc37c9`) the Contact page's location card, map and quote form read it too: the approved components
    take optional inputs the website never passes (`Location`'s `place`, `QuoteSection`'s `reach`; `mapLinksFor` in
    `src/lib/maps.ts` builds the three map links, today's exports are defined through it with the same strings), and
    the preview passes `workingPlace` / `workingReach` (`src/components/builder/site.ts`; `workingMap` in `working.ts`:
    the working map search, else the working English address; RAWASY's own place link only once set and still valid).
    Nothing set up: today's values. Keep such inputs optional and absent on the public routes (the public page's HTML
    stays byte-identical: `preview-parity.spec.ts`'s last test, with `e2e-admin/seed-site.mjs`).
    `e2e-admin/site.spec.ts` empties the A6 working copy in `afterAll`, so the parity project sees today's website.
- Settings form UI: `.adm-site-pair` aligns its fields at the start (a hint under one field stretched the other); the
  redirects list's old address is a plain `th` (the lists' grid `.adm-cell-title` ended short of a taller row).
- Recorded for later (A8 / A9 / Owner), accepted at A6's closure: the review's I1 (A1's menu index → A8, with the
  revisions), I5 (the preview's coordinates → A9's parity proof), I6 (the accepted read-before-gate naming → kept), L2's
  redirect re-check (A8's slug redirects and the A9 cutover), and the items in the A6 report's "unresolved" list.

### Phase A7 implementation (local only; report `2026-11-06-admin-a7-forms-enquiries.md`)

- Scope (the A6/A7 brief, A7.1–A7.8): the quote form as a CMS definition (`/admin/forms`, `/admin/forms/[id]`, preview
  `/admin/preview/form/[id]?locale=&theme=`), the enquiry inbox (`/admin/enquiries`, `/admin/enquiries/[id]`, the
  dashboard's Enquiries card), attachments (`/api/admin/enquiries/[id]/files/[fileId]`), the outbox and retention CLIs.
  T1 Option B: **the public quote form is unchanged (handoff) and nothing public stores an enquiry** — the submission
  service (`src/server/enquiries/submission.ts`) is reachable by no route or Server Action (the browser spec checks the
  action manifest); only tests and `e2e-admin/seed-enquiries.mjs` (local `rawasy_e2e_*` only) call it. A9's cutover wires
  it, with the Owner's go-ahead (its contract: cap the streamed body, A2's client address, log via `describeDbError`).
- Schema: `src/server/db/schema-forms.ts` → `drizzle/0008_forms_enquiries.sql` (10 tables: `forms` (+ `form_translations`,
  `form_fields`, `form_field_translations`), `enquiries`, `enquiry_reference_counters`, `enquiry_files`, `enquiry_notes`,
  `enquiry_status_history`, `email_outbox`) and `0009_seed_forms_enquiries.sql` (the quote form's root only: `handoff`,
  no retention, no stored files; generated from `src/server/forms/registry.ts` by `scripts/generate-access-seed.mjs`).
  No new permission.
- Code: `src/server/forms/` (`registry.ts` keys, fields `QUOTE_FIELDS`, limits, statuses, `TRANSITIONS`, references,
  outbox; `copy.ts` today's words from `quoteFormText()` / `src/content/contact.ts`, the copy schemas,
  `workingQuoteFormText`; `forms.ts` `readForm` / `setUpForm` / `saveForm`; `common.ts`), `src/server/enquiries/`
  (`token.ts`, `validate.ts`, `submission.ts`, `enquiries.ts` lists / detail / workflow / assignment / notes /
  `mailtoHref` / `telHref`, `outbox.ts`, `files.ts` `decideFileDownload` / `downloadName`, `export.ts`, `retention.ts`);
  Next side `src/server/admin/actions/forms.ts` (+ `forms-model.ts`), `src/app/(admin)/admin/_components/enquiries.tsx`,
  `src/components/admin/forms/FormEditor.tsx`, `src/components/admin/enquiries/EnquiryActions.tsx`,
  `src/components/builder/FormPreview.tsx`; CLIs `npm run email:outbox`, `npm run enquiries:retention` (by hand, no
  schedule, no HTTP route).
- Permissions (keys only): forms read `content.view`, saved `forms.edit`; delivery mode, attachments, their types and
  the consent mode also `forms.delivery_mode` (Owner); retention also `enquiries.delete` (Owner); inbox, enquiry and
  attachments `enquiries.view`; workflow, assignment, notes, retry `enquiries.manage` (Owner, Admin); export
  `enquiries.export` + a step-up within 10 minutes (Owner; sensitive, so `actionContext` enforces it and the service
  re-checks). Every action calls `actionContext` before reading input; every service re-decides in
  `contentTransaction`, locks the form or enquiry row, compares `lock_version`, audits refusals and stale changes.
- Rules to keep (each has tests; the review's fail on `06a90a4`, before `e3071c1`):
  - Privacy: audit summaries, labels and changes carry references, ids, statuses and counts only (never a name, email,
    phone, message, note, reason, file name or search text; the specs scan every enquiry audit row); the received event
    has no client address; page titles carry no personal data; notification mail = reference + admin link only.
  - The inbox search never reaches an address (A7 final correction, `2ce4889`): the form posts to
    `searchEnquiriesAction` (`enquiries.view`), which seals the words into `__Host-rawasy_enq_search`
    (`src/server/enquiries/search-state.ts`: AES-256-GCM under the active `AUTH_ENCRYPTION_KEY` version, bound to the
    user's id and a 2-hour expiry as associated data; HttpOnly, Secure, SameSite=Strict, a session cookie); the list's
    address carries only status, assignment, sort, size and page (`listAddress`); an old `?q=` address redirects without
    it; Clear, an empty search, sign-out and every sign-in remove it; the CSV export reads the same sealed search; the
    box is `autocomplete="off"`. Never put search words in a URL, redirect, link, audit row or log.
  - References `Q-YYYY-NNNNN` (Riyadh year): one upsert `INSERT … ON DUPLICATE KEY UPDATE last_number = last_number + 1`
    takes the year's counter row exclusively, read back `FOR UPDATE` inside the enquiry's transaction (an `INSERT IGNORE`
    first took a shared lock and 20 concurrent submissions deadlocked upgrading it). Gapless on rollback.
  - The prepared submission's order: origin → declared size → the form stores → per address (IPv6 by /64,
    `addressBucket`) → honeypot (any value but "") → timing token (HMAC, `tokenKeyFrom(AUTH_ENCRYPTION_KEY)` purpose
    `rawasy:enquiry-form-token:v1`, ≥ min fill, ≤ 2 h) → fields (`validate.ts`: today's rules; the email domain held to
    letters/marks/digits/dots/hyphens) and files (A4 signatures + extension list; PDF/JPEG/PNG only) → per email
    (`normalizeEmail`) → files written to the private `enquiries` area → nonce claimed (`rate_limits` INSERT IGNORE) →
    one transaction: the form share-locked and still the version read (`changed` otherwise), counter, enquiry, history,
    files, outbox, audit. Errors rethrown as `SubmissionStoreError` (code only: the driver's message holds the values).
  - Attachments: area `enquiries` (`KEY_GRAMMAR.enquiries`: `YYYY/MM/<ULID>.(jpg|png|pdf)`), never public, never the
    optimizer; download only by `enquiries.view`, file joined to the enquiry in the address, size must match, attachment
    + `nosniff` + `no-store` + sandbox CSP, name from `downloadName` (always the stored extension), audited
    (`enquiry.file_download`, reference only). The media maintenance report lists strays in the area (left out of
    `publicView`).
  - Workflow: `TRANSITIONS` only; "Close without an answer" needs a reason (≤ 500, kept in the history). Assignment only
    to an active Owner / Admin (share-locked). Notes plain text; refused on an anonymized enquiry.
  - Outbox: lease claim by one conditional UPDATE; an outcome is written only `WHERE status = 'sending' AND
    claimed_until = <own lease>` (`superseded` otherwise); a row without a body is cancelled; backoff 1/5/15/60/240 min,
    5 attempts → `failed`; retry (`enquiries.manage`) refused for an anonymized enquiry. Transport = A2's mailer
    (`disabled` default / local `sink`); a future SMTP transport must time out inside the 5-minute lease.
  - Staff views show labels, never stored keys: `projectTypeLabel` (the page and the export); who acted by display name
    (the assignment history joins `users`; the audit label carries the email).
  - CSV: `csvCell` prefixes `'` to cells starting (after spaces) with `= + - @` tab CR; BOM; CRLF; ≤ 5,000 rows;
    anonymized rows blank; audited with counts and filter kinds only.
  - Retention: inactive (no period; no schedule; no admin deletion). `--apply` refused without a period; anonymizes
    personal fields, notes, reasons, files (only removed ones counted; `failedFiles` printed, exit 4), mail bodies
    (unsent rows cancelled); keeps reference, dates, status, history steps.
  - The form editor: the Owner's settings are read-only for an Admin and refused in the service; a field's type, key and
    choices are code; required name / email / message locked; the consent box needs both languages' words.
- Tests: `tests/unit/forms-registry.test.ts`, `enquiries-submission.test.ts`, `enquiries-review.test.ts`;
  `tests/integration/forms-helpers.ts`, `forms-definitions`, `forms-migration` (A–G), `enquiries-submission`,
  `enquiries-workflow`, `enquiries-review`; `e2e-admin/enquiries.spec.ts` (+ `seed-enquiries.mjs`, `gate-helpers.ts`;
  `afterAll` empties the A7 tables and resets the form's root). The A3–A6 migration tests take 0008/0009.

### Phase A8 implementation (local only; report `2026-11-06-admin-a8-publishing-revisions-audit-backup.md`)

- Scope (the A7/A8 brief, A8.1–A8.7): revisions of every aggregate, history, comparison, restore; the publishing
  workflow and the public read model; the reference index; slug-change redirects; the audit log viewer; backup /
  restore tools and the runbook; carried hardening. T1 Option B: **no public page reads any of it** —
  `published_documents`, `content_references`, `cache_*` and the redirects are the admin's database until the A9
  cutover; the public site still renders `src/content/*`. No scheduled publication, no revision pruning, no backup
  schedule, no audit export (Owner decisions, report item 12).
- Schema: `src/server/db/schema-publishing.ts` → `drizzle/0010_publishing.sql` (6 tables: `published_documents`,
  `content_references`, `review_comments`, `cache_generation`, `cache_invalidations`, `system_job_runs`),
  `0011_seed_publishing.sql` (the cache generation's row, from `src/server/publishing/registry.ts`),
  `0012_menu_positions.sql` (`menu_items.top_position`, unique per menu, `ck_menu_items_top`: equal to `position` for
  top-level items, NULL for nested ones; written by `menus.ts`). A3's `revisions` table is now used.
- Code `src/server/publishing/` (framework-free, `.ts` imports): `registry.ts` (13 aggregate types, `workflowKeys` —
  the seeded keys per step, never role names —, `allowed`, `canApprove`, `displayedState`, limits), `snapshot.ts`
  (canonical snapshots per type, bookkeeping left out; `canonicalJson`, `sha256`), `revisions.ts` (`ROOTS`,
  `writeRevision`, `closeRevisions`, history, `readRevision`, `submitterOf`), `compare.ts` (`diffSnapshots`: repeated
  items matched by id; `changeLabel`), `restore.ts` (a snapshot replayed through the normal save services),
  `references.ts` (`referencesOfSnapshot`, `writeReferences`, `usedBy`), `validate.ts` (`publicationIssues`,
  `shownSnapshot`, the rendered-page certificate guard), `projection.ts` (`projectSnapshot`: admin-only fields out),
  `cache.ts` (`tagsFor`, `recordInvalidations`, `newCacheEpoch`), `offline.ts` (`takeOffline`), `slug-redirects.ts`,
  `workflow.ts` (every step), `rebuild.ts` (`npm run content:references`). `src/server/cms/changes.ts` is the
  per-transaction change record (AsyncLocalStorage). Audit viewer `src/server/audit/viewer.ts`, sealed search
  `src/server/admin/audit-search.ts`; backups `src/server/backup/{crypto,backup}.ts`, `scripts/backup.mjs`, runbook
  `docs/admin/A8-BACKUP-RESTORE.md`. Next side: `src/server/admin/actions/publishing.ts`,
  `src/app/(admin)/admin/_components/publishing.tsx` (`PublishingPanel`, `HistoryScreen`, `CompareScreen`,
  `AuditScreen`), `src/components/admin/publishing/Workflow.tsx`, routes `(shell)/history/[type]/[id]`,
  `…/compare`, `(shell)/audit`.
- Rules to keep (each has tests):
  - **Every change writes its revision in its own transaction.** `contentTransaction` keeps a change store; the root
    locks (`lockRoot`, `lockOrdering`, the builder's `readOwner` / `readReusable` lock, `site/common.ts`, `lockForm`)
    call `noteLocked`, creates call `noteCreated` (version −1); as it closes, `closeRevisions` writes one revision for
    every root whose `lock_version` moved (kind from `setIntent`, default `save`; a service that wrote its own calls
    `markRecorded`). A new root lock must call `noteLocked`, a new create `noteCreated`, or its changes leave no
    version. `contentTransaction` is re-entrant for the same user (a restore replays a record's and its layout's save
    as one change); another user's call opens its own transaction.
  - Revisions are immutable: inserted once, never updated except `live_until` when a newer version goes live; a save
    that changes nothing (same SHA-256) writes none. Snapshots carry `SNAPSHOT_SCHEMA_VERSION`; read older ones
    through upcasters (none yet), never rewrite stored JSON.
  - Every workflow step: `actionContext` first; then one transaction that locks the root FOR UPDATE, re-decides the
    keys (`workflowKeys`), compares the version the page showed (stale → refused, audited), checks the state it starts
    from (A1 §3), audits with the revisions before / after. `publish_reviewed` never approves one's own submission
    (`submitterOf`: the newest `submit` revision's author); legal pages need `legal.publish` and a named legal
    reviewer; menus, settings and the form have no review keys (published directly by `<resource>.publish`).
  - Strict validation (`publicationIssues`) at submit and publish on the exact version: both languages complete,
    layout set up and complete, media in `public_media` (share-locked), no blocking flag, the certificate guard on what
    certificate blocks draw from live records, slug unique among live versions, redirects without conflict. Linked
    records not live are warnings (an Owner decision pending).
  - Taking content offline (unpublish, archive, a blocking flag on a live project, a reusable section's archive) goes
    through `takeOffline` and clears `published_revision_id` in the same UPDATE as the status (A3's `ck_*_live` checks
    refuse a published state without it, and an archived one with it).
  - Restore never publishes and never bypasses a rule: it builds the save services' own inputs from the snapshot
    (`contentForm`, `layoutPayload`, …) at the version the page showed; any refusal rolls the whole restore back
    (`Rollback`) and is audited in its own transaction.
  - The audit log's search is A7's sealing with purpose `audit_search` (`search-state.ts` takes a purpose), its own
    `__Host-rawasy_audit_search` cookie, cleared at sign-in and sign-out (`clearSessionCookie`); the address carries
    filters only (`auditAddress`); filters are parsed to fixed grammars (`parseAuditQuery`); `changes` go through
    `redactChanges`. Review comments live in `review_comments`, never in an audit summary.
  - Relation rows are written as a diff (`replaceRelation`): kept rows change position only. Never go back to
    delete-and-reinsert (the A3 project/service deadlock).
  - Backups: never inside a Git repository (refused), credentials only in a 0600 option file, encrypted with the
    Owner's public key, restore only into an empty database and folder, then a new cache epoch. Run the drill only on
    disposable local databases.
- Tests: `tests/unit/publishing-core.test.ts`, `backup-crypto.test.ts`; `tests/integration/publishing-migration.test.ts`
  (A–G), `publishing-workflow.test.ts`, `publishing-aggregates.test.ts`; `e2e-admin/publishing.spec.ts`. The A3–A7
  migration tests take 0010–0012; A3's "no revision exists" test now checks that a save publishes nothing.

### Phase A9 implementation (local only; report `2026-11-13-admin-a9-migration-database-site.md`)

- Scope (the A8/A9 brief, A9.1–A9.6): the static content importer, publication through A8, the database content
  source behind the content modules, public media and redirects in database mode, the runbook
  (`docs/admin/A9-CUTOVER-RUNBOOK.md`: hosting checklist H1–H14, staging rehearsal, package, cutover and rollback —
  for approval only). **Nothing was deployed; no staging or production database was touched; `main` unchanged.** The
  enquiry handoff is unchanged (A7's submission service is still reachable by no route).
- **The switch:** `CONTENT_SOURCE` (`static` default = the rollback | `database`), fixed at build. `next.config.ts` is a
  function of the phase: `next build` reads `CONTENT_SOURCE`; a server running a build (`next start`, `server.js`, which
  evaluate the config again at every start) takes the source the build was made with from the build's
  `required-server-files.json` (only a database build sets `cacheHandler`; `src/server/public/release-source.cjs`) and
  refuses to start when its environment names the other source. Before `f2f3ddf` a database build served without
  `CONTENT_SOURCE` got the static configuration at run time and Next.js's own cache kept its pages (stale and fail-open:
  found by the drill). `database` aliases `@/content/load` → `src/content/live/load.ts` (`turbopack.resolveAlias`), sets the page cache
  handler (`src/server/public/cache-handler.cjs`, `cacheMaxMemorySize: 0`), sends `Cache-Control: private, no-cache` on
  `/en`, `/ar`, their pages and `/sitemap.xml` (Next.js would send `s-maxage` of a year), and requires
  `NEXT_PUBLIC_SITE_URL` at build. `src/content/load.ts` (static) exports `contentIsStatic = true`, a no-op
  `ensureContent(page?)`, `redirectFor(path)` → null, `isLivePage` → true. Every public entry awaits `ensureContent`
  first (the layout's metadata, each page and its metadata with its system key, the 404s, the sitemap, the admin
  preview); root and slug `generateStaticParams` return `[]` when `!contentIsStatic`; the services / projects slug pages
  and the catch-all call `redirectFor` before `notFound()`. A new public route must do the same. Lint:
  `src/content/live/**` may import `@/server/public/**` and `@/server/db/**` and nothing else of `src/server` (other
  public files none).
- **The live loader** fills the modules' own objects in place (`replaceInPlace`, every level; `staticContentSet()` in
  `src/content/static-set.ts` returns those very objects — a guard throws if the modules were loaded twice), from
  `decodeContentSet(snapshot, BASE)` (BASE = a clone of today's static set taken at module load). Per request (React
  `cache`): the generation read with a 5 s query timeout; another generation or epoch → reload (the snapshot within
  15 s, three attempts), never another generation's content; failure → `ContentUnavailableError` (500); breaker 5 → 60 s
  (the pool's own full queue is not counted); logs name codes only. It serves nothing unless this process's Next.js
  configuration installed the fail-closed page cache (`markPageCacheConfigured()` in `next.config.ts`, the mark
  `Symbol.for("rawasy.public.pageCacheConfigured")`). A mark set by the handler itself proves nothing: Next.js also builds
  a cache from the configuration embedded in the bundle, which constructs the handler whatever the server's
  configuration says, while the response cache (the one that keeps and serves pages) follows the server's. `connection()` is called only during `next build`
  (at run time it throws DYNAMIC_SERVER_USAGE on these SSG-shaped routes). Module-scope values derived from content must
  refresh after a swap (`refreshMapLinks()` in `src/lib/maps.ts`; `serviceSlugs` spliced): never add one without that.
- **The read model** (`src/server/public/`): `read-model.ts` (one snapshot of `published_documents` + `public_media` +
  the generation; `readGenerationWithin`, `within`), `decode.ts` (records rebuilt whole in their published ordering, no
  static record consulted; page copy over today's values: layouts through `src/server/migration/layouts.ts`, page records
  (SEO, navigation labels, legal dates), settings (company, site name, interface text, footer title), menus, the quote
  form; media by legacy key or id, uploads `unoptimized`; whatever cannot be drawn is left out — a service without its
  code look or photos, a machine without a live main service or photo, a client / industry / certificate without its
  picture — and dangling relations dropped; a section at a block version this release does not read fails the load),
  `redirects.ts` (pages win; one lookup; the target must be live and not the source; 308 / 307), `cache-handler.cjs`
  (the generation read on every lookup — a hard 5 s limit that covers waiting for its pooled connection; a failed read
  drops the pool — and stamped before the render, oldest stamp kept, epoch, 200 answers only, 400 entries and 128 MiB,
  breaker 5 → 30 s; plain CommonJS with its own one-connection mysql2 pool, so the connection
  budget is `P × (L + 1) + R ≤ U`).
- **The generation moves on everything the public reads:** A8's publications, plus (A9 review M1) every change of
  `public_media` (`syncPublicMedia` → `recordInvalidations(["media:<id>"])`) and every redirect save or (de)activation.
- **The composition guard** (`src/server/publishing/composition.ts`, review M2): what the approved components require
  live — the homepage's two laser services, the Projects collage's three projects, the Industries strip's five
  industries, a service live machines name as their main one, the settings, menus and the quote form — can't be
  unpublished (A8 `unpublish`) or archived (A3 `setItemArchived`); refused with the reason, audited.
  `COMPOSITION_RECORDS` is tested equal to the components' own lists (`migration-layouts.test.ts`).
- **The projection** keeps `sourceBasis` / `sourcePages` (the pages print them); `sourceNote`, `expiresOn` and flags stay
  admin-only.
- **The importer** (`src/server/migration/{importer,records,layouts}.ts`, `scripts/content-import.mjs`,
  `npm run content:import -- --owner=<email> [--dry-run] [--legal-reviewer="…"] [--report=<file>]`, exit 0 / 1 usage /
  2 refused / 3 database): as an existing active Owner (own short-lived session, revoked in `finally`; audit actor
  `cli`), one `contentTransaction`: records (A3 forms), the 13 fixed pages with their layouts, A6 set-ups, the A7 form,
  orderings; an `import` revision with the static source's fingerprint per aggregate; A8 `publish` in dependency order
  (`PUBLISH_ORDER`). Existing aggregates: updated only if the import wrote them, nobody changed them since and the source
  changed; otherwise `edited_kept` / `conflict`, listed; anything archived or taken offline since stays so; an unchanged
  aggregate is published by a later run only if it was never published (the legal pages, which publish only with
  `--legal-reviewer`). Refused (and nothing written) while any of the 13 held-back files is delivered (`heldBackMedia`).
  Refusal or `--dry-run` → everything rolled back; a `content.import` audit event either way. Media by legacy key, only
  delivered ones; the reconciliation lists what it left out.
- **`layouts.ts` is the single map both ways** (encode: today's copy → A5 sections; decode: published sections → the
  static shapes). Shared values have one canonical block (`ro` copies elsewhere): About's pillars, statements and site
  items; the shared service labels in Laser Cutting's layout; company, vision and site name in the A6 settings;
  dictionary values in the A6 interface text. `tests/unit/migration-layouts.test.ts` proves decode(encode(static)) =
  static and lists every page text no layout carries (`NOT_IN_LAYOUTS`: the A7 form copy, the composed "Company profile ·
  p.N", the previous design's unused homepage copy): a new component text gets a block field or joins that list.
- **Public structure stays code** (a known limit for the Owner): hidden, moved or added sections of system pages and
  generic pages show in the preview only; the service pages' optional sections follow their layout's visibility.
- Corrections found by A9 (each with a test): A3 a gallery reference takes an en dash; A5 `linksOptional` (the service
  hero's "See the work"); A8 a menu's collection item needs no label; A8 the projection keeps the public source fields;
  A9.4 read time limits; A2's sign-in timing test compares the two paths; A6's site spec waits for the saved version and
  for hydration; the importer's dry-run audit says so (`5b770ee`); the server follows its build's content source
  (`f2f3ddf`); stalled reads fail in time and the in-use mark follows the server's configuration (`4404741`); a comment's
  bare "static" no longer adds `.static` to the public stylesheet (`1eb7a30`); the second independent review's
  corrections (the A9 report, item 7.3): a full local queue never drops the page cache's pool or opens its breaker
  (M1); every public read — generation, snapshot, redirect lookup, `/media/u` — runs through `withPublicDb`
  (`read-model.ts`: its own connection, a hard limit that covers waiting for it, the connection destroyed when the limit
  passes; M2, L3); a fixed composition record keeps its live slug (`slug.fixed` at publication, the guard reads the
  live slug; L5); media and redirect invalidations are deferred to the end of a content transaction (L6); an older
  block version is upcast through `REGISTRY.read`, an unknown block type fails the load (I7); one held-back list,
  `src/content/held-back.ts` (I8); a blank `CONTENT_SOURCE` is unset (I9).
- Tests: `tests/unit/migration-layouts.test.ts`, `public-cache.test.ts`, `tests/integration/migration-import.test.ts`
  (A9's security tests among them, each failing on `83a1892`). Database-mode parity is proven with scratch tools (the
  report, item 6), not a committed suite: rebuild them from the report if needed.
- From the A9 final acceptance review (keep them; each has a test that fails on the code before):
  - The admin's claims about the public website live only in `src/server/admin/public-effect.ts`, two sets picked by
    the build's content source (`_components/public-effect.ts`: `PUBLIC_EFFECT = publicEffectTexts(!contentIsStatic)`;
    client components get the text as a prop). The static set is the A8 text word for word; never write "until the
    content cutover" or "nothing here changes the public website" on a screen elsewhere (`tests/unit/public-effect.test.ts`
    fails on it).
  - What the approved components can draw is one definition, `src/server/public/drawable.ts`, read by `decode.ts` (what
    can't be drawn is left out; a certificate also needs a redacted preview) and by `publicationIssues`
    (`composition.drawable`, blocking, for a record in a fixed place — the homepage's two laser services, the collage,
    the strip; a warning for any other record). A new component that needs a record's media adds its rule there.
  - The loader's breaker counts a failed read once (`src/server/public/breaker.ts`: requests waiting on one shared load
    get one error object); the page cache keeps at most `4 × maxEntries` pending stamps (a set without a stamp stores
    nothing).
  - Redirects resolve against `liveAddressesOf(snapshot, decoded)` (`redirects.ts`): a fixed page only while published,
    a service or project only while the read model draws it.
  - A release photo withdrawn after the import stays at its own address until a release leaves it out: every database
    archive after an import is packed with `node scripts/package-namecheap.mjs --withhold=<file>` from
    `npm run media:maintenance -- --release-withheld=<file>` on the target environment (the staging package §4); the
    emergency step deletes the file and `.next/cache/images` and restarts (§10.1). Never pass a list to the static
    archive.
  - `npm run test:dbmode` (`playwright.dbmode.config.ts`, `e2e-dbmode/`): the publishing path through the admin's screens
    on a database build (`DBMODE_DIR` names another folder); `e2e-dbmode/server.mjs` refuses a static build, makes a
    `rawasy_e2e_*` database, runs the CLIs (migrate, release media, an import Owner, the content import) and writes
    `e2e-admin/helpers.ts`'s state file, so run it never alongside the admin suite.
  - The deployment archive carries no `scripts/` or `drizzle/`: the operations CLIs run from a clean clone of the same
    commit through an SSH tunnel (the staging package §6).
- From the F-1 correction (keep them; each has a test that fails on `0812a98`):
  - A fixed page that is not live in a database release (the legal pages until a legal reviewer is named, any fixed page
    unpublished) answers the website's localized 404, not Next.js's bare page. Each fixed route has a not-found boundary
    `not-found.db.tsx` (the homepage's beside the root layout), built from `fixedPageBoundary(<page key>)` in
    `src/content/live/fixed-not-found.tsx`: it draws the `(missing)` group's 404 unchanged only while
    `isLiveForRequest(page)` (`src/content/live/load.ts`: the request's own `current()`, the read the page decides on) is
    false, and `null` otherwise — a live page's data gains two `null` rows, nothing else.
  - Only a database build reads `.db.tsx`: `pageExtensions` (`["tsx", "ts", "jsx", "js", "db.tsx"]`) is set in
    `next.config.ts`'s database branch alone. Next.js takes a convention file's extension from its first dot
    (`getConventionFileBaseName`), so a static build never sees these files: the static release stayed byte-identical
    (686 public page files, the 36 files they name). Never use `.db.tsx` for anything else (`tests/unit/fixed-not-found.test.ts`
    pins the list), and a new fixed page (`ensureContent("<key>")` in its page) needs its boundary (the same test).
  - Keep words out of the boundary files: they sit in Tailwind's scanned route group (every word can become a public
    utility); the explanation lives in `fixed-not-found.tsx` (not scanned).
  - While the homepage itself is offline, its boundary (beside the root layout) draws the 404 into every page's data
    (+50,596 bytes on `/en/contact`); published again, nothing. Refusing to take the homepage offline is the Owner's O10.
  - Tests: the unit test above; `e2e-dbmode/publish-flow.spec.ts`'s three "A9 F-1" tests (About, the homepage, the privacy
    policy by the Owner: offline → the localized 404 in EN/AR, light/dark, `noindex`, header, footer, a way home,
    nothing of the offline page; published again → 200). The suite seeds an Owner too (`flow.owner@example.test`).

## Rules from the brief

- Never invent facts: years, staff, project counts, capacities, tolerances, machine brands or specs,
  clients, locations, certificates, awards, testimonials or statistics. Unknown content fields stay empty.
- Arabic copy is professional Saudi business Arabic, written on its own terms rather than translated
  literally. Never letter-space Arabic text.
- Every change must work in EN (LTR) and AR (RTL), light and dark, desktop, tablet and mobile, with
  reduced motion and without JavaScript.
- Certificate numbers, QR codes and personal names stay redacted unless RAWASY approves showing them.
  Images flagged in the asset inventory (AI watermark, authorship, renders) stay off featured spots.
- Orange is an accent (roughly 10%) and the primary action colour; steel, teal and brass carry the rest of the
  colour, through surfaces, edges, icons and tags (never coloured paragraphs). Keep the design free of clutter, and
  never make it a rainbow.
- The clients page shows no numbering, grid references or client counts, and no partnership claims
  or testimonials (V2 brief). The homepage marquee shows no count either.

## Retired with the previous design (Stage TM-2.6)

The previous design is gone from the website (rollback: `preserve/pre-tm2.6`): its root layout
(`src/app/[locale]/layout.tsx`, `template.tsx`, `not-found.tsx`), `src/app/globals.css`, its fonts (Sora, Manrope, Noto
Kufi Arabic, Geist Mono; `src/app/fonts.ts`), its shell (`SiteHeader`, `SiteFooter`, language and theme controls, the
floating WhatsApp button, `PagePlaceholder`, `NotFoundView`), its motion (loader, page transition, custom cursor,
reveal and live observers, `BootFallback`, `lib/boot-script.ts`, `lib/theme.ts`, GSAP and `@gsap/react` with
`lib/gsap.ts`), its visual primitives (`TechnicalFrame`, `Backdrop`, `ScanLine`, `SectionRule`, `PointerLight`,
`Nameplate`, `MediaFrame`, `LineIcons`, `Phrases`, `ButtonLink` …), the parked `Legacy*Page.tsx` copies, the
cross-design link machinery (`commerceRoutes`, `commerceDynamicRoutes`, `crossDesignLink`) and the session intro flag
(`rawasy-intro`). Do not recreate any of them. Kept because the Modern Commerce design uses them: the hero plate
geometry (`src/components/home/hero/plate-geometry.ts`), the signature geometry
(`src/components/service/visuals/nesting-sheet.ts`, `engraved-plate.ts`; never move or refactor them without a brief),
`src/components/projects/types.ts`, `src/components/brand/Logo.tsx` and the `Tone` type in `src/lib/tones.ts`.

## Requirements to carry into later stages (from the 1C-V and V2 briefs)

- **1E Capabilities & Machinery** (built in Stage 1E, see "Capabilities & Machinery (Stage 1E)" under "Modern Commerce
  design in production") had to become one of the
  strongest pages, never a plain list: a machine selector, technical register, local grid/axis, a scanning line, an
  animated equipment diagram, related services, power figures, machine transitions and industrial depth; colour
  direction steel blue, graphite, orange active lines, clear cards and panels, visible borders, shadows. The machine
  photos are small profile exports, so the page never enlarges them (no "large machinery photography" until RAWASY
  supplies originals), and it shows no specification the profile does not give.
- **Projects overview** (built in V2, in the Modern Commerce design since TM-2.5, `review`): image-led, with a hero
  collage, featured project, editorial highlights, a filterable masonry gallery (`#gallery`, each project at `#<slug>`)
  and a text index at the end. Category filters are website classifications. Photos are small:
  `src/lib/project-cards.ts` picks photo / pair / framed cards, and the MC page never shows a photo above its source size.
- **1F project pages** (built in Stage 1F, see "Project pages (Stage 1F)" under "Modern Commerce design in production"):
  source-strict project records from the company profile, never case studies. Client, location, year, materials,
  scope, description, challenge and solution show only once a record holds them (none does); nothing is inferred from
  photos, signage, file names or anything else. Only the overview's gallery cards link the pages ("View project"); About
  and the service pages keep `/projects#<slug>` (D4), the homepage's six cards `#gallery`, the overview's featured project,
  highlights and index `#<slug>` (the Stage 1F brief kept all of them). The machine cards link `/capabilities#<slug>`.
- **Service pages (1D) rules:** each page shares one component set and gets its character from
  `src/components/commerce/services/looks.ts` (hero picture, scope / process / gallery layout, section surfaces).
  Machines, projects and galleries appear only when sourced: related projects are those in
  `services.ts` whose own record lists the service (CNC links one project; engraving and scaffolding
  none). Every process carries the "general workflow, not a certified procedure" note. Laser Engraving
  shows no photographs: the nameplates photo (third-party brand, part/serial numbers) and the two
  renders stay off it until RAWASY supplies or approves images. `projects/canopy-tree-1` stays out of
  the laser-cutting gallery (authorship). Gallery photos are never repeated in the same page's
  project cards.

## Typography rules

- The website's faces (Modern Commerce): **Plus Jakarta Sans** (English display, preloaded), **Inter** (English text,
  preloaded), **Tajawal** 500/700/800 (Arabic display and semibold Arabic UI), **IBM Plex Sans Arabic** 400/500 only
  (Arabic text; never for headings or at 600/700), the system monospace stack for technical figures. The Latin faces come
  from `next/font` (`src/app/(commerce)/fonts.ts`); the Arabic faces from `src/fonts/arabic.css` (the files `next/font`
  downloaded, byte for byte, and its rules; Stage 1J). No font is ever requested from Google at runtime.
- Fonts are tokens (`--ff-display` / `--ff-body` from `--font-mc-*`), switched for Arabic by `:lang(ar)` /
  `[lang|="ar"]` in `system.css`. Mark inline text in the other language with `lang` (and `dir`).
- Arabic is never letter-spaced (`:lang(ar)` rule in `commerce.css`); Arabic paragraphs use line-height 1.85.
- Use `em`, not `ch`, for heading measures.

## Where things live

- Content (EN + AR): `src/content/*`, read through `src/content/repository.ts`. Phase 2 replaces the
  storage behind this layer.
- Media registry: `src/content/media.generated.ts`. It is generated, so never edit it by hand; run
  `npm run assets:extract -- <profile.pdf>`.
- Routes: `src/i18n/routes.ts` (`routes`, `RouteKey`, `routeStage`, `path()`, `href()`, `switchLocalePath()`).
  Publishing, indexing and the sitemap: `src/lib/page-meta.ts`.
- Every page: `src/app/(commerce)/[locale]/` with components in `src/components/commerce/*` (see below); inner-page
  metadata, breadcrumb trail and JSON-LD in `src/lib/inner-page.ts`; copy in `src/content/{about,pages,contact,legal}.ts`.
- Projects: the overview in `src/components/commerce/projects/*`, `src/lib/project-cards.ts`; showcased projects and
  withheld photos in `src/content/projects.ts` (`isShowcased`, `projectImages`, `withheldMedia`, and the project pages'
  `projectDetailMedia`). Project pages (Stage 1F): `src/components/commerce/project-detail/*`, labels in
  `projectDetailPage` (`src/content/pages.ts`), read through `getProjectDetailContent` (`src/content/repository.ts`).
- Capabilities & Machinery (Stage 1E): `src/components/commerce/capabilities/*`; machine facts only in
  `src/content/machines.ts` (profile p.7), the page's labels and notes in `src/content/capabilities.ts`.
- Clients wall: `src/components/commerce/clients/ClientsPage.tsx` with `planSpans` from `src/lib/logo-wall.ts`. Contact
  map: `src/components/commerce/contact/Location.tsx` + `src/lib/maps.ts` (address search only; replace with RAWASY's
  own Google Maps place link once confirmed; never invent coordinates).
- Quote form: `src/components/commerce/contact/QuoteForm.tsx`. No backend: it prepares the request for the visitor to
  send by email or WhatsApp. Never make it claim a request was sent. Its logic (from `type FieldName` to the privacy
  line) is the previous design's form code, unchanged; keep `e2e/commerce-contact.spec.ts`'s golden outputs passing.
- Service detail pages: `src/components/commerce/services/*`; copy in `src/content/service-details.ts` (per service)
  and `servicePage` in `src/content/pages.ts` (shared labels); captioned galleries and project links in
  `src/content/services.ts`.
- Browser tests: `e2e/*.spec.ts` with `playwright.config.ts`; run `npm run test:e2e` after a build (see "Tests" below).
- Production server: `server.js` (Namecheap adapter, CommonJS, no dependency): `next({ dev, dir: __dirname, hostname,
  port })` + `getRequestHandler()`, the same `getRequestHandlers()` as `next start`; `PORT` (default 3000), `HOSTNAME`
  (default `0.0.0.0`), `NODE_ENV` defaulting to production before `require("next")` (as `next start`); `prepare()`
  failures exit 1 and a rejected handler answers 500 (as `next start`'s listener). Never add routes, proxy or locale
  logic, a 404, image settings, a domain or a port to it. `npm start` runs it; `npm run test:e2e` still starts
  `next start` on 3400 unless a server answers there, so to test `server.js` start it first
  (`NODE_ENV=production PORT=3400 node server.js`) or pass `E2E_PORT`.
- Deployment scripts (Namecheap Correction 1; deployment only: never imported by the site, not in `package.json`, not
  in the archive, never run at app start): `scripts/package-namecheap.mjs` packs the build into `../rawasy-app.tar.gz`
  without `.next/cache`, the route cache (`.next/server/route-cache`) and the held-back media (`withheldMedia`, every
  photo `projectDetailMedia` leaves out, and `HELD_BACK_MEDIA` (`src/content/held-back.ts` since A9), the three Laser Engraving images of the asset
  inventory's item 12; media IDs mapped to files through `mediaRegistry`; thirteen today) and checks the
  archive (none held back, every public file the build refers to, every sitemap page's HTML / page data / public
  files, nothing else missing or added; a failed check deletes it; `--check=<archive>` re-checks one; since the A9
  acceptance review `--withhold=<file>` also leaves out the release files a `media:maintenance --release-withheld` list
  names — database archives only).
  `scripts/warm-images.mjs <address>` warms the image cache: every `/_next/image` size the sitemap's pages offer,
  `--concurrency` 2 by default (1–4, never more), each answer read to its end, never cancelled early, stops on 429 /
  503 / 508, 5 problems in a row or 10 in all, writes `warm-images-report.json`, `--retry=<report>` for exactly what
  did not warm (after a restart for a timeout).

## Before pushing

- Run `npm run lint`, `npm run typecheck`, `npm run build` and then `npm run test:e2e`.
- After any admin change also `npm run test:unit`, `npm run test:integration` and `npm run test:admin` (a local MariaDB:
  README, "Admin (local development)"), and `npm run db:check` after a schema or registry change.
- Check pages in a browser with Playwright: EN/AR × light/dark × desktop/mobile, console errors, and
  sideways overflow. In cloud sessions Chromium is at `/opt/pw-browsers`. An axe-core audit is a cheap extra check:
  `axe-core` 4.13.0 is a dev dependency since Stage 1I correction 1 (`require.resolve("axe-core/axe.min.js")` in a spec,
  then `page.addScriptTag({ path })`; the specs compile as CommonJS, so no `import.meta`).

## Modern Commerce design in production (Stages TM-1 and TM-2)

- One production design since TM-2.6. `src/app/(commerce)/[locale]/layout.tsx` is the website's root layout (its
  stylesheet, fonts, boot script, ambient, pointer and motion controller) for every page (the theme lab, retired in
  Stage 1J, had its own), and the fallback 404 (`src/app/global-not-found.tsx`) its own document. Links are plain `<a>` (no
  `next/link`, no prefetch): do not convert the site to `<Link>` without a brief. New components outside
  `components/commerce` or the route group need an `@source` line in `commerce.css`.
- Styles: `src/app/(commerce)/commerce.css` (Tailwind `source(none)` with `@source` on `components/commerce` and the
  route group; base layer, reveals, `.shell`, `.mc-icon`, skip link; no cross-document view transition since Stage 1J)
  and
  `src/components/commerce/system.css` (A V2's `a2.css` converted: every token and component scoped to `.mc` on
  `<body>`, dark tokens under `html[data-theme="dark"] .mc`, lab-only parts — sheet frames, forced-theme samples,
  replay buttons — left out, nav active state keyed on `aria-current="page"`). Class names keep the `a2-` prefix
  from the lab. `Icon` renders `mc-icon` (`lab-icon` went with the lab in Stage 1J). Page stylesheets beside their components: `services/services.css`, `projects/projects.css`,
  `capabilities/capabilities.css`, `project-detail/project-detail.css` (never in `system.css`, see the chunk-size
  gotcha).
- Fonts (`src/app/(commerce)/fonts.ts`): Plus Jakarta Sans (English display) and Inter (English text) from `next/font`,
  preloaded on every page (2 files, nothing more on English pages). Tajawal 500/700/800 (Arabic display) and IBM Plex
  Sans Arabic 400/500 (Arabic text) are declared in `src/fonts/arabic.css` (Stage 1J, `ffd8c93`: the 14 files `next/font`
  downloaded, byte for byte, with its rules — unicode ranges, `swap`, size-adjusted fallbacks; licences
  `src/fonts/OFL-*.txt`), because `next/font` preloads by route file and both languages share every route file; the
  root layout preloads `arabicFontPreloads` (Tajawal 700/800 and Plex 400/500, Arabic and Latin ranges: the 8 files every
  Arabic page draws first, counted on 21 page types at 5 widths) with React's `preload()` on Arabic pages only; Tajawal
  500 loads on demand. Arabic CLS 0.0458 / 0.0325 / 0.262 → 0 (`e2e/commerce-fonts.spec.ts`). Technical figures use the
  system monospace stack. Variables `--font-mc-*`. Arabic is never
  letter-spaced (`:lang(ar)` rule in `commerce.css`). `global-not-found.tsx` uses its own copies of the same four
  faces with `preload: false` (`src/app/global-not-found-fonts.ts`): with `experimental.globalNotFound` a preload
  declared there reaches every page, the lab included (TM-2.6 measured none). next/font names a preloaded file
  `….p.woff2` and a non-preloaded one without `.p`, so the fallback's Latin faces are separate files from the
  layout's (only the fallback page ever loads them).
- Theme: `src/lib/commerce-boot.ts` (inline in `<head>`) sets `js` and applies the stored theme under the website's key
  `rawasy-theme` or the system setting (the session intro flag `rawasy-intro` was retired with the loader in TM-2.6).
  Page colours `PAGE_COLORS` in `components/commerce/data.ts` (light `#f4f4f1`, dark `#131820`) feed the viewport
  `themeColor`, and `ThemeSwitch` updates `meta[name="theme-color"]`; the new theme applies at once (Stage 1J: the
  browser's cross-fade passed every word through its own background, about 1:1 halfway). Without JavaScript the page is
  light.
- First jump to an address's anchor (the TM-2.5 shared fix, every MC page): `commerce.css` sets `scroll-behavior: smooth`
  only on `html[data-smooth-scroll]`, which `commerceBoot` adds after the load event, `document.fonts.ready` and two
  frames (`BootFallback` runs it on a page that has already loaded). Until then jumps are instant, and Chromium keeps an
  instant fragment jump on its target through layout changes until the load event, so late fonts no longer leave a
  landing short (a smooth first jump kept its first destination). Same-page links glide afterwards, as before; reduced
  motion keeps `scroll-behavior: auto`. Without script the attribute never comes and jumps stay instant: a font that
  swaps in after the load event can still move a no-JS landing (3 of 36 cold-load cells measured in TM-2.5, 13 before).
- Shell (`components/commerce/shell/`): `Header` (real routes, Services menu of the six services + "All services" +
  quote, `aria-current="page"`, language, theme, quote, phone menu sheet), `Footer` (real routes, both phones,
  email, WhatsApp, address, legal pages, back to top), `PageShell` (skip link, header, `<main id="main">`, footer),
  `LocaleLink` (a plain `<a>` to the same page in the other language that sets the `NEXT_LOCALE` cookie).
  `getShellView(locale, { route, path })` builds everything the shell needs from the content layer. Every quote
  action goes to `href(locale, "contact", { hash: "quote" })`, the hero's "Start a Project" included (the user's
  navigation correction); its secondary action still scrolls to `#machinery`.
- Shared polish (TM-3, CSS only):
  - The inner pages' hero (`.ip-hero`: the kit's `PageHero` and the service pages' `ServiceHero`) shows with the first
    paint: a rule after the reveal rules in `commerce.css` keeps `[data-reveal]` inside `.ip-hero` at opacity 1 / no
    transform, except the line drawings and the laser signatures (`.sv-draw`, `.sv-axis`, `.sv-bubble`, `.sv-cut-sheet`,
    `.sv-plate-stage`), which still draw in once the script runs. The markup keeps its `data-reveal` attributes (so the
    served HTML stayed identical). Write such exclusions as chained `:not()`, never a `:not()` list (gotcha below).
  - The phone menu sheet: its `nav` is the scroll area (`.mc .a2-sheet > nav { min-height: 0; overflow-y: auto }`), the
    foot with the quote button sits below it, so nothing ever passes under the foot, a row reached with the keyboard is
    scrolled into full view, and axe's target-size rule passes with the Services list open. The sheet itself no longer
    scrolls; the page behind stays locked by the `html:has(… [data-menu][open])` rule.
  - Forced colours: every `.a2-toggle` (the homepage's and the Clients page's switch) draws its track, dot and pressed
    fill in system colours (the forced-colours block at the end of `system.css`'s components layer); outside the layer
    (so no utility wins), the brand logo in the header and the footer takes `CanvasText`, the header's current page and
    section marks (`.a2-nav .nav-link`, `.a2-sheet-row`, `.a2-dd-item` with `aria-current`) are underlined, and the
    current language and the pressed theme button take `Highlight` / `HighlightText` (as the projects' pressed chips do).
    Normal colours are unchanged.
- Homepage sections (`components/commerce/home/`): Hero (+ capability strip), About, Services (the two signatures
  lead), Machinery (`MachineShowcase`; in forced colours the chosen machine's card has a `Highlight` ring on `::after` and
  its words underlined, Stage 1I correction 2), Projects, Industries, Clients + Compliance (one sheet), Contact;
  `getHomeView(locale)` in `home/data.ts`. Markup follows the lab's `HomeA2.tsx` one to one (proved by diffing the
  server HTML: only routes, `aria-current`, the added footer WhatsApp link, the copyright period, the hero's primary
  action and the project cards differ). Industries (TM-3 corrections 1 and 2): below 27 rem its two lists stack in one
  column (`max-[27rem]:grid-cols-1` on the two `ul`s, built as `@media not all and (min-width:27rem)`); two columns from
  27 rem (432 px), four from 1024. Derived from measurement: a phone card sets its name beside the 36 px icon chip, so it
  needs the name's longest word plus 72 px (borders, 12 px padding, chip, 10 px gap); two cards hold "Manufacturing" from
  422 px in Plus Jakarta Sans and from 432 px in the widest fallback face measured (DejaVu Sans, where `local(Arial)`
  is missing); 360–421 px let English names run up to 17.9 px past their card before (correction 1's 22.5 rem rule).
  Arabic names are shorter but take the same columns.
- The six homepage project cards open the Projects overview at its gallery (`href(locale, "projects", { hash:
  "gallery" })`, label `home.projects.inGallery`: "View in the gallery" / "عرض في معرض الأعمال"), never a project page.
  Per-project anchors were measured and rejected: the gallery's sticky filter bar (69 px, 117 px where its chips wrap)
  would cover the top of the target card, and a clean landing needs ids plus an offset or script. TM-2 decision D4
  keeps these six homepage links unchanged, and the Stage 1F brief kept them on `#gallery` (the homepage is frozen).
  Since TM-2.5 the migrated gallery has an anchor per project (`#<slug>`), which About and the service pages use.
- Motion: `components/commerce/Motion.tsx` is the production controller (reveals, `data-scrolled`,
  `data-scrolling` cleared 200 ms after the last scroll, menus and dropdowns with Escape / outside click / focus
  return and closing when keyboard focus leaves them, the sheet's `--menu-top`, toggles, `data-past-hero`, `data-live` on `[data-ambient]`); no scroll-spy or
  parallax (the header links pages now). `Ambient`, `Cursor` (scoped to `.mc`), `HeroPlate`, the signatures
  (`useSignature`, `LaserCut`, `LaserEngrave`, `signature.css`), `MachineShowcase`, `ThemeSwitch`, `Icon` and `ui`
  live in `components/commerce/` and the lab re-exports them: one implementation, one animation controller.
- Motion system (Stage 1I; report `2026-10-05-stage-1i-motion-polish.md` has the full inventory):
  - Tokens (`system.css`, scoped to `.mc`): `--dur-1` 180 ms (colours, borders, underlines), `--dur-2` 320 ms (every hover
    lift, arrows, knobs, dropdown, sheet, dialog), `--dur-3` 600 ms (cross-fades, card edges, the sector line), `--dur-4`
    900 ms (hero entrance, slow photo moves), `--ease`, `--ease-io` (scans, sketches); reveals 700 ms / 18 px
    (`--reveal-dur`). No motion library. Authored sequences (hero loop, signatures, scans, sketches, the primary shine
    750 ms, the filter's 450 ms) keep their own timings.
  - Media queries are read live through `components/commerce/useMedia.ts` (`useSyncExternalStore`, the calm answer before
    hydration: `true` for reduced motion / forced colours, `false` for the fine pointer): `useSignature`, `HeroPlate`
    (readout, lean) and `Cursor` follow a change made while the page is open. Never read a media query once in an effect.
  - Nothing runs unseen: every signature run (not only the hero loop) rests off screen and while the page is hidden and
    carries on from there; `Motion.tsx` sets `html[data-page-hidden]` while hidden (the ambient rests, as while
    scrolling) and clears `data-live` on every `[data-ambient]` (hero hot points, the console, the Capabilities fleet
    plate, whose one-time scan waits invisible at its first frame until the plate is on screen). No polling.
  - Keyboard focus shows what hover shows: controls that lift, fill, underline or move an arrow use
    `:is(:hover, :focus-visible)` (buttons of every variant, arrow links, picks, chips, switches, certificate cards,
    closing-panel links, service links); cards use `:focus-within`. Keep new affordances on both.
  - Reduced motion: every moving part is still (colours and shadows may still change gradually); the Industries line and
    other pseudo-elements need their own selector (never inside `:is()`).
  - Words never fade where they change (Stage 1I corrections 1 and 2): a panel, dialog, menu or reveal that holds text is
    shown or hidden whole and moves by `translate` / `transform` only; opacity is for media, surfaces, backdrops and
    decoration. A half-faded word falls below
    AA (the console's buttons read 3.44:1 at 160 ms, the dialog's preview labels 3.30:1). The Capabilities console: a
    panel has no opacity in any state (`visibility` + `z-index`); the coming machine's words show at full strength at once
    and its data rises 8 px (600 ms); the leaving machine goes at once except its photo and floor line, which fade out in
    180 ms under the new one (`visibility 0s linear var(--dur-1)` on its `.cm-figure` and `.cm-floor-active`); the coming
    photo and floor line fade in after 80 ms. The certificate dialog rises 12 px at full opacity while the backdrop fades
    in; closing, it goes at once (no opacity transition) while the backdrop fades out, held in the top layer by its
    `overlay` / `display` transitions. Correction 2 (census in its own report): the homepage machine showcase works like
    the console (panels `visibility` + `z-index` 0 / 1, grid items; the leaving photo and its floor shadow fade out in
    180 ms under the coming machine, the coming ones fade in after 80 ms; `.a2-mx-spec` only rises 8 px). Scroll reveals:
    `.js [data-reveal]` keeps `opacity: 0` until its turn and then shows at once (`opacity 0s` with the stagger delay
    `--d`) while it rises 18 px; a "fade" reveal simply appears; only what holds no words keeps the fade (an exemption
    list in `commerce.css`: `.sv-draw`, `.sv-axis`, `.sv-cut-sheet`, `.sv-plate-stage`, `.sv-row-sig`,
    `.sv-cycle-return`, `.ip-figure` without a `figcaption`, `#client-wall > li`, `.ab-logos > li`; a new reveal that holds
    no words goes on that list, one that does needs nothing). The homepage entrance (`a2-rise`) and the menus (`a2-pop`,
    `a2-sheet`) animate `transform` only; the project cards' label (`.a2-proj-cta`) shows at once and rises 6 px. A text
    whose colour and fill swap (the machine selector's power badge) swaps at once: a colour transition between the two
    blends them (1.33:1 at 80 ms). Correction 3 closed the last two such blends: a Projects filter toggle's label and fill
    swap at once (only its border eases, 180 ms), and the certificate preview's open indicator — an aria-hidden plus icon,
    not text, held to 3:1 against its circle — swaps its circle and plus at once (the preview's lift keeps its 320 ms).
  - Phones: when a reveal inside a `.rail` that scrolls sideways is shown, all its cards are shown with it.
  - Keyboard focus inside a row that scrolls sideways (Stage 1J, a `focusin` listener in `Motion.tsx`, `:focus-visible`
    only): the row moves at once until the focused item shows whole (8 px clear; an item wider than the row shows its
    start edge); only the row moves, never the page. Chromium itself leaves a row where it is while 32 px of the item
    show, which kept a focused machine pick (56 of 240 px on a 320 px phone) or category toggle half off screen. Four rows
    hold focusable items: the homepage's machine picks and project cards (320–834 px), the Capabilities selector
    (320–640) and the Projects category bar (320–1024). `e2e/commerce-keyboard.spec.ts`.
  - No view transitions on text (Stage 1J): the theme switch applies at once, a new page simply replaces the last one
    (no `@view-transition`), and a gallery choice moves only the cards that stay — cards it brings in show whole at once
    and cards it leaves out go at once (`::view-transition-new/old(*):only-child` in `projects.css`).
    `e2e/commerce-transitions.spec.ts`.
  - `HeroPlate`'s readout tick ignores a cancelled clock (`playState === "idle"`): a frame queued before the cancel event
    wrote "00/07" over the finished count under load.
- Inner pages (TM-2.1): the kit is `components/commerce/inner/` — `PageHero` (compact / split / stacked; text on an
  `.a2-read` zone; breadcrumbs, eyebrow, the one `h1#page-title`, lead, a `dl` of page facts, actions), `Breadcrumbs`,
  `ContentsNav` (client; the shared `useScrollSpy` marks the section with `aria-current`; pinned from 64 rem below the
  header, a disclosure button with `aria-expanded` / `aria-controls` above the text on smaller screens, simply open
  without script), `Document` (`DocSection` = `section#id` + numbered `h2#id-title`, `Prose`, `PendingNote` =
  `role="note"` with its text label and a brass edge), `ClosingCta` (first used by the TM-2.3 pages; the legal pages
  have none),
  `NotFoundView` and `BootFallback`. Its styles are the "Inner pages (Stage TM-2)" block (`ip-*` classes) at the end
  of `system.css`'s components layer; nothing earlier in the file changed. `components/commerce/legal/LegalPage.tsx`
  renders Privacy and Terms from `src/content/legal.ts` (routes `(commerce)/[locale]/privacy|terms/page.tsx`, metadata
  and JSON-LD still from `innerPageMetadata` / `innerPageJsonLd`).
- Contact (TM-2.2): route `(commerce)/[locale]/contact/page.tsx` → `components/commerce/contact/ContactPage.tsx`: the
  split `PageHero` with a "Direct contact" card of `ContactRow`s (`ContactRows.tsx`: both phones, WhatsApp, email, the
  address → `#location`; the action word is visually hidden on rows narrower than 24 rem, the arrow stays; emails may
  wrap only after "@"), `section#quote` on a muted sheet (how it works, the no-backend note, the form card; no reveal
  there, so every quote action lands on a form that is already shown), and `Location.tsx` (`section#location`: the
  address card and the map; the iframe's attributes, `maps.ts` URLs and both links are the previous design's,
  byte-identical; the frame's own surface shows the address until the map loads). `FormIcon.tsx` holds the four form
  glyphs (kept out of `Icon.tsx`, which the homepage bundles). `FramePointer.tsx` marks `html[data-cursor-away]` while
  the mouse is over an iframe (the page receives no mouse events there), which hides the MC pointer; `Cursor.tsx` is
  unchanged. Styles: the "Contact page (Stage TM-2.2)" block (`cp-*`, `qf-*`) at the end of `system.css`'s components
  layer.
- About, Industries, Clients, Certificates (TM-2.3): routes `(commerce)/[locale]/{about,industries,clients,certificates}/
  page.tsx` → `components/commerce/{about/AboutPage, industries/IndustriesPage (+ SectorIndex, client), clients/
  ClientsPage, certificates/CertificatesPage (+ DocumentRegister, client)}.tsx`. Copy and data are the previous design's,
  unchanged (one added label: `about.machinery.notStated`, the screen-reader text for an unstated power); the numbering
  (01, 02 …) and the clients' names under their logos were kept for parity, numbers `aria-hidden` where the previous
  page hid them. Kit additions: `inner/Figure.tsx` (a photo never wider than its source: `max-width` = source width)
  and `inner/useDialogPointer.ts`. Photos are never shown above their source size (the previous design enlarged some
  up to 1.7×); the Industries strip tiles stay ≤ 253 px; the preview images are `min(100%, source px)`.
  - Certificates: only the redacted files, as they are (hashes checked in `commerce-certificates.spec.ts`, which also
    fails on any run of 7+ digits, grouped digits, ISO dates or expiry words in the page; never weaken it). Previews go
    through the optimizer at the previous design's `sizes` and q=75, and a CSS cap derived from the previous grid
    (1520 px container, the old gutter clamp, 24/32/48 px card padding, 5 of 12 columns, 78 % / 82 % plate) keeps every
    card and dialog preview at or below the previous size (`certsize.js` in the TM-2.3 proofs). No filter, transform,
    zoom or reveal on a certificate image. The native `<dialog>` opens with `showModal()` from links to the raw files
    (no-JS fallback), is labelled by its `h2`, closes with Escape, the close button or the backdrop, returns focus,
    puts the Arabic version first on `/ar`, and its body is a focusable labelled group (it scrolls). Opening, it rises
    12 px at full opacity while the backdrop fades in; closing, it goes at once while the backdrop fades out (its words
    never fade, Stage 1I correction 1). The register's
    anchored cards carry no reveal (its transform moved them after the jump).
  - The dialog and the pointer: a modal dialog sits in the top layer above the MC pointer, so `useDialogPointer` marks
    `html[data-cursor-modal]` while one is open (the pointer fades out) and unlayered rules give the dialog, its
    backdrop and its contents the system cursor back (`cursor: auto` on the dialog, `cursor: revert-layer` on its
    descendants so buttons keep the hand).
  - Clients: the homepage's wall pattern (colour files under a CSS greyscale, colour on hover and with the
    `aria-pressed` switch, `.cl-toggle` adds forced-colours drawing); 2 / 4 (48 rem) / 6 (64 rem) columns with
    `planSpans`, never mirrored; each tile a logo box (`.cl-logo`, one fixed grid track) and the name; no counts, claims
    or numbering.
  - Styles: the "About, Industries, Clients and Certificates (Stage TM-2.3)" block (`ip-index/-down/-figure/-table`,
    `ab-*`, `in-*`, `cl-*`, `ct-*`) at the end of `system.css`'s components layer, plus its forced-colours rules and the
    unlayered dialog cursor rules after the layer; nothing earlier changed.
- Services (TM-2.4): routes `(commerce)/[locale]/services/page.tsx` → `components/commerce/services/ServicesPage.tsx`
  (split `PageHero` with six jump tiles, `ContentsNav` index beside six `ServiceRow`s, `ClosingCta`) and
  `(commerce)/[locale]/services/[slug]/page.tsx` (`generateStaticParams` = locales × the six slugs, `dynamicParams =
  true`, `notFound()` for an unknown slug, metadata as in 1D) → `ServicePage.tsx`. 1D's content, section order and
  conditions are kept (`looks.ts` per service: hero picture, scope/process/gallery layouts, icons; `parts.tsx`
  `SvSection`/`SvHead`/`surfaceAt` alternate plain/muted/raised sheets; `ServiceBlocks.tsx` holds the sections;
  `ServiceHero.tsx`, `HeroVisual.tsx`, `ServiceCta.tsx` with quote, call and onward links, no floating WhatsApp).
  Laser Cutting and Laser Engraving (and the overview's engraving row) render the homepage's `LaserCut` /
  `LaserEngrave` unchanged, sized by their stage (`.sv-cut-sheet`, `.sv-plate-stage`, `.sv-row-sig`), the host
  `[data-sig-host]` being the hero or the row; the four other drawings are restyled MC copies in `drawings.tsx`
  (`PressBrake`, `AxisGrid`, `WeldSeam`, `ScaffoldTower`) that only draw on reveal (inherited `--draw`, armed under `.js`
  + motion allowed; the axis lines scale in through unlayered rules) and `glyphs.tsx` (profile, fold, engraving motif).
  Photos never above their source size; captioned photos have `alt=""` (the caption names them); the flagged
  engraving photos are never built (D6). Project cards reuse About's `ab-proj` card and open `/projects#<slug>` since
  TM-2.5 (`#gallery` before; "View in the gallery", D4); machines link `/capabilities#<slug>` (D5); power only where the profile states it.
  - Styles: `components/commerce/services/services.css`, imported by `ServicesPage.tsx` and `ServicePage.tsx` only, its
    rules in the same `components` layer plus two unlayered axis rules. Never put them in `system.css`: the extra
    24 KB pushed the layout's stylesheet past Turbopack's chunk size (≈130 KB merged before, 154 KB after) and split
    it into two files on every MC page, homepage included (one more request, a changed `<head>`). Since the move
    `system.css` is byte-identical to TM-2.3's and the MC sheet only gained the utilities the service components use.
  - Header and footer: on a service page the Services summary carries `aria-current="true"` (the section) and the
    service's dropdown/sheet item `aria-current="page"`; the footer marks the service link. All through conditional
    spreads (`herePage`), so the other pages' payloads stay identical; the overview keeps the frozen header's own mark
    (the summary as the page).
  - `services/[slug]/not-found.tsx` re-exports `(missing)/not-found`: an unknown slug answers 404 with the MC localized
    404 (browser-built, like the catch-all). The boundary rides in the six service pages' payloads only (≈49 KB raw /
    11 KB gzip resolved each); the homepage, the overview and every other page are unchanged.
- Projects overview (TM-2.5): route `(commerce)/[locale]/projects/page.tsx` → `components/commerce/projects/
  ProjectsPage.tsx` (server; `data.ts`: `projectView` = the previous card's data from `projectCard()` without its link,
  `filterOptions` = the classifications with a showcased project; tones `eng/proc/craft` → `steel/teal/brass`). The
  previous page's order: split `PageHero` (the quick category toggles as its action, three prints as its aside), the
  featured project (dark panel), the highlights (`a.card-link` cards, muted sheet), `section#gallery` (bar + wall,
  `Gallery.tsx`), the index (`ol` of `#<slug>` links) and `ClosingCta`. Copy, references, categories, photos and order
  are the content layer's; the blueprint decoration is retired (D8). No link to `/projects/<slug>`: the featured
  project, the highlights and the index jump to `#<slug>` ("View in the gallery"); a gallery card is not a link and
  takes no focus.
  - The choice (`Gallery.tsx`, client): `ProjectFilterProvider` holds one choice for the hero's `QuickFilter` and the
    bar (`role="group"`, `aria-pressed` buttons, a check marks the pressed one, not colour alone; a polite live region
    says "Showing: …"). The page always opens on "All" (nothing stored), so `#gallery` and an address's `#<slug>` find
    every project. Items the choice leaves out are `hidden`. A link to a hidden project clears the choice first (a
    capture-phase document click listener with `flushSync`, before the browser's own jump: no scrolling of ours); an
    address or history entry naming one clears it on `hashchange`, then `scrollIntoView`. Never scroll to an item while
    it is `hidden`; no per-breakpoint `scrollTo` arithmetic.
  - The bar: `.pj-bar`, sticky at `top: var(--hh)`, one row of fixed height (`--pj-bar-h: 3.5rem` on `.pj-gallery`),
    opaque, no blur; its chips never wrap and scroll sideways. The landing under it is CSS only:
    `.js .mc :is(.pj-list, .pj-item) { scroll-margin-top: var(--pj-bar-h) }` on top of the page's `scroll-padding-top`,
    so a project lands 16 px under the bar at every width. Without script the bar and the quick toggles are not drawn
    (`data-js-only`, the MC attribute; the previous design's `js-only` class is not styled in the MC sheet), no margin
    is added and every project shows.
  - A choice re-flows the wall with `document.startViewTransition` + `flushSync`; the items carry names (`--vt-name`)
    only while `:root[data-vt="gallery-filter"]` (unlayered rules), so the theme switch and page changes never capture
    27 elements; the root is not captured then (`view-transition-name: none`, Stage 1I): only the cards move and the rest
    of the page updates at once (the full-page cross-fade held the re-flow to ~25 fps in the software-compositing
    benchmark; 56 fps since). With reduced motion, without the API, from the quick toggles, or while the bar is pinned over the wall
    (the wall then restarts under the bar with an instant `scrollIntoView`) the choice applies at once.
  - The wall: CSS columns 1 / 2 / 3 / 4 (40 / 64 / 80 rem), `break-inside: avoid`, no reveal on items (links land on
    them). Photos never above their source size: single photos `width: min(100%, <source> px)`, pairs
    `flex: <ratio> 1 0` with `max-width` = source, prints `max-width` = source (`Prints`: extra prints at 78 %, at most
    30 % of the lead photo).
  - Styles: `components/commerce/projects/projects.css` (9.6 KB built, with the chips' forced-colours rules), imported by
    `ProjectsPage.tsx` only, like `services.css` (never in `system.css`).
  - D4 elsewhere: About's four cards and the service pages' project cards link `href(locale, "projects", { hash: slug })`
    (href only; their pixels did not change). The homepage's six cards keep `#gallery`.
- Capabilities & Machinery (Stage 1E; the machine change since Stage 1I correction 1: "Words never fade" above): route
  `(commerce)/[locale]/capabilities/page.tsx` (static, `innerPageMetadata`,
  `PageShell` with `sameAddressLink={MachineAddressLink}`) → `components/commerce/capabilities/CapabilitiesPage.tsx`
  (server). Data: `data.ts` `getCapabilitiesView(locale)` reads `getCapabilitiesPageContent()` (machines.ts + the page's
  copy in `src/content/capabilities.ts`, which holds labels and notes only, never machine facts) and puts the machines
  in `MACHINE_ORDER`, the homepage showcase's order (combo, tube, 6 kW, 3 kW, press brake, welding; machines.ts keeps
  the profile's). Parts in order: the split `PageHero` (facts 06 machines · 04 laser cutting systems · 12,000 W peak,
  the reused wording; `FleetPlate` aside: six bays on a graphite plate, each a `#<slug>` link), `#power` (`PowerChart`:
  bars for the four rated lasers, the two others listed in words, never a 0 bar), `#console` (`MachineConsole`),
  `#register` (`Register`: a `table` with a sr-only caption, `th scope` cols/rows from 64 rem, one labelled card per
  machine below), `#service-lines` (the three services and their machines), `#source` (the source note), `ClosingCta`.
  JSON-LD: CollectionPage (tied to the site's organization) + BreadcrumbList + an ItemList of the six names and
  `#<slug>` URLs, no specifications.
  - Facts: only the records' fields; power only for the four lasers ("Not stated in the company profile" for the press
    brake and laser welding, everywhere), no sums; page 7 prints only names (power inside four of them) and photos, so
    the types, capability sentences and services are the records' wording and the copy never calls them the profile's
    (a sentence that did was corrected before review). Never name a maker: some cut-outs show maker markings.
  - The console (client): plain links `a.cm-pick[href="#<slug>"]` in `nav[aria-label]` (no tabs widget); each machine an
    `article#<slug>[data-machine]` panel (raw slug ids, never prefixed). The address is the state: `useSyncExternalStore`
    over `location.hash` (server snapshot `null` → `data-ready` only once hydrated); a choice is
    `history.replaceState` + the `mc:machine` event (`machine-address.ts`), announced in a polite live region; hidden
    panels are `inert`; `aria-current="true"` marks the pick. Machine links elsewhere on the page are plain fragment
    links (a history entry each). Before hydration CSS shows the `:target` panel or the first; transitions are keyed on
    `[data-ready]` and live inside `prefers-reduced-motion: no-preference`. Panels share the console's grid tracks
    (subgrid: rail | stage | data), so a landing shows the selector and the stage together.
  - Cold addresses (`/capabilities#<slug>`): the browser's own fragment jump with the TM-2.5 rules (no script scroll).
    Two fixes keep it exact with late fonts: the selector's first sideways scroll (phones) waits for
    `html[data-smooth-scroll]` (a MutationObserver, no timer), and `.cm-rail ol { overflow-anchor: none }` (see gotchas).
  - Without script the console is a list: every panel with its own stage (`html:not(.js) .mc .cm-shot`), photo, facts and
    links; the picks jump to the panels. Language links: `MachineAddressLink` (client, passed only by this route) keeps a
    machine fragment (`/en/capabilities#fiber-laser-6kw` ↔ `/ar/capabilities#fiber-laser-6kw`) in all three header
    switches; it derives the path from `usePathname` and never imports `@/i18n/routes` (that re-split shared chunks on
    other pages). `Header.tsx` hands a given `sameAddressLink` to every switch, not only on an unknown address (the 404
    behaves as before; other pages pass none).
  - The stage (`capabilities.css`, imported by `CapabilitiesPage.tsx` only, `cm-*` classes; `sk-*` for `Schematic.tsx`):
    graphite in both themes (lighter edge on dark), a local grid (24/96 px, masked) and a floor axis with unnumbered
    ticks (no figures, no X/Y), the photo on its floor (`MachinePhoto`: width = min(box, source, box height × ratio), one
    `sizes` for every instance so each file loads once, never above its source), an orange floor line drawn from the
    centre, a readout, an index chip and a source chip, the `aria-hidden` process sketch (five kinds, captioned
    "illustrative, not to scale", plays once per showing, finished with reduced motion / no script, not mirrored in
    Arabic) and the scan line (`.cm-scan`: `translate` + opacity only, one pass per showing, paused off screen through
    `--cm-play` / `[data-live]`, not drawn at rest, without script, with reduced motion or in forced colours; since
    Stage 1I the hero's fleet plate is a `[data-ambient]` section and its one-time scan uses the same gate). Machine
    changes: the panel is shown or hidden whole (never faded, Stage 1I correction 1); the data's `translate`, the photo's
    opacity and `translate`, the floor line's `scale` and opacity. Forced colours: the chosen pick gets a `Highlight`
    ring on `::after` and an underlined name; bars in `CanvasText`; the sketch in system colours.
  - Tests: `e2e/commerce-capabilities.spec.ts` (72): content and publication, structured data, six-record parity, the
    power rule, the unstated-specification guard (per text node), photos (alt, loaded once, ≤ source at six widths, not
    mirrored), the console (choose, keyboard, a 20-cycle stress test with the page's own listeners compared by type and
    source, Back/Forward, pre-hydration, language switch EN/AR in all three switches, theme, Arabic faces, phone rail),
    the 12 cold addresses × desktop/phone × fonts +300/+1200 ms, every machine link from the homepage showcase (6 × 2) and
    the service pages (6 × 2) followed and landed, the homepage machinery files' hashes, decoration hidden, reduced
    motion, forced colours, no-JS, twelve sizes.
- Project pages (Stage 1F): `(commerce)/[locale]/projects/[slug]/page.tsx` (`generateStaticParams` = locales × all 34
  records, `dynamicParams = true`, `notFound()` for an unknown slug; metadata: the record's title and summary, canonical,
  hreflang, `noindex, follow`; JSON-LD: WebPage + BreadcrumbList only) → `components/commerce/project-detail/
  ProjectDetailPage.tsx` (server, no client code) with `data.ts` (`projectDetailView(content, locale)`: the record only).
  One page, three variants from the data: several photos (the first leads the hero beside the text, the others follow in
  "More photographs", never repeated), one photo, no photo (a text hero with the source plate: "Company profile" and the
  gallery reference set as type, no picture or stand-in). The kit's `PageHero` (split; shows with the first paint) holds
  the breadcrumb, eyebrow "Selected work", the title, the record's summary exactly, the facts (Classification: the
  record's categories with `projectCategories` labels; Related services: the record's services, linked) and the ways
  on (quote `/contact#quote`, Back to Projects); the gallery reference is the lead photo's caption or the plate:
  "Company profile · Ref. 04", "… · p.3" (raw value, left to right; never "project/job number"). Optional details
  (client, location, year, materials, scope; description, challenge, solution) render only for fields a record holds
  (none yet: the part never shows; never "—", "N/A", "Not stated"). `ClosingCta`: quote, Back to Projects, services.
  - Photos: `projectDetailMedia(project)` in `projects.ts` — none if any flag other than `ai-watermark` (so
    `confirm-authorship`, `render` and any flag added later hold every photo back), otherwise `projectImages` (withheld
    files excluded). Never another project's photo, a render, a stand-in or a generated image. Each photo shows at most
    at its source size (the `img` keeps its width attribute, `max-width: 100%`; frames fit the photo), alt text from
    approved text only: the title, or "title, photo n of N".
  - Never rendered: the record's `note`, its `flags` (no badges, no ownership talk), any detail it does not hold.
  - Styles: `project-detail/project-detail.css` (`pd-*`), imported by the page component only; it also carries the
    header's Projects section mark (`aria-current="true"`, moved from the retired `planned.css`).
  - The overview's gallery cards carry one "View project" link each (`a.pj-card-go`, an sr-only suffix names the
    project); the card itself is no link. `projects/[slug]/not-found.tsx` re-exports `(missing)/not-found` (an unknown
    project slug, a real 404 in this design; deeper paths reach the catch-all).
- The fallback 404 (`src/app/global-not-found.tsx`, TM-2.6): one bilingual page in the MC look (its own
  `global-not-found.css` with the MC tokens written out, light and dark via `data-theme`, the MC faces without preload,
  the boot script): one `h1` with both languages, a `section[lang][dir]` per language with its `h2`, home and contact
  links. Next.js builds it as `/_not-found` (404); no address reaches it today (the proxy gives every address a language,
  and its excluded paths — `/api`, `/media`, `/_next` … — get Next.js's own minimal 404, unchanged), so `site.spec.ts`
  checks it from the build output. In forced colours its logo takes `CanvasText` (`@media (forced-colors: active)` in
  `global-not-found.css`, TM-3 correction 1), like the site's header and footer logos since TM-3.
- The localized 404: `(commerce)/[locale]/(missing)/[...rest]/page.tsx` (the catch-all, `notFound()`) and
  `(missing)/not-found.tsx`. The `(missing)` group is deliberate: a `not-found.tsx` beside the layout is rendered into
  the payload of every page under it (it added ~52 KB raw / 7.8 KB gzip to the homepage). A route that calls
  `notFound()` (the service slugs since TM-2.4, the project slugs since TM-2.6) needs this boundary above it or its own;
  check the homepage payload after.
  The 404 uses `getShellView(locale, { route: null, path: null })` (nothing marked current) and passes `SamePageLink`
  (client, `usePathname`) to `PageShell`'s `sameAddressLink`, so its language switch keeps the unknown address and no
  other page loads that code. The header renders `LanguageSwitch` in three places (desktop bar, compact phone control,
  menu sheet): `sameAddressLink` must reach all three (the sheet's was missed in TM-2.1 and fixed in correction 1;
  `commerce-inner.spec.ts` tests the sheet's on the 404). The footer marks the current page with
  `aria-current="page"` through a conditional spread (no `$undefined` props, so the homepage payload stays identical).
- Tests: `e2e/commerce-home.spec.ts` (the homepage) with probes shared with the lab spec in `e2e/a2-helpers.ts`;
  `e2e/commerce-inner.spec.ts` (the kit, Privacy, Terms, the 404 and its real HTTP status matrix);
  `e2e/commerce-contact.spec.ts` (Contact: explicit golden outputs of the email, WhatsApp and copied text, the form,
  files, the real no-JS mailto submission through CDP `Page.frameRequestedNavigation`, the map, the pointer over the
  frame, `#quote` / `#location` landings, RTL); `e2e/commerce-company.spec.ts` (About, Industries, Clients: parts and
  order, D4 links, the machine table, photo scale, faces, the preview, the wall and its tiles, the switch in forced
  colours, no-JS; and, on all four pages, nothing spilling out of or cut off by its box);
  `e2e/commerce-certificates.spec.ts` (file hashes, the digit guard, register, anchors, previews no larger than before,
  the dialog with keyboard, backdrop, Arabic-first, no-JS, and the pointer with mouse, keyboard, touch, reduced motion
  and Arabic); `e2e/commerce-services.spec.ts` (the overview and six service pages: routes and SEO, the dynamic route's
  language switch, 404 and page-data answer, sourced relations, D4/D5 links, the process note,
  imagery and source size, the unforked signatures and their replays, the four drawings, reduced motion, no-JS,
  layout, anchors, keyboard, pointer); `e2e/commerce-projects.spec.ts` (the projects overview: parts and order, the 27
  projects and their ids, withheld photos, featured/highlights parity, SEO, the index, `#<slug>` and `#gallery` arriving
  unfiltered, the hidden-target click, landings clear of the header and bar, cold loads, D4 on About, the service pages
  and the homepage, project pages linked only by the cards' "View project" (one per showcased project), the built
  project pages, the shared choice, keyboard, the one-row bar at eight widths, Arabic, the wall's columns, each card's
  one link in the tab order, photo source size, focus = hover, the ambient, reduced motion, no-JS); `e2e/commerce-anchors.spec.ts` with `e2e/anchor-helpers.ts` (the first-jump fix: fresh
  context, fonts held back 300 / 1200 ms, 1440 and 390, on Contact, the legal and two service pages; same-page glide,
  history, reduced motion, no-JS); `e2e/commerce-capabilities.spec.ts` (Stage 1E, see "Capabilities & Machinery" above);
  `e2e/commerce-project-detail.spec.ts` (Stage 1F, replacing `commerce-planned.spec.ts`: the 34 records and the photo
  rule by flag (a flag added later included), the optional-detail rule on made-up records, all 68 pages served (status,
  title, description, canonical, hreflang, noindex, WebPage + BreadcrumbList only), each page and its page data
  referring to exactly its allowed photos, no note or flag anywhere, the sitemap, every page in the browser (title,
  summary, classifications, services, reference, photos in order with their alt, headings, no unconfirmed detail, ways
  on, language switch), each flagged project's requests, the wheat monument, photo source size and frames at 1440 and
  390 on every page with photos, Arabic order and faces, the header mark, the quote link and an empty form, the phone
  sheet, twelve sizes, light/dark, forced colours, reduced motion, no-JS, the unknown-project 404); `e2e/commerce-polish.spec.ts` (TM-3: the switch, the logo and the header's marks in
  forced colours, the inner pages' hero with its script blocked and frame by frame, the phone menu sheet's geometry,
  keyboard order and target sizes at 390 / 360 / 320 and 200 % zoom; corrections 1 and 2: the homepage's Industries cards
  at 320, 360 and 390 px in EN/AR × light/dark, around the 27 rem boundary and at common widths, a sweep from 320 to 1440
  px every 4 px, and the fallback face — each checking the page, every card and its share of the row, every text drawn
  and inside its own box and its card, the icon and overlaps, not only the column count); `e2e/site.spec.ts` (internal
  links, nothing of the
  previous design on any page and no prefetch, which addresses reach which 404, the fallback 404 from the build output,
  and since correction 1 its logo in forced colours in four palette/theme pairings, its normal-colour pixels with and
  without that rule, and its isolation); `e2e/commerce-motion.spec.ts` (Stage 1I: reduced motion from the first paint on
  11 pages and turned on while a page is open, forced colours turned on, signatures resting off screen, nothing long or
  repeating left running off screen, hidden pages resting, the fleet plate's scan, phone rails, reveals once, focus equal
  to hover with `still()` before each pointer action, one lift duration, the scaled Industries line in EN/AR, twenty quick
  cycles of the menu sheet, dropdown, filters, clients switch and certificate dialog with listener counts, the filter
  capturing only its cards); `e2e/commerce-motion-contrast.spec.ts` (Stage 1I correction 1: the Capabilities machine
  change held at 0 / 80 / 150 / 160 / 240 / 300 / 320 / 450 / 480 / 600 ms and settled, the certificate dialog's opening
  at 0 / 80 / 160 / 240 / 320 ms and closing at 80 / 160 / 240 ms, in EN/AR × light/dark at 1440 and EN light / AR dark at
  390; in each held frame axe-core (WCAG 2.0–2.2 A/AA + best practice) finds nothing, every text shown is at opacity 1
  through its ancestors and reaches AA per pixel (unrounded) against what is drawn under it, one machine's words only,
  the pick's focus ring drawn; correction 2 added, in EN/AR × light/dark at 1440 × 900 and 390 × 844: the homepage machine
  change at 0 / 80 / 150 / 160 / 300 / 450 / 600 / 900 ms and settled, a default reveal (About) and a "fade" reveal (Laser
  Cutting) at 0 / 175 / 350 / 525 / 700 ms from their turn and settled (also at 320 × 700), the homepage entrance at 0 / 70
  / 140 / 330 / 660 / 990 / 1320 ms and finished, the Services dropdown (desktop) and the phone menu sheet (phones) at 0 /
  80 / 160 / 240 / 320 ms and settled, the project cards' label on keyboard focus (desktop) at the same times; a
  reduced-motion test (none of these starts motion) and a no-script test of the machinery's `:target` list; glyph boxes are
  cut to every ancestor that clips its overflow, so text scrolled out of the sheet is not measured; correction 3 added, in
  EN/AR × light/dark at 1440 × 900 and 390 × 844, a Projects filter toggle pressed and released, held at 0 / 45 / 53 / 90 /
  135 / 180 ms and settled with the gallery's re-flow held at the same time (axe, full opacity, per-pixel AA, every
  toggle's computed contrast, the hero included, the choice, focus, the projects shown, the toggles' boxes), and the
  certificate preview's open indicator by keyboard focus and, on the desktop, hover, there and back, at 0 / 39 / 45 / 70 /
  90 / 135 / 180 ms and settled (aria-hidden, no text, drawn, the plus at 3:1 against its circle computed and per pixel,
  axe, focus; then the end states, hover equal to focus, and the dialog from the keyboard); plus a reduced-motion test and
  a forced-colours test: system colours and the check in every frame, the preview by Tab and its dialog);
  `e2e/commerce-fonts.spec.ts` (Stage 1J: the Arabic preloads per language, the 14 Arabic files' hashes, served and used,
  no layout shift); `e2e/commerce-transitions.spec.ts` (Stage 1J: the theme switch, page changes and the gallery's
  cards without a fade, EN/AR, phones, reduced motion); `e2e/commerce-keyboard.spec.ts` (Stage 1J: Tab through the four
  sideways rows at 320, 390 and 640 × 360 in EN/AR, every item whole in its row and on screen, the page never sideways;
  a tap moves no row); `e2e/commerce-home-depth.spec.ts` (the retired lab spec's homepage checks: signatures, hero loop,
  pointer, themes' contrast, background motion, the header's scrolled / past-hero states);
  `stage-1c.spec.ts`'s generic
  inner-page checks (routes and SEO, breadcrumbs, overflow, reduced motion, no JS) still cover every inner page through
  `INNER_PAGES`. `redesign-v2.spec.ts` and `visual-system.spec.ts` retired with the previous design (TM-2.6 report:
  assertion map).

## Theme lab (retired in Stage 1J; history of the A V2 modules)

- **Retired in Stage 1J** (`e5b89b0`): `src/app/theme-lab/**`, `src/components/theme-lab/**`, `e2e/theme-lab.spec.ts`
  and the proxy's lab branch are gone; `/theme-lab/…` gets a language and the localized 404; `theme-lab-a-v2.spec.ts`
  became `e2e/commerce-home-depth.spec.ts`. The notes below describe how the A V2 modules were built and measured; the
  modules themselves live in `src/components/commerce/` (HeroPlate, Ambient, Cursor, ThemeSwitch, MachineShowcase,
  Icon, ui, `signature/`) and the website uses them. Where a note names a lab path, read the commerce file.

- Routes: `/theme-lab/{en|ar}/modern-commerce-{a|a-v2|b|c}` and `…/system`, under their own root layout
  (`src/app/theme-lab/[locale]/layout.tsx`, `lab.css`), so no site header, footer or site CSS.
  `src/proxy.ts` lets `/theme-lab/{locale}/…` through with `X-Robots-Tag: noindex, nofollow` and
  redirects bare lab URLs to a locale and A V2 (`LAB_DEFAULT`); option keys and slugs live in
  `options.ts`. Pages carry `noindex, nofollow`; they are not in
  `routes`, the sitemap or any navigation. The lab bar at the top is preview chrome.
- Code: `src/components/theme-lab/` — `data.ts` (everything from the content layer; engraving cover
  and flagged photos excluded), `Icon.tsx` (one icon family: line or duotone per option), `ui.tsx`
  (photos, lab bar), `SystemSheet.tsx`, and per option `{a,b,c}/Home*.tsx`, `System*.tsx`, `*.css`
  (tokens and components scoped to `.lab-a/.lab-b/.lab-c`), `fonts.ts` (loaded only on that option).
- A V2 (`a2/`): `HomeA2.tsx` (header with Services dropdown and phone menu sheet, hero, capability
  strip, about, services, machinery, projects, industries by source, clients, compliance, contact,
  footer), `MachineShowcase.tsx` (client; `:target` fallback without JS), `SystemA2.tsx` +
  `SheetControls.tsx` (replays, phone preview), `a2.css` (`.lab-a2` tokens — every colour a token; the
  dark theme under `html[data-theme="dark"] .lab-a2` redefines the names, `.a2-theme-light/-dark`
  force either inside the other). It reuses A's fonts (`a/fonts.ts`). LabMotion's A V2 extras
  key on new attributes only (`data-parallax`, `data-hero`, `data-ambient`, `details[data-dropdown]`,
  `button[data-toggle]`, `details[data-menu][data-sheet]`), so A, B and C behave as before.
- A V2 pass 2: `theme-boot.ts` sets `data-theme` before paint (`?theme=light|dark`, else the stored
  choice under `rawasy-lab-a2-theme`, else the system; never the site's `rawasy-theme`) and
  `ThemeSwitch.tsx` changes it (view-transition cross-fade). `HeroPlate.tsx` is the hero: the website
  plate's geometry (`src/components/home/hero/plate-geometry.ts`) on a stage with a spec bar (children)
  and a readout; bolt holes pierced, star and slot traced, perforation rows opened, one clock via
  `useSignature(…, { replay: false })`; the mouse leans it (inline transforms) and reads X / Y. The cut loops
  (`loop: 10000` in its run): every animation spans exactly one cycle (`animate(el, LOOP, …)`), resets
  (`fill: "forwards"`, from `RESET` = 9.4 s) close the openings and fade the measurements back to the first frame,
  and on the clock's `finish` the hook restarts the same Animation objects with `startTime = last start + loop`
  (phase-locked, no drift; more than 250 ms late starts now). The plate's rise is intro-only (`keep`, its own
  760 ms). `data-cycle` counts cycles. The readout sleeps between changes (the marks, the end of the cut, the
  reset) with a timer, then the next frame; the hook calls `onChange` at each start, and at each rest and resume
  once it has taken effect (`Animation.ready`: a pause lands on the next frame, so reading the clock at once is a
  step behind).
  `Cursor.tsx` is the desktop-mouse pointer (`html[data-cursor-on]`, set only once the mouse moves;
  touch, pens, reduced motion and forced colours keep the system cursor; text fields keep the I-beam).
  `--shell: min(1400px, 92vw)`; `.sec-sheet` (`.sec-muted`, `.sec-raised`) and the footer are sheets
  inset `--sheet-m` from the screen edges. (Pass 2's page dot matrix, hero grid and footer grid were replaced
  by the site-wide ambient below.)
- A V2 site-wide ambient (`a2/Ambient.tsx`, "Site-wide ambient" in `a2.css`): one fixed layer inside
  `.lab-a2` (isolated) at `z-index: -1`, so page colour → ambient → sections → content → header/pointer. The
  container paints nothing; two children move. `-field` is the surface: one opaque layer with the page colour, the
  micro-dots (2.3 px every 24 px) and the colour (warm, steel and a little teal as three radial gradients, `cq*`
  sized, mirrored in Arabic), `inset: -48px`; it drifts 48 × 24 px in 2 × 1 px `steps(24)` over 32 s and breathes
  0.7–1 in `steps(28)` over 28 s over the page colour. `-sweep` (above it) is the light: an SVG data-URI band of
  orange dots on the same grid (`--amb-sweep-img`), moved in 24 px steps (`transform`) across the screen every 26 s
  (rests 20 %, crosses in 50 %; reversed in Arabic; `--sw-w` / `--sw-n` / `--sw-steps` per breakpoint) and given
  the surface's drift on the same clock (`translate`), so its dots stay on the surface's dots. Tokens
  `--amb-dot/-sweep-img/-warm/-cool/-teal`. Text stays clear structurally: sheets are 88–92 % opaque
  (`--sheet-muted-a` / `--sheet-raised-a`), cards stay opaque, and text on the open sections sits on `.a2-read`
  reading zones (a `::before` of page colour at `--read-a` 90 %, feathered by `--read-x` = min(1.5 rem, gutter)
  so it never passes the screen edge; the sheet page's `main.shell` keeps its zone inside itself); `SectionHead`
  takes `read`. The hero glows are still. The dark contact panel and the footer carry their own still dots. Sheet
  frames: `<AmbientA2 frame={seconds | "still"} />` holds both layers' animations with `--at` and places the band
  with `--f` (`round(down, …, 24px)`). It rests while the page scrolls (LabMotion's `html[data-scrolling]`, cleared
  200 ms after the last scroll); phones fade the colour to 70 %, drop the teal, halve the drift and use a 384 px
  band; reduced motion holds it still (the surface at full strength, the band off screen).
- A V2 performance rules (measured in pass 2): nothing inside the plate SVG animates continuously (the
  hot points' breathing is HTML over it) and the SVG carries no filter; the shadow is a static
  drop-shadow rastered with the plate; no `backdrop-filter` or `will-change` + `filter` on layers that
  sit under continuous animation (both are re-applied on every compositor frame); the lean is inline
  transforms on the plate (`will-change: transform`) instead of a custom property on the hero (that
  restyled the whole SVG per mouse move); write the readout only when it changes.
- Ambient performance (headless Chromium = software compositing, the worst case): an animated fixed layer
  between the page colour and the content moves the page content into its own composited layer (reason
  "Overlap"), so every frame blends the content over the background. Each extra full-screen layer is one more
  blend: a still dots layer under a translucent colour layer scrolled at 52 fps, the same look as one opaque
  surface at 55 (Pass 2: 55–56). Sub-pixel movement (smooth easing, `scale`) makes a moving layer a filtered redraw
  on every frame; whole-pixel `steps()` moves cost almost nothing (46 vs 59 fps for the same structure), and a
  layer resting at a fractional device pixel (125 % / 150 % zoom) costs nothing extra. Never put `opacity` on a
  layer whose child animates (it needs an offscreen surface every frame: 47 fps); give the child the parent's
  movement instead. Pausing at runtime does not help (paused animations stay composited). `steps()` on one clock
  keeps idle redraws near 5 a second. Keyframes with `var()`, `%` and `cq*` units still run on the compositor (0
  main-thread style recalcs). Layer "memory" from layer bounds is misleading (Chromium rasters tiles near the
  viewport only, and solid-colour layers need none).
- Scroll benchmarks must call `scrollTo({ top, behavior: "instant" })`: the lab sets `scroll-behavior: smooth`, so
  `scrollTo(0, y)` on every frame restarts a smooth scroll and the page barely moves (the background-motion pass's
  31–38 fps figures were measured that way, near the top of the page). Check that the run reached the bottom.
- Signature illustrations (`signature/`) animate the service pages' drawings, whose geometry lives in
  `src/components/service/visuals/nesting-sheet.ts` and `engraved-plate.ts` (the previous design's service drawings
  shared them until TM-2.6). `LaserCut.tsx`: the nesting sheet appears with one scan
  pass, nested parts draw in, the head activates at its park spot, then cuts the holes and the slot
  (pierce, lead-in, contour) before the outer contour from its lead-in, at a steady feed, with a hot
  point, a trailing glow and a heat tint that settles; interior lead-ins drop out with the slug; the
  head parks where the service page shows it. `LaserEngrave.tsx`: the brass plate and its reflection,
  the crosshair moves to the start, engraves the double border and corner marks, the line block, the
  rosette and the ring (grooves drawn twice, highlight and cut), light crosses, the laser switches off
  on its rest mark; mirrored in Arabic. Markup is the finished state; `signature.css` arms the start
  state only under `.js` + `prefers-reduced-motion: no-preference`; `useSignature` plays once at 50 %
  in view and replays on host (`[data-sig-host]`) mouse-enter or focus (not while running), or, for a run
  with `loop` (the hero plate), repeats while on screen and the page is visible (IntersectionObserver at 0 and
  0.5, `visibilitychange`), pausing every animation where it is otherwise;
  `sig:replay` (`detail.intro`) forces a run; `freeze` holds a named moment (`initial`, `active`,
  `finished`) for the sheet's still frames. `animate()` puts every animation on one clock that ends
  with the run (delay, active window, end delay, fill both), so captures and tests pause them all at
  one `currentTime`. The two signatures lead the A V2 services grid and the design-system sheet
  (`SystemSheet`'s optional `lead`).
- `lab.css` builds Tailwind from lab sources only (`source(none)` + `@source`), and `commerce.css` from the MC sources
  only, so lab classes never reach the site CSS. Semantic utilities (`bg-surface`,
  `text-ink-2`, `rounded-card`, `shadow-raised`…) resolve to whichever option's tokens are in scope.
- Proof that the site is untouched: build the approved commit in a worktree and compare every
  prerendered file (normalise build id, `/_next/static` paths and the router's
  `"siblings":["theme-lab"]` entry for `[locale]`); site CSS must be byte-identical.
  `e2e/theme-lab.spec.ts` covers isolation, noindex, redirects, sections, flagged photos, overflow,
  no-JS, reduced motion and whole-card link overlays for every option; `e2e/theme-lab-a-v2.spec.ts`
  covers A V2's behaviour. Next's `<meta name="next-size-adjust">` can move within `<head>` between
  builds of the same tree; treat that position change as noise.
- The lab is the reference for the approved design; delete it only when the user authorizes it.

## Gotchas learned

- Do not add `dynamicParams = false` to the root layout (`app/(commerce)/[locale]/layout.tsx`). It turns fallbacks off for the whole
  route tree, which causes `NoFallbackError`s and redirect loops on prefetches of 404 pages. `proxy.ts`
  already sends every non-locale URL to `/{locale}/…`, where the catch-all renders the localized 404.
- To stop a server in a cloud session, run `pkill -f "[n]ext-server"` as its own command. Never use a
  `pkill -f`/`pgrep -f` pattern that appears literally in the same command (for example
  `"next start -p 3400"`): it matches your own shell and kills it (exit 144). Bracket one letter.
- After a rebuild, stop any `next start` left running from before (check `pgrep -fa "[n]ext-server"`
  and `/proc/<pid>/cwd`). Otherwise the tests reuse the stale server and assets fail with 500s.
- `npm start` runs `node server.js` since the Namecheap adapter: that process is named `node server.js`, not
  `next-server`, so `pkill -f "[n]ext-server"` misses it. Find a server by its port and stop it by PID (`ss` is not
  installed in cloud sessions; `lsof -iTCP:<port> -sTCP:LISTEN`, or read `/proc/net/tcp` and `/proc/<pid>/fd`).
- Two servers started on one `.next` share its render cache: an unknown slug's 404 answers MISS on whichever asks first
  and HIT on the other, later STALE, and after that background regeneration its payload's head also holds the robots
  meta. To compare servers (`next start` vs `server.js`), give each its own copy of the build (extract the deployment
  archive twice): then 184 / 184 answers were identical.
- The catch-all 404's page data (`/en/not-a-page?_rsc`) carries a random React key per request (`next start` differs
  from itself): compare it by status, type and length, not bytes.
- Without the `.catch` on `app.prepare()`, a custom server with no build logged "Unhandled Rejection" and exited **0**:
  Next installs its own `unhandledRejection` listener while preparing.
- `.next/required-server-files.json` holds the build folder's absolute path, but `next start` and the custom server do
  not use it: a `.next` built in one folder runs from another (the deployment rehearsal). Pack the deployment archive
  right after `next build`: a running server writes render-cache files into `.next/server/app`.
- **Next.js 16.3.8 image optimizer:** when the first request for an uncached `/_next/image` variant is cut off in its
  first ~0–2 ms, that variant never answers again in that process (the optimizer fetches the local file through a
  mocked request bound to the visitor's socket, and the response cache keeps the unfinished entry). Reproduced the
  same on `next start` (27 / 300) and `server.js` (26 / 300); cached variants are immune (300 / 300); a restart clears
  it. It made two photo-heavy sweeps time out on `/en/about` (Namecheap adapter report, item 12). When a test times
  out waiting for images, probe the page's image URLs with a time limit before suspecting the change under test, and
  restart the server. Next 16 also rejects `w=16` (400): its default `imageSizes` start at 32. A fresh server's first
  full E2E run can hit it (Correction 1: 610 / 612, `laser-welding.webp&w=64` stuck on `/en/about`): restart, run
  `node scripts/warm-images.mjs http://localhost:3400`, then rerun (612 / 612).
- React 19 writes `srcSet` and `imageSrcSet` in the server HTML: match image attributes without regard to case (the
  warm-up first found 108 of the 1,484 sizes). Arabic pages' `<html lang>` is `ar-SA`: accept a region subtag.
- A project's photos are its `media` list, not `/media/projects/*`: two projects use
  `media/services/fabrication-workshop.webp`.
- A running server (Next 16.3.8) writes route-cache files into `.next/server/route-cache/` (`APP_PAGE`, `APP_ROUTE`: 724
  after a full E2E run); nothing else in `.next` changes (`.next/cache` aside). The working checkout's `.next` held 712
  from earlier runs. `package-namecheap.mjs` leaves the route cache out since `79cdff5` (before, a used folder gave
  2,271 files instead of 1,547 and its check passed); still package a fresh clone's build.
- A Node script can import `src/content/*.ts` through Node's type stripping (22.18+), but Node then warns
  `MODULE_TYPELESS_PACKAGE_JSON` (no `"type"` in `package.json`; never add one): `package-namecheap.mjs` filters only
  that warning. GNU tar applies an `--exclude` only to the names after it: exclusions go before the file list.
- A subshell like `(cd dir && node server.js > log 2>&1 &)` leaves a `bash` parent holding the tool's output pipe, so
  the Bash call never returns while the server runs: write `(cd dir && exec node server.js > log 2>&1 &)`.
- A production install (`NODE_ENV=production npm install` or `--omit=dev`) still installs `@playwright/test`
  (`devOptional`: an optional peer of `next`) and, with npm 10, both the glibc and the musl native packages of Next's SWC
  and `sharp` (about 460 MB). `next.config.ts` is compiled at start by that SWC binary, so TypeScript is not needed at
  run time. `sharp` 0.35.5's prebuilt Linux binaries need glibc 2.28 or later.
- Styles inside `@layer components` lose to Tailwind utilities (`.grid`, `.flex`) whatever their
  specificity. Rules that must win, like `html:not(.js) .mc [data-js-only]`, go outside the layers.
- Playwright's `javaScriptEnabled: false` still parses `<noscript>` as text. Check noscript content in
  the server HTML instead.
- Reveal fades also run with reduced motion (opacity only), so content in the bottom band of the
  viewport stays hidden until scrolled into view. Visibility checks must leave that band out.
- Both locales share one root layout and every route file, and `next/font` keys its preloads by route file (its font
  manifest is per page entry), so a `next/font` face is preloaded in both languages or in neither. Stage 1J declared the
  Arabic faces in CSS (`src/fonts/arabic.css`, the same files) and preloads them with React's `preload()` in the root
  layout when the locale is Arabic.
- `html` has `scroll-padding-top` (header + 1rem), so anchor jumps already clear the header. Do not add
  `scroll-mt-*` to sections as well: the two add up (the gallery landed 168px down).
- `.js [data-reveal]` rules are unlayered, so on an element that also lifts on hover (`.card-link`) they
  cancel the hover transform. Put `data-reveal` on a wrapper around the card.
- Chromium does not restyle SVG descendants for selectors like `[data-revealed] [pathLength]` when
  the attribute appears, so line drawings stayed undrawn until the next resize (full-page captures
  resize, which hid the bug until 1D). Draw-on-reveal paths read an inherited `--draw` that the
  revealed element sets (the service drawings in `commerce/services/drawings.tsx`); keep that pattern for new drawings.
- `dir="ltr"` on an element also flips its own logical insets (`end-0` becomes the right edge in
  Arabic). Leave `dir` off decorative numerals; digits render the same either way.
- google.com is blocked in cloud sessions: the map iframe cannot load there. Tests and captures stub
  `https://www.google.com/*` with Playwright routing; check the live map on a normal network.
- The project does not use Prettier (lines run to about 130–140 characters); do not run `npx prettier`.
- `services/engraving-nameplates` (the laser-engraving cover) shows a third-party brand name and part
  and serial numbers. Keep it off new featured spots until RAWASY confirms it may be shown.
- Backgrounding `cd dir && cmd &` in Bash runs the `cd` in the background job; later lines still run in
  the old directory. Use absolute paths for background jobs.
- For a side-by-side build of an older commit, use a `git worktree` with `cp -al node_modules`.
  Turbopack rejects a symlinked `node_modules` that points outside the project.
- Chromium full-page screenshots taller than about 16,000 px come out blank at the bottom (the 390 px
  homepage). Capture those pages viewport by viewport.
- A reveal animation and a hover animation on the same pseudo-element restart each other when the
  `animation` value switches. Give each its own element or pseudo-element.
- `cqw` inside `@keyframes` resolves against the nearest query container, so give the animated
  element's parent `container-type: inline-size`.
- To show a caption above an image but keep it after the image in the reading order, use a flex
  column and `order-first`; moving it in the DOM changes the accessibility tree.
- With `experimental.globalNotFound`, `global-not-found.tsx` sits in every route's module graph, so a `next/font` face
  it declares with a preload is preloaded on every page — even under another root layout such as the theme lab (the
  previous design's six files were, until they got `preload: false`). Its CSS and JS stay on its own page.
- Chromium lays out the content of a closed `<details>` (it can cause sideways overflow); hide it with
  `details:not([open]) > :not(summary) { display: none }`.
- A whole-card link overlay (`.stretch::after`) or hover edge (`::before`) needs a positioned card.
  Without one it attaches to a far ancestor or the page: in the lab it covered the hero and drew an
  orange line across the top (hovering a pseudo-element hovers its element).
- A family name in a plain font stack (e.g. "Noto Sans Arabic") matches a `next/font` @font-face with
  that name and downloads it. Noto Sans Arabic is about 163 KB per weight for the Arabic range.
- For language-specific type rules that must also apply to `lang="ar"` specimens inside an English
  page, write `.x .t-h2:lang(ar)`, not `.x:lang(ar) .t-h2`.
- A custom property that uses another one (`--stage: radial-gradient(… var(--spot-x) …)`) is resolved
  where it is declared, so changing `--spot-x` on a child does nothing. Write the gradient on the
  element that owns the changing variable (and register it with `@property` to transition it).
- A cut-out SVG part filled with an `objectBoundingBox` gradient shows a seam against its plate; use
  `gradientUnits="userSpaceOnUse"` in plate coordinates so the part matches until it moves.
- Playwright's `click()` re-scrolls an element that is still moving (a reveal transition) and may
  align it to the top first; wait for reveals to finish before asserting scroll positions.
- A hydration flag set with `setState` in `useEffect` fails lint (`react-hooks/set-state-in-effect`);
  use `useSyncExternalStore(subscribe, () => true, () => false)`.
- Inactive-state styles of a script-driven widget (e.g. hidden machine panels) must be scoped to its
  script-ready attribute (`[data-js]`), or the no-JS fallback inherits them.
- Container query units (`cqw`, `cqh`) measure the container inside its padding; do not subtract the
  padding again when sizing a child to fit.
- A line hidden with `stroke-dasharray: 1 1; stroke-dashoffset: 1` still paints its round or square
  cap at the path's start. Hide it with a dash that ends short of the path (`1 1.1` and `1.05`).
- WAAPI animations that span a whole run on hold keyframes are sampled every frame (style
  recalculation); give each one a delay and an end delay around its active window instead.
- A new child slot in a shared server component (`{lead}`) changes the React payload of every page
  that uses it, even when empty; render it together with an existing child when it is set.
- Moving JSX attribute literals into shared numeric constants keeps the HTML identical but changes the
  React payload (numbers instead of strings, list keys); compare the visible markup separately.
- `next dev` never fires `load` for a lab page with JavaScript disabled; check no-JS on a build.
- The `pkill -f "[x]…"` bracket trick fails if the unbracketed text appears anywhere else in the same
  command (a restart of that server, for example): kill in one command, restart in the next. To stop
  one of two `next start` servers, kill the `next-server` whose `/proc/<pid>/cwd` is that checkout.
- An element positioned with `transform: translate()` and sized with `scale` moves off its point: the
  `scale` property applies outside `transform`, so it scales the translation. Position with `translate`.
- `getAnimations({ subtree: true })` includes CSS animations and transitions; to check a Web Animations
  run, keep `a.constructor === Animation`. Sheet specimens reuse live classes (`.a2-cursor`), so test
  locators must exclude them (`:not(.a2-cursor-spec)`).
- Tailwind's opacity modifiers (`bg-surface/85`) compute to `oklab(…)` and `color-mix()` to
  `color(srgb …)`: tests that read colours should convert them through a 1 × 1 canvas.
- axe marks text on gradients and photos as "needs review", not as a pass: audit those with a
  worst-case solid override and with rendered-pixel measurements (the pass-2 report explains both).
- axe (and `document.elementsFromPoint`) skip `pointer-events: none` layers, so axe never sees A V2's ambient:
  audit it by painting its worst-case colour on the page itself, and measure rendered pixels (per pixel, with
  the light held behind the text: an average hides a lit dot under a letter).
- `getComputedStyle()` is live: read the values you need before changing the element (a contrast helper that hid
  the text first read "transparent" as the text colour and measured everything against black).
- A per-pixel contrast check must hide what the element draws itself (its icons and `::before` / `::after`
  decorations, e.g. the eyebrow's orange dot), keeping only its own background and what lies behind it.
- An attribute toggled on `<html>` restyles whatever the rightmost compound of the rules keyed on it can match:
  `html[data-scrolling] … .a2-ambient > *` restyled 1,686 of 1,767 elements per toggle (about 14 ms). Name the
  targets (`> :is(.a2-ambient-sweep, .a2-ambient-field)`: 2 elements, 0.5 ms).
- `offsetTop` is relative to the offset parent (A V2's sheets are positioned, so `#clients` reads 0). To jump in
  scripts and tests use `el.scrollIntoView({ behavior: "instant" })`; a smooth scroll through Services also
  starts the signatures, so idle measurements must jump and wait out one-time runs.
- Playwright's attribute polling can miss an attribute that lives ~200 ms (`data-scrolling`); sample it inside
  the page (in the scroll event) instead. Wait for `data-live` on the A V2 hero before relying on LabMotion.
- A finished filling Web Animation that a later filling animation fully overrides on the same element (the plate's
  cut and its reset) is removed by the browser ("replaced"), so replaying it later does nothing: call `persist()`
  on animations a loop reuses. Chromium keeps a finished animation's `startTime`, and setting it plays it again.
- Readouts that change for ~120 ms (the plate's 01–04/07) are too short for Playwright's polling; wait with
  `waitForFunction(…, { polling: "raf" })` or record changes inside the page (MutationObserver in an init script).
- Chromium moves the animation clock on with each new task, so the first style read of a script task re-samples every
  running animation (the hero entrance, the plate): a trace measuring what one change restyles must read styles once
  before its first marker.
- A `<Link>` prefetch of a page under another root layout still runs, is never used (the navigation is a full page
  load) and its RSC payload carries that layout's font preload hints, which React adds to the current page's
  `<head>`. (Why the previous design needed `crossDesignLink()`; the website now uses plain links.)
- Moving a component out of the lab's folder takes its utilities out of `lab.css` (Tailwind scans only the listed
  sources): the lab's stylesheet shrank 2 KB until the moved files were added back with `@source`. Check a moved
  component's CSS bytes against the previous build.
- Flight payloads (`.rsc` files and the inline `self.__next_f` scripts) renumber and re-chunk their rows when any prop
  changes; to prove "only this prop changed", resolve each payload into one tree (inline `$L`/`$` row references,
  name client modules by id and export, keep `$<row>:path` back-references by path) and compare the trees. Parse
  rows as `<hex id>:` up to the newline, except text rows `<id>:T<hex length>,` (byte length) and hint rows with an
  empty id (`:HL[…]`).
- The `pkill -f` self-kill also happens when the pattern appears anywhere in the same command, a heredoc included
  (`pkill -f difflib` in a script that uses difflib killed its own shell).
- A `notFound()` during a dynamic render (the catch-all) is answered 404 with an error shell (`<html id="__next_error__">`,
  the right `<title>` and `robots` meta) and the page is built in the browser, in both designs and before TM-2.1 too:
  without JavaScript a 404 body is empty. The browser tab then shows the layout's default title ("RAWASY") unless
  something restores it (`BootFallback` reapplies the theme and script-only controls and restores the `title`).
- A page-data request (`RSC: 1`) without its `_rsc` cache key is redirected once (307) to the address with it, for every
  page; a test of "no page-data loop" should expect one 307 and then an answer (the catch-all's 404 sends its payload
  with 200, a route's own unknown slug — services, projects — a 404).
- `/api/…`, `/media/…`, `/_next/…` addresses are outside the proxy, so no locale handling: the root layout's `notFound()`
  for the invalid locale answers 404 and the browser shows Next.js's default page ("404: This page could not be
  found."), not `global-not-found.tsx` (the same on the TM-2.5 and TM-2.6 builds).
- Tailwind v4 makes utilities from any word in a scanned source, comments included: "sticky" and "contents" in comments
  of the kit added `.sticky` / `.contents` rules to the MC stylesheet (harmless, but they show up in "additions only"
  CSS checks). Compare CSS rules with declarations as sets: Tailwind's `@layer properties` order is not stable.
- The CSS build keeps only `-webkit-backdrop-filter` when a rule declares it with `backdrop-filter`, so Chromium shows
  the scrolled MC header with no blur (80 % opaque; text scrolled under it stays faintly visible). It is the approved
  TM-1 look, and a blur over the moving ambient would be re-applied every frame (see the A V2 performance rules);
  restoring it would change the frozen homepage, so it waits for the user.
- Changing which pages import a shared client module makes Turbopack re-split the shared chunks of other routes (the
  lab's A V2 JS moved by +114 bytes in TM-2.1 with no source change there). Compare JS by total and contents, not by
  chunk file names.
- A client component imported by a shared server component ships in the bundle of every page that renders the shared
  one, even where it never renders: importing `SamePageLink` in the MC header added 1,084 bytes (with the route table
  it pulls in) to the homepage. Pass a rarely needed client component in as a prop from the route that needs it.
  Compare JS per page by module set and total bytes: Turbopack also moves modules between chunks when the route
  graph changes (the homepage's 180 modules stayed identical while one moved to the neighbouring chunk).
- Lazy images make full-page before/after captures differ by loading progress, not code: set every image to
  `loading="eager"` and await `decode()` before capturing, and let the header settle ~700 ms after each scroll.
- Tailwind turns identifiers into utilities: the form's `isolate()` helper added `.isolate` to the MC stylesheet.
- A grid's implicit `auto` track grows to a `nowrap` child's max-content (a long file name), and the sheet's
  `overflow: clip` hides the result: no sideways scroll, but the remove button was cut off on phones. Give nested grids
  with truncating text `grid-template-columns: minmax(0, 1fr)`. A page-overflow check misses this; compare element
  boxes with the viewport too.
- A no-JS `mailto:` form submission can be observed with Playwright through a CDP session
  (`Page.frameRequestedNavigation`, reason `formSubmissionPost`). With `enctype="text/plain"` the browser's mail-as-body
  step turns "+" into a space (HTML spec), so "+966" arrives as " 966" — the previous design did the same.
- Over a cross-origin iframe the page gets no mouse events, but Chromium still fires `pointerover` on the `<iframe>`
  element in the page (and again on whatever is under the mouse when it comes back).
- Measure JS by chunk list and module set: a lazily loaded chunk can arrive after "network idle" in one run and not
  another.
- Element screenshots taller than the viewport are stitched from several scroll positions, so a sticky header shows
  up mid-image: make the header static for those captures only.
- `next start` writes render-cache files into `.next/server/app` when it serves an unknown slug; compare a copy of the
  clean build (taken right after `next build`), not the live folder.
- A reveal's transform on an anchor target moves it after the jump (the card landed 3 px under the header): no
  `data-reveal` on elements that links land on.
- Removing a word from a JSX class list can remove a Tailwind utility from the MC stylesheet (`lg:items-end` from
  `ClosingCta`), which breaks "additions only": check the CSS rules after any class edit in a shared component.
- `cursor: auto` on every descendant blocks the inherited hand on a button's icon; inside the dialog use
  `cursor: revert-layer` for descendants.
- Forced colours replace fills with the page colour: a switch, swatch or bar drawn only with `background` disappears
  (the colour switch showed no state). Draw it in system colours (`ButtonText`, `Highlight`, `Canvas`) with
  `forced-color-adjust: none`, scoped to the component.
- Two unrelated rules with one class name merge silently: `.in-index` was both the Industries wrapper (a two-column
  grid) and each sector's number, so every number became a grid with a 3 rem gap, and the Arabic display-face rule
  leaked Tajawal into the descriptions. Before a batch ships, list each new class's elements and rules.
- A contrast probe must compare unrounded ratios (4.497 rounded to 4.5 "passed") and measure only the text's content
  box (a pill's rounded corners showed the photo beside it, reading 1:1). A drop shadow can fall across text outside
  its own box: the document thumbnails' shadow dipped the issuer line under AA until the plate clipped it.
- A grid box with one implicit `auto` row lets its image's natural height size the row, so `height: 100%` /
  `min(100%, …)` on the image resolves against that row: the Clients logos showed at their natural size over the
  neighbouring tiles, and tall photos overflowed About's project stages and the Industries preview (clipped). Give a
  single-item media box `grid-template: minmax(0, 1fr) / minmax(0, 1fr)`. Overflow and viewport checks miss this:
  check that every image and text stays inside its own box (`commerce-company.spec.ts` "nothing spills out…").
- With `next/image`, an image whose source is narrower than the chosen srcset candidate (the optimizer never upscales)
  reports a `naturalWidth` below its file size (the `w` descriptor overstates it). Measure display scale against the
  media registry's size, not `naturalWidth`.
- A full-page screenshot resizes the window, which can flip IntersectionObserver-driven state mid-capture (the lab
  header's "past hero" shadow appeared in some captures and not others, on both builds). Recapture, or compare
  viewport captures, before calling such a difference a regression.
- Turbopack merges a layout's global stylesheets into one CSS chunk only up to a size limit (between the 130 KB that
  merged and the 154 KB that did not): when `system.css` grew by 24 KB in TM-2.4, every MC page, the homepage included,
  started loading the MC sheet as two files. Page-specific CSS goes in its own file imported by that page's components
  (`services/services.css`); after any CSS change compare each page's `<link rel="stylesheet">` list with the checkpoint.
- `.a2-read`'s reading zone is a `::before` at `z-index: -1` inside an isolated stacking context, so it paints over the
  element's own border: a rule on a text block in a reading zone (`.sv-note`, `.sv-lead`) is drawn with `::after`.
- An `<img>` sized only by `max-width` / `max-height` with `width` / `height: auto` in a grid cell collapses to 0 × 0
  until it loads and can outgrow its card after: give it `width` / `height: min(100%, <source> px)` (the project
  cards' paired photos).
- A page opened at an address's anchor must jump instantly until it has loaded: Chromium keeps an instant fragment jump
  on its target through layout changes (fonts, images) until the load event, but a smooth first jump keeps its first
  destination, so with `scroll-behavior: smooth` on `html` a font arriving ~300 ms late left landings 64–309 px short,
  under the header, on every MC page until TM-2.5 (`html[data-smooth-scroll]` now). Test landings in a fresh context
  with the fonts held back (route `**/*.woff2`): a warm cache hides the problem.
- A signature replay (`useSignature`, not the intro) adds a fade of the finished work (LaserCut: one; LaserEngrave: one
  per `.sig-engr` layer) and keeps the intro's `keep` animations: a replay holds more animations than the first run.
  To prove "no duplicates", compare replay with replay, not with the intro.
- When the module graph changes, the minifier renames the locals of unchanged modules (same length, same logic): a
  module-by-module JS comparison then shows "changed" code. Compare token streams with identifiers renamed by first
  appearance, property names kept (`jsalpha.js` in the TM-2.4 proofs), and treat inlined modules separately.
- Comment words are utilities too: "container" in a TSX comment added `.container` (six rules) to the MC stylesheet.
  Tailwind's scanner skips `.css` files, so words in stylesheet comments are safe.
- The `pkill -f "[x]…"` self-kill also happens when the unbracketed name appears in a path later in the same command
  (`$S/tm24/matrix24.js` in a heredoc): stop the process in a command of its own.
- Identifiers become utilities as well: a state variable named `filter` added `.filter` to the MC stylesheet (TM-2.5
  renamed it `choice`). Avoid utility names as bare words in MC TSX — `filter`, `transition`, `table`, `static`, `grow`,
  `shrink`, `collapse`, `invisible`, `rounded`, `underline`, `italic`, `container`, `invert`, `resize` — in code and
  comments alike; method calls such as `.filter(` were not picked up.
- Script-only controls carry the attribute `data-js-only` (hidden by `html:not(.js) .mc [data-js-only]` in `system.css`);
  a `js-only` class has no rule in the MC sheet, so it would show without script.
- Playwright retries a pointer action with `element.scrollIntoView({ block })`, which follows `scroll-behavior: smooth`,
  and acts at once: the mouse lands before the glide moves the page, and the element under it changes. That made the
  Industries preview test fail 2 in 20 on the TM-2.4 build (a `focus()` had just glided the list). Let the page come to
  rest (a few frames at the same `scrollY`) before hovering after a `focus()` or any other glide.
- A scroll benchmark with the mouse left over the page loses about 7 fps (hover states restyle as content moves under the
  pointer; the homepage too). Choose with the keyboard, or move the mouse off the page, before measuring.
- A hover or focus state read after a fixed wait can be mid-transition under load (−2.998 px instead of −3 px): poll the
  expected state, or wait for `el.getAnimations().length === 0`.
- When Turbopack merges or splits module factories, an unchanged module can read as "changed" in `jsalpha.js` (module 957
  on the previous design's pages in TM-2.5): read its source in both chunks before calling it a change.
- When a module loses all its client importers but one, Turbopack inlines what that one uses and drops the module from
  the bundle: in TM-2.6 the logo module (9.3 KB, kept in a shared chunk for the old loader) left the homepage's and the
  lab's JS, and the hero plate now carries its two logo paths inline; `switchLocalePath` moved into `SamePageLink` the
  same way. Prove such a change by comparing the non-identifier token streams with the paths written in place.
- The fallback 404 cannot be requested by any address (see "The fallback 404" above): to see it, serve
  `.next/server/app/_not-found.html` at a made-up address with Playwright's `route.fulfill` (its assets load from the
  server).
- The CSS build merges rules with the same declarations into one selector list (the hero's reveal override joined
  `.js [data-reveal][data-shown]`). A Selectors 4 list inside `:not(a, b)` would make an older browser drop the whole
  merged rule, the original included: write `:not(a):not(b)`.
- In forced colours Chromium keeps an inline SVG's own colour (the UA gives `svg` `forced-color-adjust:
  preserve-parent-color`), so a logo coloured by a utility (`text-white`) stayed white on the forced page colour. Give it
  `color: CanvasText` in a forced-colours rule outside the components layer (a layered rule loses to the utility).
- Forced colours drop backgrounds and box shadows: a state drawn only with a tint, a bar, a raised tile or a colour (the
  header's current page, the current language, the pressed theme) disappears. Underline it or give it the selection
  colours (`Highlight` / `HighlightText` with `forced-color-adjust: none`). Playwright emulates the palette from
  `prefers-color-scheme` (`forcedColors: "active"` + `colorScheme`).
- Playwright's route glob `**/_next/static/chunks/**/*.js` does not match a file directly in `chunks/`: route with a regex
  and count the matches, or a "script blocked" test silently runs with its script.
- Without JavaScript, `load` can fire before the first layout (nothing blocks it); the fragment jump happens at that
  layout, and the web fonts it requests arrive after it. Chromium's scroll anchoring then keeps a node above the target
  (the text under the header, inside the scroll padding), so the target moves by the text's change (95–107 px on the
  legal pages at 1440). See the TM-3 report, item 13, before trying to fix it.
- LCP of text that fades in from opacity 0 is recorded when the fade ends (the reveal's start + 0.7 s), not when it starts.
- Capture scripts: lazy images far down the projects gallery do not load just because a script sets `loading = "eager"`;
  walk the page a screen at a time first, and cap every image wait with a timeout (one capture run hung on three images).
- The site's narrowest supported width is 320 CSS px. A phone at 200 % page zoom (390 → 195 CSS px) overflows in the header
  on every build; test 200 % zoom as a desktop window's CSS viewport (1280 × 720 → 640 × 360).
- A page-overflow check misses text that runs past its card without leaving the screen (the homepage's Industries names at
  360 / 390 px): compare each text's line boxes (`Range.getClientRects()`) with its own card, too.
- In phone emulation (`isMobile`) a page wider than the screen is zoomed out to fit, so a before/after capture of a page that
  overflowed differs everywhere; and every section below a part whose height changed shifts by a fraction of a pixel. To
  prove "the rest is unchanged", hide the changed part on both builds and compare the pages screen by screen.
- Chromium's forced-colours emulation leaves `-webkit-text-fill-color` at the author's colour while `color` is forced and
  the text is drawn in the forced colour; axe-core's colour-contrast rule reads the fill colour, so in forced colours it
  reports false "serious" findings (the fallback 404's badges and buttons when the stored theme disagrees, on TM-3 and
  correction 1 alike). Check the computed `color` and the drawn pixels instead.
- Tailwind's arbitrary `max-[27rem]:` variant builds `@media not all and (min-width:27rem)`: at exactly 432 px the rule is
  off (`min-width` matches).
- `scrollWidth` / `clientWidth` are rounded to whole pixels and hide up to about half a pixel of overhang: measure text
  against its box with `Range.getClientRects()` and the box's `getBoundingClientRect()`, allowing 0.1 px for Chromium's
  1/64 px layout rounding (isolated widths show 0.02 px "overhang" on every build).
- The fallback face of a `next/font` family is `local(Arial)` with a size adjustment; where Arial is missing (this Linux
  box) the stack falls through to the system sans (DejaVu Sans, wider). Measure text fits with the web fonts blocked as
  well (`page.route(/\.woff2$/, abort)`), since `display: swap` shows the fallback first.
- Larger text through the browser's own setting (CDP `Page.setFontSizes`) scales rem media queries too; injecting
  `html { font-size }` does not. At phone widths 150–200 % text equals a screen below 320 CSS px, where the header's
  controls already overflow (`div.ms-auto` in the header; pre-existing).
- Run the e2e suite with nothing heavy alongside it (the cloud machine has 4 CPUs; the suite uses 3 workers). In TM-3
  correction 2 a run with image composition and build comparisons alongside, right after a build from an empty `.next`
  (so the image optimizer refilled `.next/cache/images` on demand), failed 13 tests: 12 page timeouts on photo-heavy
  pages (Projects, the company pages' containment sweep, inner pages without JS, the lab's option C) and the Clients race
  below. The same build then passed 421 / 421 twice, once from an empty image cache. `next build` keeps that cache;
  `rm -rf .next` empties it.
- `commerce-company.spec.ts`'s "in forced colours the switch still shows its state" used to read the track colour once,
  right after the dot started moving (its `translate` turns from `none` to `0px` on the transition's first frame), and
  under heavy load read the start colour (`Canvas`) once in TM-3 correction 2. Since the Stage 1E preflight (`86d80a1`,
  test only) it waits until the knob's transitions have ended (`getAnimations({ subtree: true })` sees the `::after`
  slide too) and checks the settled system colours. Read a state after its transition, never on a moving frame.
- `commerce-polish.spec.ts`'s homepage switch test (forced colours) had the same race until Stage 1F: it polled until the
  dot's `translate` changed, then read the track at once, and the Stage 1F full run read the start colour (`rgb(0, 0, 0)`,
  ar forced dark) once. Since `cee1236` (test only) it waits until the knob has no running animation before each read.
- Two more reads raced the page under the full suite's load in Stage 1F (fixed in `cfc17d5`, test only): the 1E spec's
  "choosing a machine" read the console straight after network idle and once saw it before hydration (no active panel,
  no inert panels: the address store's server snapshot is `null`), and the legal contents test jumped to `#information`
  while the click's glide to `#quote-form` was still running, so the glide carried the page on past the jump. Poll any
  state that hydration sets (`expect.poll`), and let a glide land (its target at the scroll padding, or the page at its
  end) before an instant scroll.
- Any programmatic scroll during page load, even `scrollBy` on an inner scroller (the 1E selector on phones), ends
  Chromium's fragment anchoring (the instant jump is no longer kept on its target through layout changes), so a font
  arriving later moves the landing (2.16 px on the Arabic phone `#laser-welding` with fonts +300 ms). Defer such scrolls
  until `html[data-smooth-scroll]` (after load and fonts); watch the attribute with a MutationObserver, not a timer.
- Scroll anchoring picks a node near the top of the screen; with a sub-pixel landing it can pick one inside a sideways
  scroller (the selector's centred thumbnail) and move the page when that scroller's layout changes (−8.58 px under CPU
  load, −24 px reproduced deterministically). `overflow-anchor: none` on the scroller's list keeps the anchor outside.
- Class prefixes are global: `cp-*` belongs to Contact (`cp-down` is its arrow), so Capabilities uses `cm-*` (and `sk-*`
  for its sketch). List each new prefix's rules in `system.css` and the page sheets before using it.
- Comment words became utilities again in 1E: "table" (also inside "route table") added `.table`, "container" added
  `.container`. Reword comments in MC TSX ("rows and columns", "size container" only in `.css` files).
- A client component that imports `@/i18n/routes` (or a server data module that imports it) re-splits shared chunks on
  other routes: `MachineAddressLink` importing it changed `SamePageLink`'s chunk on the service and project pages (+552
  bytes). Derive paths from `usePathname`, and import only types from server data modules in client code.
- In forced colours the author's `outline-color` is overridden, so a selected state drawn as a coloured outline looks
  like focus or vanishes: draw it on `::after` with `forced-color-adjust: none` and `Highlight`, plus a text cue.
- A CSS animation restarts only when `animation-name` changes: give the sketch's animations only to the shown panel
  (each showing replays them). The `animation` shorthand resets `animation-play-state`, so carry the play state inside
  the shorthand through a variable (`--cm-play`), set to `running` by `[data-live]`.
- `:is()` cannot hold pseudo-elements (`:is(.a::before, .b)` drops the rule): write separate selectors.
- Transitions that may run before hydration (the `:target` panel handing over to `[data-active]`) showed two panels at
  once: key them on the hydrated state (`[data-ready]`). A later reduced-motion override can lose to a more specific
  rule: put transitions inside `@media (prefers-reduced-motion: no-preference)` instead.
- For contrast probes, hide the sticky header with `visibility: hidden`, not `position: absolute` (that moved the page and
  measured the breadcrumbs under the header: false failures).
- A cloud session stops a background command at its own time limit (30 min unless a longer `timeout` is given): a
  `next start` launched that way died in the middle of a full e2e run (Stage 1E: 66 tests failed with
  `ERR_CONNECTION_REFUSED`). Give the server the longest limit (2 h) or let Playwright start it, and check that every
  failure is a real assertion before reading a run.
- A long-running `next start` can get one image-optimizer variant stuck: in Stage 1E,
  `/_next/image?url=/media/services/scaffolding-2.webp&w=828&q=75` never answered on a server that had served a full e2e
  run (curl: no reply in 15 s), so the theme lab's option C sweep timed out at 834 px on every try. A fresh server on
  the same build and cache answered in 0.16 s, and the test passed. Probably the same cause as the lab C timeout in TM-3
  correction 2. When a photo-heavy page times out on `networkidle`, list the requests still open; if one image hangs,
  restart the server (or let Playwright start its own) before reading the run.
- `DOMDebugger.getEventListeners` (DevTools protocol) also reports Playwright's own window listeners (its injected
  script has no URL; around each click it adds hit-target listeners — click, mousedown, pointerdown… — and under load
  a set can still be there when read). Count only listeners whose script has a URL (the site's chunks).
- A worktree build after `rm -rf .next` failed in Stage 1F with `next/font/google queries have exactly one entry`
  (Module not found …/font/google/font) on the lab's Google faces; copying the main checkout's `.next/cache` into the
  worktree's `.next/cache` before `next build` fixed it. Keep the cache when rebuilding a checkpoint.
- A flex item with `width: 100%` inside a `fit-content` flex container (the project gallery) wrapped onto extra rows: the
  container sizes from the items' contributions, then each item claims the full width. Size a photo by its own width
  attribute (`max-width: 100%`, `height: auto`) and let its frame fit it; never stretch the frame.
- React 19 adds `<link rel="preload" as="image">` (with the srcset) to `<head>` for an image with `fetchPriority="high"`.
  A "no image on this page" check must allow it only on pages that show the photo.
- A request filter on `/media/` also matches the fonts under `/_next/static/media/`: test the URL's pathname start
  (`/media/`, `/_next/image`).
- Contrast probes: the header must be hidden with `visibility: hidden` (also the overview's pinned `.pj-bar`), never made
  `position: absolute` (Stage 1F re-hit this through the 1E script: the breadcrumbs slid under the header and read
  1.2–2.0:1). Also turn transitions off in the "text hidden" style: links that fade their colour (`.ip-crumbs a`) are
  still half drawn 120 ms later.
- Pixel captures that pause every animation at 0: a transition still running (the header's shadow after the scroll back
  to the top) freezes at its start and differs by timing. Wait until no `CSSTransition` runs, then pause.
- A keyboard focus that the page scrolls to glides there (`scroll-behavior: smooth` once loaded) and a revealed part fades
  in on the way: measure a focused element's position after it is in view (poll), not on the next frame.
- DevTools network events report `data:` URIs too: each `next/image` blur placeholder and the ambient's light sweep arrive
  as type `Image` with 0 bytes (the 3-photo clock tower page: 7 "images" = 3 photos + 3 placeholders + the sweep). Count
  photo downloads by URL (`/_next/image`, `/media/`), not by resource type.
- Never run two Playwright runs at once in this project: each run empties `test-results` first, so the second wipes the
  first's traces mid-run (Stage 1I: two services tests failed with `ENOENT` on their trace files; not a product issue).
- A pseudo-element inside `:is()` is invalid and silently dropped (the rest of the list stays): the reduced-motion rule
  `.mc :is(…, .in-row::before, …)` never reached the Industries line until Stage 1I gave it its own selector.
- A media query read once (`matchMedia(…).matches` in an effect) misses a change while the page is open (reduced motion or
  forced colours turned on): use `useMedia(query, serverAnswer)` (`components/commerce/useMedia.ts`,
  `useSyncExternalStore`), with the calm answer before hydration (`true` for reduced motion / forced colours, `false` for
  the fine pointer), so nothing starts until the real answer is known.
- The pointer listens only after hydration: a mouse already over an element then gets no `pointerover`, so `Cursor.tsx`
  reads what is under the pointer on its first move (without it, `data-cursor-on` hid the system cursor with the laser
  pointer undrawn). In tests, move the mouse after the page has hydrated (e.g. once the hero loop runs).
- Reduced motion in Playwright: `test.use({ contextOptions: { reducedMotion: "reduce" } })` (`reducedMotion` is not a
  `test.use` option) or `page.emulateMedia({ reducedMotion })` to switch it while the page is open.
- `locator.focus()` matches `:focus-visible` only after a key press in the page (`page.keyboard.press("Shift")` first);
  otherwise Chromium treats it as a mouse-like focus and hover-equals-focus checks compare nothing.
- Before a pointer action, wait until the target and its revealing section stand still (`still()` in
  `commerce-motion.spec.ts`): Playwright retries a moving target with its own `scrollIntoView`, which glides (smooth
  scrolling after load) after the mouse has landed, so the element leaves the mouse and loses its hover. Count only
  running animations: a finished entrance that fills forwards (`a2-rise`) stays in `getAnimations()`.
- `element.getAnimations()` leaves out the element's `::before` / `::after` animations; use `{ subtree: true }` (the effect's
  `target` is then the element and `pseudoElement` names the pseudo-element).
- A test that counts "nothing running" at a fixed time after load must leave out decorations with their own clocks that
  wait for the script (`[data-live]` gates start at hydration, not at the first paint): the Capabilities fleet plate's
  scan since Stage 1I.
- A cloud session's container can restart in the middle of a long run (twice in Stage 1I): servers and running scripts are
  killed, the disk survives. Commit finished work before long QA, and write long QA scripts to resume from a JSONL of
  finished states (the Stage 1I `loads.js`, `matrix.js`, `axe.js`).
- A same-document view transition with the root captured cross-fades two full-screen pictures every frame: in software
  compositing that costs more than the moving elements themselves. Set `view-transition-name: none` on the root for
  transitions that only move named elements.
- Playwright can fail a test while writing its trace zip ("file data stream has unexpected number of bytes", a truncated
  zip) on a long test with its own contexts under load; the assertions did not fail. Re-run the test alone before
  reading it as a product failure.
- Read a view transition's end state on its own `finished`, never after a fixed time: the projects filter's 450 ms
  transition takes 711–799 ms from click to `finished` in headless Chromium (its captures in software compositing), and
  a read 900 ms after the click failed under the full suite's load (Stage 1I; 2 of 10 at 4× CPU throttling, 10 of 10 at
  6×). Wrap `document.startViewTransition` to keep the transition, await its `finished`, then one task, so the page's own
  `.finally` has cleared its mark (`528f53a`).
- To check a transition mid-way, hold it instead of sampling it on a timer: snapshot `document.getAnimations()`, make the
  change in the same task, wait for React's commit (a few microtasks, then `setTimeout(0)`), read styles once, pause every
  animation and set each new one's `currentTime = T` (a CSS transition's delay counts in T). Let go with `cancel()` on
  what the change started and `play()` only on what was running before: Chromium keeps a CSS animation the API has
  touched after its rule stops applying, and `play()` on a finished one replays it (a stale scan line drew over the
  sketch caption at 1.6:1 in a correction-1 probe — a test artefact, identical on both builds).
- The Capabilities selector on phones scrolls sideways with `scrollBy({ behavior: "smooth" })`, which no hold pauses: wait
  until its `scrollLeft` stands still for a few frames before reading glyph boxes or pixels (reading on the moving rail
  put text boxes over the dark thumbnails: ~1.0:1, not a page defect).
- axe-core's colour-contrast rule leaves text over stacked or translucent layers as "needs review" (94–99 nodes on
  Capabilities, the header over the ambient included), and it flagged one node where 268 texts were below AA in the same
  held frame. Pair it with a per-pixel check (text hidden, the frame captured, each text's colour through its opacity
  set against every pixel under its glyphs).
- With motion allowed, pixel captures differ between builds and between runs of one build wherever a decoration keeps
  its own clock (the ambient's stepped drift and breathing, the fleet plate's and the console's scans, a floor line
  mid-way). For "resting pixels identical" compare with reduced motion, or hide those layers on both builds and finish
  every finite animation, repeating until nothing runs for a few frames (`rest2.js` in the correction-1 proofs).
- The certificate dialog on a 390 px phone (EN, dark, reduced motion) is drawn one of two ways from run to run: open,
  10,320 pixels around the first preview's lower edge and its label (at most 23 levels apart); just closed, 127 pixels of
  the card under it (at most 2). The Stage 1I build differs from itself in exactly the same pixels, with identical layout,
  image candidates and image bytes. Recapture (or compare a build with itself) before calling it a change.
- Chromium does not restart a CSS animation that the Web Animations API has cancelled (or paused and moved) when its rule
  applies again: a `details` menu closed and reopened in the same document played no `a2-pop` the second time, so a probe
  read every later frame of the dropdown as already open. Hold such an animation once per document (reload between holds).
- Per-pixel text checks must cut each glyph box to every ancestor that clips its overflow: "Call" and "WhatsApp" scrolled
  out of the phone sheet's list were measured against its quote button (2.35:1) though not drawn.
- axe's `target-size` reports "partiallyObscured" for links partly under the sticky header at a given scroll position (the
  homepage capability strip on phones, every frame of those views): a scroll-position finding, not motion. Choose scroll
  positions in tests accordingly; never exclude the rule.
- A transition of both a text's colour and its fill, when the two swap (dark on light → light on dark), passes through a
  blend of the two: the machine selector's power badge read 1.33:1 at 80 ms of 320, the Projects chip 1.65:1 at 25 % of
  180 ms. Swap such pairs at once; colour changes that keep the text dark on light (or light on dark) are fine.
- A `0s` transition with a delay (`opacity 0s` + `transition-delay: var(--d)`) holds the start value through the delay,
  then jumps: how a reveal waits for its turn unseen and then shows whole.
- Grid items take `z-index` without being positioned (and it makes each one a stacking context): the showcase's panels.
- `getComputedStyle(el).textDecorationLine` reads `none` on a descendant of an underlined link (decorations propagate,
  they are not inherited): check the decorating element or the pixels.
- Chromium did not count the homepage entrance's items in the layout-shift score while they faded in from opacity 0, so
  removing that fade raised the Arabic homepage's CLS (0.0390 → 0.0459, Stage 1I correction 2) without any new movement:
  the late Arabic font swap moves the same boxes, now drawn. Record the shift's `sources` (the `layout-shift` entries)
  before calling a CLS change a regression.
- `npm audit` can turn red between stages with no change here (new advisories): correction 2 found two production ones
  on an unchanged lockfile. `npm audit fix` without `--force` patched them in the lockfile only; prove such a patch serves
  nothing new — compare the build with the previous one and fetch every `/_next/image` URL the pages reference from the
  old and the new server, both with emptied image caches (`.next/cache/images`): all 1,484 were byte-identical.
- A capture taken after transitions have run keeps what Chromium's incremental repaint drew: rounded corners can differ by
  1–3 levels from the same state drawn afresh (correction 2: the chosen machine's card and power badge after the
  baseline's badge colour transition). When two builds run different transitions into the same resting state, compare
  each build with itself and both after a full repaint: scroll to the far end of the page and back (`REPAINT=scroll` in
  the correction 2 `rest.js`); making the window 1 px wider and back also repaints but re-picks some images' srcset
  candidates (the machine thumbnails drew smaller on both builds).
- A colour transition that swaps a text (or an icon) with its own fill passes through about 1:1 where its eased progress
  is 50 %: with `ease` that is 29 % of the time (53 ms of 180), not a quarter point. Find the worst frame by stepping a held
  change through every millisecond with computed styles (correction 3's `sweep.js`), and hold the tests there too.
- axe's colour-contrast rule missed the filter toggle at 1.001:1 in the dark theme (its label and fill practically one
  colour; it flagged the same frames at 1.026:1 in light) and never measures an aria-hidden icon. Measure text per pixel,
  and measure graphical indicators (3:1) yourself.
- To hold a change that runs through `document.startViewTransition` (the projects filter), wrap the method for that one
  call (restore it with `delete document.startViewTransition`) and await the transition's `ready`: the new state commits a
  frame later, and then the toggles' transitions and the re-flow can be held at one T.
- To hold a hover change, arm a capture-phase `pointerover` / `pointerout` listener in the page and take the hold in that
  event's task, then move the mouse: a hold taken in a later `evaluate` can miss a 180 ms transition under load (a finished
  transition leaves `getAnimations()`).
- In forced colours an element with `forced-color-adjust: none` keeps the author's `outline-color` too: the filter
  toggles' focus ring stays `--focus`, 2.02:1 against the bar with a light forced palette and the site's dark theme
  (pre-existing, reported in correction 3, not changed).
- Playwright's `test.use()` takes no `forcedColors` option in this version: use `contextOptions: { forcedColors: "active" }`
  or `page.emulateMedia({ forcedColors: "active" })`.
- A framework or other dependency version change that the brief does not authorize is the user's decision even when an
  audit requirement seems to call for it: in correction 3 the session's permission check refused to run the toolchain
  after a trial `next` bump. Prepare the change, measure it (lockfile diff, audit), revert it, and report it for the user.
- Chromium's keyboard focus scroll leaves a sideways scroller where it is while at least 32 px of the focused item are
  visible in it (`kMinIntersectForReveal`), so Tab could stop on a card mostly off screen with its name hidden (Stage 1J;
  fixed for every row by the `focusin` listener in `Motion.tsx`). Focus events fire before the browser's own focus
  scroll, and `:focus-visible` already matches in `focusin` for keyboard focus (not for a tap or click).
- A focus-visibility probe must ask what is drawn on top (`elementFromPoint` over a grid inside the ring's box), not
  intersect boxes: the skip link sits inside the header's box but is drawn above it. A whole-card link (`.stretch`,
  static, with an `::after` over its card) is measured as its card, but a positioned `.btn` with a decorative `::after`
  is measured as itself; and "settled" needs the page still for 8 frames and 200 ms (3 frames caught a glide paused
  under load). Cards taller than the window (200 % zoom: 287 px below the header) always leave part of their ring off
  screen; WCAG 2.4.11 fails only when a focused item is entirely hidden.
- Text checks (overflow, words past their box) must skip visually hidden text: a 1 px box with `clip-path: inset(50%)`
  (`.cp-row-verb` on narrow Contact rows, `.sr-only`) still reports line boxes far outside it.
- A 404 page logs "Failed to load resource: the server responded with a status of 404" in the console for its own
  document: that is the intended status, not a failing asset.
- `npm audit` (with dev dependencies) lists 5 high entries of one lint-only chain (`braces` ← `micromatch` ←
  `fast-glob` ← `@next/eslint-plugin-next` ← `eslint-config-next`); the only offered fix is `--force` to
  `eslint-config-next@14.2.35`, a breaking downgrade. Never run it; `npm audit --omit=dev` is the served app (0).
- `engines` in `package.json` needs no lockfile change for `npm ci`; `npm install --package-lock-only` would write the
  root `engines` entry and also unrelated `inBundle` entries of the optional wasm Tailwind package (drift that predates
  1J), so leave the lockfile to the next real dependency change.
- The cross-document `@view-transition { navigation: auto }` (removed in Stage 1J) drew both pages' words half-strength
  over each other for ~250 ms on every navigation (EN ⇄ AR included); the theme switch's default root cross-fade took
  every word to about 1:1 halfway. No partial fade of a page keeps its text at AA: change themes and pages at once.
- The no-JavaScript 404 document is Next's error shell, hard-coded as `<html id="__next_error__">` without `lang`
  (`app-render.js`): axe reports `html-has-lang` (serious) and an empty body there only. It is part of the documented
  no-JS 404 limitation; with JavaScript the localized 404 renders fully and passes.
- axe cannot run in a page with JavaScript disabled (it needs timers: `page.evaluate` with a timer dies with "execution
  context was destroyed"). Audit the no-JS state by serving the page's own server HTML with its `<script>` tags removed
  (`page.route` at its real address) in a normal tab: the same DOM, no `js` class.
- Image scale checks must use what the browser draws: with `object-fit: cover` the photo is scaled by the larger of
  width / source width and height / source height (a landscape photo in a portrait card is enlarged by its height),
  not the box width alone.
- Inline links that wrap onto several lines need 24 px between their centres (WCAG 2.5.8) unless they sit in a
  sentence: 17 px links in a flex list with a 0.1rem row gap failed axe's `target-size` (`.pd-inline`, Stage 1J).

- **Next.js 16.3.8 cache invalidation is per process** (A1 research, installed source): `revalidateTag` / `revalidatePath`
  only update a module-level map in the process that receives them (`file-system-cache.js`, `tags-manifest.external.js`);
  no file is written, other processes keep serving their copies, and a restarted process forgets. `revalidateTag` takes
  a second argument in Next 16 (`{ expire: 0 }` = expire now, `'max'` = stale-while-revalidate); `updateTag` works only in
  Server Actions; neither works outside a request (a cron script cannot call them).
- Next 16.3.8 reads `public/` once at start-up in production: files added later are not served until a restart (never
  store uploads there).
- When `src/proxy.ts` matches a non-GET request it buffers the body up to `proxyClientMaxBodySize` (10 MB default) and
  silently truncates the rest; Server Actions accept 1 MB by default and `request.formData()` buffers the whole body
  (+120 MB of buffers for a 40 MB upload, measured). Upload routes stay outside the proxy matcher and stream.
- `.next` carries secrets: the Server Actions closure key (`server-reference-manifest.json`, reused 14 days via
  `.next/cache/.rscinfo`) and the draft-mode `previewModeId` (`prerender-manifest.json`, reused 14 days via
  `.next/cache/.previewinfo`; it also authorizes on-demand revalidation). Treat the deployment archive as secret.
- Inside the app, `request.url`'s host is the server's own `0.0.0.0:PORT`: build absolute URLs from
  `NEXT_PUBLIC_SITE_URL`. Behind Passenger or LiteSpeed the socket address is always `127.0.0.1`; the client IP is the
  right-most trusted `X-Forwarded-For` entry.
- A child route's `generateStaticParams` returning `[]` inherits its parent's params: the root layout lists both locales,
  so every page is prerendered at build unless the root layout returns `[]` too.
- Drizzle on MariaDB (A1, published 0.45.4 source): the relational API (`db.query` with `with:`) emits
  `LEFT JOIN LATERAL`, which MariaDB lacks (use the core builder); `drizzle-kit push` / `pull` crash on MariaDB's CHECK
  constraints; the runtime migrator skips out-of-order files, is not atomic (DDL commits implicitly) and takes no lock;
  Drizzle 0.45 cannot declare charsets/collations. mysql2's `charset` option is a one-byte collation id (MariaDB's
  `uca1400` collations cannot be requested) and it lacks MariaDB's ed25519/PARSEC auth plugins; MariaDB's `JSON` is
  `LONGTEXT` + `JSON_VALID` and is parsed only with MariaDB ≥ 10.5 and mysql2 ≥ 3.23. MariaDB 11.4's server default
  charset is still `latin1`.
- Namecheap's website and documentation are blocked by the cloud session's egress proxy (403). Official platform facts are
  those the user's A1 Correction 1 brief cites (A1-ARCHITECTURE §7.1); a web search's extracts can confirm a page's wording;
  anything about the RAWASY account is verified on the account, never inferred from a platform page.
- Next 16.3.8's file-system cache dates an entry when it is stored (`lastModified: Date.now()` in `set`), after the render
  read its data, so a clock comparison misses an invalidation committed during the render; the incremental cache (and a
  custom `cacheHandler`) is created per request (`getIncrementalCache` in `next-server.js`). A1 orders entries and
  invalidations by commit generation instead (A1-PUBLISHING-VERSIONS §8.2).
- Adding `/admin` (a static sibling of the dynamic `[locale]` segment) changes Next's router tree in every public page's
  HTML and page data: `["locale","ar","d",[]]` became `["locale","ar","d",["admin"]]`, and `_tree.segment.rsc` has
  `"siblings":["admin"]` (the retired theme lab did the same). Normalise exactly that entry in freeze proofs.
- Next's route announcer (`next-route-announcer`, appended after hydration) is styled through `style.cssText` (allowed
  under a nonce CSP) and holds an empty `role="alert"` live region in its shadow root. Playwright's CSS and role
  locators pierce shadow roots: `locator("[style]")` counts it twice and `getByRole("alert")` matches it — scope admin
  test lookups to `main`, and check style attributes in the served HTML and in `document.querySelectorAll`.
- The admin's nonce CSP refuses `page.addStyleTag` (no `'unsafe-inline'`): probes change styles through the CSS object
  model (`el.style.x = …`).
- An absolutely positioned visually-hidden span (`.adm-sr-only`) inside a scroll box whose containing block lies outside
  it escapes the box's clipping and widens the page (the roles matrix: 595 px at 320): give scroll boxes
  `position: relative`.
- A Server Action that redirects races a `page.goto` started right after its submit: wait for the redirect's URL first
  (`verify()` in `e2e-admin/helpers.ts`).
- A full sign-in counts as the step-up confirmation for 10 minutes, so a test of the gate ages
  `sessions.reauthenticated_at` in its own test database (`ageAuthentication`).
- Playwright's string `hasText` / `hasNotText` filters are case-insensitive substring matches over all text, hidden
  `<dialog>` content included ("Sign out this session?" matched "This session"): filter on a specific element.
- To prove a Server Action refuses replays, capture its request with `page.route` and abort it, replay each variant from
  a fresh `request.newContext()` (no shared cookie jar), and include the unmodified replay as the positive control.
- Drizzle's error messages hold the SQL and its parameters: log and show only the driver's code (`dbErrorInfo`,
  `describeDbError` in `src/server/db/pool.ts`). mysql2's promise pool emits new connections on `pool.pool` (the core
  pool); Drizzle's pool transaction leaks a connection when `BEGIN` fails (use `inTransaction`). MariaDB `GET_LOCK` names
  are server-wide: include the database name.
- Next sets `NEXT_PHASE=phase-production-build` before it prerenders: `assertNotBuildPhase()` makes any database use
  during `next build` fail loudly.
- A CSP with `default-src 'none'` / `sandbox` on every `/api/**` address (A1 §4's literal wording) also stops Next.js's
  client-built 404 at unknown `/api/…` addresses: scripts, styles and fonts are refused and the tab keeps the server's
  "Page not found" instead of "404: This page could not be found.", which `commerce-inner.spec.ts` pins. Static API
  headers stay on `/api/admin/**` and `/api/internal/**` (`next.config.ts`).
- The frozen homepage showcase (`MachineShowcase.tsx`) can lose a pick clicked while the page is still hydrating (the
  pick takes focus, the stage stays on the first machine). Its 12 "homepage showcase's link" tests in
  `commerce-capabilities.spec.ts` passed 120 / 120 at 3 workers and failed 1 / 120 at 8 workers on the A2 build and on
  the baseline alike, and one full A2 run ended 611 / 612 on it. Compare a failure there with the baseline before
  reading it as a regression; a fix (a test-only hydration wait, or the component) is the Owner's decision.
- On phones the homepage grows after its images load (11,980 → 12,063 px in English, 11,928 → 12,030 px in Arabic, on
  every build): a page-height comparison must walk the page and wait for every image, or it compares loading moments.
- The Bash safety check refuses `rm -rf "$VAR/…"`: use literal absolute paths (or `${VAR:?}`).
- Next 16 forwards a Server Action posted to any page whose worker lacks it to a worker that has it (an internal fetch
  through the proxy, `redirect: "manual"`: `selectWorkerForForwarding` in `manifests-singleton.js`): gate the actions
  themselves, not only the proxy and the layout (A2 Correction 1 does both).
- A forged Server Action request needs React's reply encoding as this React version's client writes it: the FormData
  argument's fields as `_1_<name>` (prefix `_` + reference id + `_`), **before** part `0` = `[{"status":"idle"},"$K1"]`
  (the form state, then the reference): the server resolves `$K1` when part `0` arrives (busboy streaming), from the
  fields received so far. A Playwright `multipart` object sends the integer key "0" first: pass a `FormData` instead.
  The old `1_<name>` form (A2's `gate.spec.ts`, left unchanged) reaches the action with an empty FormData, so a "no
  database connection" check can pass for the wrong reason; keep a positive control that reaches the database.
- `notFound()` thrown by a root layout (the admin's, gate off, proxy bypassed) answers 404 with Next's error shell
  (`<html id="__next_error__">`), the layout's metadata title and the same segment's `not-found.tsx` in the payload.
- Playwright cannot set a `__Host-` Secure cookie for `http://localhost` with `context.addCookies` ("Invalid cookie
  fields"); browser tests receive the new cookie through the app's own responses (a rotation in the page).
- The admin browser suite signs in more than 30 times in 15 minutes from one address: its `beforeEach` empties
  `rate_limits`, or the per-address limit fails later tests.
- `pgrep -f "[n]ode server.js"` misses `node /abs/path/server.js` (spawned by tests): match on the path or the port.
- InnoDB REPEATABLE READ (MariaDB default here) makes its read view at the first non-locking read: reads after a
  `SELECT … FOR UPDATE` that waited see what committed before the lock was granted (the re-checks under a row lock rely on
  it; a transaction that reads first and locks later would not).
- Two users changing each other at once deadlock unless both user rows are locked in one order first; `inTransaction`'s
  single deadlock retry can deadlock again (one Owner-race round of five did before `lockForChange`).
- A limiter that deletes its rows to "reset" races a concurrent `INSERT IGNORE` + conditional-UPDATE claim (the claim finds
  no row and refuses): free the rows instead (`clearCredentialChecks`).
- `toLowerCase()` after NFKC can produce a sequence NFKC composes ("J" + U+030C → "ǰ", "H" + U+0331 → "ẖ"): normalise
  again after lower-casing, or two spellings of one address get two keys.
- A multi-row `INSERT IGNORE` takes its rows' locks in VALUES order, while an `UPDATE … WHERE key IN (…)` takes them in
  index order: with the rows in a different order the two deadlock (the credential-check slots did, 21 times in 600
  probe rounds). Insert multi-row sets sorted by the key (`Buffer.compare` for `binary` keys).
- A token or link issued by one user and honoured later must be checked against what its issuer may grant *now* and
  against the account *as it is now* (the invitation link outlived a role raise of the invited account until the third
  review). When adding a new link or token type, decide who may issue it and re-check that at use, under the row lock.
- A probe script in the session scratchpad that imports `drizzle-orm` needs a `node_modules` next to it (a symlink to the
  repository's) — bare imports resolve from the script's folder, not the working directory.
- A Proxy over mysql2 objects (a test that pauses a statement) must call getters with the real object as receiver
  (`Reflect.get(target, prop, target)`; with the proxy a handshake went `ER_NET_PACKETS_OUT_OF_ORDER`), and must match its
  own overrides with `Object.hasOwn`: `prop in extra` also matched `constructor`, Drizzle's `isConfig` then took the
  wrapped connection for a config object and opened a pool from it ("Ignoring invalid configuration option passed to
  Connection: _events …", then a hang). A test waiting for a paused statement must fail, not hang, when the work ends
  without reaching it (`untilPaused` in `review-races.test.ts`).
- After a container restart Docker is not running: `nohup dockerd > <log> 2>&1 &`, then `docker start rawasy-mariadb`;
  drop the `rawasy_t_*` databases interrupted runs left behind.
- `node --test --test-name-pattern` runs every test of a `describe` whose name matches the pattern.
- Uncontrolled inputs (`defaultChecked`, `defaultValue`) keep their state across `router.refresh()` (React's mount and
  hydration set `checked` / `value`, so a later `defaultChecked` no longer moves them), while controlled hidden inputs
  take the new props: a form that sends both mixed an older page's role boxes with a newer fingerprint (sixth review).
  Key the uncontrolled part on the state it was rendered for (`<Fragment key={`${version}:${rolesVersion}`}>` in
  `UserRolesForm`).
- A `<button>` centres wrapped lines by the browser's own style (`text-align: center`); a link styled as a button does
  not, so where `.adm-btn` labels may wrap give them `text-align: center` too (the entry cards' "I saved them — continue").
- A modal `<dialog>` (`showModal()`) stays open across `router.refresh()`, and React updates the controlled inputs inside it
  from the new props: freeze what a confirmation sends when it opens (`ConfirmAction`). A Server Action that sets or deletes
  a cookie also re-renders the current page in the same round trip (Next 16 docs, `cookies`), like a refresh.
- To hold one Server Action in a browser test (to overlap it with another step), `page.route` the page's path, keep the
  first POST until released, then `route.continue()`; other requests `route.fallback()`.
- The browser does the same on Back to a page it loads again (no-store) and on session restore: Chromium puts the saved
  control state back into the form as the server wrote it, React keeps it while hydrating (`node.checked = node.checked`),
  and hidden inputs take the server's value (seventh review: a role taken away came back). `autoComplete="off"` on the
  `<form>` stops the save and the restore. Chromium restores only into a form that matches the one it saved: a page
  reached by an in-app navigation (a form React built in the browser) was not restored, one opened by a full load was.
  Playwright launches Chromium with `--disable-back-forward-cache`, so `goBack()` always loads the page again.
- Under the full public suite's load, `commerce-transitions.spec.ts`'s gallery test can fail with `TimeoutError:
  Transition was aborted because of timeout in DOM update`: Chromium abandons a view transition whose update does not
  finish in time, before any assertion runs. A2 Correction 1's final run hit it once (611 / 612); the test then passed
  20 / 20 on the final build and 20 / 20 on the baseline, 3 at a time. Compare with the baseline and report it; never
  hide it behind a retry.
- Drizzle's raw `db.execute(sql…)` on mysql2 returns `DATETIME` columns as strings (`"2026-10-15 18:52:29.833"`), while
  its mapped selects return `Date`s: parse raw rows with `instantOf()` (`src/server/cms/store.ts`) before formatting, or
  React throws "Invalid time value" (#441) on the page.
- MariaDB refuses `ascii_bin_column LIKE '%عربي%'` (illegal mix of collations): compare the slug only for ASCII queries.
- InnoDB answers a plain read from the transaction's snapshot even after a later `FOR UPDATE` waited: a check that
  decides on another row (a relation target, the order's last position) must use a locking read (`LOCK IN SHARE MODE` /
  `FOR UPDATE`), or a change committed meanwhile is missed (A3 review, findings 3 and 4). Lock only what the change
  adds, never rows the other side locks first, or a cycle deadlocks (a project save locks its row then the category's;
  an archive must not lock project rows).
- A literal no-break space inside a regex class can be lost by an editor and look identical: write non-ASCII characters
  in source regexes as `\u` escapes (the certificate digit guard lost one in A3).
- A test that races two transactions is deterministic when the other side is a held row lock on its own connection: start
  the change, check it is still pending (waiting on the lock), then change and commit the held row
  (`tests/integration/cms-review.test.ts`, `holding()` / `stillWaiting()`).
- A full-page screenshot (`fullPage: true`) draws `position: sticky` bars where the window is, not where they sit in the
  page: the admin's top bar over the title and the editor's save bar (`bottom: 0`) over the first fields. Evidence captures
  scroll to the top and set those bars `position: static` through the CSSOM (the nonce CSP refuses style tags), then put
  them back.
- Inline JSX siblings (`<a>`, `<span>`, `<span>`) get no space between them: when a later rule turns their grid or flex
  parent into `display: block` (the stacked table on phones), they run together on one line. Page-overflow checks miss
  it; compare the children's line boxes (`titleCellsRunTogether` in `e2e-admin/cms.spec.ts`).
- A second HTTP freeze run on the same build copies differs from the first on unknown-slug 404s: the copies keep the
  first run's runtime route cache (`.next/server/route-cache`). Empty it in every served copy (or use fresh copies) before
  each comparison, as `start_base` does for the baseline.
- InnoDB's foreign-key check share-locks the parent row of every child row inserted. `replaceRelation` deletes and
  re-inserts every row of a relation, so a save locks its targets' root rows late, after its own rows: a project save
  (its root FOR UPDATE) rewriting `project_services` and a service save (its root FOR UPDATE) rewriting
  `service_featured_projects` with that project each wait for the other's root and deadlock whenever they overlap (A3
  Correction 1's probe: 100 / 100 rounds, each settled by `inTransaction`'s one retry, as on the A3 code). A diff-based
  write (update kept rows' positions, insert and delete only the changes) removed it in a scratch prototype; not adopted
  (scope), offered to the Owner. Two saves of related items can deadlock; never make an invariant depend on the retry.
- A locking read (`LOCK IN SHARE MODE` / `FOR UPDATE`) of a row that does not exist takes a gap lock at REPEATABLE READ:
  other transactions' inserts into that gap wait until it commits.
- A race between two saves is deterministic when a third connection holds (FOR UPDATE) a row the first save writes only
  after its checks — its translation row: the first stops there with its other locks taken, the second is shown to wait
  for it, then the held row is released (`cms-featured-invariant.test.ts`). A pausing proxy over mysql2 is the
  alternative when no such row exists (`review-races.test.ts`).
- `server.js` (and `next start`) compiles `next.config.ts` from the folder it runs in at every start: a server on an old
  `.next` still takes the current `next.config.ts`. A negative control of a config change must put the old file back
  (A4 M1: with `fc98e21`'s config the optimizer test got 200, with the new one 400).
- Next 16.3.8's image optimizer: without `images.localPatterns` it takes any local address (`[{ pathname: '**', search:
  '' }]`); it caches an optimized image for max(`minimumCacheTTL` 4 h, the source's max-age); it fetches a local source
  through a mocked request that carries no visitor header (no cookie), so authenticated routes never reach it. It always
  adds `/_next/static/media/**` to a list. Unlisted addresses answer 400 `"url" parameter is not allowed`.
- Playwright's `request.get` sends `Accept: */*`: Next's optimizer then answers JPEG for a WebP source (no WebP accepted).
  Send the browser's image `Accept` header when a test checks the optimizer's type.
- A `ReadableStream` with the default strategy (highWaterMark 1) pulls a chunk as soon as it is built: a test that counts
  what a reader pulled needs `{ highWaterMark: 0 }`.
- `ck_certificates_archived` (A3) requires `draft_status = 'none'` for an archived certificate: a test that archives one
  by SQL sets both.
- Writing a `\ufffd` escape through a Bash heredoc in this session's tool produced the literal U+FFFD character in the
  file: write such escapes with a script (`chr(92) + 'ufffd'`) and check the bytes.
- The Bash safety check refuses `cd dir && rm -rf *` (a relative glob it cannot resolve): extract into a new, empty
  folder by its absolute path instead (`unzip -d <new dir>`).
- Turbopack (Next 16.3.8) adds its async-module code (`Symbol("turbopack queues")`, +1,225 bytes) to the browser runtime
  chunk of every page as soon as the module graph holds one async module, even a server-only one. A package with an ES
  module entry (sharp 0.35's `dist/index.mjs`) imported by server code becomes an external ES module, which is async —
  with a static import, and also with a plain `import()`. Load such packages with `import(/* turbopackIgnore: true */
  "pkg")` (Node resolves it at run time) or not at all; check the public pages' `turbopack-*.js` against the baseline
  after adding a server dependency (A4: `tests/unit/media-bundle.test.ts`; probe: count `.a(async` in `.next/server`).
- A top-level static route segment (`src/app/api/…`, `src/app/media/…`) is a sibling of `[locale]` in Next's router tree:
  every public page's HTML and page data carry the list (`["admin"]` since A2, `["admin","api","media"]` since A4's first
  real route files there). Freeze proofs normalise that one entry, with any list of names.
- sharp's `concurrency()` and `cache()` are libvips's process-wide settings, shared with Next's image optimizer in the
  same process: never set them when a module loads.
- Turbopack warns "Dynamic filesystem access causes tracing of the whole project" when server code passes a path it
  cannot scope (a field, a parameter) to `path.join` / `fs` calls: the routes' `.nft.json` traces then list every source
  file and all of `public/` (the held-back media included). For run-time paths (`RAWASY_DATA_DIR`) put
  `/* turbopackIgnore: true */` in the call; `join(process.cwd(), "public")` is scoped (it traces `public/` only). Check
  each build log for new warnings against the baseline's.
- Never edit a bash script while it runs: bash reads it from the file as it goes and resumes at the old byte offset in
  the new content (an insertion earlier in the file made a running QA script start its `case` block again).
- Next's static file server answers `public/` files with `Last-Modified` (and a weak `ETag`) from the file's
  modification time, so a fresh clone and an older worktree serve identical bytes with different dates: compare bytes
  and the other headers, and trace `Last-Modified` to each side's file date.
- Two versions of one media item can hold identical pixels (a re-saved file with other EXIF): anything derived only from
  the output bytes (names, keys) collides across versions. A4's derivative names hash the file version's id with the bytes.
- A slot or lock held in a shared table and freed later must be freed only by its holder (a claim mark compared in the
  freeing UPDATE): after the holder's expiry another claim may own the row (A4 L4).
- `commerce-motion.spec.ts`'s reduced-motion test ("nothing moves on the way down…") can fail on `/en/contact` under the
  full suite's load. It records the buttons' 180 ms press `scale` transition, which the public CSS keeps with reduced
  motion (pre-existing, open for the user). The test sees it only when a frame is drawn between Playwright's mouse-down
  and mouse-up; to see it on any build, hold the press (`mouse.down()`, then two frames).
- Chromium's renderer can crash (`page.evaluate: Target crashed`) in `commerce-home-depth.spec.ts`'s tracing test
  ("marking the page as scrolling…", `browser.startTracing`) under the full suite's load. It happened once in A4's final
  round and passed 20 / 20 alone on both builds.
- The pixel freeze proof (`shots.mjs`) reads page heights right after `load`, before its image walk, so two pages read
  as still growing: the English phone homepage (11,980 vs 12,063 px) and the browser-built Arabic 404. Re-measure after
  loading (A4's `heights.mjs`: 44 / 44 equal) before calling a height different.
- The admin media pickers list today's release files, pending ones included, until searched. Where a brief allows
  approved release thumbnails only, search them for "Test" (synthetic uploads only) before capturing evidence.
- MariaDB 11.4 does not accept MySQL 8's `SELECT … FOR SHARE` (a syntax error): a share lock is `LOCK IN SHARE MODE`.
- Zod 4.6.5 copies a value default one level deep: in `.default({ mode: "manual", ids: [] })` or a rich document's
  default (`{ type: "doc", content: [] }`) the nested array is the same object in every parse, so a caller that pushes
  into it changes the next parse's default (A5 review I5). Give object defaults as functions (`.default(() => …)`).
- Read every column a decision rests on in the locking statement itself: a `LOCK IN SHARE MODE` that waited, followed by
  a plain `SELECT` of the same row's columns, answers from the transaction's older snapshot (A5 review F2: a reusable
  section archived meanwhile still read "unpublished", and a detach copied older texts). Translations too.
- A same-origin `<iframe>` without `sandbox` can navigate the window above it, and so can a third-party frame inside it
  after a click (A5 review F6): the builder's canvas is `sandbox="allow-scripts allow-same-origin"`, the map and video
  frames have their own sandboxes. `tests/unit/builder-review.test.ts` fails on any builder `<iframe>` without one.
- The public components set custom properties in `style` attributes (a reveal's `--d` delay, image sizes); the admin's
  nonce CSP refuses inline style attributes, so the preview (`/admin/preview/**`) has its own policy with
  `style-src-attr 'unsafe-inline'` — never add that to the admin's policy.
- The preview's root layout imports every page stylesheet the bespoke components need (`services.css`, `projects.css`,
  `capabilities.css`, `project-detail.css`, `signature.css`, `blocks.css`): a public page imports only its own, so a
  bespoke block drawn without its page's sheet renders unstyled. A new page sheet must be imported there too.
- Moving a page's JSX into exported components keeps the visible HTML but can change the page data's Flight rows (A5:
  `/en/terms`): compare resolved payload trees and the visible server HTML, never the files (the TM-2 gotcha).
- A4's media "Used by", the library's "unused" filter and the dashboard count read the A3 records' media columns only:
  a media item named only by a page section or a reusable section reads as unused until A8's reference index
  (`content_references`). Check the builder's notes, not the library, before trashing an item a draft layout may use.
- A token comparison that renames identifiers by first appearance (`jsalpha`, `modules.mjs`) is not scope-aware: when
  the minifier swaps two locals that other scopes of the module reuse, an unchanged module reads as "changed" (A5: the
  Capabilities console module). To prove "only this changed", remove the known change from the syntax tree and
  re-minify both factories with one mangler (`next/dist/compiled/terser`, `mangle: { toplevel: true }`, no compress),
  then compare; a module may also have several copies in different chunks (the preview's own chunk included) — check
  every copy (A5's `minproof.mjs`, with a one-token negative control).
- A content guard must read text as the page draws it: a paragraph field's line break is drawn as a space (only `pre-line`
  blocks keep it), so splitting on line breaks let "1010⏎123⏎456" or "valid⏎until" pass (A5 final pass L1), while joining
  separate fields would invent numbers that are never shown together. Plain text also accepts Unicode format characters
  (Cf: zero-width spaces and joiners, LRM / RLM, ALM, soft hyphen, word joiner, BOM): a digit check must remove them
  first (`guardText`), or "1010\u200B123\u200B456" shows as one number and passes (L2).
- A `<select>`'s minimum width is its longest option's: in a grid with an implicit `auto` column (no
  `grid-template-columns`), that column never shrinks below it, so a select inside a repeater or a rich-text block pushed
  the builder's inspector 4 px past a 320 px screen (A5 evidence capture; `8f72332`). The `.adm-bld-*` grids now have one
  `minmax(0, 1fr)` column. A page-overflow check that runs before such a control is shown misses it: open the field first.
- A public test can pin a component's source bytes, not its output: `commerce-capabilities.spec.ts` hashes
  `home/Machinery.tsx` and `home/MachineShowcase.tsx` (TM-3). A5's `595f50c` moved the showcase's order out of
  `Machinery.tsx`; the freeze proof (output) passed, and only the public suite caught it (611 / 612 on the fresh clone of
  `3cc3aa4`). `fc51705` restored the file. Run the full public suite after any refactor of a public component, and grep
  `e2e/` for `createHash` / `readFileSync("src/` before touching a frozen file.
- `npm ci` can skip an optional native package silently when its download fails: a fresh clone in the A5 review had
  only `@next/swc-linux-x64-musl`, and `next build` stopped ("Turbopack is not supported on this platform"). Check
  `node_modules/@next/swc-linux-x64-gnu` after installing; a clean reinstall fixed it.
- `e2e-admin/server.mjs` writes its run's facts to `os.tmpdir()/rawasy-admin-e2e.json`, which the admin specs read: a
  second server started while a suite runs would overwrite them. Give any extra server its own `TMPDIR` (and
  `ADMIN_E2E_PORT`); it drops its database on SIGTERM.
- Playwright 1.56.1 expects Chromium 141; a container may ship another Chromium (the A5 review's had Chrome for Testing
  153 at `/opt/pw-browsers/chromium_headless_shell-1243/…`) and forbid `playwright install`. Run the suites through an
  untracked wrapper config at the repository root that spreads the real one and sets each project's
  `launchOptions.executablePath` (a wrapper elsewhere moves `testDir`). All suites passed on 153.
- The build id inside a served page is in escaped JSON (`\"b\":\"…\"` in the inline Flight scripts): HTTP freeze
  comparisons must take each server's `.next/BUILD_ID`, not a regex over the HTML.
- **Next.js 16.4.1 build output** (A5 final correction; compare across versions only with these in mind): `next/font`
  CSS-module class names lose their family prefix (`plus_jakarta_sans_240eb66f-module__dT6wSG__variable` →
  `dT6wSG_variable`; the hash part is unchanged: normalise one to the other); the Flight payload is re-encoded — the
  router state moved from `f: [[tree, seedData, head, isHeadPartial]]` to `t: { t: { s, h, d: { r, p, v }, c: $Q<map> },
  h: { r, p, v } }`, repeated strings become rows (`"$2"`), a client reference's export name can be a row reference,
  back-references run through the new shape (`$0:t:t:d:r:props:…`), the metadata boundary wraps the hidden `div` instead
  of the other way round, and a page lists one more async chunk script — compare resolved content (the A5 final
  correction's `canon.mjs`: elements as `{ type, key, props }`, fragments and Next's Outlet / Viewport / Metadata
  boundaries transparent, deferred back-references), never bytes; the CSS minifier writes `calc(infinity * 1px)` as
  `2147483647px` (was `3.40282e38px`) and keeps `rotate: 0deg` (was rewritten to `none`); client chunks drop
  `"use strict"`, mangle cross-module export names (`a.useMedia` → `a.R`: map them back through each module's
  `ctx.s([name, kind, value, …], id?)` list, by position) and `next/image`'s entry became an ES re-export (`25164`, was
  the CommonJS `57688`); module ids stay (they come from paths). Turbopack compiles in about 9 s. The 16.3.8 gotchas
  below (image optimizer, render cache) are not re-verified on 16.4.1.
- Next 16.4's file tracer reads `resolve(process.cwd())` (or `resolve(cwd)` with that default) as an access to the whole
  project and lists every source and public file in the route's trace (the build warns); mark such calls
  `/* turbopackIgnore: true */`, as for run-time paths.
- `sessionStorage` belongs to one tab: a sign-out clears only its own tab unless the others are told (`BroadcastChannel`),
  and an editor that unmounts after the clear writes its copy back from its unmount flush unless it was stopped first.
- In a serial Playwright describe, `-g` that picks a later test runs it without the earlier tests' state (`ids.page`
  undefined) and the first failure skips the rest: run self-contained tests one per invocation (each run starts its own
  server and database).
- `/proc/net/tcp` writes ports in hex: 3402 is `0D4A` (a stop step that matched `0D72` = 3442 left a server running).
- Chromium 141's headless renderer (Playwright 1.56's headless shell) can freeze for good when script scrolls a page
  (`scrollTo`, instant) while its photos still arrive: next/image decodes and re-renders each photo as it loads, and the
  renderer's main thread then waits forever in the compositor (`cc::LayerTreeHost::WaitForProtectedSequenceCompletion`,
  from a scroll offset update) — no JavaScript runs (`Debugger.pause` does nothing), DevTools gets no answer, and the
  test times out with its trace stuck as well. In the admin suite it happened only in the browser that had already run the
  other five specs (about 100 tests): 5 of 5 full runs on `b4f61f9`, always at a 390 px page of the parity spec; with
  the parity spec in a fresh browser, against the same server and database, it passed. The parity spec now runs in its own
  project (`playwright.admin.config.ts`: a new worker, so a new browser), closes its tabs after each test and scrolls only
  once every image is loaded and decoded. To look at such a freeze: launch with `--remote-debugging-port`, find the tab
  that does not answer `Runtime.evaluate`, then `gdb -p <renderer pid> -batch -ex "thread 1" -ex bt` (gdb can attach in
  this container; the renderers are the `--type=renderer` processes).
- The Write tool, like a Bash heredoc, turns `\uXXXX` escapes in the content into the literal characters: a regex such
  as `[\u0600-\u06ff]` or a list of zero-width characters arrives in the file as invisible or look-alike characters
  (A6: `site-paths.test.ts`, `site.spec.ts`). Write such escapes through a script (`chr(92) + "u200b"`) and scan the
  changed files for `Cc` / `Cf` characters before committing.
- Next.js registers a Server Action only when a client component (or a form in a server component) refers to it: an
  exported action nothing imports is not in `.next/server/server-reference-manifest.json` and no request can reach it
  (A6's `setTokenOverrideAction` while no token is approved). A test that forges it must expect "not in the build".
- `.adm-table .adm-cell-title` is `display: grid` on a `th`: the cell stops being a table cell and its bottom border ends
  where its content does. Use it only where the title cell is the row's tallest (A3–A5 lists); a short one-line row
  header is a plain `th` (A6 redirects).
- A3's `seedMedia` writes media rows by hand and no `public_media` row: a test that needs an image A4 delivers builds it
  with `syncPublicMedia` (`deliveredPhoto` in `tests/integration/site-helpers.ts`, `releasePhoto` in A5's tests).
- `String.prototype.slice` counts UTF-16 units and can cut an emoji in half; `encodeURI` then throws `URIError` on the
  lone surrogate (A6's redirect search). Cut by code points (`[...text].slice(0, n).join("")`) and drop lone surrogates
  before encoding.
- The integration tests' clock stands still: a test that a value is not re-stamped must advance the clock
  (`env.clock.advance`) and change who acts, or the old and new stamps are equal anyway.
- A unique index with a nullable column admits repeated NULLs: A1's `uq_menu_items_position (menu_key, parent_id,
  position)` does not protect top-level items (no parent); the service's root lock and renumbering do.
- `key in OBJECT` also accepts `Object.prototype`'s names ("constructor", "toString", "__proto__"): a lookup table read
  that way and fed to `sql.raw` turned `?sort=constructor` into a SQL error (A7 review L3). Read fixed maps with
  `Object.hasOwn`.
- mysql2 returns `DATE` columns as JavaScript `Date` objects (local midnight), not strings: format them with `dateOnly`
  (`src/server/cms/store.ts`), never `String(value).slice(0, 10)`.
- `INSERT IGNORE` of an existing row takes a shared lock; a later `UPDATE` of that row in two transactions then
  deadlocks upgrading it (20 concurrent enquiry submissions did). A counter row is taken exclusively at once with
  `INSERT … ON DUPLICATE KEY UPDATE n = n + 1`, then read back `FOR UPDATE`.
- An integration test that moves the clock by days outlives the team's sessions (12 h absolute): make the actors for
  the later steps after the move (`fresh(role)` in the A7 tests).
- A Content-Disposition name cut to a length can end in a different extension ("….bat.pdf" cut to "….bat"): cut the stem
  and put the proven extension back (`downloadName`).
- MariaDB refuses a generated (virtual or stored) column over a column whose foreign key cascades (error 1901): A8's
  `menu_items.top_position` is a written column kept equal to `position` by the service and a CHECK (with `IS NOT NULL`:
  a CHECK passes on NULL).
- A locking read (`FOR UPDATE` / `LOCK IN SHARE MODE`) of a row that does not exist yet takes a gap lock; two
  transactions that both take it and then both insert into that gap deadlock (A8's concurrent creates and first
  publications: 12 / 12 rounds before the fix). Read through a pointer on a row you already hold (`current_revision_id`,
  `published_revision_id`), skip deletes when you know there are no rows, and let a unique index decide (catch 1062).
- `INSERT … ON DUPLICATE KEY UPDATE` fires on any unique key, not only the primary key: on a table with a second unique
  index (`published_documents`' slug) a collision there updates the other row. Insert or update by the key you mean.
- To count deadlocks in one integration file, wrap its own pool's connections (`countingPool` in
  `tests/integration/publishing-review.test.ts`): the suite runs four files at once, so MariaDB's global
  `Innodb_deadlocks` counter mixes them.
- A test id that must pass a ULID check uses Crockford's alphabet: no I, L, O or U ("…LEGAL1" was silently "not found").
- axe's `target-size` result depends on the data: short labels kept a table row's links on one line in a spec run alone,
  long ones in the full suite wrapped them 17 px apart. Seed the dense case in the test itself.
- A table that stacks on phones (`.adm-table.is-stack`) loses its header row: give every cell `data-label`.
- The MariaDB client's `--sandbox` (11.4.2+) refuses `\!`, `source` and other file or shell commands inside a dump;
  restores use it.
- The review wrapper configs (`review.playwright*.config.ts`, untracked) take the browser from `PW_EXEC`. Without it,
  Playwright looks for its own headless shell (1194, not installed here), and every test fails at launch: 120 "failed"
  that never ran. Read the error before reading a count.
- The homepage showcase's race (the gotcha above) also showed in A8's first fresh-clone public run (611 / 612). Its 12
  tests × 10 at 8 workers failed 1 / 120 on the A8 build and 1 / 120 on the A7 baseline build, the same way each time
  (the clicked machine's link stayed `tabindex=-1`).
- `connection()` (or any dynamic API) on a route Next.js treats as static — the public routes with
  `generateStaticParams` — throws DYNAMIC_SERVER_USAGE when a request renders it at run time. A9's database pages are ISR
  pages kept by the custom cache handler; `connection()` is called only while `NEXT_PHASE=phase-production-build` (so
  the build reads no database and the sitemap becomes dynamic).
- Next.js sets a page's `Cache-Control` only when no header set it before: a `headers()` rule in `next.config.ts` wins
  (A9's `private, no-cache` on database pages, where Next would send `s-maxage=31536000`).
- `cacheHandler` is a file Next.js `require`s itself at run time, outside the bundle (CommonJS; it must find `mysql2` in
  the deployed `node_modules` and its own path under `src/`): the packaging check verifies a database build packs it.
- A database that stalls (`docker pause`) instead of refusing connections holds every query that has no time limit:
  give each public read a timeout (mysql2's per-query `timeout`, plus a limit on the whole load), or requests hang.
- Mutating the content modules' objects in place keeps every importer's reference valid, but a module-scope value
  derived from them at load (`directionsUrl` in `maps.ts`, `serviceSlugs`) stays stale unless the swap refreshes it.
- e2e: a wait on `page.waitForURL(… has("v") …)` after a second save on the same screen matches the address the first
  save left: pass the version the page showed and wait for another (`savedTo(…, shownVersion)` in `site.spec.ts`). A DOM
  read of the public header right after `goto` races hydration (the theme switch's `aria-pressed` is set then): wait for
  `header.a2-header button[aria-pressed="true"]`. Never select by an English `aria-label` in a test that also visits
  `/ar` (the labels are Arabic there).
- A `/proc` loop that stops servers by command line matches its own shell when the pattern (e.g. `server.js`) appears in
  that command: match `case "$cmdline" in "node server.js"*)` (a command line that starts with it) and the server's cwd.
- **`next start` and `server.js` evaluate `next.config.ts` again at every start, in an environment that usually lacks
  build settings.** A config that switches on a build-time variable (`CONTENT_SOURCE`) gave the server the other
  configuration: a database build ran without its `cacheHandler`, so Next.js's own memory and file-system cache
  (`.next/server/route-cache/APP_PAGE/…`, written at run time) kept every page — stale after a publication, answered with
  the database down. Settings a server must share with its build are read from the build's record
  (`.next/required-server-files.json`), never from the server's environment (A9 `release-source.cjs`). A sign to look
  for: route-cache files in a database build's `.next` (there must be none; `NEXT_PRIVATE_DEBUG_CACHE=1` logs which
  handler each incremental cache uses).
- Next.js 16.4 builds more than one incremental cache per request: the response cache follows the server's own
  configuration, while another is built from the configuration embedded in the bundle at build. A custom cache handler
  is therefore constructed even where the server's configuration names none: never take a handler's constructor (or its
  module loading) as proof that it keeps the pages. A9 marks the process from `next.config.ts` instead.
- mysql2's per-query `timeout` starts only once the query is sent: a request waiting for a pooled connection that a
  stalled database holds (`docker pause`) waits with no limit (`curl -m 40` got no answer). Put a hard timer around the
  whole call (`within()`, `withLimit()`), and drop a small pool after a failed read so the next one connects afresh.
- Comment words in route files under `src/app/(commerce)` are Tailwind utilities too: "The static source has none." in
  the catch-all added `.static{position:static}` to every public page's stylesheet (A9; the freeze proof's CSS rule
  comparison caught it; no element used it). Grep A9-style comments for the utility words before a public build.
- A change written by raw SQL (`UPDATE projects SET slug = …`) writes no revision, so A8's `publish` answers "Nothing to
  publish: the working copy is already the live version" before any publication check runs. A test of a publication rule
  edits through the save service (`updateItem` with the importer's form builders, `projectForm` etc.; its refs must name
  every relation type the form uses, project categories included).
- Two scripts and a test used to parse `HELD_BACK_MEDIA` out of `scripts/package-namecheap.mjs`'s source; since A9 the
  list lives in `src/content/held-back.ts` and every reader imports it. Grep `scripts/` and `tests/` for a constant's
  name before moving it.
- `/media/u` variant names are `w<width>-<hash8>.webp` (`WIDTH_NAME` in `src/server/media/delivery.ts`); an address
  that fails the grammar answers 404 before any database access, so a stall probe must use a valid name.
- `tsc --noEmit` alone fails in a fresh worktree or clone (Next's route types are generated): check a commit with
  `npm run typecheck` (`next typegen && tsc --noEmit`).
- One database-release process takes 52 uncached requests at once (2 pool connections + 50 queued); more are answered
  500 at once ("local queue" in the log, never counted by the breakers). Cached pages took 400 at once.
- Comparing the admin chunks of two builds: Server Action ids are made per build and the minifier picks other local names
  (even swapping two). Rename by first appearance and you also rename words inside strings. Re-minify both with one
  mangler instead (`next/dist/compiled/terser`, `mangle: { toplevel: true }`, no compress) after normalising the action
  ids and chunk names, and keep a one-token negative control.
- The cloud session's network proxy allows only the hosts its environment lists: `rawasymetal.com`,
  `www.rawasymetal.com`, `staging.rawasymetal.com` and `dns.google` were added for phase A's A14 (Owner-approved). There
  is no `dig`: query `https://dns.google/resolve?name=<name>&type=<type>`. The proxy relays HTTPS tunnels only, so a
  plain-HTTP check needs `curl -p -x "$HTTPS_PROXY" http://…`. The live domain's certificate does not match its name
  (phase A P-1): read it with `openssl s_client -proxy <host:port> -servername <name>`, never with `curl -k`.
- **Vercel** (measured with `vercel build` locally, CLI 65.15.0; report `2026-11-27-vercel-test-deployment-assessment.md`):
  the launcher embeds the build's configuration and never evaluates `next.config.ts`, so `markPageCacheConfigured()`
  never runs there and a database-content release answers 500 on every public page (the A9 guard); its pages are also
  `Prerender` routes in Vercel's own page cache (1 s expiry), which `cacheHandler` does not control, so A9's fail-closed
  rule cannot hold there as built. Vercel serves all of `public/` (the 13 held-back files included) and traces only what
  the bundler sees: `sharp` (loaded with `turbopackIgnore`) is in no function. Vercel overwrites `x-forwarded-for` with
  the visitor's address (`TRUSTED_PROXY_HOPS=1`). `vercel build` needs only `.vercel/project.json` with placeholder ids
  and `"settings": {"framework": "nextjs"}`; it contacts no Vercel API.
- Next.js 16.4 checks npm's advisory database during `next build` and, when it detects an automated agent, stops the
  first build after a new advisory with `SecurityFatalError` and an upgrade recommendation ("retry the same command to
  continue"); the retry builds. Never upgrade on that prompt: a version change is the Owner's decision.
- **Next.js 16.4.1 → 16.4.5 build output** (V6): the prerendered pages, page data and CSS are byte-identical once the
  build id, chunk names and font file names are normalised; 16.4.5 renames font files' first part only
  (`0b1dc8ddaa74ba49-s.0e__wj8580tc5.woff2` → `12d4e8c1f08b4a66-s.…`, same bytes; two files can share bytes, so map by
  bytes *and* name shape), drops the `(()=>{"use strict";…})()` chunk wrapper for a `"use strict"` in each module, and
  changes only Next's bootstrap modules. Compare browser JS module by module: parse the `[script, id…, factory, …]`
  push list (ids can be grouped in nested arrays, and several ids can share one factory), re-minify each factory with
  terser's `nth_identifier` set to a scope-order namer (`{ get: (n) => \`v${n}_\` }`): its default naming follows the
  input's character frequencies, so renamed locals otherwise never compare equal (the V6 `modcmp.cjs`).
- **The Vercel CLI uploads** what its defaults and `.vercelignore` leave in; it never reads `.gitignore` (65.15.0's
  `getVercelIgnore`), so an `.env.vtest` would be uploaded by a deny-list. The vercel-test branch's `.vercelignore` is
  an allowlist (`/*` then `!/src` …). `vercel build` sets `VERCEL=1` and `NOW_BUILDER=1` for the build.
- mysql2 3.24's TLS checks the certificate's host name only with `ssl.verifyIdentity: true` (`rejectUnauthorized` alone
  verifies the chain), and never for an IP address (no SNI name). MariaDB 11.4 enables TLS by default with its own
  self-signed certificate, so "the server offers TLS" proves nothing about verification: test a wrong CA and a wrong
  host name (the V6 TLS drill).
- `scripts/admin-bootstrap.mjs`'s Owner set-up link lasts 30 minutes: on a new environment run it only once the site
  answers at the link's address (`--reset` issues a new one).
- google.com can be reachable from a cloud session: the V6 session's network allowed it, though every earlier one
  blocked it. The Contact page's Google Maps frame then loads and asks fonts.googleapis.com / fonts.gstatic.com for
  Google's own fonts. `site.spec.ts`'s "no font from Google" check counts requests from every frame, so it fails:
  611 / 612 on the 16.4.1 and 16.4.5 releases alike, with 0 requests from the website's own frame. Run
  `curl -s -o /dev/null -w '%{http_code}' https://www.google.com/maps` before reading that failure.
- **Vercel's CLI 65 connects GitHub by itself** when it runs without prompts (`--yes`, or any agent): its set-up's
  `resolveGitConnectIntent` takes the folder's `origin` remote whenever prompts are skipped, so `vercel link --yes` in a
  Git checkout links the repository to the project. The vercel-test steps run in a copy with `.git` deleted, outside any
  repository (`git rev-parse --is-inside-work-tree` must fail); the commit is kept in `DEPLOYED_COMMIT` (not uploaded).
- A new Vercel project defaults to Node.js 26.x (November 2026): set 22.x (`update_project` `nodeVersion`) before a build.
- The Vercel connector sees only the teams it has been granted: a new team answers 403 with its `teamId` in the error;
  `authorize_team_access` gives a one-use consent link (10 minutes) for the user.
