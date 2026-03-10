export type TerrainBenchmarkPreset =
  | "off"
  | "baseline"
  | "material-preview"
  | "material-import"
  | "phase-3-preview"
  | "pbr-premium"
  | "pbr-surface-lod"
  | "phase-4-geometry";

type TerrainPhase0Settings = {
  visualV2: boolean;
  macroVariation: boolean;
  materialTriplanar: boolean;
  materialWetness: boolean;
  surfaceMetadata: boolean;
  surfaceOverlays: boolean;
  transitionMeshes: boolean;
  transitionMeshMinDistance: number;
  transitionMeshMaxDistance: number;
  viewConeCulling: boolean;
  viewConeThreshold: number;
  horizonCulling: boolean;
  horizonExtraHeight: number;
  nearCameraHighDetail: boolean;
  microVariation: boolean;
  benchmarkPreset: TerrainBenchmarkPreset;
  benchmarkLabel: string;
};

const terrainPhase0Presets: Record<TerrainBenchmarkPreset, Partial<TerrainPhase0Settings>> = {
  off: {},
  baseline: {
    benchmarkLabel: "baseline",
  },
  "material-preview": {
    visualV2: true,
    macroVariation: true,
    materialTriplanar: true,
    materialWetness: true,
    surfaceMetadata: true,
    benchmarkLabel: "material-preview",
  },
  "material-import": {
    visualV2: false,
    macroVariation: false,
    materialTriplanar: false,
    materialWetness: false,
    surfaceMetadata: false,
    surfaceOverlays: false,
    nearCameraHighDetail: false,
    microVariation: false,
    benchmarkLabel: "material-import",
  },
  "phase-3-preview": {
    visualV2: true,
    macroVariation: true,
    materialTriplanar: true,
    materialWetness: true,
    surfaceMetadata: true,
    surfaceOverlays: true,
    transitionMeshes: true,
    nearCameraHighDetail: true,
    microVariation: true,
    benchmarkLabel: "phase-3-preview",
  },
  "pbr-premium": {
    visualV2: true,
    macroVariation: true,
    materialTriplanar: true,
    materialWetness: true,
    surfaceMetadata: true,
    surfaceOverlays: true,
    transitionMeshes: true,
    transitionMeshMinDistance: 20,
    transitionMeshMaxDistance: 44,
    viewConeCulling: true,
    viewConeThreshold: 0.12,
    horizonCulling: true,
    horizonExtraHeight: 48,
    nearCameraHighDetail: true,
    microVariation: true,
    benchmarkLabel: "pbr-premium",
  },
  "pbr-surface-lod": {
    visualV2: true,
    macroVariation: true,
    materialTriplanar: true,
    materialWetness: true,
    surfaceMetadata: true,
    surfaceOverlays: true,
    transitionMeshes: true,
    transitionMeshMinDistance: 18,
    transitionMeshMaxDistance: 36,
    viewConeCulling: true,
    viewConeThreshold: 0.12,
    horizonCulling: true,
    horizonExtraHeight: 42,
    nearCameraHighDetail: true,
    microVariation: true,
    benchmarkLabel: "pbr-surface-lod",
  },
  "phase-4-geometry": {
    visualV2: true,
    macroVariation: true,
    materialTriplanar: true,
    materialWetness: true,
    surfaceMetadata: true,
    surfaceOverlays: true,
    transitionMeshes: true,
    transitionMeshMinDistance: 24,
    transitionMeshMaxDistance: 48,
    viewConeCulling: true,
    viewConeThreshold: 0.12,
    horizonCulling: true,
    horizonExtraHeight: 48,
    nearCameraHighDetail: true,
    microVariation: true,
    benchmarkLabel: "phase-4-geometry",
  },
};

const defaultTerrainPhase0Settings: TerrainPhase0Settings = {
  visualV2: false,
  macroVariation: false,
  materialTriplanar: false,
  materialWetness: false,
  surfaceMetadata: false,
  surfaceOverlays: false,
  transitionMeshes: false,
  transitionMeshMinDistance: 16,
  transitionMeshMaxDistance: 96,
  viewConeCulling: false,
  viewConeThreshold: 0.18,
  horizonCulling: false,
  horizonExtraHeight: 32,
  nearCameraHighDetail: false,
  microVariation: false,
  benchmarkPreset: "off",
  benchmarkLabel: "default",
};

