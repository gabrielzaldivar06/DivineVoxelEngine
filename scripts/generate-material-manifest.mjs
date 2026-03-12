#!/usr/bin/env node
/**
 * generate-material-manifest.mjs
 *
 * Scans a PBR texture pack directory and generates the canonical
 * imported-materials-manifest.json for DivineVoxelEngine.
 *
 * Workflow:
 *   1. Discovers PNG files, groups by channel suffix (_n = normal, _s = material)
 *   2. Reads dve_voxel.json to know all registered DVE texture IDs
 *   3. Applies a mapping table (external texture name → DVE texture ID)
 *   4. Generates the manifest JSON
 *
 * Usage:
 *   node scripts/generate-material-manifest.mjs --source <dir> [options]
 *
 * Options:
 *   --source <dir>          Path to the extracted PBR texture directory (required)
 *   --source-label <name>   Pack name/version label (default: inferred from dir)
 *   --mapping <file>        JSON mapping file: external name → DVE texture ID
 *   --atlas-json <file>     Path to dve_voxel.json (default: static/assets/compacted/dve_voxel.json)
 *   --output <file>         Output manifest path (default: static/assets/imported-materials-manifest.json)
 *   --dry-run               Print manifest to stdout without writing
 *
 * Mapping file format (JSON):
 *   {
 *     "mappings": {
 *       "dirt": { "textureId": "dve_dirt", "voxelIds": ["dve_dirt"] },
 *       "stone": { "textureId": "dve_dread_stone", "voxelIds": ["dve_dread_stone"], "atlasTile": "default" },
 *       "grass_block_top": { "textureId": "dve_dread_stone", "voxelIds": ["dve_dread_stone"], "atlasTile": "grassy-top" },
 *       "grass_block_side": { "textureId": "dve_dread_stone", "voxelIds": ["dve_dread_stone"], "atlasTile": "grassy-side" }
 *     }
 *   }
 *
 * If no mapping file is provided, the script auto-maps by DVE naming convention:
 *   - An external texture named "dirt" maps to DVE texture "dve_dirt" if that ID exists in dve_voxel.json.
 *
 * Exits 0 on success, 1 on errors.
 */

import fs from "node:fs";
import path from "node:path";

// ── Channel detection ─────────────────────────────────────────────
const CHANNEL_SUFFIX = { _n: "normal", _s: "material" };

function detectChannel(baseName) {
  if (baseName.endsWith("_n")) return { group: baseName.slice(0, -2), channel: "normal" };
  if (baseName.endsWith("_s")) return { group: baseName.slice(0, -2), channel: "material" };
  return { group: baseName, channel: "albedo" };
}

