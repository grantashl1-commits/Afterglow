# 12 Move Maker Build onto the $0 stack (run inside the makerbuild repo)

Context: `grantashl1-commits/makerbuild` is Next.js 16 + Sanity + Resend, built
for Vercel. To hand it over at $0/year it moves to Cloudflare Pages as a static
site. Read `docs/HANDOVER.md` and `docs/CMS.md` first.

What needs changing, specifically:
1. `next.config.ts`: `output: "export"`, `images.unoptimized: true` (the site uses
   `next/image` everywhere via `src/components/ui/Picture.tsx`; local images are
   already sized; switch CMS images to `@sanity/image-url` URLs with width params).
   Remove `allowedDevOrigins` only if it breaks export (it is dev-only).
2. `src/app/api/contact/route.ts` -> `functions/api/contact.ts` (Cloudflare Pages
   Function, same validation + honeypot, Resend via fetch). Keep the form posting
   to `/api/contact`.
3. `src/app/api/revalidate/route.ts` -> delete. Replace with a Sanity webhook that
   calls the Cloudflare deploy hook. Remove `next: { revalidate }` options in
   `src/lib/cms.ts` (build-time fetch only).
4. `src/lib/social.ts` (Instagram grid): fetched at build time; add a GitHub Action
   that calls the deploy hook daily so the grid stays fresh.
5. `/studio` route (`src/app/studio/[[...tool]]`): remove from the export and deploy
   the Studio with `npx sanity deploy` to `makerbuild.sanity.studio`; link it in the
   footer and in `docs/CMS.md`.
6. `[slug]` pages already use `generateStaticParams`; confirm every route exports.
7. Video files in `public/media/video` are all under 25 MB (Cloudflare limit); add a
   check script that fails the build if any file is over 24 MB.
8. Update `.env.example`, `docs/CMS.md` and `docs/HANDOVER.md` for Cloudflare
   (deploy hook URL, Pages env vars, Resend key as a secret).
9. Deploy to MY Cloudflare account first, click through every page on a phone, run
   `npm run glowup:capture` for the "after".

Then follow the handover checklist: accounts call, repo transfer, connect the
client's Cloudflare, DNS (keep Google Workspace MX/SPF/DKIM/DMARC records), 301
redirects from old URLs, Search Console + sitemap, training, Watchdog enrolment.

CHECKPOINT: static build passes, the contact form works on the Pages preview, a
Studio publish triggers a rebuild that goes live.
