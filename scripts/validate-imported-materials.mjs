#!/usr/bin/env node
/**
 * validate-imported-materials.mjs
 *
 * Scans the imported-materials texture directory and validates alignment
 * with the canonical manifest JSON (static/assets/imported-materials-manifest.json).
 *
 * Usage:
 *   node scripts/validate-imported-materials.mjs [--source-root <path>] [--upscale <1|2|3|5>]
 *
 * Exits 0 on success, 1 on validation errors.
 */

import fs from "node:fs";
import path from "node:path";

const MANIFEST_PATH = "static/assets/imported-materials-manifest.json";

function loadManifest() {
  const absPath = path.resolve(MANIFEST_PATH);
  if (!fs.existsSync(absPath)) {
    console.error(`Manifest not found: ${absPath}`);
    process.exit(1);
  }
  const raw = fs.readFileSync(absPath, "utf-8");
  return JSON.parse(raw);
}

const manifest = loadManifest();
const MANIFEST_ENTRIES = manifest.materials;
const DEFAULT_SOURCE_ROOT = manifest.sourceRoot.startsWith("assets/")
  ? `static/${manifest.sourceRoot}`
  : manifest.sourceRoot;

const CHANNEL_SUFFIXES = {
  albedo: "",
  normal: "_n",
  material: "_s",
};

function parseArgs() {
  const args = process.argv.slice(2);
  let sourceRoot = DEFAULT_SOURCE_ROOT;
  let upscale = 0;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--source-root" && args[i + 1]) {
      sourceRoot = args[++i];
    } else if (args[i] === "--upscale" && args[i + 1]) {
      upscale = parseInt(args[++i], 10);
    }
  }

  if (upscale > 1) {
    sourceRoot = `static/assets/textures-upscaled/x${upscale}/imported-materials/optimum-realism`;
  }

  return { sourceRoot, upscale };
}

function discoverTextures(sourceRoot) {
  const absRoot = path.resolve(sourceRoot);
  if (!fs.existsSync(absRoot)) {
    return { files: [], groups: new Map(), absRoot };
  }

  const files = fs.readdirSync(absRoot).filter((f) => f.endsWith(".png"));
  const groups = new Map();

  for (const file of files) {
    const baseName = file.replace(/\.png$/, "");
    let channel = "albedo";
    let groupName = baseName;

    if (baseName.endsWith("_n")) {
      channel = "normal";
      groupName = baseName.slice(0, -2);
    } else if (baseName.endsWith("_s")) {
      channel = "material";
      groupName = baseName.slice(0, -2);
    }

    if (!groups.has(groupName)) {
      groups.set(groupName, { albedo: null, normal: null, material: null });
    }
    groups.get(groupName)[channel] = file;
  }

  return { files, groups, absRoot };
}

function validateManifest(sourceRoot, discovered) {
  const errors = [];
  const warnings = [];
  const validated = [];

  for (const entry of MANIFEST_ENTRIES) {
    const sources = entry.source
      ? [{ tileId: null, ...entry.source }]
      : Object.entries(entry.atlas || {}).map(([tileId, src]) => ({
          tileId,
          ...src,
        }));

    for (const src of sources) {
      const label = src.tileId
        ? `${entry.textureId}:${src.tileId}`
        : entry.textureId;

      for (const [channel, filename] of Object.entries({
        albedo: src.albedo,
        normal: src.normal,
        material: src.material,
      })) {
        const fullPath = path.resolve(sourceRoot, filename);
        if (fs.existsSync(fullPath)) {
          validated.push({ label, channel, file: filename });
        } else {
          errors.push(`MISSING: ${label} ${channel} → ${filename}`);
        }
      }
    }
  }

  // Find orphan files (in directory but not in manifest)
  const manifestFiles = new Set();
  for (const entry of MANIFEST_ENTRIES) {
    if (entry.source) {
      Object.values(entry.source).forEach((f) => manifestFiles.add(f));
    }
    if (entry.atlas) {
      for (const src of Object.values(entry.atlas)) {
        Object.values(src).forEach((f) => manifestFiles.add(f));
      }
    }
  }

  for (const file of discovered.files) {
    if (!manifestFiles.has(file)) {
      warnings.push(`ORPHAN: ${file} exists in directory but is not in manifest`);
    }
  }

  // Check channel completeness in discovered groups
  for (const [groupName, channels] of discovered.groups) {
    const missing = [];
    if (!channels.albedo) missing.push("albedo");
    if (!channels.normal) missing.push("normal");
    if (!channels.material) missing.push("material");
    if (missing.length > 0 && missing.length < 3) {
      warnings.push(
        `INCOMPLETE: ${groupName} missing channels: ${missing.join(", ")}`
      );
    }
  }

  return { errors, warnings, validated };
}

