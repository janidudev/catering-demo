#!/usr/bin/env node
/**
 * Ceylon Table — Asset Manifest & Prompt Integrity Validator
 * Run via: npm run assets:check
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "assets.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const PROMPTS_DIR = path.join(ROOT, "prompts");
const VIDEOS_DIR = path.join(PUBLIC_DIR, "assets", "videos");

const REQUIRED_FIELDS = [
  "id",
  "description",
  "section",
  "expectedFilename",
  "expectedPath",
  "promptPath",
  "assetType",
  "targetResolution",
  "aspectRatio",
  "transparencyRequired",
  "priority",
  "status",
  "source",
  "licenceStatus",
  "viewport",
  "fallbackPath",
];

function resolvePublicPath(webPath) {
  if (!webPath || typeof webPath !== "string") return null;
  const cleaned = webPath.replace(/^\/+/, "");
  return path.join(PUBLIC_DIR, cleaned);
}

function walkFiles(dir, extFilter = null) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extFilter));
    } else if (!extFilter || full.toLowerCase().endsWith(extFilter)) {
      results.push(full);
    }
  }
  return results;
}

function main() {
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error(`[FAIL] Missing manifest: ${MANIFEST_PATH}`);
    process.exit(1);
  }

  let raw;
  try {
    raw = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  } catch (err) {
    console.error(`[FAIL] Invalid JSON in src/data/assets.json: ${err.message}`);
    process.exit(1);
  }

  const assets = Array.isArray(raw) ? raw : Array.isArray(raw?.assets) ? raw.assets : null;
  if (!assets || assets.length === 0) {
    console.error("[FAIL] src/data/assets.json must contain a non-empty array of asset entries.");
    process.exit(1);
  }

  const seenIds = new Set();
  const byStatus = {};
  const byPriority = {};
  const byType = {};
  let integratedOnDisk = 0;
  let usingFallback = 0;

  for (const entry of assets) {
    const label = entry?.id || "<missing-id>";

    for (const field of REQUIRED_FIELDS) {
      if (!(field in entry)) {
        errors.push(`Entry "${label}" is missing required field "${field}".`);
      }
    }

    if (entry.id) {
      if (seenIds.has(entry.id)) {
        errors.push(`Duplicate asset id "${entry.id}".`);
      }
      seenIds.add(entry.id);
    }

    const status = entry.status || "Unknown";
    const priority = entry.priority || "Unknown";
    const assetType = entry.assetType || "Unknown";
    byStatus[status] = (byStatus[status] || 0) + 1;
    byPriority[priority] = (byPriority[priority] || 0) + 1;
    byType[assetType] = (byType[assetType] || 0) + 1;

    const expectedFs = resolvePublicPath(entry.expectedPath);
    const fallbackFs = resolvePublicPath(entry.fallbackPath);
    const expectedExists = expectedFs && fs.existsSync(expectedFs) && fs.statSync(expectedFs).size > 0;
    const fallbackExists = fallbackFs && fs.existsSync(fallbackFs) && fs.statSync(fallbackFs).size > 0;

    if (expectedExists) {
      integratedOnDisk += 1;
    } else if (fallbackExists) {
      usingFallback += 1;
      if (status === "Integrated" || status === "Generated") {
        errors.push(
          `Entry "${label}" is marked "${status}" but expectedPath is missing on disk: ${entry.expectedPath}`
        );
      }
    } else {
      errors.push(
        `Entry "${label}" has neither expectedPath (${entry.expectedPath}) nor fallbackPath (${entry.fallbackPath}) on disk.`
      );
    }

    if (entry.promptPath) {
      const promptFs = path.join(ROOT, entry.promptPath.replace(/^\/+/, ""));
      if (!fs.existsSync(promptFs)) {
        errors.push(`Entry "${label}" references missing promptPath: ${entry.promptPath}`);
      } else {
        const size = fs.statSync(promptFs).size;
        if (size < 100) {
          errors.push(`Entry "${label}" promptPath appears empty/stub (${size} bytes): ${entry.promptPath}`);
        }
      }
    }
  }

  // Check prompts directory for empty markdown files
  const allPromptFiles = walkFiles(PROMPTS_DIR, ".md");
  for (const file of allPromptFiles) {
    const size = fs.statSync(file).size;
    if (size < 100) {
      errors.push(`Empty or stub prompt file (${size} bytes): ${path.relative(ROOT, file)}`);
    }
  }

  // Check videos directory for fake/stub .mp4 files
  if (fs.existsSync(VIDEOS_DIR)) {
    const mp4Files = walkFiles(VIDEOS_DIR, ".mp4");
    for (const file of mp4Files) {
      const size = fs.statSync(file).size;
      if (size < 1024) {
        errors.push(`Suspicious/fake .mp4 file (${size} bytes): ${path.relative(ROOT, file)}`);
      }
    }
  }

  console.log("=== Ceylon Table Asset Check ===");
  console.log(`Total manifest entries : ${assets.length}`);
  console.log(`Integrated on disk     : ${integratedOnDisk}`);
  console.log(`Resolved via fallback  : ${usingFallback}`);
  console.log(`Total prompt .md files : ${allPromptFiles.length}`);
  console.log("\nBy Status:");
  for (const [k, v] of Object.entries(byStatus).sort()) {
    console.log(`  - ${k}: ${v}`);
  }
  console.log("\nBy Priority:");
  for (const [k, v] of Object.entries(byPriority).sort()) {
    console.log(`  - ${k}: ${v}`);
  }
  console.log("\nBy Asset Type:");
  for (const [k, v] of Object.entries(byType).sort()) {
    console.log(`  - ${k}: ${v}`);
  }

  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.log(`  [WARN] ${w}`);
  }

  if (errors.length > 0) {
    console.error(`\n[FAIL] Found ${errors.length} error(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  console.log("\n[PASS] All manifest entries, fallback placeholders, and prompt files verified cleanly.");
}

main();
