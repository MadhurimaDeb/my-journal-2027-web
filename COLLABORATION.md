# Collaboration · shared access on every paid plan

**G1 through G3 are implemented for isolated review.** The agreed model gives every active paid host an included allowance of free collaborators. Only the host pays for additional capacity. Sharing and add-on checkout are not live. Existing personal journal prices and manual approval remain unchanged.

## G1 review and release hold

In the developer preview, **Shared lists · Preview** is a fictional sample for signed-in accounts. No invitation or shared task is sent to the server. The [web client](index.html) calls `shared_tasks_g1` only in builds with the sharing service enabled. [The SQL draft](shared-g1.sql) creates a separate schema and a fixed set of operations. It does not read journal rows, write personal plans or use the personal backup pipeline. New lists start empty. G2 supports multiple lists per eligible host. No sharing is deployed.

- A host enters a verified sign-in address, a display name and a role. The preview shows the scope before creation. Invitations last seven days. Recipients sign in and open **Shared with me**. No email is sent. The list title and host email are visible before acceptance. Participants see one another’s display names and roles. Only the host receives the invitee email directory.
- Accepted access follows the verified account ID. A host can cancel a pending invitation, change a member’s role or revoke access. Leaving or revocation unassigns the person’s tasks. Existing comments and attribution remain. The activity panel shows the last 30 task events. The host is not an assignment option in this slice.
- Every operation checks the signed-in account and current host eligibility. Writes serialize per list. Task version mismatches reject stale edits. An open list checks its version every 20 seconds while visible. Closing or hiding the tab clears the sharing view. Previously seen material cannot be recalled.
- G2 serializes invitations and acceptances on the host allowance row. A pending address counts once across lists and resolves to a verified account when available. Accepted memberships use the account ID. Host counts appear on refresh. The private allowance defaults to five. A trusted operator can set a different included count. A normalized unique reference identifies one pack, and only approved rows add places. No client may edit either table. This is a fresh database draft. Do not reapply it over existing data.
- With PostgreSQL 17 binaries on PATH and postgres@3.4.7 installed in a disposable workspace, run `node shared-g2-race.test.mjs`. The test starts a temporary socket-only cluster and verifies that a second session waits before losing the final place. Rehearse downgrade handling and operator approval with staging data before enabling requests.

## G3 · One shared copy

A host with personal access selects a visible row, reviews the fields and creates a separate copy. The client builds the request from an allowlist and checks that the source still matches at confirmation. The service accepts a new item without a journal identifier. It never reads the journal. A new permission scope holds exactly one progress record. Standard list additions and edits cannot expand that scope.

| Example | Eligible source | Shared fields |
| --- | --- | --- |
| Project | Hobby entry | Title and date |
| Tracker | Ritual | Title and date |
| Event | Task | Title and date |
| Goal | Bucket list entry | Title and date |
| Trip | Travel entry | Title and departure date |
| Album | Memory | Title and date only, no images |
| Expense | Shared split | Title, date, converted amount and journal currency |

The pending recipient sees the category, host email, role, nickname and expiry. The title and amount stay hidden until acceptance. The invitation requires the version the host reviewed. All accepted participants see the copy, names, roles, comments and recent changes. Commenters may post. Editors may also set Open, In progress or Done. Those states have no effect on the original or on payments. Only a host may invite or change access. Copies count toward the same host allowance as lists.

The next server request after removal denies access. An already open tab uses the existing 20-second access check. Verify this on real devices. Private attachments, custom tracker fields, health records, notes, account balances, and parent or sibling items are excluded. A title or comment can still contain personal details, so review what you type. Do not enable photo sharing until storage authorization and revocation are verified.

### Required before release

Both Supabase connections denied schema inspection. The migration’s empty `journal_g1.entitlements` view deliberately grants nobody access. Replace it in a staging migration only after verifying the authoritative membership and account status sources. Use one row per user, including verified free accounts. Project **uid** as the authenticated UUID, **blocked** for account restrictions, **paused** for suspended hosting, **plan** as the trusted owner, monthly, lifetime or non-host plan, and **ends** as the paid monthly cutoff with time zone. Personal expiry alone does not block joining. Never derive owner access from client-supplied values. Keep the private schema outside exposed API schemas.

Review deletion and retention for shared content before release. The draft retains attribution and suspends lists whose host no longer exists. Confirm host transfer, final capacity and export policy. Rehearse real authentication, grants, concurrent edits, role changes and revocation across devices. Check security advisors, permissions and deployment rollback before any public rollout.

Run `node test.cjs` for the app. For the isolated database test install `@electric-sql/pglite@0.6.4` in a disposable development workspace and run `node shared-g1.test.mjs` beside the SQL file. The test creates fictional identities and a test-only membership projection. It needs no Supabase credentials.

## Who can collaborate

