# Afterglow

Website glow-ups for New Zealand businesses. This repo is Afterglow's own site:
the public marketing site, the before/after case studies, and the "build your
package" intake that starts every client journey.

Next.js 16 (App Router), Tailwind v4, GSAP + Lenis, Resend. Fonts: Bricolage
Grotesque (display), Inter (text), JetBrains Mono (labels).

## Run it

```bash
npm install
npm run dev
```

No environment variables are needed to run it. Copy `.env.example` to
`.env.local` to email leads through Resend.

## What's here

| Path | |
| --- | --- |
| `src/app` | Pages: home, work, work/[slug], packages, how-it-works, about, faq, start, privacy, terms |
| `src/app/api/start` | Receives the package builder, re-prices it server-side, emails you + the lead |
| `src/components/start/PackageBuilder.tsx` | The 6-step "build your package" survey with live NZD + GST totals |
| `src/components/BeforeAfter.tsx` | The signature drag slider (wipes in on first view, keyboard accessible) |
| `src/components/brand.tsx`, `icons.tsx` | Split-sun mark and the custom icon set |
| `src/config/brand.ts` | Name, contact details, rates, GST, deposit %: edit here |
| `src/content/offer.ts` | Packages, add-ons, journey stages, running costs, FAQs |
| `src/content/work.ts` | Case studies (consent-gated) |
| `scripts/` | Before/after capture, build snapshots, capture import |
| `prompts/` + `CLAUDE.md` | The agent build kit for the next phases (portal, Stripe, PDFs, Watchdog) |

## Before/after workflow

```bash
# 1. The moment a lead arrives (before their site changes)
npm run glowup:capture -- https://www.theirsite.co.nz their-slug before
# 2. After launch
npm run glowup:capture -- https://www.theirsite.co.nz their-slug after
# 3. Web-ready media + a snippet to paste into src/content/work.ts
npm run glowup:import -- their-slug
```

While building, agents run `npm run glowup:snap -- "milestone"` for timelapse frames.
First time on a new machine: `npx playwright install chromium`.

## Before launch (to do)

- Register the domain and fill in `src/config/brand.ts` (domain, email, socials, GST number).
- Maker Build is set to `consent: false`. It shows on local and preview builds only
  until they give written permission. Their "before" still needs capturing:
  `npm run glowup:capture -- https://www.makerbuild.co.nz maker-build before`, then
  `npm run glowup:import -- maker-build`.
- Prices in `src/content/offer.ts` are starting points; test them on the first clients.
- Have a NZ lawyer review `/terms` and `/privacy`.
- Check the name: NZ Companies Office, IPONZ trademarks, `.co.nz` / `.nz`, social handles.
