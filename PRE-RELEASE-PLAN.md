# My Journal 2027 · Before release

**Original planning baseline.** See [H3 release results](RELEASE.md) for current behavior and open checks.

 Follow the [implementation order and acceptance checks](IMPLEMENTATION.md). Phases 0–10 delivered the foundations and core trackers. A member still has to open several forms to finish a day. The desktop opens the same Today page as the phone. The first milestone is one complete day that works across both devices, including an evening financial check-in.

[Audited application](https://github.com/MadhurimaDeb/my-journal-2027-web/blob/8db4a570556c75d99a0229a49a22cb1a4b4b94a1/index.html) · [Regression suite](https://github.com/MadhurimaDeb/my-journal-2027-web/blob/8db4a570556c75d99a0229a49a22cb1a4b4b94a1/test.cjs) · [README](README.md)

This audit maps all 50 inventory sections and the earlier design and workflow decisions to the web app. The inventory’s descriptions of older versions are historical context. The web source and tests matched GitHub and all 20 existing test groups passed locally. This was a source and regression audit. It did not repeat live device, backend or security checks. No personal records, original conversations or private reference media belong in the repository.

## Scope decisions

- Keep the online journal, one private workspace per account, the fictional guest sample, Google and email access, manual payment verification and owner-approved access. A trial is optional. Pausing access preserves records. Retain backup, restore and member export.
- Keep the journal usable without a paid AI service, bank credentials, access to a work calendar or a second household login. A household is a way to organise records. It does not grant another member access.
- Use a quiet Everyday mode by default. Creative mode can add stickers, collage layouts and motion. No required affirmations, health details, portraits, partner information or career planner.
- A direct AI provider, live market feed, creator trend searches, external publishing, email reading and an offline edition are outside the proposed release. The manual prompt workflow remains available. No new provider or charge is authorised by this plan.

## Build order and completion tests

These are proposed additions before final QA. None is marked delivered. Each batch gets its own preview, tests and README update. Complete the data and restore work before changing saved formats. Design review can run alongside that work.

### 11A · Protect existing journals and preview Today

**Build first.** Rehearse a versioned, repeatable migration on fictional copies with old rows, private photos, custom trackers and earlier V2 exports. Give records stable identifiers. Preserve existing task links. Where a title matches more than one record, ask which one to link. Add undo for ordinary deletion, including the row’s links and photo. Keep complete journal reset and account deletion separate.

Make a visual-only Today prototype at phone, tablet and desktop sizes. Show the same fictional day in Everyday and Creative, light and dark, with a reduced-motion version. Get visual approval before applying the design to other sections. No changes to calculations, access or live data in this preview.

**Pass when** importing the same fixture twice creates no duplicate IDs, an older export still restores, deleting and undoing restores all relationships, and a failed migration leaves the original usable. Record rollback steps and before/after screenshots.

### 11B · Daily taps and work mode

Phone opens Daily log. Tablet and desktop open the annual overview from 11D. Allow an explicit preference on every device. Use a left navigation rail on wider screens, keep its scroll position, tuck sync status into it and keep mobile controls clear of the keyboard and screen edges.

Add a configurable **Still open today** list with separate task and ritual progress. Collapse completed rows into Done with undo. Include due and overdue tasks, exclude undated items, and keep missed rituals on the original day. Give skipped, missed, unlogged and zero distinct meanings. Offer a compact day planner and a dated collage with the same underlying entries. Add chosen weekly reset days, a one-week follow-up for open tasks and a one-tap link back to the correct source.

Support bedtime and wake timestamps, water and custom counters, food choices, mood, movement, care and multiple independently scheduled medicines. Let members choose which appear. Reuse the same dated records everywhere. Persist the start of sleep before closing the tab and allow correction after waking.

Add Start work and End work, repeating office/home schedules, preparation and commute buffers, overrides, quiet mode, a finish reminder and an optional candle-style focus timer. Restore the timed session after reload without logging the same minutes twice.

**Pass when** a fictional member logs bedtime, closes the app, wakes on another device and sees the correct duration once. Test midnight, a daylight-saving transition, a skipped ritual, an early work start, an overnight shift and a backdated correction. Tapping Done removes an item from the open list while preserving the historical result.

### 11C · Household money without daily transaction entry

Guide setup once through owners, income and credit dates, accounts, cards, fixed obligations, loans, scheduled investments, savings and cushion. Reuse the labels on Today. One form shows the previous balances, card outstandings and statement state. Save only changed values as a dated batch. Separate a missing update from a confirmed unchanged balance. Keep transaction entry optional.

Show **available now** separately from **next cycle forecast**. Use the existing cycle boundary. Allocate billed and unbilled amounts to the correct payment cycle, show statement generation and due dates, handle partial payments, and prevent counting card purchases, transfers, deposits or repayments twice. Label unexplained balance movements as unreconciled. Never infer an expense category from a balance change.

Add effective-dated salary and rate changes, irregular income, prepayments, remaining instalments, projected closing month and actual interest. Notify once when a goal reaches its principal or a loan closes. Show the amount freed for reassignment without moving it. Add dated investment valuations, goal links, asset allocation, net worth, fixed versus variable spending and savings-rate trends. Show missing history as unknown.

**Pass when** a two-person fixture works without itemised spending. Test a salary on 31 December assigned to January, two cards with different cycles, a partial payment and an internal transfer. With a 30,000 cushion, test a negative balance, 29,999 and exactly 30,000. For a fictional 100,000 forecast less 50,000 commitments and 20,000 bills the result must be 30,000. Paying a bill from the bank must reduce both cash and the outstanding reserve once.

### 11D · Visual dashboard and journal identity

Build one read-only annual dashboard for tracked sections. Give it a single **Daily Mosaic / Year in Pixels** switch and an activity selector. Show all 365 or 366 dates, including empty days. Offer weekly, monthly and annual comparisons, date drill-down, readable line and bar charts, allocation rings and a text equivalent. Do not repeat Memories, Vision board, Look back or Companion as meaningless progress cards.

Display savings jars only for unfinished goals with positive targets. Fill from principal, keep returns separate and move completed jars into achievement history. Keep edits on source pages. Each section gets relevant progress, imagery and the next useful action. Calendar defaults to events with a routines toggle. Show just a portfolio summary in Money.

Apply the approved Today design across Compact, Analytics and individual sections. Provide optional custom fonts, editable colour codes, light/dark variants for each palette and monthly overrides. Add Auto and Custom scenery with meadow, pond, night and winter choices, time and opt-in weather effects, header visibility, motion strength and reset. Use original artwork, varied section images and brief action feedback. Pause hidden animation. Keep weather optional, cache requests, retain attribution and fall back to local time.

**Pass when** a leap-year chart has 366 cells, an unlogged value differs from zero, and a completed jar leaves the dashboard without deleting its goal. Verify the chosen font and palette after sign-in, keyboard navigation, reduced motion and a denied weather request.

### 11E · Scrapbook, travel and custom trackers

Move new media into private, owner-scoped storage after estimating capacity and testing export and deletion. Keep older embedded images readable. Add multiple photos per caption, per-image descriptions, upload progress, retry, reordering and a cover choice. Support whole-board photographs with no required caption, free placement, crop, scale, rotation, stickers and accessible move controls. Save layouts by year. Keep randomised layouts stable until the member requests a reshuffle.

Add a trip prompt and validated itinerary import with preview. Show dated stops as a timeline with travel notes, booking and document reminders, a participant list and expense-specific exclusions. Link the trip, task, wish, memory and expense by ID. Extend custom trackers with editable choices, safe calculated fields, progress bars, recurrence, linked records, history, summaries and charts. Use allowlisted arithmetic and reject circular formulas.

**Pass when** three photos under one caption and a complete board survive restore and cross-device use. Another account must have no access. Reimporting an itinerary creates no duplicate stops. A shared bill split among two of three travellers leaves the third balance unchanged. A calculated reading percentage handles a missing total and cannot run arbitrary code.

### 11F · Connect the remaining workflows

Complete the gaps in the inventory table below. Prioritise compatible imports, one-tap logging and reliable links ahead of new standalone screens. Use the same underlying records for Today, the Companion and reviews. Add an end-of-day summary and scheduled review prompts. Support editing missed logs from the summary. Keep automatic suggestions dismissible.

Add an interactive fictional guest walkthrough, repeatable for members, and a short illustrated introduction. Set up optional reminders only after the in-app list works. Offer categories, time, quiet hours and Off. Check delivery feasibility, privacy and free-tier headroom before enabling a push service. Use generic lock-screen text, cancel completed reminders and keep the in-app list available when permission is denied. Add an optional removable local privacy lock with a documented recovery path. Keep server sign-in and membership checks authoritative.

**Pass when** both movement formats import to the same week, a repeated grocery or plant suggestion produces one task, a changed schedule removes stale reminders, and a corrected historical day updates the right review. Verify the guide never reads or writes real entries. Test enabled and disabled lock states, lost-device sign-out and account switching.

### 11G · Collaboration

Follow the [sharing rules](COLLABORATION.md) and [step-by-step plan](IMPLEMENTATION.md). Test one shared task list before extending access to other resources. Verify identical eligibility for both paid plans, free invited access to selected items, role enforcement, revocation and capacity limits. Keep add-on checkout closed pending final terms.

### 11H · Release rehearsal

Keep new features in review branches. Update the README with evidence per batch. Use a test account and synthetic entries. Record **passed**, **failed** or **untested** for each check, with device, build and expected result. Resolve defects or obtain an explicit scope decision before treating a gap as closed.

- Test iPhone, iPad, Mac and Android, including narrow screens, rotation, keyboard, screen reader, large text, reduced motion and colour contrast. Simulator and phone-width checks remain separate from hardware results.
- Confirm guest restrictions, trial expiry, manual paid approval without a trial, revocation and reinstatement, account isolation for journal and media, owner-only administration, account recovery, deletion grace period and retained trial eligibility rules.
- Test simultaneous edits across devices, stale views, lost save acknowledgements, a disconnected session, retry, available space, large images, corrupt imports, export for paused members and a clean restore including photos. Verify a rollback from a preview build.
- Test real dictation and playback only with permission, a confirmed multi-entry save on a test account and closed-app reminders on supported devices. Confirm the app remains usable with optional services off.
- Record measured storage per account and snapshot, media growth, delivery quotas and remaining free capacity. Document what happens at a limit. No automatic paid upgrades.
- Present release notes, before/after views, known limitations and rollback evidence. Wait for explicit release approval before merging application changes. Keep checkout configuration a separate owner decision.

## Inventory cross-check

Numbers refer to the original 50-section inventory. **Core** means a working path exists with the stated follow-up. **Partial** means part of the requested workflow is missing. **Verify** means more evidence is needed. **Excluded** records a deliberate scope choice. The last column identifies the batch responsible for the remaining work.

| Section | Current evidence | Remaining work and batch |
|---|---|---|
| 1–2 · Versions and platforms | Core · dedicated web repository, Pages and Supabase | Preserve earlier versions and prove migration and cost limits in A/H. |
| 3 · Appearance | Partial · seasonal palettes, time-based Today scene, cover, creative mode | Section art, device layouts, palette and typography controls, automatic weather scenes, interaction and collage work in A/D/E. |
| 4 · Onboarding | Partial · five steps, lifestyle presets, module visibility and prompts | Turn selected preferences into editable starter schedules, daily controls and account setup with previews. Add a fictional guided tour in B/C/F. |
| 5 · Today | Partial · six reorderable cards, work strip, weather, progress and review | Centralise check-ins, completion hiding, missed fields and reset days in B/C. |
| 6 · Rituals | Core · intervals, skips and prospective changes | Add a single-occurrence time override, easy correction and history-preserving retirement in B. |
| 7 · Calendar | Partial · dated items, time zones, travel, recurring tasks and deadlines | Event-only default, annual birthday and anniversary shortcuts, conflict-aware rescheduling and work buffers in B/D. |
| 8 · Universal list | Partial · linked tasks, filters, undated tasks and postponement | Add source-aware automatic suggestions, ageing, weekly reminders, cancellation and archive without deleting history in B/F. |
| 9 · Work and study | Partial · configured blocks and focus timers | Start and end at actual times, quiet mode, reload recovery and finish prompt in B. |
| 10–11 · Money and warnings | Partial · snapshots, statements, cycle, commitments, overrides and cushion | Single household setup, consolidated check-in, future obligations and reconciliation in C. |
| 12–13 · Goals and debt | Partial · principal progress, separate returns and fixed-rate schedule | Closing dates, prepayments, rate history, completion notices, freed allocations and jars in C/D. |
| 14–16 · Investments, sharing and analytics | Partial · current valuations, splits, manual exchange rates, partial settlements and annual flows | Historical values, linked goals, net worth, trend charts and participant presets in C/D/E. |
| 17 · Wellness | Core · scheduled records and completion history | Add multiple schedules in setup, meal timing preferences, optional measurement histories and user-defined reduction counters in B/F. |
| 18 · Movement | Partial · activity rotation, rest days and dated JSON import | Accept both a weekday plan object with day, mode, minutes and exercise and a dated array with date, activity and minutes. Preserve exercise notes. Preview equipment, time, limitations, easier alternatives and optional reference links in F. |
| 19–20 · Care and reflection | Partial · expiry, restock, check-ins, sleep and mood summaries | Add usage and replenishment history, sleep timestamps, quick choices and longer trends in B/D/F. |
| 21 · Kitchen | Core · meal types, pantry comparison, leftovers, recipes and grocery tasks | Add meal source taps, cooking-day presets, a selectable reset reminder and an opt-in recipe-to-storyboard prompt in B/F. |
| 22–24 · Home, garden and wardrobe | Partial · room budgets, recurring care, plant actions, wardrobe fit and outfits | Add project purchase checklists, seasonal schedule changes, growth albums, linked plant tasks and wear history. Exclude artificial plants from care in E/F. |
| 25–26 · Learning and books | Core · topic checklists, grouped progress, page deltas and dates | Add dated study sessions, resource links, achievement snapshots, purchase-to-page-count prompt and correction of mistaken reading logs without double counting in F. |
| 27–28 · Hobbies and creator tools | Partial · practice history, creator stages, scripts, prompts and import | Add visual project pages, inspiration boards and a calendar of recording and publication dates. Keep trend research optional in E/F. |
| 29–30 · Trips and wishes | Partial · linked costs, tasks, packing, repeat goals and retirement | Add previewed trip import, daily route, group roster, stable links and trip-specific gallery in E. |
| 31–32 · Boards and memories | Partial · ordered cards and a searchable monthly gallery | Multi-image captions, free arrangement, yearly collages and full-board display in E. |
| 33–34 · Custom dashboards | Partial · five field types, templates, tracker management and JSON preview | Retain imported descriptions. Add formula validation, custom choices, record links, recurrence, history and configurable charts in E. |
| 35 · Accounts | Core · username, manager reference, review dates and status | Verify active/inactive filtering and safe deletion. Keep passwords and recovery codes out of the journal in A/H. |
| 36–38 · Companion, voice and questions | Partial · rule-based commands, selectable previews, tracker drafts and deterministic questions | Keep English commands tap-initiated and foreground-only. Add structured disambiguation, corrections to existing records, more action types, answer links and transparent date ranges. Check audio and persistence in F/H. |
| 39–40 · Proactive help and cost | Partial · timed prompts, summaries and manual AI templates | Add deduplicated suggestions for approaching deadlines, low stock and completed funding goals. Keep external models optional in F/H. |
| 41–43 · Retrospectives | Partial · six ranges, comparisons, highlights and reflections | Scheduled closure and reset prompts, historical corrections, one-page yearly overview, investment history and date drill-down in B/C/D/F. |
| 44 · Online architecture | Core · sign-in, sync, member approval and embedded photos | Rehearse private media, quotas, conflicts and revocation in A/E/H. |
| 45 · Offline edition | Excluded · online-only direction | Handle interrupted saves safely in H. Do not create a second app. |
| 46–48 · Recovery, privacy and releases | Core plus verification · export, snapshots, practice restore, deletion and access controls | Undo, optional privacy lock, migration fixtures, branch previews, backup rehearsal and rollback in A/F/H. |
| 49 · Product and access | Core · fictional sample, optional approved trial, manual monthly/lifetime plans, inbox and owner tools | Guide, clearer plan status, expiry handling, owner alerts, tablet and phone administration review in F/H. Preserve existing pricing. |
| 50 · Optional dependencies | Verify · deterministic features and manual imports available | Verify normal use without AI, bank feeds, corporate access, microphone, location or notifications in H. |

## Where to inspect the implementation

Search the pinned application above for these functions. A working helper alone does not demonstrate a complete workflow.

| Area | Functions |
|---|---|
| Day, calendar and navigation | `dashboard`, `dailyPanel`, `workRule`, `workBlocks`, `calendar`, `focusPanel`, `view` |
| Money | `financialReport`, `accountReport`, `paymentSchedule`, `progressMoney`, `portfolioView`, `groupBalances` |
| Life and learning | `movementPlan`, `shoppingList`, `plantJobs`, `studySet`, `logProgress` |
| Media, trackers and links | `entryPhoto`, `journeyRefs`, `journeyPanel`, `trackerSpec`, `parseTracker` |
| Reviews and Companion | `reviewFacts`, `reviewPanel`, `batch10`, `ask10`, `respond10` |
| Access and recovery | `limited`, `reviews`, `sync`, `checkJournal`, `packJournal`, `unpackJournal` |
