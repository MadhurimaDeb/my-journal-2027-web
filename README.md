# My Journal 2027

[Open the web app](https://madhurimadeb.github.io/my-journal-2027-web/index.html) · [Deployment history](https://github.com/MadhurimaDeb/my-journal-2027-web/actions)

**Members only.** Visitors see a read-only fictional day. After arranging payment directly with the administrator, sign in and submit the transaction reference. Do not enter banking credentials, card numbers, PINs or verification codes. The site does not process payments. Keep personal data, credentials and journal exports out of this public repository.

## Membership

1. Sign in to the account you want to use. Submit the reference from your completed payment.
2. The administrator checks the settled payment outside the app, then selects **Payment reviews → Verify and approve** or **Decline**. A reference alone never unlocks the journal.
3. Choose **Check approval** or sign in again. Declined members can resubmit. Access continues until revoked.
4. The owner can revoke membership without deleting the journal. Reload an older open tab to pick up the latest interface. Revocation blocks subsequent database access. Content already viewed or downloaded cannot be recalled.

The owner signs in with the designated Google identity. Reviews show email, transaction reference, submission time and decision. The review role cannot read other members’ journal entries through the application. Supabase enforces ownership and membership independently. The frontend source remains public.

## Release roadmap

Each phase ends with a README update recording the shipped changes, checks, limitations and next step. A working form alone does not count as a complete feature.

| Phase | Status | Completion criteria |
| --- | --- | --- |
| 0 · Separate web foundation | Complete | Fresh public repo, Pages deployment, dedicated Supabase project, owner policy and guest smoke test |
| 1 · Accounts, paid access and private saving | In progress | Email signup and confirmation, Google sign-in, session restore, password recovery, sign-out, account isolation, cross-device saves and conflict tests |
| 2 · Recovery and data ownership | Planned | Versioned backups, validated restore preview, rollback, safe reset, account export and deletion controls |
| 3 · Personalisation | Planned | Guided onboarding, regional and lifestyle settings, illustrated seasonal scenes, dashboard ordering, creative mode and mobile accessibility |
| 4 · Daily planning | Planned | Linked Today, calendar, recurring tasks, routines, reminders, focus sessions and daily closure |
| 5 · Money | Planned | Accounts, budgets, cash-flow warnings, savings, loans, portfolio, group settlements and reconciled reports |
| 6 · Wellness and home | Planned | Mood, sleep, movement, care, meals, groceries, home projects, garden and wardrobe schedules |
| 7 · Learning and creating | Planned | Nested milestones, reading history, hobbies, creator pipeline and custom trackers with validated imports |
| 8 · Travel and memories | Planned | Linked trip budgets, packing, itinerary, bucket list, private photos, vision board and timeline |
| 9 · Reviews and insights | Planned | Weekly through lifetime reviews, trends, search, reminders and account metadata without passwords |
| 10 · Companion | Planned | Confirmable natural-language actions, voice, journal questions and optional AI with clear privacy controls |
| 11 · Release checks | Planned | Physical phone and desktop tests, accessibility, storage limits, recovery rehearsal, security review and release notes |

The online edition is the priority. Existing journal versions remain separate. Desktop and commercial editions are outside this release.

## Verification log

- **Phase 0** — [Pages deployment](https://github.com/MadhurimaDeb/my-journal-2027-web/actions/runs/52291437860) succeeded. A guest reflection appeared on Today and cleared on refresh. Database checks confirmed row security, an owner policy and no anonymous table reads. The Phase 1 isolation test used two temporary identities and rolled back the transaction.
- **Phase 1** — [Account update](https://github.com/MadhurimaDeb/my-journal-2027-web/commit/8ae6fa9e6fae0c2be94c31be75baee9b9d11adab) deployed. The live dialog shows password recovery and same-tab session information. Google sign-in is enabled through a dedicated Google Cloud project. The public sign-in button reached Google’s account chooser. Supabase recorded a successful Google sign-in. The email confirmation callback opened onboarding and the test account saved a reflection.

### Phase 1 verification checklist

- [x] Run `node test.cjs` with Node 22+ for view rendering, provider visibility, recovery routing, OAuth routing, signup handling, account loading and stale-save rejection using mocks.
- [x] Verify the published sign-in dialog and recovery controls.
- [x] Configure Google OAuth and reach the live Google account chooser.
- [x] Confirm Google authentication in the backend and email signup in the live app.
- [x] Verify refresh, sign-out and a successful sample save.
- [x] Test owner-only reads and writes with two authenticated identities in a rolled-back transaction.
- [x] Race two live sessions. The first save succeeded and the stale save was rejected.
- [x] Simulate disconnection, retry and a lost server acknowledgment in `node test.cjs`.
- [x] Verify the Google callback opened onboarding with a Sign out control.
- [x] Enforce membership and ownership in Supabase. Live rollback tests covered pending writes, self-approval, approval without payment verification, approved access, owner privacy and revoked reads.
- [x] Run automated guest, pending, approved, owner and revocation interface tests.
- [ ] Verify password reset delivery, password update and subsequent login. Supabase returned its email rate limit on both attempts.
- [ ] Verify a second physical device reads the saved entry. Two tabs on one device were used for the conflict test.

Keep OAuth secrets in Supabase’s provider settings. Never paste them into an issue, source file, test fixture or commit.
