# Repo Operating Model — DivineVoxelEngine

> Documento de contexto condensado. Objetivo: eliminar el costo de recuperar contexto entre sesiones.
> Última actualización: 2026-03-13

---

## Objetivo

Este documento resume como funciona realmente este repo en la practica: arquitectura, build, pipeline PBR, materiales importados, anti-patrones, estado actual. Sirve como mapa operativo para no redescubrir lecciones ya aprendidas.

No reemplaza la documentacion de features concretas (ver `docs/material-layering-master-plan.md` para detalle de Etapas).

## Resumen Ejecutivo

- Monorepo TypeScript con separacion fuerte entre motor (`vlox`), renderers (`vlox-babylon`, `vlox-three`, `vlox-quantum`), demos y librerias base (`amodx`).
- **Stack**: Babylon.js v7.54.3 · GLSL ES 3.00 · Webpack 5 · TypeScript 5.8+
- Build order: `vlox` → `vlox-babylon` (emite a `dist/`) → demo (webpack consume `dist/`, NO `src/`).
- **5 presets PBR activos** con 0 errores shader, 82-120 FPS, todos validados estables.
- **Pipeline de materiales importados** completo: manifest JSON canónico → ImportedMaterialManifest.ts → atlas creation → GPU sampler2DArray → shader sampling.
- **19/24 texture layers** con PBR maps importados (37 mappings, 111 archivos). 5 placeholders = debug/liquids/foam.
- **Etapas cumplidas**: 0A, 0B, 0, 1, 2, 3, 4, 5, 6, 7, 8 — **todas completadas**. Dissolution Visual Quality sprints 1–6 (**R01-R22, G01-G03, E01-E04, F01-F04**) completados.
- Bugs que "parecen del mundo" viven en capas distintas: datos/catálogo, sync workers, meshing, init renderer, ciclo de vida materiales Babylon, escena/cámara/benchmark.

## Estructura Del Repo

```
raíz/
├─ libs/amodx/          → Librerías base (binary, threads, math, ncs, schemas, elm, flow, etc.)
├─ libs/amodx-elms/     → Elementos UI (flow)
├─ packages/
│  ├─ vlox/             → Core engine (textures, voxels, mesher, workers, renderer contract)
│  ├─ vlox-babylon/     → Renderer Babylon.js + materiales PBR + shaders
│  ├─ vlox-three/       → Renderer Three.js
│  ├─ vlox-quantum/     → Renderer Quantum
│  ├─ magic/            → Parser de efectos
│  └─ magic-quantum/    → Efectos post-procesado Quantum
├─ demos/Vlox/          → Demo principal (entry point, benchmarks, presets, imported materials)
├─ demos/VloxMinimal/   → Demo mínimo
├─ testing/             → Vlox, VloxBuilder, VloxFlow, VloxShared (datos compartidos)
├─ games/vlox*/         → Juegos experimentales
├─ scripts/             → Generador manifest, validador assets, build helpers
├─ static/assets/       → Texturas, JSON compactados, skybox, audio, imported materials
└─ docs/                → Documentación técnica (este archivo, master plan)
```

### Capas y responsabilidades

| Capa | Paquete | Rol |
|------|---------|-----|
| **Base** | `libs/amodx/*` | Utilidades (threads, math, binary, schemas). Rara vez causa bugs visuales. |
| **Motor** | `packages/vlox` | Núcleo: datos voxel, workers, mesher, textures, renderer contract. No es Babylon. |
| **Renderer** | `packages/vlox-babylon` | Adaptador Babylon: materiales, shaders, texturas GPU, escena, culling, PBR plugin. |
| **Demo** | `demos/Vlox` | Shell de validación: URL params, preset routing, benchmark UI, imported materials. |
| **Datos** | `testing/VloxShared` | TextureData, VoxelData — consumidos por demos y tests. |

**Regla**: si un fix es del renderer, debe vivir en `packages/vlox-babylon`, no en el demo.

---

## Build & Dev Commands

