# 07 Stripe: packages, deposits, invoices, hourly work

Goal: money flows unlock stages. NZD, GST 15% (GST-registered: show GST number on
invoices). Use the client's chosen package + add-ons from the draft quote.

1. Products/prices in Stripe mirror the DB `packages` and `addons` (a sync script
   creates/updates them; the DB is the source of truth for the website copy).
2. Accept preview (stage 4) -> create a Stripe invoice for the 50% deposit with
   line items, GST as a tax rate, due in 7 days, hosted invoice link emailed by Stripe.
3. Webhook `invoice.paid` -> stage 5 complete, onboarding unlocked, welcome email.
4. Go-live (stage 9) -> balance invoice. Paid -> repo transfer checklist unlocked.
5. Hourly work: admin creates a "job" (description, estimate in hours at $85),
   client approves the quote in the portal, I log time, Stripe invoice for actual
   hours (30 min minimum). Quote required before anything over 1 hour.
6. Fix-it Credits: optional prepaid block (e.g. 5 hours), one-off, valid 12 months,
   drawn down by jobs. No subscriptions anywhere.
7. Client "Invoices" tab: status, PDF, pay link. Admin: revenue by month.

Test with Stripe test mode + Stripe CLI webhooks.
CHECKPOINT: full test-mode run: accept -> deposit paid -> balance paid -> one hourly job.
