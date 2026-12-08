#!/usr/bin/env node
/**
 * Ceylon Table — Optional Media Optimisation & Frame Sequence Helper
 * Run via: npm run assets:optimize [-- --dry-run | --images | --sequences]
 *
 * Uses optional `sharp` (npm i -D sharp) for WebP/AVIF image conversion
 * and optional `ffmpeg` (on PATH) for extracting scroll-controlled frame sequences.
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const IMAGES_DIR = path.join(ROOT, "public", "assets", "images");
const VIDEOS_DIR = path.join(ROOT, "public", "assets", "videos");
const SEQUENCES_DIR = path.join(ROOT, "public", "assets", "sequences");

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run") || (!args.has("--images") && !args.has("--sequences"));
const runImages = args.has("--images");
const runSequences = args.has("--sequences");

function walkImages(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "placeholders") continue;
      out.push(...walkImages(full));
    } else if (/\.(png|jpe?g)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function hasFfmpeg() {
  try {
    execSync("ffmpeg -version", { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

async function loadSharp() {
  try {
    const mod = await import("sharp");
    return mod.default || mod;
  } catch {
    return null;
  }
}

async function optimizeImages() {
  const files = walkImages(IMAGES_DIR);
  console.log(`Found ${files.length} raster image(s) in public/assets/images/`);
  if (files.length === 0) return;

  const sharp = await loadSharp();
  if (!sharp) {
    console.log("[INFO] Optional dependency `sharp` is not installed.");
    console.log("       Install with: npm install -D sharp");
    console.log("       Then run:     npm run assets:optimize -- --images");
    return;
  }

  for (const file of files) {
    const webpPath = file.replace(/\.(png|jpe?g)$/i, ".webp");
    if (dryRun) {
      console.log(`[DRY-RUN] Would generate WebP: ${path.relative(ROOT, webpPath)}`);
      continue;
    }
    await sharp(file).webp({ quality: 84, effort: 5 }).toFile(webpPath);
    console.log(`[OK] Generated ${path.relative(ROOT, webpPath)}`);
  }
}

function extractSequences() {
  const sequences = [
    { input: "hero-desktop.mp4", outDir: "hero-desktop", fps: 24, width: 1600 },
    { input: "hero-mobile.mp4", outDir: "hero-mobile", fps: 20, width: 720 },
    { input: "lamprais-reveal.mp4", outDir: "lamprais-reveal", fps: 24, width: 1200 },
    { input: "preparation-desktop.mp4", outDir: "preparation-desktop", fps: 24, width: 1600 },
    { input: "events-desktop.mp4", outDir: "events-desktop", fps: 24, width: 1600 },
  ];

  const ffmpegAvailable = hasFfmpeg();
  if (!ffmpegAvailable) {
    console.log("[INFO] `ffmpeg` not detected on PATH. Reference extraction commands:");
  }

  for (const seq of sequences) {
    const src = path.join(VIDEOS_DIR, seq.input);
    const dst = path.join(SEQUENCES_DIR, seq.outDir);
    const cmd = `ffmpeg -i "${src}" -vf "fps=${seq.fps},scale=${seq.width}:-1:flags=lanczos" -c:v libwebp -quality 82 "${path.join(dst, "frame-%04d.webp")}"`;

    if (!fs.existsSync(src)) {
      console.log(`[SKIP] Source video not yet present: public/assets/videos/${seq.input}`);
      continue;
    }
    if (dryRun || !ffmpegAvailable) {
      console.log(`[CMD] ${cmd}`);
      continue;
    }
    fs.mkdirSync(dst, { recursive: true });
    execSync(cmd, { stdio: "inherit" });
    console.log(`[OK] Extracted sequence to public/assets/sequences/${seq.outDir}/`);
  }
}

async function main() {
  console.log("=== Ceylon Table Media Optimisation Helper ===");
  if (dryRun) {
    console.log("Mode: DRY-RUN (pass --images or --sequences to execute)\n");
  }
  if (dryRun || runImages) {
    await optimizeImages();
  }
  if (dryRun || runSequences) {
    console.log("");
    extractSequences();
  }
}

main().catch((err) => {
  console.error("[FAIL]", err);
  process.exit(1);
});
