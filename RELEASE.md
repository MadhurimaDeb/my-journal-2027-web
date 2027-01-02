# My Journal 2027 · Phase 22

[Application revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/8beaa1feef3f756ab90d54e77e38ab37eb90d3c6)

- The Today greeting grows with text in compact and standard layouts. Navigation marks the current page, the week is centred and longer shortcut lists fold above Daily log.
- Verified 20 fictional previews at four widths, including 1470 × 885. All 61 test groups and backup checks passed. Six Chrome widths and Safari on iPhone and iPad simulators passed with 65 fictional saves each.

# My Journal 2027 · Phase 21

[Application revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/bcb56e6d5042746ff88fcdf6abb7ee3988321256)

- A universal shopping list separates Kitchen and Household items. Select the review action to create a single Money expense or mark purchased without posting. The cycle summary separates actual spending from planned estimates.
- Tested older item reassignment, category filters, cancellation, actual expense versus estimate, income, no duplicate expense on checklist undo, hidden sections and wishlist and bucket-list isolation across restore.
- 61 test groups and backup checks passed. Six Chrome widths and two Safari simulators each passed with 65 fictional saves. Checked 20 screenshots at four widths. Physical devices and live financial records were outside this run.

# My Journal 2027 · Phase 20

[Application revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/190b13f999313721c471355fbffc6ec0bf7b5928)

- Seven-day menu with four meal slots and daily dish check-offs. Shopping lists combine matching names and units across weekly and monthly views.
- Tested leap-day boundaries, pantry deduction, manual counts, monthly-only staples, multi-item meals and backup restore. All 61 test groups passed along with bidirectional backup and corruption checks.
- Six Chrome layouts and the iPhone 17 and iPad A16 Safari simulators each passed with 58 fictional saves. Checked 24 screenshots across four widths. Physical devices were outside this run.

# My Journal 2027 · Phase 19

[Application revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/295672d3ae0fae196ebbfd468061fe58c028c252)

- Weekly Kitchen planning includes multi-day dishes, pantry shortages, a separate weekly checklist and daily dining and purchase records. The month view remains available. No database migration.
- Passed 61 test groups and backup and corruption checks. Chrome passed six widths. Safari on iPhone 17 and iPad A16 simulators passed the final build. Each layout completed 55 simulated writes. Physical devices were outside this run.
- Verified weekly boundaries, multi-day ingredient totals, checklist undo, quick logs, future date restrictions, repeat exclusions and backup restore. Checked 24 captures at four widths with fictional data.

# My Journal 2027 · Phase 18

[Application revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/4614cbce028965da20eb7ed97f9bafb9115f40bf)

- Household suggestions respond to living arrangements, care, schedule and responsibilities. Selected shortcuts enable relevant sections. Suggested rituals keep their schedules across backup restore. No invites or database migration.
- Appearance reaches both dashboards and navigation. The optional base colour preference preserves existing calendar overrides. Night has its own aurora.
- 61 test groups and backup checks passed. Browser tests covered all household types, saved schedules, deduplication, dashboard styles, year view and palette precedence. The first iPhone run found horizontal overflow. After adjusting the form, all six Chrome widths and both Safari simulators passed with 49 fictional saves each. Physical devices were outside this run.
- Reviewed 32 screenshot captures across four widths using fictional profiles.

# My Journal 2027 · Phase 17

[Onboarding revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/bf1b957a68330cff17795b13fcfb1a6bf7af352a)

- Details supports multi-select suggestions, custom labels, a setup preview and optional rituals. Existing single-line notes remain separate. No database migration.
- Passed 61 test groups, backup and corruption checks, six Chrome widths and Safari on iPhone 17 and iPad A16 simulators. Each layout completed 47 fictional writes. Physical devices were outside this run.
- Checked the new setup and Today screens across four widths. Browser tests cover custom labels, existing notes, draft isolation, selective Daily log activation, a prefilled income form, optional daily rituals, duplicate prevention and backup restore.

# My Journal 2027 · Phase 16

[Appearance revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/698c1635c03532e4ce6be0f1dbba18d9cdadfa93)

- Added illustrated choices and a responsive preview that follows the saved journal’s palette and landscape rules. No database migration.
- Passed 61 test groups and bidirectional backup and corruption checks. Chrome passed six widths. Safari passed on iPhone 17 and iPad A16 simulators. Each layout completed 45 fictional writes. Physical devices were outside this run.
- Checked 32 browser captures across four widths, including Creative preview and the saved journal. Tests use isolated data.