| Account | Host | Join another host’s shared content |
| --- | --- | --- |
| Signed out | No | Sign in and verify the intended account first |
| Verified, no paid plan, trial or awaiting approval | No | Free with an accepted invitation |
| Active monthly or lifetime | Yes, same included allowance | Free with an accepted invitation |
| Lapsed personal plan | Hosting suspended | Existing invitations from eligible hosts can continue |
| Account blocked or access explicitly revoked | No access within the revoked scope | No access within the revoked scope |
| Platform owner | Complimentary hosting | Requires an invitation like everyone else |

Show invited users a Shared with me view. Joining never starts a trial, consumes trial eligibility, opens a private journal or unlocks hosting. Existing personal entitlements remain independent. No invitee payment prompt. The host chooses the role.

## Included allowance and optional expansion

Proposed configurable defaults from the brief are five people included and ₹200 per additional group of five. The billing interval and duration of purchased capacity are undecided. Keep purchases disabled until those terms are approved and visible.

| Distinct invited people per host | Extra packs required in total | Total add-on price at example rates |
| --- | --- | --- |
| 0–5 | 0 | ₹0 |
| 6–10 | 1 | ₹200 |
| 11–15 | 2 | ₹400 |
| 16–20 | 3 | ₹600 |

- Count a person once per host across spaces, trackers and project invitations, regardless of role or personal subscription. Exclude the host. Reserve a spot for a pending invitation. Release it after cancellation, expiry or removal of the last grant. Reusing a spot costs nothing. Do not count a name entered only to split a bill.
- Show the host a usage counter and the options to manage invitations or add capacity. For example, “5 of 5 places used. Free up a place or add 5 for ₹200.” No automatic charge. Offer the same terms on both paid plans.
- Only charge for additional packs beyond those already held. Use the existing manual payment verification process with a separate purchase record. Apply each approved purchase once, even on retries. Declined or pending requests do not increase capacity. Buying capacity never changes the host’s personal plan.
- Test the fifth, sixth, tenth and eleventh person, duplicate invites across spaces, simultaneous requests for the last place, removed collaborators, reused places and repeat approval of one payment reference.

## Sharing boundaries

- Each member keeps a private journal. Create a shared space or explicitly select a tracker, project, list, event, trip, goal or album. Show a preview of exactly what recipients will gain. An item-only invitation gives no access to its parent or siblings.
- The space owner can invite, change permissions and revoke. Viewers read. Commenters can also comment. Editors can add, update and complete shared records. Only the space owner can expand sharing, permanently delete a space or manage invitations. Show effective access before changes, including any inherited permissions.
- An expense participant can be a label without a login. A split, assignment or household label never grants access. Share selected household amounts and transactions without disclosing bank balances, card details or unrelated ledger entries. Keep personal diary, health, account and payment records outside shared spaces.
- Invitations must be accepted by the intended verified account. Use expiring, single-use invitations with cancellation. No public access links. The platform administrator manages eligibility and limits without gaining access to journal content.
- Suspend shared reads and writes for everyone if the host loses eligibility. A collaborator’s personal subscription expiry alone never removes an invitation. Losing a grant or having an account blocked still stops the affected access. Preserve entries and attribution. Renewal must never restore explicitly revoked grants. On downgrade, ask the host which spaces and members to retain before resuming over-limit sharing. Keep personal export and recovery available under the existing policy.

## Implementation sequence

1. **Before shared features** confirm allowance, pack price, billing frequency, pack duration after host expiry, host deletion, ownership transfer and shared export rules. Add owner-configurable entitlements and a preview of the consequences of a plan change.
2. **Data isolation** keep shared records separate from private journal snapshots. Use stable IDs, membership grants, scoped invitations, versioned edits and an activity history. Enforce host eligibility, verified participant identity, account restrictions, accepted grant, scope and role on the server for every read, write, attachment and subscription. Check capacity atomically at invitation and acceptance. Keep private backups free of other members’ content. Restoring a backup must never recreate permissions.
3. **First working slice** use a fictional paid host and a verified free invitee for a shared task list with assignment, comments, completion, conflicts and revocation. Show Personal and Shared separately in Today. Keep the host’s private journal invisible to the other account.
4. **Extend after isolation passes** add groceries, calendar, projects, wishes, travel and albums. Add shared budgets and expense settlement after testing private ledger boundaries. Include shared content in search, reminders, analytics and Companion only within the current viewer’s authorised scope.
5. **Release gate** test guest, trial, monthly, lifetime and owner combinations, wrong recipient, forwarded or expired invitation, concurrent last-seat acceptance, role downgrade, host expiry, participant plan expiry with continued shared access, renewal, revocation in an open tab, photo access and backup restore. Verify a removed participant cannot receive later updates. Explain that previously downloaded copies cannot be recalled. Require release approval before production rollout.
