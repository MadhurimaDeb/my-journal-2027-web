# Collaboration · shared access on every paid plan

**Planning only.** The agreed model gives every active paid host an included allowance of free collaborators. Only the host pays for additional capacity. Sharing and add-on checkout are not live. Existing personal journal prices and manual approval remain unchanged.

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
