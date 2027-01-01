# My Journal 2027 · Implementation order

## Phase 15 · First use and member feedback

| Step | Behaviour | Evidence |
|---|---|---|
| 15A | Inline Google and email access, signup, recovery, tour and plan handoff | Form mode, selected plan and guest privacy tests |
| 15B | Six guided entry paths, with the existing editor performing the only write | Browser walkthrough checks one save per path |
| 15C | Private, server-selected survey occasions | [Postgres fixture](feedback15.test.mjs) checks authorization, timing, pending orders, replay and deletion |
| 15D | Owner dashboard with aggregate ratings, topic counts and escaped comments | Owner rendering and non-owner denial tests |
| 15E | Release verification | [Evidence and remaining checks](RELEASE.md) |

The [feedback migration](supabase/migrations/20270102120000_journal_feedback.sql) depends on the existing journal membership schema, the Phase 13 private schema and the approved-account access function. It uses no journal content. Responses are separate from both the journal and the account-linked completion markers. Application code checks the current session again after each asynchronous request.

## Phase 14 · Daily use

| Step | Implementation | Verification |
|---|---|---|
| 14A | Compact Today, priority row, early daily cards and annual view | Dock clearance, taps, undo and hidden cards |
| 14B | Search and expandable fields in new entries | 31 form measurements, FormData and scheduling tests |
| 14C | Themed chapter illustrations and personal entry summaries | 52 routes and five subscription states at four widths |
| 14D | First-run chooser and editable starter titles | Fictional trip draft leaves journal untouched |
| 14E | Sentence boundaries and negation handling | Command regression cases |
| 14F | Membership guidance and separate approval counts | Checkout states, pending requests, unavailable queue and pack approval |
| 14G | Cross-order receipt guard and recovery tests | Two PostgreSQL sessions, upload interruption, archive compatibility and live privilege check |

See [release evidence](RELEASE.md) for the limits of the automated checks.

## Phase 13 · Online release

| Step | Work | Evidence |
|---|---|---|
| 13A | Album editor and private upload service | Hosted privileges, photo isolation, upload and reload in fixtures |
| 13B | Verified invitations and paid hosting | Membership projection, role and revocation tests |
| 13C | One-time collaborator packs | Duplicate and self-approval rejection, expiry and renewal, last-place contention |
| 13D | English dashboard layout and tracker formula tester | Live preview before saving, formula samples |
| 13E | Mobile controls and photo layout | Six Chrome widths |
| 13F | Service and recovery review | [Release evidence](RELEASE.md) |
| 13G | Release on main and published client comparison | Physical and live service checks remain open before broad promotion |

## Phase 12 · Developer preview

| Step | Implementation | Verification |
|---|---|---|
| 12A | Optional period plans in the existing online journal, validated on import | Year boundaries, leap days, project continuity and archive round trip |
| 12B | Year setup and progress against dated logs | Save and open individual months |
| 12C | Monthly defaults, explicit copy, blank plans, pause controls and goals | Inheritance, independence, completed rituals and resumed schedules |
| 12D | Meal calendar, source, recipes, shopping, prep and menu copies | Dated ingredient demand, move, reminder date and completion |
| 12E | Diary and book reading views over journal entries | Search, rendering, page layout and editing shared records |
| 12F | Collage editor, annotated pages, calendar, timeline and gallery | Source links, hidden data, placement, drawing and undo |
| 12G | Private notebooks with themes, covers, bookmarks and dividers | Backup, reset and default exclusion |
| 12H | Monthly magazine and annual chapters | Reflections and original entry selection |
| 12I | Print layouts and browser PDF export | Print isolation and Chrome PDF rendering |
| 12J | Mobile and desktop integration | Fictional journeys, touch and restore |

See [the user guide](README.md) and [verification notes](RELEASE.md).

## Phase 11 · Earlier review

The older review below records the starting point for Phase 13. Follow [current sharing rules](COLLABORATION.md) and [the latest release notes](RELEASE.md) for service activation and verification.

## Navigation for every section

Give each main activity its own page with the journal navigation available. Open the corresponding detail page from its dashboard widget. Keep one-tap actions directly on Today. Reserve dialogs for quick edits, selections and confirmations. Check the page and its return path at both phone and desktop widths when working through each remaining section. B2 applies this pattern to the eight daily trackers. B3 adds direct access to Work day and a dedicated Focus page. Other sections still need individual review.

