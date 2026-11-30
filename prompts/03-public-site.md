# 03 Public site

Goal: the marketing site that sells the glow-up by showing it.

Pages: Home, Work (case studies), Packages, How it works, About, Free preview
(the package builder from prompt 04), FAQ, Terms, Privacy.

1. Home hero: a full-width before/after drag slider of my best case study (start
   with Maker Build). The handle is the brand's split motif. Keyboard accessible.
2. "Show before you ask" section: the 4-step promise (free preview, you choose,
   you own it, $0 a year to run).
3. Case studies (`/work/[slug]`), content from the DB (or MDX to start):
   - before/after slider for desktop AND mobile captures
   - scorecard: speed / SEO / accessibility before -> after (count-up animation)
   - the build timelapse (frames from `glowup/progress`, scrubbed by scroll)
   - client quote, what was included, link to the live site
4. Packages page reads packages + add-ons from the DB (same source as Stripe, prompt 07).
   Copy: "One-off price. No subscriptions. Your website costs $0 a year to run."
5. How it works: the 12-stage journey as a drawn timeline (SVG, not a table).
6. Every "Get my free preview" button goes to `/start` (prompt 04).
7. SEO: metadata, OG images per case study, sitemap, robots.

Run `npm run glowup:snap` after each page.
CHECKPOINT: home + one case study + packages, desktop and mobile screenshots.
