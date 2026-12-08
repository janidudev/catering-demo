import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/**
 * Optional Strategy B generator: extracts progressive WebP frame sequences from
 * desktop and mobile hero videos into `public/assets/sequences/hero/{desktop,mobile}/`.
 * Only run when benchmarking or switching to Canvas frame-sequence playback.
 */
const ROOT = process.cwd();
const VIDEOS_DIR = path.join(ROOT, "public", "assets", "videos");
const ORIG_DIR = path.join(ROOT, "_originals", "videos");

function findSource(names) {
  for (const name of names) {
    const p1 = path.join(VIDEOS_DIR, name);
    if (fs.existsSync(p1)) return p1;
    const p2 = path.join(ORIG_DIR, name);
    if (fs.existsSync(p2)) return p2;
  }
  return null;
}

function generateFrames({ src, outDir, fps, width, quality }) {
  fs.mkdirSync(outDir, { recursive: true });
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      src,
      "-vf",
      `fps=${fps},scale=${width}:-2:flags=lanczos`,
      "-c:v",
      "libwebp",
      "-quality",
      String(quality),
      path.join(outDir, "frame_%04d.webp"),
    ],
    { stdio: "ignore" }
  );
  const files = fs.readdirSync(outDir).filter((f) => f.endsWith(".webp"));
  const totalKB = Math.round(
    files.reduce((acc, f) => acc + fs.statSync(path.join(outDir, f)).size, 0) / 1024
  );
  return { count: files.length, totalKB };
}

function main() {
  const dSrc = findSource(["New-Hero-Lg.mp4", "hero-desktop.mp4"]);
  const mSrc = findSource(["New-Hero-Sm.mp4", "hero-mobile.mp4"]);
  if (!dSrc || !mSrc) {
    console.error("Hero source videos not found.");
    process.exit(1);
  }
  const dRes = generateFrames({
    src: dSrc,
    outDir: path.join(ROOT, "public", "assets", "sequences", "hero", "desktop"),
    fps: 15,
    width: 1280,
    quality: 74,
  });
  const mRes = generateFrames({
    src: mSrc,
    outDir: path.join(ROOT, "public", "assets", "sequences", "hero", "mobile"),
    fps: 12,
    width: 640,
    quality: 72,
  });
  console.log(`Desktop frames: ${dRes.count} frames (${(dRes.totalKB / 1024).toFixed(2)} MB)`);
  console.log(`Mobile frames : ${mRes.count} frames (${(mRes.totalKB / 1024).toFixed(2)} MB)`);
}

main();