// ── Discover textures ─────────────────────────────────────────────
function discoverTextures(sourceDir) {
  const absDir = path.resolve(sourceDir);
  if (!fs.existsSync(absDir)) {
    console.error(`Source directory not found: ${absDir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(absDir).filter((f) => f.endsWith(".png"));
  const groups = new Map();

  for (const file of files) {
    const baseName = file.replace(/\.png$/, "");
    const { group, channel } = detectChannel(baseName);

    if (!groups.has(group)) {
      groups.set(group, { albedo: null, normal: null, material: null });
    }
    groups.get(group)[channel] = file;
  }

  return { files, groups, absDir };
}

// ── Load DVE atlas IDs ────────────────────────────────────────────
function loadDVETextureIds(atlasJsonPath) {
  const absPath = path.resolve(atlasJsonPath);
  if (!fs.existsSync(absPath)) {
    console.error(`Atlas JSON not found: ${absPath}`);
    process.exit(1);
  }
  const atlas = JSON.parse(fs.readFileSync(absPath, "utf-8"));
  return new Set(atlas.nodes.map((n) => n.id));
}

// ── Load mapping file ─────────────────────────────────────────────
function loadMappingFile(mappingPath) {
  const absPath = path.resolve(mappingPath);
  if (!fs.existsSync(absPath)) {
    console.error(`Mapping file not found: ${absPath}`);
    process.exit(1);
  }
  const raw = JSON.parse(fs.readFileSync(absPath, "utf-8"));
  return raw.mappings || {};
}

// ── Auto-map by convention ────────────────────────────────────────
function autoMapGroup(groupName, dveTextureIds) {
  // Try "dve_<groupName>" directly
  const candidate = `dve_${groupName}`;
  if (dveTextureIds.has(candidate)) {
    return { textureId: candidate, voxelIds: [candidate] };
  }
  return null;
}

// ── Build manifest ────────────────────────────────────────────────
function buildManifest(groups, dveTextureIds, explicitMappings, sourceDir, sourceLabel) {
  // Compute relative sourceRoot for the manifest
  const relSourceRoot = path.relative("static", sourceDir).replace(/\\/g, "/");

  const materialMap = new Map(); // textureId → manifest entry
  const mapped = [];
  const unmapped = [];
  const warnings = [];

  for (const [groupName, channels] of groups) {
    // Skip groups without albedo (just _n or _s orphans)
    if (!channels.albedo) {
      warnings.push(`SKIP: group "${groupName}" has no albedo texture`);
      continue;
    }

    // Check if group has complete triplet
    const missingChannels = [];
    if (!channels.normal) missingChannels.push("normal (_n)");
    if (!channels.material) missingChannels.push("material (_s)");
    if (missingChannels.length > 0) {
      warnings.push(`INCOMPLETE: "${groupName}" missing ${missingChannels.join(", ")} — placeholders will be used at runtime`);
    }

    // Resolve mapping
    const explicit = explicitMappings[groupName];
    const auto = explicit ? null : autoMapGroup(groupName, dveTextureIds);
    const mapping = explicit || auto;

    if (!mapping) {
      unmapped.push(groupName);
      continue;
    }

    const channelSource = {
      albedo: channels.albedo,
      normal: channels.normal || `${groupName}_n.png`,
      material: channels.material || `${groupName}_s.png`,
    };

    // Atlas tile or simple source?
    const atlasTile = mapping.atlasTile || null;
    const textureId = mapping.textureId;
    const voxelIds = mapping.voxelIds || [textureId];

    if (atlasTile) {
      // Merge into atlas entry
      if (!materialMap.has(textureId)) {
        materialMap.set(textureId, {
          textureId,
          voxelIds,
          atlas: {},
        });
      }
      const entry = materialMap.get(textureId);
      entry.atlas[atlasTile] = channelSource;
      // Merge voxelIds
      for (const vid of voxelIds) {
        if (!entry.voxelIds.includes(vid)) entry.voxelIds.push(vid);
      }
    } else {
      // Simple source entry
      if (materialMap.has(textureId)) {
        warnings.push(`DUPLICATE: "${groupName}" maps to "${textureId}" which already has an entry — skipping`);
      } else {
        materialMap.set(textureId, {
          textureId,
          voxelIds,
          source: channelSource,
        });
      }
    }

    mapped.push({ group: groupName, textureId, tile: atlasTile });
  }

  const manifest = {
    source: sourceLabel,
    sourceRoot: relSourceRoot,
    materials: [...materialMap.values()],
  };

  return { manifest, mapped, unmapped, warnings };
}

// ── CLI ───────────────────────────────────────────────────────────
function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    source: null,
    sourceLabel: null,
    mapping: null,
    atlasJson: "static/assets/compacted/dve_voxel.json",
    output: "static/assets/imported-materials-manifest.json",
    dryRun: false,
  };

  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case "--source":
        opts.source = args[++i];
        break;
      case "--source-label":
        opts.sourceLabel = args[++i];
        break;
      case "--mapping":
        opts.mapping = args[++i];
        break;
      case "--atlas-json":
        opts.atlasJson = args[++i];
        break;
      case "--output":
        opts.output = args[++i];
        break;
      case "--dry-run":
        opts.dryRun = true;
        break;
    }
  }

  if (!opts.source) {
    console.error("Usage: node scripts/generate-material-manifest.mjs --source <dir> [options]");
    console.error("       Run with --help for full options list.");
    process.exit(1);
  }

  if (!opts.sourceLabel) {
    opts.sourceLabel = path.basename(opts.source);
  }

  return opts;
}

function main() {
  const opts = parseArgs();

  console.log("═══════════════════════════════════════════════════════");
  console.log("  DVE Material Manifest Generator");
  console.log("═══════════════════════════════════════════════════════");
  console.log(`  Source dir:  ${path.resolve(opts.source)}`);
  console.log(`  Pack label:  ${opts.sourceLabel}`);
  console.log(`  Atlas JSON:  ${opts.atlasJson}`);
  console.log(`  Output:      ${opts.dryRun ? "(dry-run)" : opts.output}`);
  console.log(`  Mapping:     ${opts.mapping || "(auto-detect)"}`);
  console.log("");

  // 1. Discover textures
  const discovered = discoverTextures(opts.source);
  console.log(`── Discovery ──────────────────────────────────────────`);
  console.log(`  Files: ${discovered.files.length}`);
  console.log(`  Groups: ${discovered.groups.size}`);
  for (const [groupName, ch] of discovered.groups) {
    const status = [
      ch.albedo ? "A" : "·",
      ch.normal ? "N" : "·",
      ch.material ? "M" : "·",
    ].join("");
    console.log(`    [${status}] ${groupName}`);
  }
  console.log("");

  // 2. Load DVE texture IDs
  const dveTextureIds = loadDVETextureIds(opts.atlasJson);
  console.log(`  DVE texture IDs loaded: ${dveTextureIds.size}`);

  // 3. Load explicit mappings (if provided)
  const explicitMappings = opts.mapping ? loadMappingFile(opts.mapping) : {};
  if (opts.mapping) {
    console.log(`  Explicit mappings loaded: ${Object.keys(explicitMappings).length}`);
  }
  console.log("");

  // 4. Build manifest
  const { manifest, mapped, unmapped, warnings } = buildManifest(
    discovered.groups,
    dveTextureIds,
    explicitMappings,
    opts.source,
    opts.sourceLabel
  );

  // 5. Report
  console.log(`── Mapping Results ────────────────────────────────────`);
  console.log(`  Mapped: ${mapped.length} groups → ${manifest.materials.length} manifest entries`);
  if (mapped.length > 0) {
    for (const m of mapped) {
      const tileLabel = m.tile ? ` (atlas: ${m.tile})` : "";
      console.log(`    ✓ ${m.group} → ${m.textureId}${tileLabel}`);
    }
  }
  console.log("");

  if (unmapped.length > 0) {
    console.log(`  Unmapped: ${unmapped.length} groups (no DVE match or explicit mapping)`);
    for (const u of unmapped) {
      console.log(`    · ${u}`);
    }
    console.log("");
    console.log(`  To map these, create a mapping file with entries like:`);
    console.log(`    {`);
    console.log(`      "mappings": {`);
    for (const u of unmapped.slice(0, 3)) {
      console.log(`        "${u}": { "textureId": "dve_???", "voxelIds": ["dve_???"] },`);
    }
    if (unmapped.length > 3) console.log(`        ...`);
    console.log(`      }`);
    console.log(`    }`);
    console.log(`  Then re-run with --mapping <file>`);
    console.log("");
  }

  if (warnings.length > 0) {
    console.log(`  Warnings: ${warnings.length}`);
    for (const w of warnings) {
      console.log(`    ⚠ ${w}`);
    }
    console.log("");
  }

  // 6. Output
  const manifestJSON = JSON.stringify(manifest, null, 2) + "\n";

  if (opts.dryRun) {
    console.log(`── Generated Manifest (dry-run) ───────────────────────`);
    console.log(manifestJSON);
  } else {
    const outputPath = path.resolve(opts.output);
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    fs.writeFileSync(outputPath, manifestJSON, "utf-8");
    console.log(`── Written ────────────────────────────────────────────`);
    console.log(`  Manifest: ${outputPath}`);
    console.log(`  Entries:  ${manifest.materials.length}`);
  }

  console.log("");
  console.log("═══════════════════════════════════════════════════════");
  if (unmapped.length > 0) {
    console.log(`  RESULT: PARTIAL — ${mapped.length} mapped, ${unmapped.length} unmapped.`);
    console.log(`  Run the validator next: node scripts/validate-imported-materials.mjs`);
  } else {
    console.log(`  RESULT: COMPLETE — ${mapped.length} groups mapped to ${manifest.materials.length} entries.`);
    console.log(`  Run the validator next: node scripts/validate-imported-materials.mjs`);
  }
}

main();