## How we close an item

1. Start from the last verified revision. Use fictional records and keep real journals, secrets, screenshots of private data and reference clips out of GitHub.
2. Implement one row and run targeted tests plus the existing regression suite. For screens, check narrow and wide layouts, keyboard use, contrast and reduced motion. For stored data, test sync, failure, retry and restore. For sharing, test access from a separate account.
3. Record the commit, behaviour, evidence and open checks in the README. Mark work **In review** until the stated checks pass. Keep physical device evidence separate from simulation. Show a preview for design decisions.
4. Mark the row complete and advance the next item. Keep the old versions and public site unchanged until release approval.

## 11A · Protect existing journals and agree on Today

| Order | Change | Ready when |
|---|---|---|
| A1 · Complete in review | Build a read-only import report for earlier V2, integrated V3 and current web backups. Count converted, partially converted, archive-only and invalid records by section. | Fictional fixtures include dated tasks, a timed event, reading history, money, medicines, trips and photos. Counts reconcile to the inputs. Invalid files fail safely. Preview and cancel leave the journal and server untouched. |
| A2 · Complete in review | Expand conversion in small batches. Start with task dates, events and reading history, then daily logs, money, trips, media and custom trackers. Preserve the original archive. | Compare dates, totals, images, links and histories. Repeat import produces no duplicates. Explain every unsupported field before replacement. |
| A3 · Complete in review | Complete account-aware restore, verified current safety copy, reset options, unsaved form warnings and undo. | A stale or unrelated copy cannot overwrite data. Rehearse a failed upgrade and rollback. Undo restores linked items. Test closing a changed form. |
| A4 · Design accepted | Revise Today with original artwork. Show a structured annual desktop view, a phone daily log, grouped navigation and a shared visual language for Everyday and Creative. | Compare the same fictional day on phone, tablet and desktop in light, dark and reduced motion. Obtain visual approval before expanding the design. |

## 11B · Make a full day easy to log

| Order | Change | Ready when |
|---|---|---|
| B1 · Complete in review | Connect approved Today to signed-in records. Add device start preferences, Still open today, quick add, separate task and routine progress and collapsible Done. | Overdue, undated, skipped and completed items behave correctly. Editing here or in Tasks updates both views once. |
| B2 · Complete in review | Add selectable water, meals, mood, movement, sleep, care, medication schedules and counters. Include an illustrated filling glass and optional flowers for completed routines. | One tap and undo survive a saved reload. Confirm on two physical devices before release. Bedtime across midnight, time changes and two independent medicine schedules remain accurate. |
| B3 · Complete in review | Add actual start/end work, recurring shifts, commute buffers, quiet mode, finish reminders and resumable focus and rest with optional garden or candle visuals. | Reload during a break, finish once and verify focus minutes and restored prompts. |
| B4 · In review | Extend Speak to daily commands including water, task completion and rescheduling. Use the same actions as manual entry. | A mixed command previews each change. Ambiguous tasks require selection. Cancelling or switching apps saves nothing. Verify an actual short English command on iPhone and desktop. |

## 11C · Household finances

| Order | Change | Ready when |
|---|---|---|
| C1 · Complete in review | Guide setup of people, accounts, salary dates, cards, bills, loans, investments, savings and cushion. Add one evening balance form. | A two-person household can update balances without listing every purchase. Household labels confer no account access. |
| C2 · Complete in review | Separate available cash from next-cycle projections. Handle billed and unbilled amounts, partial payments, irregular income and transfers. | Reconcile two card cycles, a December salary for January and a transfer without counting income twice. |
| C3 · Complete in review | Add salary and interest rate history, prepayments, closing dates, investment valuations, asset allocation, net worth and goal links. | Historical totals remain reproducible. Goal completion uses principal. A payoff shows freed funds once without moving money. |

## 11D · Dashboards and visual identity

| Order | Change | Ready when |
|---|---|---|
| D1 · Complete in review | Build one annual dashboard with Daily Mosaic and Year in Pixels, calendar drill-down, progress by section, comparative charts and selective report copying. | A leap year has 366 cells. Missing and zero differ. Two periods compare equivalent elapsed days. Only selected information is copied. |
| D2 · Complete in review | Add active savings jars, milestone mountains, walking paths and focus gardens. | Every illustration reflects the underlying record. Completed goals remain in history. Provide equivalent text and still views. |
| D3 · Complete in review | Apply Everyday and Creative across the app. Add palettes, fonts, monthly overrides, original lake, meadow and winter scenes, time of day and optional weather. | Preferences survive sign-in. Scenes remain legible with motion off, location denied or weather unavailable. Hidden animations pause. |