| Acción | Comando | Notas |
|--------|---------|-------|
| **Build vlox-babylon** | `cd packages/vlox-babylon/src; npx tsc` | Emite a `dist/`. Demo consume `dist/`, NO `src/`. En Windows usar comando directo (package.json usa `mkdir -p`). |
| **Build stack completo** | `npm run build` (raíz) | Recompila `vlox` + `vlox-babylon` via `scripts/build-workspace-package.mjs` |
| **Dev server demo** | `cd demos/Vlox; npm start` | `http://localhost:9002` (http, `open: false`) |
| **Build demo prod** | `cd demos/Vlox; npm run build` | Webpack prod config |
| **Upscale texturas** | `npm run assets:textures-upscale:all` | Genera `static/assets/textures-upscaled/x2`, `x3` |
| **Validar assets** | `node scripts/validate-imported-materials.mjs` | Escanea manifest, verifica archivos, cobertura upscale |
| **Generar manifest** | `node scripts/generate-material-manifest.mjs --source <dir> --mapping <file>` | `--dry-run` para preview. CLI flags: `--atlas-json`, `--source-label`, `--output`. |

### Configuración webpack/ts relevante

- `tsconfig.json`: `resolveJsonModule: true` (para importar manifest JSON)
- `webpack`: `.json` en `resolve.extensions`
- Hot-reload activo en dev server

### Consecuencia operativa

Editar `packages/vlox-babylon/src/...` NO cambia el demo hasta regenerar `dist`:
1. Editar `packages/vlox-babylon/src/...`
2. `cd packages/vlox-babylon/src && npx tsc`
3. Webpack rebuild en `demos/Vlox`
4. Recargar browser

---

## Arquitectura del Renderer PBR (Babylon.js)

### Jerarquía de clases

```
DVEBRPBRMaterial (implements MaterialInterface)
├── PBRBaseMaterial (Babylon)
├── DVEPBRMaterialPlugin (extends MaterialPluginBase)
│   ├── Shader hooks: CUSTOM_VERTEX_DEFINITIONS, CUSTOM_VERTEX_UPDATE_POSITION,
│   │   CUSTOM_FRAGMENT_DEFINITIONS, CUSTOM_FRAGMENT_UPDATE_ALBEDO,
│   │   CUSTOM_FRAGMENT_BEFORE_LIGHTS, CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION
│   ├── UBO bindings via onUBSet callback
│   └── Feature gates: shouldUseImportedMaterialMaps(), hasImportedMaterialMapsEnabled()
├── MaterialFamilyProfiles → perfiles PBR por familia (roughness, metallic, intensity, colores)
└── ActiveTerrainPBRFlags → flags de features terrain
```

### GPU Texture Arrays (sampler2DArray)

| Sampler ID | Contenido |
|-----------|-----------|
| `dve_voxel` | Albedo atlas compactado (23 texturas) |
| `dve_voxel_normal` | Normal maps importados |
| `dve_voxel_material` | Material maps importados (roughness/metallic/AO) |

### Material Families

`TerrainMaterialFamily` enum: Default · Soil · Rock · Flora · Liquid · Wood · Cultivated · Exotic

Profiles por preset: `getMaterialImportProfile`, `getOptimumInspiredProfile`, `getUniversalisInspiredProfile`, `getPBRPremiumProfile`, `getVisualV2Profile`, `getTriplanarProfile`, `getWetnessProfile`.

### Feature Flags (ActiveTerrainPBRFlags.ts)

`visualV2` · `macroVariation` · `materialTriplanar` · `materialWetness` · `surfaceMetadata` · `surfaceOverlays` · `nearCameraHighDetail` · `microVariation` · `surfaceHeightGradient`

Todas validadas estables (phase-3). `isUnstablePBRSurfaceContextPreset()` retorna `false`.

---

## Archivos Clave — Mapa de Navegación

### Motor / Renderer

