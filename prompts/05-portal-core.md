# 05 Portal core

Goal: me (admin) and each client (client users) signed in, seeing the same
12-stage journey for their project.

Stages (seed these per project; each has: you do / client does / portal does):
1 Spark, 2 Before capture, 3 Preview build, 4 Pitch (accept + package + consent),
5 Deposit paid, 6 Content in, 7 Build + revisions, 8 Accounts, 9 Go-live,
10 Handover, 11 After-care, 12 Showcase.

1. Auth: magic link. Roles: `admin` (me), `client` (scoped to one client).
2. Admin dashboard: pipeline board of projects by stage, filters, red/amber/green
   health (from Watchdog, prompt 11), "next action" per card.
3. Project page (admin): stage tracker, notes, files, quotes/invoices, revision
   rounds, activity log, buttons to advance a stage (some stages advance automatically
   from Stripe webhooks or uploads).
4. Client home: "Step 3 of 12" progress bar, the ONE thing they need to do now as a
   big button, their preview link, files, invoices, and a "Report a problem" button
   (after launch).
5. Preview page (stage 3/4): the preview in an iframe or link, before/after slider,
   their draft quote, Accept button (records terms + consent with timestamp + IP).
6. Revision rounds: client submits one combined list per round (items with optional
   screenshot + page URL), round counter "1 of 2 used", I mark items done. Extra
   rounds create an hourly quote.
7. Notifications via Resend: stage changes, uploads received, round submitted.
8. Audit log in `events` for everything.

CHECKPOINT: log in as admin and as a test client in two browsers; walk one project
from stage 1 to 5 (Stripe stubbed until prompt 07).