## 11E · Collections and linked projects

| Order | Change | Ready when |
|---|---|---|
| E1 · In review, live checks open | Estimate storage first. Add private media, progress, retries, multiple images per caption, covers and ordering. | Old embedded photos still open. Test export, deletion, capacity limits and denied access from another account. |
| E2 · Complete in review | Build yearly scrapbooks, freeform vision boards, photo collections and creator project boards. | Placement, crop, rotation, stickers, captions and full-board photos survive restore. Keyboard controls work. |
| E3 · Complete in review | Add trip postcards, previewed itinerary import, timelines, packing, bookings, rosters, expense exclusions and links to wishes, tasks and albums. | Import twice without duplicate stops. Excluding one traveller leaves their balance unchanged. A linked private item stays private. |
| E4 · Complete in review | Extend custom trackers with choices, formulas, progress, recurrence, relationships, history and charts. | A reading tracker handles missing totals. Invalid calculations and circular references fail safely. |

## 11F · Complete the remaining workflows

| Order | Change | Ready when |
|---|---|---|
| F1 · Complete in review | Connect movement imports, care history, recipes, pantry, home projects, garden growth albums, wardrobe and birthdays. | Both movement formats preview correctly. Plant care, shopping and replenishment updates reach the right tasks once. |
| F2 · Complete in review | Add interactive bookshelves, reading corrections, study sessions, resource links, achievements, hobby and creator calendars. | Correcting pages updates progress once. Dates link to their projects. No external publishing occurs. |
| F3 · Complete in review | Add evening closure, missed-log corrections, review reminders, linked answers and dismissible suggestions. Expand approved English commands to other ready sections. | Confirm selected changes only. No unrestricted chat, background audio or mandatory AI. A repeated prompt creates no duplicate action. |
| F4 · Complete in review | Finish the fictional walkthrough, optional privacy lock, reminder preferences, account filters, plan status, expiry, member inbox and owner review screens. | A member can skip setup, decline permissions and use the app. Trial stays optional. Full personal access stays approval-controlled. Keep UPI closed until configured. |

## 11G · Collaboration for every paid plan

| Order | Change | Ready when |
|---|---|---|
| G1 · Isolated review | Build one shared task list with server-enforced roles, verified expiring invitations, Shared with me and revocation. | Monthly and lifetime hosts have equal access. A verified invitee can join free without opening a personal journal. An unrelated account cannot read or edit. |
| G2 · Isolated review | Count unique people per host and reserve pending invitations. Handle cancellation, expiry, reused places, host suspension and optional capacity requests. | Test simultaneous last-place requests, duplicate grants and approval retries. Keep checkout disabled while terms are undecided. |
| G3 · Isolated review, selected copies only. Photo access and device revocation pending | Extend verified permissions to selected projects, trackers, events, goals, trips, albums and selected shared expenses. Add comments and change history. | Preview exact access. Private siblings, balances, health, diary, backup and payment details remain inaccessible. Revoked users lose access on every device. |

Five people are included. Each ₹200 pack adds five places once approved, usable during active paid access.

## 11H · Release rehearsal

| Order | Change | Ready when |
|---|---|---|
| H1 · [Simulator and desktop results](README.md#h1--device-and-accessibility-rehearsal), hardware checks pending | Run a full day on iPhone, tablet and desktop. Verify real speech, touch, keyboard, screen reader, reduced motion, performance and denied permissions. | Document device results, unresolved issues and fixes. Confirm a complete day remains possible without speaking. |
| H2 · [Isolated recovery results](README.md#h2--save-conflicts-and-recovery), staging pending | Rehearse conflicting saves, network interruptions, recovery, private media, quota limits, permission changes, subscription expiry and rollback. | Verify data and access after each scenario. Document cost limits, fixes and remaining dependencies. |
| [H3](RELEASE.md) · Prepared, release approval pending | Prepare release notes, final README, tested revision and rollback instructions. | Obtain explicit release approval before merge or publication. After approval, verify the public link, sign-in, save, restore and access boundaries. |

The app stays online-only. A live bank connection, paid AI integration, open-ended conversation and background listening are outside this plan.
