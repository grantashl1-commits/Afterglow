#!/usr/bin/env node
// Turn a capture folder into web-ready case study media.
//   npm run glowup:import -- <client-slug>
// Reads glowup/<slug>/{before,after}/ (from glowup:capture) and writes
// public/work/<slug>/{before,after}/ : JPGs (quality 82) and MP4 scroll videos
// (needs ffmpeg on your PATH; falls back to copying the WebM). Then prints the
// `before` / `after` blocks to paste into src/content/work.ts.
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: npm run glowup:import -- <client-slug>");
  process.exit(1);
}
let hasFfmpeg = true;
try {
  execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
} catch {
  hasFfmpeg = false;
}

const blocks = {};
for (const stage of ["before", "after"]) {
  const src = path.resolve("glowup", slug, stage);
  let files;
  try {
    files = await readdir(src);
  } catch {
    continue;
  }
  const out = path.resolve("public/work", slug, stage);
  await mkdir(out, { recursive: true });
  const manifest = JSON.parse(await readFile(path.join(src, "manifest.json"), "utf8"));
  const home = manifest.pages[0].files;
  const block = {};
  for (const size of ["desktop", "mobile"]) {
    const png = path.join(src, home[size].first);
    const jpg = `home-${size}-first.jpg`;
    const info = await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, jpg));
    block[size] = { src: `/work/${slug}/${stage}/${jpg}`, width: info.width, height: info.height };
    const webm = path.join(src, home[size].scroll);
    if (files.includes(home[size].scroll)) {
      if (hasFfmpeg) {
        const mp4 = `home-${size}-scroll.mp4`;
        execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", "3", "-t", "12", "-i", webm, "-vf", `scale=${size === "desktop" ? 1440 : 390}:-2`, "-an", "-c:v", "libx264", "-crf", "26", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(out, mp4)]);
        block[`${size}Video`] = `/work/${slug}/${stage}/${mp4}`;
      } else {
        await copyFile(webm, path.join(out, `home-${size}-scroll.webm`));
        block[`${size}Video`] = `/work/${slug}/${stage}/home-${size}-scroll.webm`;
      }
    }
  }
  blocks[stage] = block;
  console.log(`imported ${stage}`);
}

const fmt = (b) => `{\n      desktop: shot("${b.desktop.src}", ${b.desktop.width}, ${b.desktop.height}),\n      mobile: shot("${b.mobile.src}", ${b.mobile.width}, ${b.mobile.height}),${b.desktopVideo ? `\n      video: "${b.desktopVideo}",` : ""}${b.mobileVideo ? `\n      mobileVideo: "${b.mobileVideo}",` : ""}\n    }`;
console.log("\nPaste into src/content/work.ts for this case study:\n");
if (blocks.before) console.log(`    before: ${fmt(blocks.before)},`);
if (blocks.after) console.log(`    after: ${fmt(blocks.after)},`);
