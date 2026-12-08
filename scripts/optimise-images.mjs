import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public", "assets", "images");
const OPT_DIR = path.join(ROOT, "public", "assets", "images-opt");
const ORIGINALS_DIR = path.join(ROOT, "_originals", "images");

fs.mkdirSync(OPT_DIR, { recursive: true });
fs.mkdirSync(ORIGINALS_DIR, { recursive: true });

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function getProfile(relPath) {
  const norm = relPath.replace(/\\/g, "/");
  if (norm.startsWith("hero/")) return { maxWidth: 1600, quality: 80 };
  if (norm.startsWith("events/")) return { maxWidth: 1400, quality: 80 };
  if (norm.startsWith("preparation/")) return { maxWidth: 1280, quality: 80 };
  if (norm.startsWith("story/")) return { maxWidth: 1080, quality: 80 };
  if (norm.startsWith("catering/")) return { maxWidth: 960, quality: 80 };
  if (norm.startsWith("gallery/")) return { maxWidth: 960, quality: 80, thumbWidth: 480 };
  if (norm.startsWith("food/lamprais/")) return { maxWidth: 960, quality: 82 };
  if (norm.startsWith("food/short-eats/")) return { maxWidth: 800, quality: 80 };
  return { maxWidth: 720, quality: 80 };
}

async function main() {
  const rasterExts = new Set([".png", ".jpg", ".jpeg"]);
  const sourceFiles = walk(IMAGES_DIR).filter((f) => rasterExts.has(path.extname(f).toLowerCase()));

  let totalBefore = 0;
  let totalAfter = 0;
  let converted = 0;
  let skipped = 0;

  for (const src of sourceFiles) {
    const rel = path.relative(IMAGES_DIR, src);
    const origBackup = path.join(ORIGINALS_DIR, rel);
    fs.mkdirSync(path.dirname(origBackup), { recursive: true });
    if (!fs.existsSync(origBackup)) {
      fs.copyFileSync(src, origBackup);
    }

    const relWebp = rel.replace(/\.(png|jpe?g)$/i, ".webp");
    const dest = path.join(OPT_DIR, relWebp);
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    const srcStat = fs.statSync(src);
    totalBefore += srcStat.size;
    const profile = getProfile(rel);

    if (fs.existsSync(dest) && fs.statSync(dest).mtimeMs >= srcStat.mtimeMs && !process.argv.includes("--force")) {
      totalAfter += fs.statSync(dest).size;
      skipped++;
    } else {
      await sharp(src)
        .resize({ width: profile.maxWidth, withoutEnlargement: true })
        .webp({ quality: profile.quality, effort: 4 })
        .toFile(dest);
      totalAfter += fs.statSync(dest).size;
      converted++;
    }

    if (profile.thumbWidth) {
      const thumbDest = path.join(OPT_DIR, "gallery", "thumb", path.basename(relWebp));
      fs.mkdirSync(path.dirname(thumbDest), { recursive: true });
      if (!fs.existsSync(thumbDest) || fs.statSync(thumbDest).mtimeMs < srcStat.mtimeMs || process.argv.includes("--force")) {
        await sharp(src)
          .resize({ width: profile.thumbWidth, withoutEnlargement: true })
          .webp({ quality: 76, effort: 4 })
          .toFile(thumbDest);
      }
    }

    const normRel = rel.replace(/\\/g, "/");
    if (normRel.startsWith("food/") || normRel.startsWith("catering/") || normRel.startsWith("story/")) {
      const cardThumbDest = path.join(OPT_DIR, "thumb", relWebp);
      fs.mkdirSync(path.dirname(cardThumbDest), { recursive: true });
      if (!fs.existsSync(cardThumbDest) || fs.statSync(cardThumbDest).mtimeMs < srcStat.mtimeMs || process.argv.includes("--force")) {
        await sharp(src)
          .resize({ width: 400, withoutEnlargement: true })
          .webp({ quality: 76, effort: 4 })
          .toFile(cardThumbDest);
      }
    }
  }

  const beforeMB = +(totalBefore / 1048576).toFixed(2);
  const afterMB = +(totalAfter / 1048576).toFixed(2);
  const pct = totalBefore > 0 ? Math.round((1 - totalAfter / totalBefore) * 100) : 0;
  console.log(
    `Optimised ${sourceFiles.length} raster images (${converted} converted, ${skipped} cached): ${beforeMB} MB -> ${afterMB} MB (-${pct}%).`
  );
  console.log(`Originals safely preserved in _originals/images/; WebP derivatives in public/assets/images-opt/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
