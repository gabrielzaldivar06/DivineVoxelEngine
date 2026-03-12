import {
  importedMaterialManifest,
  importedMaterialManifestByTextureId,
  type ImportedMaterialManifestEntry,
} from "./ImportedMaterialManifest";
import {
  createMaterialFamilyCatalog,
  exportCatalogToJSON,
  TerrainMaterialFamily,
  type MaterialFamilyCatalog,
  type MaterialFamilyCatalogEntry,
} from "./MaterialFamilyCatalog";
import type { TextureData } from "@divinevoxel/vlox/Textures/Texture.types";
import type { VoxelData } from "@divinevoxel/vlox/Voxels";

type ImportedMaterialsPanelOptions = {
  preset: string;
  hasImportedMaps: boolean;
  textures: TextureData[];
  voxels: VoxelData[];
  sourceRoot: string;
};

const familyLabels: Record<string, string> = {
  soil: "Soil",
  rock: "Rock",
  flora: "Flora",
  liquid: "Liquid",
  wood: "Wood",
  cultivated: "Cultivated",
  exotic: "Exotic",
  default: "Default",
};

const familyColors: Record<string, string> = {
  soil: "#8B6914",
  rock: "#708090",
  flora: "#2E8B57",
  liquid: "#1E90FF",
  wood: "#A0522D",
  cultivated: "#DAA520",
  exotic: "#9370DB",
  default: "#607080",
};

function channelIcon(has: boolean) {
  return has
    ? '<span class="imp-channel-ok">&#10003;</span>'
    : '<span class="imp-channel-miss">&#10007;</span>';
}

function familyBadge(family: string) {
  const label = familyLabels[family] || family;
  const color = familyColors[family] || "#607080";
  return `<span class="imp-family-badge" style="background:${color}">${label}</span>`;
}

function materialCardHTML(
  entry: MaterialFamilyCatalogEntry,
  manifest: ImportedMaterialManifestEntry | undefined,
  sourceRoot: string
) {
  const isAtlas = !!manifest?.atlas;
  const hasAlbedo = !!manifest;
  const hasNormal = !!(manifest?.source?.normal || manifest?.atlas);
  const hasMaterial = !!(manifest?.source?.material || manifest?.atlas);
  const tileCount = isAtlas ? Object.keys(manifest!.atlas!).length : 0;

  let thumbSrc = "";
  if (manifest?.source?.albedo) {
    thumbSrc = `${sourceRoot}/${manifest.source.albedo}`;
  } else if (manifest?.atlas) {
    const firstTile = Object.values(manifest.atlas)[0];
    if (firstTile?.albedo) {
      thumbSrc = `${sourceRoot}/${firstTile.albedo}`;
    }
  }

  const thumbHTML = thumbSrc
    ? `<img class="imp-thumb" src="${thumbSrc}" alt="${entry.textureId}" width="32" height="32" />`
    : `<div class="imp-thumb imp-thumb-placeholder"></div>`;

  const atlasTag = isAtlas
    ? `<span class="imp-atlas-tag">${tileCount} tiles</span>`
    : "";

  return `
    <div class="imp-card${manifest ? "" : " imp-card-placeholder"}">
      ${thumbHTML}
      <div class="imp-card-info">
        <div class="imp-card-id">${entry.textureId}</div>
        <div class="imp-card-meta">
          ${familyBadge(entry.family)}
          ${atlasTag}
        </div>
        <div class="imp-card-channels">
          ${channelIcon(hasAlbedo)} alb
          ${channelIcon(hasNormal)} nrm
          ${channelIcon(hasMaterial)} mtl
        </div>
      </div>
    </div>`;
}

function familySummaryHTML(catalog: MaterialFamilyCatalog) {
  const counts = new Map<string, number>();
  for (const entry of catalog.entries) {
    counts.set(entry.family, (counts.get(entry.family) || 0) + 1);
  }

  const items = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(
      ([family, count]) =>
        `<span class="imp-family-stat">${familyBadge(family)} ${count}</span>`
    )
    .join("");

  return `<div class="imp-family-summary">${items}</div>`;
}

