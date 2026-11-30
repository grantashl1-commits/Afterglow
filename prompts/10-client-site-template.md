# 10 The Glow-Up client-site template ($0 a year to run)

Goal: a GitHub template repo every client site starts from. Base it on the Maker
Build repo (`grantashl1-commits/makerbuild`): its content layer (`src/lib/cms.ts`
with bundled fallback), Sanity schemas + seed script, motion primitives and
handover docs are the pattern. Make it generic.

Architecture (client pays nothing to run it):
- Next.js `output: "export"` (static HTML) on Cloudflare Pages, free plan.
- Images: `images: { unoptimized: true }` for local files, Sanity image CDN
  (`@sanity/image-url` with width/format params) for CMS images. No paid optimisation.
- Content: Sanity Free in the CLIENT's own Sanity organisation. Studio deployed with
  `sanity deploy` to `<client>.sanity.studio` (free), linked from the site footer.
- Publish -> live: Sanity webhook calls the Cloudflare Pages deploy hook; rebuild in
  about 2 minutes.
- Contact form: a Cloudflare Pages Function (`functions/api/contact.ts`) sending via
  Resend with the client's own API key. Honeypot + validation. Never store enquiries
  in Sanity (Free datasets are public).
- Scheduled rebuild: a GitHub Action calls the deploy hook daily (keeps any
  build-time feeds, like an Instagram grid via Behold, fresh).
- Videos: keep each under 25 MB (Cloudflare Pages per-file limit); bigger videos go
  in Sanity as file assets.

Studio hard to break:
- Menus named like the business talks; one fixed document per page (singletons).
- Help text + example on every field; character limits so headlines can't break
  layouts; required alt text; hotspot on all images.
- A note at the top: "Publish = live in about 2 minutes".

Also include: `docs/CMS.md`, `docs/HANDOVER.md`, `CLAUDE.md` (rules for agents
working on client sites: commit as yourself, run `npm run glowup:snap` at milestones),
Dependabot config, and a `glowup/` folder layout.

CHECKPOINT: create a test site from the template, deploy it to Cloudflare from a
fresh account, publish an edit in Studio and time how long until it's live.