# My Journal 2027 · Phase 15

[Application revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/fc4d70a770a5d74ce3bd403082695534784ee087) · [Feedback migration](supabase/migrations/20270102120000_journal_feedback.sql) · [Guide](README.md)

- The Supabase dashboard migration was rehearsed with a rollback, then committed. All three feedback tables had row-level security enabled and denied direct reads to clients. The public wrapper allowed authenticated calls and denied anonymous calls. Reconcile migration history before a CLI deployment.
- A public smoke test caught a name collision between a form control and its registration handler. The follow-up uses separate names and clicks the actual buttons for sign-up, sign-in, password visibility, tour and plan selection.
- Five isolated suites passed, including the new [feedback cases](feedback15.test.mjs). To rerun the feedback test use Node 22 with @electric-sql/pglite installed and run `node feedback15.test.mjs`. The cases cover an early check, the seven-day boundary, trial, expiration with or without pending payment, renewal, cancellation, deletion, skips, invalid responses, duplicate submissions and unauthorized reports.
- Chrome tested six layouts with 45 simulated journal writes per layout. Each guided path reached the normal editor and saved once. The cancellation and deletion checks verified that the optional prompts appear after the actions. The browser tests also checked escaped comments, plan selection and signup mode. A separate review covered eight views at four widths without horizontal overflow.
- iPhone 17 and iPad A16 Safari simulators each completed 45 simulated writes, including guided saves, feedback submission and skip. Subsequent refinements to the illustrations and unlock check and additional survey assertions were tested in Chrome.
- No live member was cancelled or deleted to exercise a survey. Test responses stayed in disposable databases. Observe real feedback as members reach the relevant occasions. Earlier release limits for physical devices and genuine payment workflows still apply.

---



# My Journal 2027 · Phase 14 developer review

[App revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/6f64cea99edff46d47446932e560775388f5db4b) · [Receipt guard](supabase/migrations/20270101103000_receipt_guard.sql) · [Guide](README.md)

## Verification

- Across 228 fictional screen and width combinations, the audit found no empty screens, horizontal overflow or malformed inline button handlers. It measured the initial state of 31 add forms. At 390 × 844, 30 previously exceeded 844 px of content and none now exceed that height. Larger text, expanded fields, the keyboard and dialog margins can still require scrolling.
- The first daily card moved from y=1301 to y=418 at 390 px. The priority action, water and mood cleared the dock. Chrome exercised 320, 390, 844, 820, 1180 and 1440 px. Safari simulators exercised iPhone 17 and iPad A16. All eight runs completed 39 simulated writes each, including recovery from a lost photo upload reply. Touch, keyboard and dialog checks ran in Chrome.
- Four isolated suites passed, including photo ownership, list revocation, expiry and renewed capacity. Backup compatibility passed against af2a0346. PostgreSQL 17 tests covered conflicting writes, rollback, a lost response and the final collaboration place.
- Run `node receipt14.test.mjs` with postgres 3.4.7 installed and PostgreSQL 17 binaries on PATH. Two connections competed for the same reference in both orders. The losing submission failed. A live metadata check found no existing overlaps. After a rollback rehearsal, the migration was applied manually to production. Both triggers were enabled and authenticated clients lacked direct execute permission. Reconcile migration history before CLI deployment. Do not reapply blindly.
- The guard serializes matching references in the normal read-committed checkout flow. It compares trimmed, lowercase references across retained orders. It does not establish receipt authenticity. If a checkout problem arises, close checkout in Admin and investigate before accepting more payments.

## Follow-up verification

- Compared the deployed Phase 14 page with the reviewed file byte for byte. Reran browser journeys at six widths, backup compatibility, both database migrations together, concurrent requests, access changes and recovery with fictional data.
- Live read-only checks confirmed both receipt guards, zero reference overlaps, restricted table privileges, and authenticated access to both sharing and album endpoints with anonymous execution denied.
- Confirmed fresh delivery of one requested password recovery email. The link remained unopened and the password unchanged. Historical evidence also confirmed delivery of the earlier send-only Gmail test. No new Gmail notice was sent.
- The original guest page could label checkout closed while loading or after a network error. The follow-up distinguishes loading, unavailability, closed and open. Regression tests cover retries and removal of stale QR details.

## Remaining live checks

Verify a genuine paid renewal, invitation and revocation across consenting live accounts, album recovery between physical devices and speech recognition with an actual microphone. The recovery message check covers delivery only. A full password-change rehearsal was completed in a previous phase. No live approval, payment, invitation or journal edit was made in these checks.

