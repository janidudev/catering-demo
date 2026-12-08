import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const VIDEOS_DIR = path.join(ROOT, "public", "assets", "videos");
const HERO_IMG_DIR = path.join(ROOT, "public", "assets", "images", "hero");
const ORIGINALS_VIDEOS_DIR = path.join(ROOT, "_originals", "videos");

fs.mkdirSync(HERO_IMG_DIR, { recursive: true });

function findSource(preferredNames) {
  for (const name of preferredNames) {
    const inPublic = path.join(VIDEOS_DIR, name);
    if (fs.existsSync(inPublic)) return inPublic;
    const inOrig = path.join(ORIGINALS_VIDEOS_DIR, name);
    if (fs.existsSync(inOrig)) return inOrig;
  }
  return null;
}

function hasFfmpeg() {
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

async function extractResponsivePosters({ sourcePath, baseName, widths, quality }) {
  const tmpPng = path.join(HERO_IMG_DIR, `${baseName}.__frame0.png`);
  execFileSync(
    "ffmpeg",
    ["-y", "-ss", "0", "-i", sourcePath, "-frames:v", "1", "-q:v", "2", tmpPng],
    { stdio: "ignore" }
  );

  const results = [];
  for (const w of widths) {
    const outPath = path.join(HERO_IMG_DIR, `${baseName}-${w}.webp`);
    await sharp(tmpPng)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(outPath);
    const sizeKB = +(fs.statSync(outPath).size / 1024).toFixed(1);
    results.push({ file: path.relative(ROOT, outPath), width: w, sizeKB });
  }

  // Primary poster alias (highest width)
  const mainOut = path.join(HERO_IMG_DIR, `${baseName}.webp`);
  const maxW = widths[widths.length - 1];
  await sharp(tmpPng)
    .resize({ width: maxW, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(mainOut);
  const mainKB = +(fs.statSync(mainOut).size / 1024).toFixed(1);
  results.push({ file: path.relative(ROOT, mainOut), width: maxW, sizeKB: mainKB });

  fs.rmSync(tmpPng, { force: true });
  return results;
}

async function main() {
  if (!hasFfmpeg()) {
    console.error("FFmpeg not found on PATH. Install FFmpeg to extract first-frame hero posters.");
    process.exit(1);
  }

  const desktopSrc = findSource(["New-Hero-Lg.mp4", "hero-desktop.mp4"]);
  const mobileSrc = findSource(["New-Hero-Sm.mp4", "hero-mobile.mp4"]);

  if (!desktopSrc || !mobileSrc) {
    console.error("Could not locate hero source videos:", { desktopSrc, mobileSrc });
    process.exit(1);
  }

  console.log("Extracting exact first frames from:");
  console.log("  Desktop:", path.relative(ROOT, desktopSrc));
  console.log("  Mobile :", path.relative(ROOT, mobileSrc));

  const desktopPosters = await extractResponsivePosters({
    sourcePath: desktopSrc,
    baseName: "hero-desktop-poster",
    widths: [1280, 1600, 1920],
    quality: 80,
  });

  const mobilePosters = await extractResponsivePosters({
    sourcePath: mobileSrc,
    baseName: "hero-mobile-poster",
    widths: [480, 720, 1080],
    quality: 78,
  });

  console.log("\nGenerated hero first-frame WebP posters:");
  for (const r of [...desktopPosters, ...mobilePosters]) {
    console.log(`  ${r.file} (${r.width}w) — ${r.sizeKB} KB`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