function main() {
  const { sourceRoot, upscale } = parseArgs();
  const discovered = discoverTextures(sourceRoot);

  console.log("═══════════════════════════════════════════════════════");
  console.log("  DVE Imported Material Validator");
  console.log("═══════════════════════════════════════════════════════");
  console.log(`  Source: ${discovered.absRoot}`);
  console.log(`  Upscale: ${upscale || "1 (base)"}`);
  console.log(`  Files found: ${discovered.files.length}`);
  console.log(`  Texture groups: ${discovered.groups.size}`);
  console.log(`  Manifest entries: ${MANIFEST_ENTRIES.length}`);
  console.log("");

  // Discovery report
  console.log("── Discovered Texture Groups ──────────────────────────");
  for (const [groupName, channels] of discovered.groups) {
    const status = [
      channels.albedo ? "A" : "·",
      channels.normal ? "N" : "·",
      channels.material ? "M" : "·",
    ].join("");
    console.log(`  [${status}] ${groupName}`);
  }
  console.log("");

  // Validation
  const { errors, warnings, validated } = validateManifest(
    sourceRoot,
    discovered
  );

  console.log("── Manifest Validation ────────────────────────────────");
  console.log(`  Validated: ${validated.length} channel files`);
  console.log(`  Errors: ${errors.length}`);
  console.log(`  Warnings: ${warnings.length}`);
  console.log("");

  if (validated.length > 0) {
    console.log("  ✓ Validated files:");
    for (const v of validated) {
      console.log(`    ${v.label} [${v.channel}] → ${v.file}`);
    }
    console.log("");
  }

  if (errors.length > 0) {
    console.log("  ✗ Errors:");
    for (const e of errors) {
      console.log(`    ${e}`);
    }
    console.log("");
  }

  if (warnings.length > 0) {
    console.log("  ⚠ Warnings:");
    for (const w of warnings) {
      console.log(`    ${w}`);
    }
    console.log("");
  }

  // Upscale coverage check
  const upscaleFactors = [2, 3, 5];
  console.log("── Upscale Coverage ───────────────────────────────────");
  for (const factor of upscaleFactors) {
    const upscaleRoot = `static/assets/textures-upscaled/x${factor}/imported-materials/optimum-realism`;
    const upscaleDiscovered = discoverTextures(upscaleRoot);
    const missing = discovered.files.filter(
      (f) => !upscaleDiscovered.files.includes(f)
    );
    const status = missing.length === 0 ? "✓" : "✗";
    console.log(
      `  [${status}] x${factor}: ${upscaleDiscovered.files.length}/${discovered.files.length} files` +
        (missing.length > 0 ? ` (missing: ${missing.join(", ")})` : "")
    );
  }
  console.log("");

  console.log("═══════════════════════════════════════════════════════");
  if (errors.length > 0) {
    console.log("  RESULT: FAILED — Fix errors above before importing.");
    process.exit(1);
  } else {
    console.log("  RESULT: PASSED — All manifest entries validated.");
    process.exit(0);
  }
}

main();
