# Standing rules for this repo

You are building the website and client portal for a NZ website "glow-up" studio.
Brand: **Afterglow**. Business details (email, domain, rates, GST) live in
`src/config/brand.ts`; never hard-code them elsewhere.

## What the business does
1. A lead sees a site we built and asks for one.
2. We capture their current site ("before"), build a free AI preview from their own
   content, and show it before any money changes hands.
3. They pick a package + add-ons, pay a 50% deposit, drop their real media into the
   portal, approve revision rounds, pay the balance, and we hand over a site they
   own and edit themselves (Sanity), running on free plans.
4. After launch we monitor it (Watchdog) and bill only for fixes, at $85 + GST/hour.

## Stack (do not swap without asking)
- Next.js (App Router, TypeScript), Tailwind v4, GSAP + ScrollTrigger + Lenis.
  Read `node_modules/next/dist/docs/` before writing Next code; this version has
  breaking changes from older training data.
- Data, auth and files for the portal: not chosen yet (Supabase, or Cloudflare
  D1 + R2 + magic-link auth; decide at prompts/05). The public site needs none.
- Payments: Stripe (NZD, GST 15%). Email: Resend. Hosting: Vercel (Pro for
  commercial use) unless decided otherwise.
- Client sites use the separate "Glow-Up stack" (prompt 10), not this app's stack.

## Rules
- Commit as yourself. Never commit as, or with the credentials of, a client.
- Never put secrets in code or in the repo. Use `.env.local` (gitignored) and the
  hosting dashboard. Every new env var goes into `.env.example` with a comment.
- Never ask a client for a password. Every service has an invite or a role.
- Nothing private in public stores (client files, phone numbers, invoices).
- Plain words in anything a client reads: "your website's code", not "repository";
  "where your site lives", not "hosting".
- Accessibility: keyboard + screen reader friendly, `prefers-reduced-motion` respected.
- No emoji in UI or copy. Icons are custom SVG from `src/components/icons.tsx`.

## Progress snapshots (the build timelapse)
After every milestone that changes what the site looks like, run:

    npm run glowup:snap -- "<short milestone name>"

It saves numbered desktop + mobile screenshots to `glowup/progress/`. Do not skip it;
these frames become marketing reels.

## How to work
- One prompt file per session. Read it fully, plan, then build.
- Stop at each CHECKPOINT in the prompt and show what you did (screenshots, URLs).
- Before finishing: `npm run typecheck`, `npm run build`, and fix what fails.
- Report: what changed, what's left, any decision you need from me.

## What already exists (v1)
- Public site: home, work + case studies, packages, how it works, about, FAQ,
  privacy, terms. Content in `src/content/offer.ts` and `src/content/work.ts`.
- `/start`: the package builder; `/api/start` emails leads via Resend.
- Case studies only show in production when `consent: true` (written permission).
- Brand: `src/components/brand.tsx` (split-sun mark), `src/components/icons.tsx`,
  tokens in `src/app/globals.css`.
- Next prompts to run: 05 (portal) onward. 01-04 are done in v1.
