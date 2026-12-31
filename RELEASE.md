# My Journal 2027 · 12F–12J developer preview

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

## Open release checks

These items are unverified on this build. Record the revision, environment, expected and actual result for each before approving release.

1. **Devices** — Finish a day on physical iPhone, iPad, Android and desktop. Check rotation, large text, contrast, keyboard, screen reader, touch, real English dictation, denial, playback and closed-app reminders where supported.
2. **Hosted access** — The connected Supabase accounts did not expose the target project. Check deployed policies and advisors, then use separate staging accounts for sign-in, recovery, cross-account journal and media denial, owner boundaries, expiry, revocation, reinstatement, deletion grace and repeat trial prevention.
3. **Membership** — Verify a direct paid request without a trial, owner verification, rejection, approval, inbox and email delivery with controlled test identities. Check access changes in an already open session.
4. **Recovery and limits** — Test interrupted saves across two devices, private photo restore, export while paused, storage exhaustion and retention. Record actual account, snapshot and media growth, free capacity and delivery quotas. Verify failure preserves the last good copy. Avoid automatic paid upgrades.
5. **Scope and approval** — Keep albums and sharing off until their separate hosted checks and entitlement mapping pass. Confirm deferred scope and obtain explicit approval for the release revision. After publication repeat guest, sign-in, save, restore and account boundary checks with test accounts.

## Historical rollback for the pre-palette Daily log client

For a regression in the tested client, preserve unsaved edits privately and verify a backup first. Confirm the deployed index still matches the candidate. If it has changed, review intervening changes before choosing a rollback. In a clean full clone use a separate review branch.

```sh
git fetch origin main
git switch -c review/rollback-daily origin/main
git diff --exit-code 0f5d7d1e32c0da1da1f11e9f13550a7676d31d24 -- index.html &&
node h3.test.cjs &&
git restore --source=f186b9f8ae3f752832dcf4b1c89413296ea5dfd4 -- index.html
git diff --stat
```

Stop on failure. Review only the index change, run the previous revision’s matching tests in isolation and smoke-test the restored app against staging. Submit the single file for review. Preserve journal rows, payments, memberships and database policies. Never restore a member archive as part of a code rollback. After approval and deployment compare the served file to the previous index, then check guest restrictions, sign-in, a synthetic save and reload, photo restore and account isolation. If these fail, hold rollout and investigate before accepting further writes.
