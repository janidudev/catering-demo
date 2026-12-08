import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ORIGINALS_DIR = path.join(ROOT, "_originals", "videos");
const OUT_ROOT = path.join(ROOT, "public", "media", "hero-sequence");

function resolveBin(name) {
  try {
    execFileSync(name, ["-version"], { stdio: "ignore" });
    return name;
  } catch {
    // Fallback to WinGet FFmpeg package location on Windows
    const localAppData = process.env.LOCALAPPDATA;
    if (localAppData) {
      const wingetRoot = path.join(localAppData, "Microsoft", "WinGet", "Packages");
      if (fs.existsSync(wingetRoot)) {
        const stack = [wingetRoot];
        const target = process.platform === "win32" ? `${name}.exe` : name;
        while (stack.length > 0) {
          const dir = stack.pop();
          for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) stack.push(full);
            else if (entry.name.toLowerCase() === target.toLowerCase()) return full;
          }
        }
      }
    }
    throw new Error(`Could not find ${name} binary in PATH or WinGet packages.`);
  }
}

const FFMPEG = resolveBin("ffmpeg");
const FFPROBE = resolveBin("ffprobe");

function probeVideo(filePath) {
  const raw = execFileSync(
    FFPROBE,
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=codec_name,profile,width,height,r_frame_rate,duration,nb_frames,pix_fmt,color_space,bit_rate",
      "-of",
      "json",
      filePath,
    ],
    { encoding: "utf8" }
  );
  const s = JSON.parse(raw).streams[0];
  const [num, den] = String(s.r_frame_rate || "24/1").split("/").map(Number);
  const fps = den ? +(num / den).toFixed(3) : 24;
  return {
    file: path.basename(filePath),
    sizeBytes: fs.statSync(filePath).size,
    codec: s.codec_name,
    profile: s.profile,
    width: Number(s.width),
    height: Number(s.height),
    fps,
    duration: Number(Number(s.duration).toFixed(3)),
    frameCount: Number(s.nb_frames),
    pixFmt: s.pix_fmt,
    colorSpace: s.color_space || "bt709",
    bitRate: Number(s.bit_rate || 0),
  };
}

function extractVariant({ name, sourcePath, width, height, quality, fps }) {
  const outDir = path.join(OUT_ROOT, name);
  fs.mkdirSync(outDir, { recursive: true });

  // Clean any old frames in variant dir
  for (const f of fs.readdirSync(outDir)) {
    if (f.endsWith(".webp")) fs.unlinkSync(path.join(outDir, f));
  }

  const outPattern = path.join(outDir, "frame_%06d.webp");
  const args = [
    "-y",
    "-v",
    "error",
    "-i",
    sourcePath,
    "-vf",
    `fps=${fps},scale=${width}:${height}:flags=lanczos`,
    "-c:v",
    "libwebp",
    "-quality",
    String(quality),
    "-compression_level",
    "6",
    "-preset",
    "picture",
    "-start_number",
    "1",
    outPattern,
  ];

  execFileSync(FFMPEG, args, { stdio: "inherit" });

  const files = fs
    .readdirSync(outDir)
    .filter((f) => /^frame_\d{6}\.webp$/.test(f))
    .sort();

  let totalBytes = 0;
  let minBytes = Infinity;
  let maxBytes = 0;
  for (const f of files) {
    const sz = fs.statSync(path.join(outDir, f)).size;
    totalBytes += sz;
    if (sz < minBytes) minBytes = sz;
    if (sz > maxBytes) maxBytes = sz;
  }

  const avgBytes = files.length ? Math.round(totalBytes / files.length) : 0;
  return {
    name,
    width,
    height,
    quality,
    frameCount: files.length,
    basePath: `/media/hero-sequence/${name}`,
    filenamePattern: "frame_%06d.webp",
    totalBytes,
    totalMB: +(totalBytes / 1048576).toFixed(2),
    avgBytes,
    avgKB: +(avgBytes / 1024).toFixed(1),
    minKB: +(minBytes / 1024).toFixed(1),
    maxKB: +(maxBytes / 1024).toFixed(1),
  };
}

function main() {
  const desktopMaster = path.join(ORIGINALS_DIR, "New-Hero-Lg.mp4");
  const mobileMaster = path.join(ORIGINALS_DIR, "New-Hero-Sm.mp4");

  if (!fs.existsSync(desktopMaster) || !fs.existsSync(mobileMaster)) {
    console.error("Missing original master videos in _originals/videos/");
    process.exit(1);
  }

  fs.mkdirSync(OUT_ROOT, { recursive: true });

  console.log("Probing untouched master videos...");
  const desktopProbe = probeVideo(desktopMaster);
  const mobileProbe = probeVideo(mobileMaster);
  console.log("  Desktop master:", desktopProbe);
  console.log("  Mobile master :", mobileProbe);

  const TARGET_FPS = 12;

  const variantsSpec = [
    {
      name: "desktop",
      sourcePath: desktopMaster,
      width: Math.min(1440, desktopProbe.width),
      height: Math.min(810, desktopProbe.height),
      quality: 74,
      fps: TARGET_FPS,
    },
    {
      name: "tablet",
      sourcePath: desktopMaster,
      width: Math.min(960, desktopProbe.width),
      height: Math.min(540, desktopProbe.height),
      quality: 74,
      fps: TARGET_FPS,
    },
    {
      name: "mobile",
      sourcePath: mobileMaster,
      width: Math.min(540, mobileProbe.width),
      height: Math.min(960, mobileProbe.height),
      quality: 74,
      fps: TARGET_FPS,
    },
  ];

  const variants = {};
  for (const spec of variantsSpec) {
    console.log(
      `\nExtracting variant "${spec.name}" (${spec.width}x${spec.height} @ ${spec.fps}fps, WebP q=${spec.quality})...`
    );
    const info = extractVariant(spec);
    variants[spec.name] = info;
    console.log(
      `  [OK] ${info.frameCount} frames | total ${info.totalMB} MB | avg ${info.avgKB} KB (min ${info.minKB} KB, max ${info.maxKB} KB)`
    );
  }

  // Copy exact Frame 1 as immediate poster assets
  fs.copyFileSync(
    path.join(OUT_ROOT, "desktop", "frame_000001.webp"),
    path.join(OUT_ROOT, "poster.webp")
  );
  fs.copyFileSync(
    path.join(OUT_ROOT, "mobile", "frame_000001.webp"),
    path.join(OUT_ROOT, "poster-mobile.webp")
  );

  const manifest = {
    version: 2,
    generatedAt: new Date().toISOString(),
    frameCount: variants.desktop.frameCount,
    fps: TARGET_FPS,
    duration: desktopProbe.duration,
    posters: {
      desktop: "/media/hero-sequence/poster.webp",
      mobile: "/media/hero-sequence/poster-mobile.webp",
    },
    sources: {
      desktop: desktopProbe,
      mobile: mobileProbe,
    },
    variants,
  };

  fs.writeFileSync(
    path.join(OUT_ROOT, "manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
    "utf8"
  );

  console.log(`\nWrote manifest to ${path.join(OUT_ROOT, "manifest.json")}`);
}

main();
