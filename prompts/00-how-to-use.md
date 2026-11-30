# How to use this kit

1. Create a new GitHub repo for your business (ideally under a free GitHub
   organisation in the business name, not your personal account).
2. Copy this whole folder into the repo root (CLAUDE.md, prompts/, scripts/).
3. Open it in VS Code with Claude Code and say:

   > Read CLAUDE.md, then do prompts/01-foundation.md. Stop at each CHECKPOINT and show me.

4. One prompt per session. Review, merge, then start the next with a fresh session.

| # | Prompt | You get |
|---|--------|---------|
| 01 | foundation | Repo, brand tokens, data + auth choice, deploy, snapshot script |
| 02 | brand-and-own-glowup | Name shortlist checks, design system, logo/icon set, your own site's before/after |
| 03 | public-site | Home, case studies with drag slider, packages, FAQ |
| 04 | package-builder | "Build your package" configurator + intake survey that creates a lead |
| 05 | portal-core | Sign-in, admin + client views, 12-stage tracker, revision rounds |
| 06 | onboarding-uploads | Media dropzone, content forms, inspiration links, account checklist |
| 07 | stripe | Packages + add-ons in Stripe, deposit/balance/hourly invoices, GST |
| 08 | handover-pdfs | The 7 client PDFs with clickable links, generated per client |
| 09 | glowup-capture-and-reels | Before/after capture, scorecards, Remotion reel templates |
| 10 | client-site-template | The reusable $0-to-run client stack (static Next + Sanity + Resend on Cloudflare) |
| 11 | watchdog | Free nightly monitoring of every client site, alerts into the portal |
| 12 | makerbuild-to-cloudflare | Moves the Maker Build site onto the $0 stack, ready to hand over |

Order matters for 01-08. 09-12 can run in any order once 01 is done.
