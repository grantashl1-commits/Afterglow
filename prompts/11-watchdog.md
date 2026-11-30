# 11 Watchdog: free monitoring for every client site

Goal: I hear about problems before clients do, with evidence, and nothing costs
the client anything.

1. A separate repo `watchdog` (public, so GitHub Actions minutes are free) with
   `sites.json` (client slug, live URL, key pages, a keyword that must appear,
   Studio URL, domain).
2. Nightly GitHub Action (Playwright):
   - every key page returns 200, has the keyword, no console errors, all images load
   - contact form renders (do NOT submit it)
   - Studio URL loads
   - SSL expiry and domain expiry (warn at 30 days)
   - Lighthouse scores; warn if a score drops more than 10 points
   - screenshot diff against the baseline (warn above 2% changed pixels)
3. On failure: open (or update) a GitHub issue labelled with the client slug, with
   screenshots, console log and diff attached; email me via Resend; POST to my
   portal's webhook so the client card turns red.
4. Every run commits `reports/latest.json` (keeps the scheduled workflow alive; GitHub
   disables schedules in repos with 60 days of no activity) and the portal shows the
   last run time.
5. Uptime every 5 minutes: set up UptimeRobot free monitors (document the steps; I
   click them in), alerting my email.
6. Monthly "all good" email to each client from the portal, with their uptime and
   scores. Calm, two lines, no jargon.
7. Fix flow doc: open Claude Code on the issue, branch, preview, client approves the
   quote in the portal, merge, invoice the hours.

CHECKPOINT: point it at the Maker Build preview, break a page on purpose, show the
issue, email and red card.