function downloadJSON(data: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function mountImportedMaterialsPanel(
  container: HTMLElement,
  options: ImportedMaterialsPanelOptions
) {
  const { preset, hasImportedMaps, textures, voxels, sourceRoot } = options;
  const manifest = importedMaterialManifest;

  const manifestEntries = manifest.materials.map((entry) => ({
    textureId: entry.textureId,
    voxelIds: entry.voxelIds,
    atlasTileIds: entry.atlas ? Object.keys(entry.atlas) : [],
  }));

  const catalog = createMaterialFamilyCatalog(textures, voxels, manifestEntries);

  const importedEntries = catalog.entries.filter((e) => e.hasManifestEntry);
  const placeholderEntries = catalog.entries.filter(
    (e) => !e.hasManifestEntry
  );

  const panel = document.createElement("aside");
  panel.className = "imported-materials-panel";

  let collapsed = true;

  function render() {
    if (collapsed) {
      panel.innerHTML = `
        <div class="imp-header imp-header-collapsed">
          <span class="imp-toggle">&#9654;</span>
          <span>Imported Materials</span>
          <span class="imp-count">${manifest.materials.length}</span>
          <span class="imp-status ${hasImportedMaps ? "imp-status-active" : "imp-status-inactive"}">
            ${hasImportedMaps ? "Active" : "Inactive"}
          </span>
        </div>`;
      panel.querySelector(".imp-header")?.addEventListener("click", () => {
        collapsed = false;
        render();
      });
      return;
    }

    const materialCards = importedEntries
      .map((entry) =>
        materialCardHTML(
          entry,
          importedMaterialManifestByTextureId.get(entry.textureId),
          sourceRoot
        )
      )
      .join("");

    panel.innerHTML = `
      <div class="imp-header">
        <span class="imp-toggle">&#9660;</span>
        <span>Imported Materials</span>
        <span class="imp-count">${manifest.materials.length}</span>
        <span class="imp-status ${hasImportedMaps ? "imp-status-active" : "imp-status-inactive"}">
          ${hasImportedMaps ? "Active" : "Inactive"}
        </span>
      </div>

      <div class="imp-section">
        <div class="imp-pack-info">
          <strong>Pack:</strong> ${manifest.source}<br/>
          <strong>Root:</strong> ${manifest.sourceRoot}<br/>
          <strong>Preset:</strong> ${preset}
        </div>
      </div>

      <div class="imp-section">
        <div class="imp-section-title">Catalog (${catalog.entries.length} families)</div>
        ${familySummaryHTML(catalog)}
      </div>

      <div class="imp-section">
        <div class="imp-section-title">Imported (${importedEntries.length})</div>
        <div class="imp-grid">${materialCards}</div>
      </div>

      <div class="imp-section">
        <div class="imp-section-title">Coverage</div>
        <div class="imp-coverage">
          <span>Imported: <strong>${importedEntries.length}</strong></span>
          <span>Placeholder: <strong>${placeholderEntries.length}</strong></span>
          <span>Total: <strong>${catalog.entries.length}</strong></span>
        </div>
        <div class="imp-coverage-bar">
          <div class="imp-coverage-fill" style="width:${((importedEntries.length / Math.max(catalog.entries.length, 1)) * 100).toFixed(1)}%"></div>
        </div>
      </div>

      <div class="imp-section imp-actions">
        <button class="imp-btn" id="imp-export-catalog">Export Catalog JSON</button>
        <button class="imp-btn" id="imp-export-manifest">Export Manifest JSON</button>
      </div>`;

    panel.querySelector(".imp-header")?.addEventListener("click", () => {
      collapsed = true;
      render();
    });

    panel.querySelector("#imp-export-catalog")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const json = exportCatalogToJSON(catalog);
      downloadJSON(json, "material-family-catalog.json");
    });

    panel.querySelector("#imp-export-manifest")?.addEventListener("click", (e) => {
      e.stopPropagation();
      downloadJSON(manifest, "imported-materials-manifest.json");
    });
  }

  render();
  container.append(panel);

  document.addEventListener("keydown", (e) => {
    if (e.key === "m" && !e.ctrlKey && !e.altKey && !e.metaKey) {
      const active = document.activeElement;
      if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) return;
      collapsed = !collapsed;
      render();
    }
  });
}
