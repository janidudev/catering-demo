import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "assets.json");

const REQUIRED_POSTERS = [
  "/assets/images/hero/hero-desktop-poster.webp",
  "/assets/images/hero/hero-desktop-poster-1280.webp",
  "/assets/images/hero/hero-desktop-poster-1600.webp",
  "/assets/images/hero/hero-desktop-poster-1920.webp",
  "/assets/images/hero/hero-mobile-poster.webp",
  "/assets/images/hero/hero-mobile-poster-480.webp",
  "/assets/images/hero/hero-mobile-poster-720.webp",
  "/assets/images/hero/hero-mobile-poster-1080.webp",
];

const REQUIRED_OPT_VIDEOS = [
  "/assets/videos/opt/hero-desktop.v2.mp4",
  "/assets/videos/opt/hero-desktop-low.v1.mp4",
  "/assets/videos/opt/hero-mobile.v2.mp4",
  "/assets/videos/opt/hero-mobile-low.v1.mp4",
  "/assets/videos/opt/preparation-desktop.v1.mp4",
  "/assets/videos/opt/preparation-mobile.v1.mp4",
  "/assets/videos/opt/events-desktop.v1.mp4",
  "/assets/videos/opt/events-mobile.v1.mp4",
  "/assets/videos/opt/lamprais-reveal.v1.mp4",
];

function checkFile(webPath, maxKB) {
  const full = path.join(PUBLIC_DIR, webPath.replace(/^\//, ""));
  if (!fs.existsSync(full)) return { ok: false, webPath, reason: "MISSING" };
  const kb = +(fs.statSync(full).size / 1024).toFixed(1);
  const warn = maxKB && kb > maxKB ? `OVERSIZED (${kb} KB > ${maxKB} KB)` : null;
  return { ok: true, webPath, kb, warn };
}

function main() {
  let errors = 0;
  const warnings = [];

  console.log("=== Hero First-Frame Posters ===");
  for (const p of REQUIRED_POSTERS) {
    const budget = p.includes("mobile") ? 180 : 280;
    const res = checkFile(p, budget);
    if (!res.ok) {
      console.error(`  [ERR] ${p} — ${res.reason}`);
      errors++;
    } else {
      if (res.warn) warnings.push(`${p}: ${res.warn}`);
      console.log(`  [OK]  ${p} (${res.kb} KB)`);
    }
  }

  console.log("\n=== Optimised Scrubbable Videos ===");
  for (const v of REQUIRED_OPT_VIDEOS) {
    const res = checkFile(v, 5500);
    if (!res.ok) {
      console.error(`  [ERR] ${v} — ${res.reason}`);
      errors++;
    } else {
      if (res.warn) warnings.push(`${v}: ${res.warn}`);
      console.log(`  [OK]  ${v} (${(res.kb / 1024).toFixed(2)} MB)`);
    }
  }

  console.log("\n=== Manifest Optimised WebP Coverage ===");
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  let optImagesOk = 0;
  let totalOptKB = 0;
  for (const entry of manifest) {
    if (entry.assetType === "image" && entry.expectedPath.endsWith(".png")) {
      const optWebPath = entry.expectedPath
        .replace("/assets/images/", "/assets/images-opt/")
        .replace(/\.png$/i, ".webp");
      const res = checkFile(optWebPath, 350);
      if (!res.ok) {
        console.error(`  [ERR] Missing WebP derivative for ${entry.id}: ${optWebPath}`);
        errors++;
      } else {
        optImagesOk++;
        totalOptKB += res.kb;
        if (res.warn) warnings.push(`${optWebPath}: ${res.warn}`);
      }
    }
  }
  console.log(`  [OK]  ${optImagesOk} WebP image derivatives verified (total ${(totalOptKB / 1024).toFixed(2)} MB).`);

  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings.slice(0, 15)) console.log(`  [WARN] ${w}`);
  }

  if (errors > 0) {
    console.error(`\nFAILED with ${errors} missing/broken media asset(s).`);
    process.exit(1);
  }
  console.log("\nPASS: All optimised posters, videos, and WebP derivatives validated.");
}

main();