function getNumberParam(params: URLSearchParams, key: string, fallback: number) {
  const value = params.get(key);
  if (value == null) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function getBooleanParam(params: URLSearchParams, key: string, fallback: boolean) {
  const value = params.get(key);
  if (value == null) return fallback;
  return value === "1" || value === "true" || value === "on";
}

export function getTerrainPhase0SettingsFromURL(
  params: URLSearchParams
): TerrainPhase0Settings {
  const preset = (params.get("terrain-benchmark") as TerrainBenchmarkPreset) || "off";
  const presetSettings = terrainPhase0Presets[preset] || terrainPhase0Presets.off;
  const visualV2 = getBooleanParam(
    params,
    "terrain-v2",
    presetSettings.visualV2 ?? defaultTerrainPhase0Settings.visualV2
  );
  const nearCameraHighDetail = getBooleanParam(
    params,
    "terrain-near-detail",
    presetSettings.nearCameraHighDetail ?? defaultTerrainPhase0Settings.nearCameraHighDetail
  );

  return {
    ...defaultTerrainPhase0Settings,
    ...presetSettings,
    benchmarkPreset: preset,
    benchmarkLabel: params.get("terrain-label") || presetSettings.benchmarkLabel || defaultTerrainPhase0Settings.benchmarkLabel,
    visualV2,
    macroVariation: getBooleanParam(
      params,
      "terrain-macro-variation",
      presetSettings.macroVariation ?? visualV2
    ),
    materialTriplanar: getBooleanParam(
      params,
      "terrain-triplanar",
      presetSettings.materialTriplanar ?? defaultTerrainPhase0Settings.materialTriplanar
    ),
    materialWetness: getBooleanParam(
      params,
      "terrain-wetness",
      presetSettings.materialWetness ?? defaultTerrainPhase0Settings.materialWetness
    ),
    surfaceMetadata: getBooleanParam(
      params,
      "terrain-surface-metadata",
      presetSettings.surfaceMetadata ?? defaultTerrainPhase0Settings.surfaceMetadata
    ),
    surfaceOverlays: getBooleanParam(
      params,
      "terrain-overlays",
      presetSettings.surfaceOverlays ?? defaultTerrainPhase0Settings.surfaceOverlays
    ),
    transitionMeshes: getBooleanParam(
      params,
      "terrain-transition-meshes",
      presetSettings.transitionMeshes ?? defaultTerrainPhase0Settings.transitionMeshes
    ),
    transitionMeshMinDistance: getNumberParam(
      params,
      "terrain-transition-min-distance",
      presetSettings.transitionMeshMinDistance ??
        defaultTerrainPhase0Settings.transitionMeshMinDistance
    ),
    transitionMeshMaxDistance: getNumberParam(
      params,
      "terrain-transition-max-distance",
      presetSettings.transitionMeshMaxDistance ??
        defaultTerrainPhase0Settings.transitionMeshMaxDistance
    ),
    viewConeCulling: getBooleanParam(
      params,
      "terrain-view-cone-culling",
      presetSettings.viewConeCulling ?? defaultTerrainPhase0Settings.viewConeCulling
    ),
    viewConeThreshold: getNumberParam(
      params,
      "terrain-view-cone-threshold",
      presetSettings.viewConeThreshold ?? defaultTerrainPhase0Settings.viewConeThreshold
    ),
    horizonCulling: getBooleanParam(
      params,
      "terrain-horizon-culling",
      presetSettings.horizonCulling ?? defaultTerrainPhase0Settings.horizonCulling
    ),
    horizonExtraHeight: getNumberParam(
      params,
      "terrain-horizon-extra-height",
      presetSettings.horizonExtraHeight ?? defaultTerrainPhase0Settings.horizonExtraHeight
    ),
    nearCameraHighDetail,
    microVariation: getBooleanParam(
      params,
      "terrain-micro-variation",
      presetSettings.microVariation ?? nearCameraHighDetail
    ),
  };
}