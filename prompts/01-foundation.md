# 01 Foundation

Goal: an empty-but-deployable app with brand tokens, data/auth wired, and the
progress-snapshot script working.

1. Scaffold Next.js (latest, App Router, TypeScript, Tailwind v4). Add GSAP,
   @gsap/react, Lenis. Copy the motion primitives pattern from the Maker Build repo
   (`src/components/motion/*`: SmoothScroll, Reveal/SplitReveal, Marquee,
   HorizontalRail, ZoomScene) as a starting point, then restyle.
2. `src/config/brand.ts`: name, tagline, domain, colours, fonts, socials, GST number,
   hourly rate (85), deposit % (50). Everything reads from here.
3. Data + auth decision. Ask me which applies, then build it:
   - A) Supabase (if I have a free project slot): Postgres + RLS, magic-link auth,
     private Storage bucket `client-uploads`.
   - B) Cloudflare only: D1 (SQLite) via Drizzle, R2 bucket for uploads with
     pre-signed URLs, magic-link auth via Auth.js + Resend.
   Schema either way: `clients`, `contacts`, `projects` (one per website job),
   `stages` (12 rows per project, see prompt 05), `uploads`, `intake_answers`,
   `revision_rounds`, `quotes`, `invoices`, `packages`, `addons`, `events` (audit log).
   Row-level security: a client user can read/write only their own client's rows.
4. Deploy to Cloudflare (Workers/Pages via the OpenNext adapter for this app, since
   it has auth + server code). Document every env var in `.env.example`.
5. Add `scripts/glowup-snap.mjs` (provided in this kit) and the npm script
   `"glowup:snap": "node scripts/glowup-snap.mjs"`. Install Playwright.
6. Add `npm run typecheck`.

CHECKPOINT: show the deployed URL, the schema, and the first snapshot in
`glowup/progress/`.
