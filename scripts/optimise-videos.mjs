import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const VIDEOS_DIR = path.join(ROOT, "public", "assets", "videos");
const OPT_DIR = path.join(VIDEOS_DIR, "opt");
const ORIGINALS_DIR = path.join(ROOT, "_originals", "videos");

fs.mkdirSync(OPT_DIR, { recursive: true });
fs.mkdirSync(ORIGINALS_DIR, { recursive: true });

function hasFfmpeg() {
  try {
    execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function backupOriginal(filePath) {
  const dest = path.join(ORIGINALS_DIR, path.basename(filePath));
  if (!fs.existsSync(dest)) {
    fs.copyFileSync(filePath, dest);
  }
  return dest;
}

function findSource(names) {
  for (const name of names) {
    const p1 = path.join(VIDEOS_DIR, name);
    if (fs.existsSync(p1)) return p1;
    const p2 = path.join(ORIGINALS_DIR, name);
    if (fs.existsSync(p2)) return p2;
  }
  return null;
}

function countKeyframes(filePath) {
  try {
    const out = execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-select_streams",
        "v:0",
        "-skip_frame",
        "nokey",
        "-show_entries",
        "frame=pts_time",
        "-of",
        "csv=p=0",
        filePath,
      ],
      { encoding: "utf8" }
    );
    return out
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean).length;
  } catch {
    return -1;
  }
}

function transcodeScrubbable({ source, outName, scaleFilter, crf, gop, maxrate, bufsize }) {
  const outPath = path.join(OPT_DIR, outName);
  const srcStat = fs.statSync(source);
  if (fs.existsSync(outPath) && fs.statSync(outPath).mtimeMs >= srcStat.mtimeMs && !process.argv.includes("--force")) {
    const outMB = +(fs.statSync(outPath).size / 1048576).toFixed(2);
    return { skipped: true, outPath, srcMB: +(srcStat.size / 1048576).toFixed(2), outMB, keyframes: countKeyframes(outPath) };
  }

  // Zero B-frames (-bf 0) + dense keyframes (-g 6) + faststart + stripped audio (-an)
  // gives instant (<8ms) forward and reverse hardware-accelerated seeking.
  const args = [
    "-y",
    "-i",
    source,
    "-an",
    "-vf",
    scaleFilter,
    "-c:v",
    "libx264",
    "-profile:v",
    "main",
    "-level:v",
    "4.0",
    "-pix_fmt",
    "yuv420p",
    "-preset",
    "slow",
    "-crf",
    String(crf),
    "-maxrate",
    maxrate,
    "-bufsize",
    bufsize,
    "-g",
    String(gop),
    "-keyint_min",
    String(gop),
    "-sc_threshold",
    "0",
    "-bf",
    "0",
    "-movflags",
    "+faststart",
    outPath,
  ];

  execFileSync("ffmpeg", args, { stdio: "ignore" });
  const outStat = fs.statSync(outPath);
  return {
    skipped: false,
    outPath,
    srcMB: +(srcStat.size / 1048576).toFixed(2),
    outMB: +(outStat.size / 1048576).toFixed(2),
    keyframes: countKeyframes(outPath),
  };
}

function main() {
  if (!hasFfmpeg()) {
    console.error("FFmpeg is required for video optimisation. Please install FFmpeg.");
    process.exit(1);
  }

  const jobs = [
    {
      label: "Hero Desktop (1280w high-keyframe scrubbable v2)",
      sources: ["New-Hero-Lg.mp4", "hero-desktop.mp4"],
      outName: "hero-desktop.v2.mp4",
      scaleFilter: "scale=1280:-2:flags=lanczos",
      crf: 26,
      gop: 4,
      maxrate: "2400k",
      bufsize: "4800k",
    },
    {
      label: "Hero Desktop Low-Data (960w scrubbable)",
      sources: ["New-Hero-Lg.mp4", "hero-desktop.mp4"],
      outName: "hero-desktop-low.v1.mp4",
      scaleFilter: "scale=960:-2:flags=lanczos",
      crf: 27,
      gop: 8,
      maxrate: "1600k",
      bufsize: "3200k",
    },
    {
      label: "Hero Mobile (640w high-keyframe scrubbable v2)",
      sources: ["New-Hero-Sm.mp4", "hero-mobile.mp4"],
      outName: "hero-mobile.v2.mp4",
      scaleFilter: "scale=640:-2:flags=lanczos",
      crf: 26,
      gop: 4,
      maxrate: "1800k",
      bufsize: "3600k",
    },
    {
      label: "Hero Mobile Low-Data (540w scrubbable)",
      sources: ["New-Hero-Sm.mp4", "hero-mobile.mp4"],
      outName: "hero-mobile-low.v1.mp4",
      scaleFilter: "scale=540:-2:flags=lanczos",
      crf: 27,
      gop: 8,
      maxrate: "1400k",
      bufsize: "2800k",
    },
    {
      label: "Preparation Desktop (1280w)",
      sources: ["preparation-desktop.mp4"],
      outName: "preparation-desktop.v1.mp4",
      scaleFilter: "scale=1280:-2:flags=lanczos",
      crf: 25,
      gop: 8,
      maxrate: "2400k",
      bufsize: "4800k",
    },
    {
      label: "Preparation Mobile (640w)",
      sources: ["preparation-mobile.mp4"],
      outName: "preparation-mobile.v1.mp4",
      scaleFilter: "scale=640:-2:flags=lanczos",
      crf: 25,
      gop: 8,
      maxrate: "1800k",
      bufsize: "3600k",
    },
    {
      label: "Events Desktop (1280w)",
      sources: ["events-desktop.mp4"],
      outName: "events-desktop.v1.mp4",
      scaleFilter: "scale=1280:-2:flags=lanczos",
      crf: 25,
      gop: 8,
      maxrate: "2400k",
      bufsize: "4800k",
    },
    {
      label: "Events Mobile (640w)",
      sources: ["events-mobile.mp4"],
      outName: "events-mobile.v1.mp4",
      scaleFilter: "scale=640:-2:flags=lanczos",
      crf: 25,
      gop: 8,
      maxrate: "1800k",
      bufsize: "3600k",
    },
    {
      label: "Lamprais Reveal (1280w)",
      sources: ["lamprais-reveal.mp4"],
      outName: "lamprais-reveal.v1.mp4",
      scaleFilter: "scale=1280:-2:flags=lanczos",
      crf: 25,
      gop: 8,
      maxrate: "2400k",
      bufsize: "4800k",
    },
  ];

  console.log("Optimising videos into public/assets/videos/opt/ (originals preserved in _originals/videos/)...");
  for (const job of jobs) {
    const src = findSource(job.sources);
    if (!src) {
      console.warn(`  [SKIP] Source missing for ${job.label}`);
      continue;
    }
    backupOriginal(src);
    const res = transcodeScrubbable({ source: src, ...job });
    const pct = res.srcMB > 0 ? Math.round((1 - res.outMB / res.srcMB) * 100) : 0;
    console.log(
      `  ${res.skipped ? "[CACHED]" : "[DONE]  "} ${job.outName}: ${res.srcMB} MB -> ${res.outMB} MB (-${pct}%), keyframes=${res.keyframes}`
    );
  }
}

main();