---



# My Journal 2027 · Phase 13 release

[Application revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/ee9e3349d2eb8c1dfdc1b11f4b3530d6b23c93e1) · [Guide](README.md) · [Service migration](supabase/migrations/20270101085146_journal_albums_sharing.sql)

The Phase 13 client enables private photo albums and real collaboration. The approved price is ₹200 once per five extra places for monthly and lifetime hosts. Only the owner can confirm receipt. No automatic charge, trial prerequisite or invitation email.

## 13F · Evidence

- Supabase production schema inspected. The transactional rehearsal rolled back successfully before installation in the dashboard SQL editor. The migration was applied manually. Reconcile migration history before using a CLI push. Never run the older draft SQL on this deployment.
- All eight new tables had RLS enabled. Anonymous execution denied for both new API routines. Authenticated users enter through invoker functions. The security advisor returned zero errors and 11 warnings on pre-existing functions and authentication settings. Review these in the private project dashboard. No service upgrade or additional spending was requested.
- All four isolated test suites passed. The [integrated service test](release13.test.mjs) covered account isolation, entitlement checks, invitations, revocation, approval retries, monthly renewal, lifetime access, private photo readback and host deletion. The [PostgreSQL race](race13.test.mjs) used two connections for one place. H2 tested lost responses and competing saves. H3 checked backup compatibility with the preceding release using a single-photo journal.
- Browser fixtures ran 39 simulated saves at each of six Chrome widths (320, 390, 844, 820, 1180, 1440) and in iOS 26.2 Safari simulators (iPhone 17 and iPad A16). They exercised layout preferences, calculated fields, manual pack requests and decisions, multi-photo compression, cover selection, private upload and hydration. Chrome also tested touch editing, print output and keyboard navigation.

## 13G · Rollout boundaries

Keep the deployment available for controlled review. Confirm real paid-member and invited-account scenarios, receipt verification, sign-in recovery, email delivery, revocation, account deletion grace, interrupted two-device saves, device speech and accessibility before wider promotion. Monitor media growth, retention, export while paused and backup recovery. Browser fixtures neither sent messages nor moved money.

To pause new activity, disable new uploads and hosting controls while retaining the current compatible media reader, export and backup support. Preserve existing data and schema. Recheck on staging before any rollback. Reload old signed-in tabs before writing. The material below is historical and records previous settings only.

## Earlier releases

## My Journal 2027 · 12F–12J developer preview

[App revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/a499fbe15e515d2bc7cee79a8f4693ddede1be02) · [Notebook and edition guide](README.md)

- All three local regression suites passed. Checks covered linked photos without duplication, hidden sources, validation, archive restore and journal reset.
- The fictional walkthrough passed in Chrome at 320, 390, 844, 820, 1180 and 1440 pixels and Safari on iPhone 17 and iPad A16 simulators running iOS 26.2. Each run made 35 simulated writes. Checks included notebook creation, positioning, bookmarks, private page exclusion, monthly reflections in the yearbook and restore.
- Chrome also exercised touch dragging, ink and undo. Print emulation checked that navigation and controls were hidden and generated the first two pages of a sample yearbook as PDF. Actual paper output, physical devices, iOS file saving and live account writes were not tested.
- Refresh all clients before saving. Keep support for the optional studio12 field during rollback. Existing membership and server settings are unchanged. Notebook inclusion controls apply to personal editions only. Review exports for private details.

## Previous 12A–12E verification


[App revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/bd95d3b8ff5b752c8e6d6c200e8d11d7e17b5262) · [Setup and meal guide](README.md)

- The fictional walkthrough completed 29 simulated saves per run at six Chrome widths (320, 390, 820, 844, 1180 and 1440 px) and in Safari on iPhone 17 and iPad A16 simulators running iOS 26.2. The iPad rerun checked the corrected diary page turn. Physical devices and real account writes were outside this test.
- Checks included year and month setup, blank and inherited targets, preserved history, meal shopping, rescheduling, preparation, daily logging, diary search, book layout and backup restore. The three regression suites passed, including leap dates, repeat menus and project continuity.
- Refresh all signed-in tabs before saving a plan. Older builds can reject journals with the new optional periods12 field. Keep the compatible reader in any rollback. No server or membership changes are required.

## Earlier palette studio verification


