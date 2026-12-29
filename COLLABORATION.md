# Collaboration · proposed release requirements

**Planning only.** Sharing is not enabled. Existing plan prices, personal journal access and manual approval stay unchanged. Confirm the eligibility rules and capacity limits before implementing them.

## Who can collaborate

Proposed default: both the host and each participant need an active, admin-approved paid membership. An invitation never activates a subscription. A trial is optional and is never a prerequisite for paying.

| Membership | Host | Join |
|---|---|---|
| Guest or awaiting approval | No | No |
| Approved seven-day trial | Fictional sharing demo only | No real shared data |
| Active monthly | One space with up to two other members | Invited spaces and individual items |
| Lifetime | Multiple spaces with configurable member limits | Invited spaces and individual items |
| Paused, expired or revoked | Sharing suspended | Access suspended |
| Platform owner | May host without payment | Requires an invitation to another member’s space |

The proposed monthly cap counts distinct people across all shares in the hosted space, including individual items and pending invitations. Item sharing cannot bypass the cap. A lifetime subscription never overrides a host’s permissions. Set lifetime limits after measuring data and media usage. A cancelled monthly plan remains active until its paid-through date unless paused or revoked.

## Sharing boundaries

- Each member keeps a private journal. Create a shared space or explicitly select a tracker, project, list, event, trip, goal or album. Show a preview of exactly what recipients will gain. An item-only invitation gives no access to its parent or siblings.
- The space owner can invite, change permissions and revoke. Viewers read. Commenters can also comment. Editors can add, update and complete shared records. Only the space owner can expand sharing, permanently delete a space or manage invitations. Show effective access before changes, including any inherited permissions.
- An expense participant can be a label without a login. A split, assignment or household label never grants access. Share selected household amounts and transactions without disclosing bank balances, card details or unrelated ledger entries. Keep personal diary, health, account and payment records outside shared spaces.
- Invitations must be accepted by the intended verified account. Use expiring, single-use invitations with cancellation. No public access links. The platform administrator manages eligibility and limits without gaining access to journal content.
- Suspend shared reads and writes for everyone if the host loses eligibility. Suspend only the affected participant if their plan lapses. Preserve entries and attribution. Renewal must never restore explicitly revoked grants. On downgrade, ask the host which spaces and members to retain before resuming over-limit sharing. Keep personal export and recovery available under the existing policy.

## Implementation sequence

1. **Before shared features** agree on eligibility, seat counts, renewal, host deletion, ownership transfer and shared export rules. Add owner-configurable entitlements and a preview of the consequences of a plan change.
2. **Data isolation** keep shared records separate from private journal snapshots. Use stable IDs, membership grants, scoped invitations, versioned edits and an activity history. Enforce both parties’ effective plan, scope and role on the server for every read, write, attachment and subscription. Check capacity atomically at invitation and acceptance. Keep private backups free of other members’ content. Restoring a backup must never recreate permissions.
3. **First working slice** use two fictional paid members for a shared task list with assignment, comments, completion, conflicts and revocation. Show Personal and Shared separately in Today. Keep the host’s private journal invisible to the other account.
4. **Extend after isolation passes** add groceries, calendar, projects, wishes, travel and albums. Add shared budgets and expense settlement after testing private ledger boundaries. Include shared content in search, reminders, analytics and Companion only within the current viewer’s authorised scope.
5. **Release gate** test guest, trial, monthly, lifetime and owner combinations, wrong recipient, forwarded or expired invitation, concurrent last-seat acceptance, role downgrade, host expiry, participant expiry, renewal, revocation in an open tab, photo access and backup restore. Verify a removed participant cannot receive later updates. Explain that previously downloaded copies cannot be recalled. Require release approval before production rollout.
