#!/usr/bin/env node
// Progress snapshot for the build timelapse.
//   npm run glowup:snap -- "hero section done"
// Captures the running dev site (GLOWUP_URL, default http://localhost:3000) at
// desktop + mobile into glowup/progress/NNN-<slug>-{desktop,mobile}.png
import { chromium } from "playwright";
import { mkdir, readdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const label = process.argv.slice(2).join(" ").trim() || "snapshot";
const base = process.env.GLOWUP_URL || "http://localhost:3000";
const pages = (process.env.GLOWUP_PAGES || "/").split(",");
const dir = path.resolve("glowup/progress");
await mkdir(dir, { recursive: true });

const existing = (await readdir(dir)).filter((f) => /^\d{3}-/.test(f));
const n = String(existing.reduce((m, f) => Math.max(m, Number(f.slice(0, 3))), 0) + 1).padStart(3, "0");
const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const shots = [];
for (const [name, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1, reducedMotion: "reduce" });
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: "load", timeout: 90_000 });
    await page.waitForTimeout(1500);
    const pageSlug = p === "/" ? "home" : p.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
    const file = `${n}-${slug}-${pageSlug}-${name}.png`;
    await page.screenshot({ path: path.join(dir, file) });
    shots.push(file);
  }
  await page.close();
}
await browser.close();

const logPath = path.join(dir, "log.json");
let log = [];
try { log = JSON.parse(await readFile(logPath, "utf8")); } catch {}
log.push({ n: Number(n), label, at: new Date().toISOString(), files: shots });
await writeFile(logPath, JSON.stringify(log, null, 2));
console.log(`Saved ${shots.length} frames as #${n} "${label}"`);