[Reviewed app revision](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/424340d1a4a2a0a1b0b9e1094fe12451bc140894) · [Palette guide](README.md#palette-studio)

**Developer preview only.** The following checks extend the earlier H3 review.

| Check | Result |
|---|---|
| Chrome at 320, 390, 844, 820, 1180 and 1440 px | Passed the complete fictional day, including phone and tablet landscape layouts, large dark layout, palette creation, editing, deletion, month override, backup readback and 23 simulated saves per run. |
| Safari on iOS 26.2 simulators | iPhone 17 at 402 px and iPad A16 at 820 px passed the same walkthrough. |
| Colour and backup tests | Passed 1,776 foreground and background checks for the new palette generator, invalid input rejection, references and archive round trip. This covers generated colours only. |
| Recovery and access | Passed isolated PostgreSQL conflicts, lost replies, rollback, last-seat race and ownership plus membership fixtures. Chrome membership and recovery checks passed at five widths. |
| Live read-only review | Confirmed journal row security, owner and restrictive membership policies, aggregate storage usage, project backup status, advisor reports and published checkout fields. Review findings privately with the owner before launch. |

**Compatibility** — Older builds reject journals containing new palette references or a personal library. Preserve the new reader and validation when reverting visual changes. Use a forward fix and test custom and monthly palettes in staging before deployment. The historical H3 rollback below only applies to its named build and legacy fixture.

**Remaining** — Physical devices, assistive technology, real speech and reminder delivery, hosted account isolation and recovery, approval and delivery workflows, provider backup coverage, advisor review and media capacity under realistic growth still need verification. Keep albums and sharing off.

## Historical H3 release review

**Decision — keep the developer preview live. Hold the general release.** All 28 [implementation steps](IMPLEMENTATION.md) have review material. Physical-device and hosted-service checks remain open. H3 adds documentation, a static comparison and a compatibility test. It makes no app, database, account or checkout changes.

[Open the preview](https://madhurimadeb.github.io/my-journal-2027-web/) · [Compare Daily log layouts](https://madhurimadeb.github.io/my-journal-2027-web/review-daily.html) · [Original 50-section inventory](PRE-RELEASE-PLAN.md)

## What to review

- **Members** — On Today, log water, sleep, mood, meals, movement, routines, medicines and counters in place. Set up scheduled items and counters first. Undo the latest change on its card. Use History for the detailed view. Wait for Saved before switching devices.
- **Guests** — Try a fictional day. For access, sign in and open My membership · Inbox. The seven-day trial is optional. Monthly (₹199) and lifetime (₹3,999) requests need manual payment verification and owner approval. A pending trial allows a message about changing plans. Only one request can be reviewed at once.
- **Owner** — The public offer returned both UPI and QR fields at review time. Verify the destination independently before inviting payments. No money was transferred or access granted for this review. Signed-in actions can affect real accounts.
- **Scope** — English voice commands start on request. Typed input remains available. Single-photo entries are available. Live albums and collaboration remain disabled. Shared examples are fictional. Additional collaborator packs are a proposal and cannot be purchased.

## Evidence for [0f5d7d1](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/0f5d7d1e32c0da1da1f11e9f13550a7676d31d24)

| Environment | Result | What was checked |
|---|---|---|
| Public Pages and guest browser | Passed | Served index matched the tested file byte for byte. Sign-in, plan prices, optional trial and fictional tour appeared. |
| Node and isolated PGlite | Passed | Application, media and sharing suites passed, three files with zero failures. |
| Disposable PostgreSQL 17 | Passed | Competing saves, transaction rollback, lost reply recovery and two requests competing for one collaborator seat. |
| Chrome at 320, 390, 820 and 1440 CSS pixels | Passed with simulated saves | Full day with 365 existing fictional records, 21 writes per layout, eight quick controls and Undo, denied microphone fallback, reduced motion, keyboard and accessibility tree checks. |
| Additional Chrome checks including 1080 pixels | Passed with fixtures | Pending trial, paid-plan inquiry, checkout states, inbox, save conflicts, single photo and sharing examples. |
| iPhone 17 Safari simulator, 402 pixels | Passed in the preceding Daily log review | Same client and fictional day. Earlier iPad and physical sync checks cover older builds. |
| Local archive compatibility | Passed | Current export opened on the prior client, then its export opened on the current client. Both rejected altered content. No live restore or deployment reversal was performed. |

Run `node h3.test.cjs` with Node 22+ in a full clone. The test checks the prior Git blob, both feature flags and exact journal equality. The sample with 365 short notes and one tiny image measured 77,000 bytes of JSON and 77,198 bytes in its archive. This excludes database overhead, retained revisions and realistic photos. See [H2](README.md#h2--save-conflicts-and-recovery) for the isolated database tests.

