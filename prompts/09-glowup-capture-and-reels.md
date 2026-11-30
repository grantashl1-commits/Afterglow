# 09 Before/after capture + reels

Goal: identical "same angle, same light" captures of every client site before and
after, plus reels rendered from one template.

1. Use `scripts/glowup-capture.mjs` from this kit (already works). Wire it up as
   `npm run glowup:capture -- <url> <client-slug> <before|after>`. It saves:
   - desktop 1440x900 and mobile 390x844: first screen + full page, per page
   - a 12-second smooth-scroll video of each page (both sizes)
   - Lighthouse scores (performance, accessibility, SEO, best practices)
   - `manifest.json` describing every file
   into `glowup/<client-slug>/<before|after>/`. Add Lighthouse via `npx lighthouse`.
2. Also submit the URL to the Wayback Machine (`https://web.archive.org/save/<url>`)
   for a dated public record of the "before".
3. Remotion project in `reels/` with 5 compositions that read a client's manifests:
   - The Wipe (1080x1920, 10s): old site on a phone, swipe wipe, new site scrolling
   - Split Scroll (1080x1350): before left, after right, scrolling in sync
   - Scorecard (1080x1080): before -> after scores counting up
   - Build Timelapse (1080x1920): `glowup/progress/*.png` at 4 fps
   - Carousel stills (1080x1350 x5): Before, After, Numbers, Quote, "Free preview, link in bio"
   `npm run reel -- <client-slug> <composition>` renders an MP4 to `reels/out/`.
   No music baked in (add trending audio inside Instagram/TikTok so it's licensed).
4. Blur rule: before rendering, run a pass that blurs phone numbers and emails of
   people other than the business itself.
5. Case-study import: a script that turns a client's capture folder into a case
   study on my public site (prompt 03).

Remotion is free for individuals and companies of up to 3 people; check its licence
if that changes.

CHECKPOINT: run it on makerbuild.co.nz (before) and the Maker Build preview (after),
render all 5 reels, show them to me.
