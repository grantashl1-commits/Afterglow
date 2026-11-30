#!/usr/bin/env node
// Before/after capture, "same angle, same light" every time.
//   node scripts/glowup-capture.mjs <url> <client-slug> <before|after> [paths...]
// e.g. node scripts/glowup-capture.mjs https://www.makerbuild.co.nz makerbuild before / /about
// Saves to glowup/<client>/<stage>/: first-screen + full-page PNGs (desktop 1440x900,
// mobile 390x844), a 12s smooth-scroll WebM per page and size, and manifest.json.
import { chromium } from "playwright";
import { mkdir, writeFile, rename, rm } from "node:fs/promises";
import path from "node:path";

const [url, client, stage = "before", ...paths] = process.argv.slice(2);
if (!url || !client || !["before", "after"].includes(stage)) {
  console.error("Usage: glowup-capture.mjs <url> <client-slug> <before|after> [paths...]");
  process.exit(1);
}
const pages = paths.length ? paths : ["/"];
const out = path.resolve("glowup", client, stage);
await mkdir(out, { recursive: true });
const sizes = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const manifest = { client, stage, url, capturedAt: new Date().toISOString(), pages: [] };
const slugOf = (p) => (p === "/" ? "home" : p.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""));

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
for (const p of pages) {
  const entry = { path: p, files: {} };
  for (const [size, viewport] of Object.entries(sizes)) {
    const videoDir = path.join(out, ".video-tmp");
    const ctx = await browser.newContext({
      viewport,
      deviceScaleFactor: 2,
      isMobile: size === "mobile",
      hasTouch: size === "mobile",
      recordVideo: { dir: videoDir, size: viewport },
    });
    const page = await ctx.newPage();
    const target = new URL(p, url).toString();
    await page.goto(target, { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(Number(process.env.GLOWUP_WAIT ?? 5000)); // let intros, fonts and lazy media settle
    // Dismiss common cookie banners so before/after match.
    for (const t of ["Accept", "Accept all", "I agree", "Got it"]) {
      const b = page.getByRole("button", { name: t, exact: true });
      if (await b.count()) await b.first().click({ timeout: 1000 }).catch(() => {});
    }
    const s = slugOf(p);
    const first = `${s}-${size}-first.png`;
    await page.screenshot({ path: path.join(out, first) });
    // Smooth scroll for the video (about 12s top to bottom), triggering lazy content.
    const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const steps = 240;
    for (let i = 1; i <= steps; i++) {
      await page.mouse.wheel(0, height / steps);
      await page.waitForTimeout(45);
    }
    await page.waitForTimeout(800);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);
    const full = `${s}-${size}-full.png`;
    await page.screenshot({ path: path.join(out, full), fullPage: true });
    const video = page.video();
    await ctx.close();
    const vfile = `${s}-${size}-scroll.webm`;
    if (video) await rename(await video.path(), path.join(out, vfile));
    entry.files[size] = { first, full, scroll: vfile };
  }
  manifest.pages.push(entry);
  console.log(`captured ${p}`);
}
await browser.close();
await writeFile(path.join(out, "manifest.json"), JSON.stringify(manifest, null, 2));
await rm(path.join(out, ".video-tmp"), { recursive: true, force: true });
console.log(`Done: ${out}`);