| Archivo | Rol |
|---------|-----|
| `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts` | Plugin shader — hooks, uniforms, feature gates |
| `packages/vlox-babylon/src/Matereials/PBR/DVEBRPBRMaterial.ts` | Clase material PBR — composición plugin + texturas |
| `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts` | Init PBR: HDR, pipeline, SSR, sombras, perfiles |
| `packages/vlox-babylon/src/Init/Default/CreateDefaultRenderer.ts` | Init compartido Classic/PBR: texturas, sustancias, UBO |
| `packages/vlox-babylon/src/Matereials/PBR/MaterialFamilyProfiles.ts` | Perfiles PBR por familia |
| `packages/vlox-babylon/src/Matereials/PBR/ActiveTerrainPBRFlags.ts` | Feature flags terrain |
| `packages/vlox/src/Init/StartRenderer.ts` | Arranque motor — sync workers, init renderer |
| `packages/vlox-babylon/src/Matereials/PBR/DVEDissolutionPlugin.ts` | Plugin shader disolución (priority=21) — micro-desplazamiento, blue noise discard, SSS, Fresnel, pH weathering, wet film, emissive hot-glow, specular occlusion |
| `packages/vlox-babylon/src/Splats/DVEGaussianSplatRenderer.ts` | Billboard gaussian splats — disolución, fractura, atmospheric. Lit (R05), SSS (G01), micro-movimiento (G02), normal transfer octahedral (G03) |
| `packages/vlox-babylon/src/Splats/ErosionParticleEmitter.ts` | GPUParticleSystem para polvo de erosión — capacidad 200 |

### Demo / Benchmark

| Archivo | Rol |
|---------|-----|
| `demos/Vlox/src/Demo.ts` | Entry point — routing presets, URL params, init renderers |
| `demos/Vlox/src/ImportedMaterialBenchmark.ts` | Carga texturas importadas, crea atlas, placeholders, validación |
| `demos/Vlox/src/ImportedMaterialManifest.ts` | Importa JSON canónico, exporta Map por textureId |
| `demos/Vlox/src/ImportedMaterialsPanel.ts` | UI panel materiales (toggle tecla `m`) |
| `demos/Vlox/src/TerrainPhase0.ts` | Definiciones de presets benchmark |
| `packages/vlox-babylon/src/Tools/TerrainAudioZones.ts` | Audio zones — `getMaterialFamilyAtWorldPos()` via pickWithRay para audio de pasos |

### Datos / Assets

| Archivo | Rol |
|---------|-----|
| `testing/VloxShared/src/Data/TextureData.ts` | 23 entradas textura — ⚠️ DEBE coincidir con atlas compactado |
| `testing/VloxShared/src/Data/VoxelData.ts` | Definiciones voxel con modelo/textura |
| `static/assets/imported-materials-manifest.json` | Manifest canónico (19 materiales, fuente única de verdad) |
| `static/assets/imported-materials/optimum-realism-mapping.json` | Mapping explícito para atlas tiles |
| `static/assets/compacted/dve_voxel.json` | Índice atlas compactado (23 nodos) |

### Scripts

| Archivo | Rol |
|---------|-----|
| `scripts/generate-material-manifest.mjs` | CLI generador de manifest desde pack externo |
| `scripts/validate-imported-materials.mjs` | Validador de assets importados |

---

## Pipeline de Materiales Importados

### Flujo completo

```
Pack externo (Optimum Realism)
    ↓ generate-material-manifest.mjs (--source, --mapping)
imported-materials-manifest.json (fuente canónica)
    ↓ ImportedMaterialManifest.ts (resolveJsonModule)
Map<textureId, ManifestEntry>
    ↓ ImportedMaterialBenchmark.ts
    ├── createAtlasDataUrl() → canvas atlas 2×2 por textura atlas
    ├── createBaseTextureSource() → carga individual por textura source
    ├── placeholders → gray [128,128,128,255] (NO magenta)
    └── validateManifestEntries() → validación al startup
    ↓ DVEBRPBRMaterial
    ├── Bind sampler2DArray: dve_voxel_normal, dve_voxel_material
    └── shouldUseImportedMaterialMaps() → gate por preset
    ↓ DVEPBRMaterialPlugin (shader)
    └── Sample imported normal + material en fragment
```

### Tipos de entrada en manifest

- **`source`**: Textura individual → `{ albedo, normal, material }` paths
- **`atlas`**: Múltiples tiles por textura → `{ tileId: { albedo, normal, material } }`

### Presets con imported maps activos

`material-import` (x5) · `optimum-inspired` (x3) · `universalis-inspired` (x3) · `pbr-premium-v2` (x3)

**Excluido**: `pbr-premium` — SSR samples=6 + imported maps = 0.96 FPS (anti-patrón #14).

### Cobertura actual

- 19/24 texture layers con PBR maps (37 mappings, 111 archivos)
- 5 placeholders = debug/liquids/foam (no user-facing)
- ~654 texturas block del pack externo disponibles pero no importadas aún

---

## Atlas Compactado — Regla Crítica

El atlas compactado (`dve_voxel.json` / `dve_voxel.png`) y `TextureData.ts` deben estar **perfectamente sincronizados**:

- `TextureData.ts` tiene 23 entradas con índices fijos
- Cada índice mapea a un nodo en `dve_voxel.json`
- **NUNCA modificar TextureData sin regenerar el atlas compactado** → violación = 1 FPS (anti-patrón #17)
- `dve_sand` NO está en TextureData — funciona solo via inyección sintética en `getBenchmarkTextureBases()`

---

## Vertex Metadata System

### Buffer layout (28 floats por vértice)

| Offset | Dato |
|--------|------|
| 0-3 | Position |
| 4-7 | Normal |
| 8-11 | TextureIndex |
| 12-13 | UV |
| 14-17 | Color |
| 18-21 | VoxelData |
| 22-25 | **Metadata** (exposure, slope, cavity, topFlag) |

### Surface metadata (4 canales)

| Canal | Valor | Cómputo |
|-------|-------|---------|
| x | topExposure | `clamp01(normal.y)` |
| y | slope | `clamp01(1 - abs(normal.y))` |
| z | cavity | `clamp01(aoValue / 3)` |
| w | topFaceFlag | `normal.y > 0.5 ? 1 : 0` |

Consumido en shader via varying `dveMetadata` → drives surface overlays, micro/macro variation, cavity effects, slope masking.

**Cambiar vertex layout → rebuild BOTH `vlox` AND `vlox-babylon` dist.**

---

## Presets y Benchmarks

### Tabla de rendimiento (última validación 2026-03-13)

| Preset | FPS | Meshes | SSR | Features | Imported Maps | Upscale |
|--------|-----|--------|-----|----------|---------------|---------|
| material-import | 120 | 146 | 4 samp, step 3, 48 max | 1 | ✅ 19 maps | x5 |
| optimum-inspired | 120 | 102 | 4 samp, step 3, 48 max | 8 | ✅ 19 maps | x3 |
| universalis-inspired | 120 | 102 | 4 samp, step 3, 48 max | 9 | ✅ 19 maps | x3 |
| pbr-premium | 84 | 752 | 4→6 samp, step 3, 52 max | 11 | ❌ excluido | x3 |
| pbr-premium-v2 | 82 | 646 | 4 samp, step 3, 50 max | 11 | ✅ 19 maps | x3 |
| **definitivo** 🔵 | 80–100 | ~646 | 4 samp, step 3, 50 max, str=0.88 | 11 | ✅ 19 maps | x3 |

**Todos**: Shadow 512 (CascadedShadowGenerator 2 cascadas, R13), Stable ✅, 0 errores shader.

### URL de benchmark PBR

**definitivo** 🔵 (estándar de producción):
```
http://localhost:9002/?demo=beach&terrain-scene=sunlit-beach&terrain-benchmark=definitivo&renderer=pbr&renderer-experimental=1
```

**pbr-premium-v2** (referencia histórica):
```
http://localhost:9002/?demo=beach&terrain-scene=sunlit-beach&terrain-benchmark=pbr-premium-v2&renderer=pbr&renderer-experimental=1
```

**pbr-premium** (sin dissolution):
```
http://localhost:9002/?demo=beach&terrain-scene=sunlit-beach&terrain-benchmark=pbr-premium&renderer=pbr&renderer-experimental=1
```

Parámetros: `terrain-benchmark=<preset>`, `terrain-texture-upscale=<2|3|5>`, `renderer=pbr`, `renderer-experimental=1`

### definitivo — Nuevo estándar de producción

Mismas features que `pbr-premium-v2` (dissolution, splats, temporal, atmospheric, lodMorph, imported maps, viewConeCulling) con parámetros de render ajustados: exposure=1.18, SSR strength=0.88, roughnessFactor=0.08, thickness=0.94, sunLight.intensity=9.2, horizonCulling=false.

`pbr-premium-v2` queda como referencia histórica pero **`definitivo` es el preset que se usa para desarrollo y validación**.

### pbr-premium-v2 (referencia histórica)

---

## Water Shader (Etapa 5)

Features implementados y validados:
- Vertex wave displacement (3 sine waves) via `CUSTOM_VERTEX_UPDATE_POSITION`
- `dve_time` uniform para animación
- Dual-normal scrolling (noise-based)
- Absorption tinting (shallow→deep)
- SSS aproximado (Fresnel^3 edge glow + depth translucency)
- Refraction depth + caustics animados (`dveNoise3()`)
- Normal perturbation via `normalW` (`defines.NORMAL = true`)
- Alpha por profundidad (0.82→0.92)
- Fog filmico: fogColor profundo, contrast 1.08, exposure 1.22, bloom 0.54

---

## Hardening Aplicado (2026-03-13)

### Placeholder colors (ImportedMaterialBenchmark.ts)

| Canal | Color actual | Antes |
|-------|-------------|-------|
| albedo | `[128, 128, 128, 255]` (gray neutro) | `[255, 0, 255, 255]` (magenta) |
| normal | `[128, 128, 255, 255]` (flat normal) | sin cambio |
| material | `[96, 110, 128, 255]` (roughness media) | sin cambio |

### Validaciones runtime

- `validateManifestEntries()` — startup: valida atlas tiles, source entries, channel paths
- Atlas loading: `Promise.allSettled` + conteo fulfilled/rejected, warn parcial, error colapso total
- `createBaseTextureSource()` — valida paths de canales, fallback graceful

---

## Anti-Patrones Críticos — No Repetir

### Shaders & Uniforms (1-6)

1. **`ubo: []` vacío** → todo uniform necesita `{ name }` en `ubo[]`
2. **`externalUniforms`** → no existe, solo `ubo`, `vertex`, `fragment`
3. **Precision inconsistente** → siempre `uniform highp int` explícito en ambos stages
4. **Uniforms fuera de `#ifdef`** → declarar dentro del guard del plugin
5. **UV1 no disponible** → `prepareDefines()` debe setear `defines.UV1 = true`
6. **Functions gateadas** → si el bloque siempre ejecuta, dependencias siempre emitidas

### Debugging (7-12)

7. **`isReady() === false`** → no es error, usar `isReadyForSubMesh(mesh, submesh)`
8. **Negro ≠ albedo roto** → verificar `voxelData` lighting primero
9. **`positionUpdated` en `MAIN_BEGIN`** → no existe, usar `CUSTOM_VERTEX_UPDATE_POSITION`
10. **`normalW` en líquidos** → `defines.NORMAL = true` en `prepareDefines()` lo activa
11. **`UPDATE_ALBEDO` scope** → corre en función separada, no en `main()`. Variables son locales.
12. **`finalSpecular`** → no disponible en `BEFORE_FINALCOLORCOMPOSITION`, solo `finalDiffuse`

### Performance (13-14)

13. **SSR agresivo** → `step=2, maxSteps>=64, blurDownsample=1` = ~1 FPS. Seguro: `step>=3, maxSteps<=52, blurDownsample>=2`
14. **Imported maps + SSR** → sampler2DArray extra + SSR samples>=6 = catástrofe. Excluir de presets SSR agresivo.

### Pipeline de texturas (15-18)

15. **`shouldUseImportedMaterialMaps()` con sustancias** → IDs genéricos (`"dve_solid"`) no matchean familias → early return explícito
16. **Atlas `Promise.all`** → un 404 colapsa todo. Usar `Promise.allSettled` + rellenar celdas vacías con primera tile
17. **TextureData vs atlas compactado** → DEBEN estar sincronizados. Violación = 1 FPS
18. **Upscaled textures parciales** → copiar a TODOS los directorios (x2, x3, x5), si no los 404 cascadean

### Culling (19-21)

19. **`viewConeCulling` sin near-bypass** → sectores cercanos tienen su centro perpendicular al forward vector → dot product < umbral → sectores culea aunque estén plenamente visibles. Fix: si `sectorLengthSquared < (2 × diagonal)²` → `return true` (near bypass).
20. **Uniform declarado en GLSL pero nunca bound** (`dve_time`, `dve_weatherState`, etc.) → valor siempre 0 → ciclo de lluvia/animación siempre `sin(0 + ...)`. Verificar que GLSL decl + entrada en `getUniforms().ubo[]` + `effect.setFloat()` en `_bindResources()` existen los tres.
21. **`CascadedShadowGenerator` `numCascades=3` + `autoCalcDepthBounds=true`** → ×5 draw calls → 12–20 FPS. Seguro: `numCascades=2, mapSize=512, stabilizeCascades=true, filteringQuality=QUALITY_MEDIUM`.

---

## Flujo Real De Runtime

### Secuencia de arranque

```
index.ts → DOMContentLoaded → lee URL params → Demo.ts
    ↓
Demo.ts:
  1. Canvas + workers (World, Mesher, Generator)
  2. Babylon Engine, Scene, Camera, luz base
  3. Lee flags/preset desde URL
  4. Sync EngineSettings
  5. Init renderer (Classic o PBR)
  6. StartRenderer(...) → sync workers → renderer.init()
  7. start-world → generación de mundo
  8. HUD + benchmark UI
```

### Globals de debug (browser)

- `window.__DVE_SCENE__` — acceso a scene (no usar `BABYLON.Engine.LastCreatedEngine` — tree-shaken)
- `window.__DVE_BOOT_STAGE__`, `window.__DVE_BABYLON_RENDERER__`, `window.__DVE_TERRAIN_BENCHMARK__`
- Material readiness: `material.isReadyForSubMesh(mesh, sub)` (no `material.isReady()`)
- GPU pixel read: dentro de `scene.onAfterRenderObservable` (preserveDrawingBuffer = false)
- Material panel: tecla `m`
- `scene.metadata.disableMeshCulling = true` en material-showcase

---

## Donde Vive Cada Tipo De Problema

### Si el mundo no existe o no se entrega

Mirar: `packages/vlox/src/Init/StartRenderer.ts`, `packages/vlox/src/Contexts/*`, `packages/vlox/src/World/*`, workers en `demos/Vlox/src/Contexts/*`

Señales: `start-world` no hace nada, workers sin `sync-data`, no crecen meshes.

### Si hay mundo pero la imagen es incorrecta

Mirar: `CreateDefaultRenderer.ts`, `InitDVEBRPBR.ts`, `packages/vlox-babylon/src/Matereials/*`

Señales: benchmark estable pero canvas negro, materiales sin mapas, diferencias Classic vs PBR.

### Si solo falla un preset

Mirar: `TerrainPhase0.ts`, `TerrainBenchmarkScenes.ts`, `ImportedMaterialBenchmark.ts`, `EngineSettings.settings.terrain`

---

## Lecciones Duras Ya Ganadas

1. **`stable: true` no garantiza imagen correcta** — benchmark puede ser estable con canvas negro.
2. **Separar "mundo entregado" de "material visible"** — mallas activas + stable no implica rendering correcto.
3. **`markAsDirty(127)` fue la prueba clave** — demostró que el problema era invalidación de material, no geometría.
4. **No confiar en `instanceof PBRMaterial`** — bundling rompe identidad de módulo. Usar `material.getClassName?.() === "PBRMaterial"`.
5. **Fix del renderer no debe quedarse en el demo** — workaround en Demo.ts demuestra causa, solución va a `packages/vlox-babylon`.
6. **Dev server viejo contamina** — confirmar puerto limpio, URL exacta, bundle recién reconstruido.
7. **Verificar con medición, no solo a ojo** — leer overlay benchmark, inspeccionar globals, muestrear brillo canvas.

---

## Licencias de Assets Externos

| Fuente | Licencia | Uso permitido |
|--------|----------|---------------|
| **Optimum Realism** | Restrictiva | Solo referencia visual. No redistribuir texturas. |
| **Universalis** | Restrictiva | Solo referencia. No incluir partes sin permiso. |
| **Arc shader** | MIT | Adaptación directa permitida. |
| **Noble shaders** | GPLv3 | Solo referencia. Copiar código = GPL obligations. |

---

## Context7 Library IDs (documentación vía MCP)

- **Babylon.js**: `/babylonjs/babylon-js` (docs), `/nicedoc-io/babylonjs-doc` (alt), `/nicedoc-io/babylonjs-havok-plugin`, `/nicedoc-io/babylonjs-toolkit`
- **Three.js**: `/mrdoob/three-js`, `/gkjohnson/three-bvh-csg`, `/nicedoc-io/three-js-webgpu-tsl`

---

## Estado Actual y Próximos Pasos

### Completado

- ✅ Etapas 0A, 0B, 0, 1, 2, 3, 4, 5, 6, 7, 8 — todas cumplidas y validadas
- ✅ 5 presets, 0 errores shader, 82–120 FPS
- ✅ 19 materiales importados (111 archivos PBR)
- ✅ Hardening anti-magenta (gray placeholders, Promise.allSettled, validación startup)
- ✅ Pipeline CLI completo (generador + validador + mapping)
- ✅ UI panel de materiales (toggle `m`)
- ✅ Water shader completo (SSS, caustics, normal perturbation, fog filmico)
- ✅ Dissolution Visual Quality sprints 1–6 (R01-R22, G01-G03, E01-E04, F01-F04): SSAO2, PBR cross-boundary normals, lit splats, SSS en splats, normal transfer octahedral, emissive hot-glow, film grain/vignette filmic, tinte multiplicativo, specular occlusion
- ✅ `DVEDissolutionPlugin`: dve_time correctamente bound, wet film, pH weathering, contact shadow
- ✅ `ErosionParticleEmitter.ts` y `TerrainAudioZones.ts` creados
- ✅ CascadedShadowGenerator optimizado: 2 cascadas 512px (era 3+autoCalcDepth = ×5 draw calls)
- ✅ ViewConeCulling near-bypass (terreno desaparecía al avanzar cámara)
- ✅ **SE-01** — bordes de cubo suavizados: `dFdx/dFdy` reconstruction en `CUSTOM_FRAGMENT_BEFORE_LIGHTS`. Pixels en aristas donde el derivative quad cruza dos orientaciones de cara reciben una normal interpolada → especular suave en esquinas, sin cambio de geometría ni de mesher.
- ✅ **SE-02** — Filtro bilateral de normales post-proceso (`PostProcess/BilateralNormalSmooth.ts`). Detecta bordes de cara cúbica vía divergencia de normales 3×3; aplica blur bilateral 5×5 (Gaussian espacial × similitud normal^8 × proximidad profundidad) usando `PREPASS_NORMAL_TEXTURE_TYPE` (type-6) y `PREPASS_DEPTH_TEXTURE_TYPE` (type-5) del G-buffer que SSAO2 ya genera. `strength=0.65`. Activo en pbr-premium, pbr-premium-v2, definitivo. 0 coste G-buffer adicional.

### En progreso

- ⏳ Fase 4 geometría — LOD camera gating, vertex count medido, transitionMesh final (preset `phase-4-geometry` abierto)

### Pendiente

- Ampliar voxel palette (~654 texturas block disponibles, solo 37 mapeadas)
- Transition geometry (Phase 4 preset definido pero experimental)

### Reglas de oro

1. **No reabrir** Etapas 1, 2, 3 — estables y validadas
2. **No reescribir** plomería de uniforms/shaders sin error de compilación confirmado en consola
3. **No modificar** TextureData.ts sin regenerar atlas compactado
4. **Siempre** copiar texturas importadas a x2/x3/x5
5. **Siempre** validar con `validate-imported-materials.mjs` después de cambios en manifest
6. **Siempre** verificar 0 errores shader y FPS estable después de cambios en renderer

Abrir una instancia limpia en otro puerto puede ahorrar mas tiempo que seguir depurando sobre un host dudoso.

### 11. `External/*` No Debe Convertirse En Codigo Espejo

La duplicacion de archivos de geometria bajo `External/geometry` no aporto una nueva capa de ownership; solo abrio una segunda fuente potencial de drift.

Regla reutilizable:

- `External/*` puede alojar referencia, input o material de prueba
- el codigo fuente vivo sigue perteneciendo a `packages/*/src`

### 12. Mas Geometria No Cambia La Resolucion Del Mundo

El sistema de modelos voxel ya soporta `box`, `quad`, `triangle` y `custom`, y eso permite aumentar mucho la resolucion visual dentro de una celda voxel.

Pero esa capacidad no cambia por si sola:

- el tamano del grid
- la resolucion logica del mundo
- la granularidad base de simulacion

Esa distincion es importante para no mezclar decisiones de geometria con decisiones de materiales o de resolucion del terreno.

## Workflow Recomendado Para Futuras Investigaciones

## Paso 1. Clasificar El Problema

Preguntas:

- hay mundo o no hay mundo
- hay meshes o no hay meshes
- classic funciona y PBR no
- la escena existe pero el canvas esta negro
- falla solo un preset / benchmark / URL

## Paso 2. Elegir La Capa Correcta

- datos/workers: `packages/vlox`
- renderer/materiales: `packages/vlox-babylon`
- shell/URL/HUD: `demos/Vlox`
- catalogo de prueba: `testing/VloxShared`

## Paso 3. Reproducir En La URL Exacta

No depurar con una escena "parecida" si el problema se reporto en una URL concreta. En este repo muchas rutas cambian por query params.

## Paso 4. Validar Despues De Cada Rebuild Real

Recordatorio:

- editar `src`
- regenerar `dist`
- rebuild del demo
- abrir pagina nueva o recargar hard

## Paso 5. Subir El Fix A La Capa Dueña

Si un workaround en el demo demuestra el problema, usarlo como instrumento de prueba y luego mover la solucion al paquete correcto.

## Archivos Clave Que Conviene Tener En La Cabeza

### Runtime / Arranque

- `packages/vlox/src/Init/StartRenderer.ts`
- `packages/vlox/src/Contexts/Render/DivineVoxelEngineRender.ts`
- `demos/Vlox/src/Demo.ts`

### Babylon Core

- `packages/vlox-babylon/src/Renderer/DVEBabylonRenderer.ts`
- `packages/vlox-babylon/src/Init/Default/CreateDefaultRenderer.ts`
- `packages/vlox-babylon/src/Init/Classic/InitDVEBRClassic.ts`
- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`

### Datos Y Benchmarking

- `testing/VloxShared/dist/Data/VoxelData.js`
- `testing/VloxShared/dist/Data/TextureData.js`
- `demos/Vlox/src/TerrainPhase0.ts`
- `demos/Vlox/src/ImportedMaterialBenchmark.ts`
- `demos/Vlox/src/TerrainBenchmarkScenes.ts`

### Documentacion Ya Util Del Repo

- `docs/material-layering-master-plan.md`
- `docs/terrain-hybrid-rendering-spec.md`
- `memories/repo/build_notes.md`
- `memories/repo/pbr_runtime_findings.md`

## Lo Que Este Documento No Dice

No intenta describir cada subsistema interno de `vlox` ni cada shader. Su funcion es mas simple:

- explicar la topologia real del repo
- dejar claro donde vive cada responsabilidad
- capturar el flujo de build/runtime correcto
- evitar repetir errores metodologicos ya cometidos

## Conclusion Operativa

Si vamos a iterar rapido en este repo, la disciplina clave es esta:

- no mezclar shell del demo con renderer base
- no asumir que `stable` implica imagen visible
- no asumir que una escena visible implica shader path sano
- no depurar PBR como si fuera problema de world generation sin probar primero materiales vivos
- no olvidar que los demos consumen `dist`
- no confiar en un dev server viejo cuando el resultado no coincide con el bundle esperado
- no confiar en una sola senal visual cuando podemos medir runtime, canvas y scene state

Ese enfoque ya ahorro varias iteraciones en la investigacion PBR y deberia volverse la forma normal de trabajar aqui.

## Como Mantener Este Documento

- Actualizar este archivo cuando cambie la topologia real del repo, el flujo de build o la frontera de responsabilidades entre motor, renderer y demo.
- Actualizar la seccion de lecciones solo cuando aparezca una nueva categoria de hallazgo reutilizable, no por cada incidente puntual.
- No usar este archivo como diario de incidentes ni como backlog de tareas.
- Los hallazgos concretos por investigacion deben vivir separados en `memories/repo/*`.
- El estado de ejecucion y roadmap debe seguir viviendo en los documentos de fase dentro de `docs/`.

## Referencia Rapida

Para la secuencia corta de depuracion diaria, ver [DEBUGGING-CHECKLIST.md](./DEBUGGING-CHECKLIST.md).