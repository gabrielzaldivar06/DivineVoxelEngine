# Pipeline Visual — Referencia Técnica

> **Motor**: Babylon.js v7.54.3 · WebGL2 · GLSL ES 3.0 · TypeScript 5.8  
> **Última actualización**: 2026-03-13  
> **Objetivo**: Documento único que describe toda la tecnología de generación visual del juego, para análisis y mejora.

---

## Tabla de Contenidos

1. [Diagrama General](#diagrama-general)
2. [Capa 1 — Mesher CPU (Geometría)](#capa-1--mesher-cpu)
3. [Capa 2 — Materiales PBR (Babylon)](#capa-2--materiales-pbr)
4. [Capa 3 — Plugins de Shader](#capa-3--plugins-de-shader)
   - [DVEPBRMaterialPlugin](#dvepbrmaterialplugin)
   - [DVEDissolutionPlugin](#dvedissolutionplugin)
5. [Capa 4 — Post-proceso](#capa-4--post-proceso)
6. [Capa 5 — Iluminación y Sombras](#capa-5--iluminación-y-sombras)
7. [Capa 6 — Splats de Disolución](#capa-6--splats-de-disolución)
8. [Capa 7 — LOD Morph](#capa-7--lod-morph)
9. [Presets y Feature Flags](#presets-y-feature-flags)
10. [Constantes y Parámetros Clave](#constantes-y-parámetros-clave)
11. [Flujo de Datos por Frame](#flujo-de-datos-por-frame)
12. [Gaps Conocidos y Oportunidades de Mejora](#gaps-conocidos-y-oportunidades-de-mejora)

---

## Diagrama General

```
MUNDO LÓGICO (voxels, workers)
    │
    ▼
MESHER CPU (por chunk, en worker)
    ├── QuadVoxelGeometryNode         → quad estándar (stride 28)
    └── SubdivisionBuilder            → subdivisión adaptativa 2×2 / 3×3
         ├── erosionFBM (3 octaves)
         ├── vertex pull (edge/corner/interior)
         └── stride 28 floats/vertex →
              [0-2]=pos [3]=dissProx [4-6]=normal [7]=pull
              [8-10]=texIndex [11]=subdivLvl [12-13]=uv
              [14-16]=worldContext [17]=pullDirBias
              [18-21]=voxelData [22-25]=metadata
              [26]=materialBlend [27]=phNormalized
    │
    ▼
GPU UPLOAD (DVEBRSectionMeshesSingleBuffer / MultiBuffer)
    │
    ▼
MATERIAL PBR (DVEBRPBRMaterial + PBRBaseMaterial Babylon)
    ├── DVEPBRMaterialPlugin  (priority=20)
    │    └── hooks: VERTEX_DEFINITIONS, UPDATE_POSITION,
    │              FRAGMENT_DEFINITIONS, UPDATE_ALBEDO (×2 sub-stages),
    │              UPDATE_MICROSURFACE, UPDATE_NORMAL,
    │              BEFORE_FINALCOLORCOMPOSITION
    └── DVEDissolutionPlugin  (priority=21)
         └── hooks: VERTEX_DEFINITIONS, VERTEX_MAIN_BEGIN,
                   UPDATE_POSITION, FRAGMENT_DEFINITIONS,
                   UPDATE_ALBEDO, BEFORE_FINALCOLORCOMPOSITION
    │
    ▼
POST-PROCESO (DefaultRenderingPipeline + SSRRenderingPipeline + SSAO2)
    ├── SSAO2 (R20)
    ├── SSR (R21)
    ├── Bloom
    ├── FXAA
    ├── Sharpen (R20)
    ├── Color Curves / Tonemapping ACES (R14)
    ├── Vignette filmic (F02)
    └── Film Grain animado (F02)
    │
    ▼
PANTALLA
```

---

## Capa 1 — Mesher CPU

**Archivos clave:**
- `packages/vlox/src/Mesher/.../Subdivision/SubdivisionBuilder.ts`
- `packages/vlox/src/Mesher/.../Default/QuadVoxelGeometryNode.ts`

### Subdivisión Adaptativa

Solo se activa cuando `EngineSettings.settings.terrain.dissolution = true` y el material es orgánico (grass, dirt, soil, sand, mud, clay, moss, stone, gravel, sandstone, log, wood, leaves, vine, wheat, earth).

| Nivel | Condición | Quads generados por cara |
|-------|-----------|--------------------------|
| 0 | Sin borde (`edgeBoundary = 0`) | 1 quad estándar |
| 1 | Borde medio | 2×2 = 4 sub-quads |
| 2 | Borde fuerte / esquina | 3×3 = 9 sub-quads |

**Resultado**: ~1.7–2.0× triángulos vs. geometría cúbica base, no 4×.

### Vertex Pull

Cada sub-vértice se desplaza según propiedades físicas del voxel:

| Tag Físico | Canal stride | Efecto visual |
|------------|-------------|---------------|
| `adhesion` | offset 7 (`pullStrength`) | cuánto se dobla hacia el aire |
| `porosity` | offset 3 (`dissolutionProximity`) | qué tan rápido desaparece |
| `shearStrength` | colores splat | perfil de fractura |
| `density` | resistencia al pull | ángulo de curvatura |
| `friction` | escala del ruido | textura de erosión |

**Constantes:**

| Constante | Valor | Propósito |
|-----------|-------|-----------|
| `STRIDE` | 28 | Floats por vértice |
| `BASE_BULGE` | 0.18 | Abultamiento base hacia normal de cara |
| `MAX_PULL` | 0.45 | Máximo desplazamiento (unidades voxel) |
| `PULL_SCALE` | 0.5 | Escala base × adhesión |
| `GRAVITY_BIAS` | 0.5 | Sesgo hacia abajo para materiales adhesivos |
| `EDGE_DISPLACE_FACTOR` | 0.5 | Escala en aristas |
| `CORNER_DISPLACE_FACTOR` | 0.22 | Escala en esquinas |
| `AIR_DEPRESS_FACTOR` | 0.7 | Depresión en aristas expuestas al aire |

### erosionFBM

3 octavas de FBM (Fractal Brownian Motion) con derivadas estilo Quílez para:
- Perturbar normales en zonas de borde
- Modular el umbral de disolución localmente
- Dar aspecto de erosión natural sin geometría adicional

---

## Capa 2 — Materiales PBR

**Archivos clave:**
- `packages/vlox-babylon/src/Matereials/PBR/DVEBRPBRMaterial.ts`
- `packages/vlox-babylon/src/Matereials/PBR/MaterialFamilyProfiles.ts`

### Jerarquía

```
DVEBRPBRMaterial  (implements MaterialInterface)
└── PBRBaseMaterial  (Babylon.js)
    ├── DVEPBRMaterialPlugin  (priority=20)
    └── DVEDissolutionPlugin  (priority=21, solo orgánicos)
```

### GPU Texture Arrays (sampler2DArray)

| Sampler | Contenido | Entradas |
|---------|-----------|----------|
| `dve_voxel` | Albedo atlas compactado | 23 texturas + animated frame |
| `dve_voxel_normal` | Normal maps importados | 19/24 con mapas reales |
| `dve_voxel_material` | Roughness/Metallic/AO importados | 19/24 con mapas reales |

Las 5 entradas restantes son placeholders para: debug, liquids, foam.

### Familias de Material

`TerrainMaterialFamily` enum → `classifyTerrainMaterial(name)` clasifica por tokens en el nombre del voxel:

| Familia | Tokens | Color neutro splat |
|---------|--------|-------------------|
| Soil | grass, dirt, soil, sand, mud, clay, moss, earth | `[120, 90, 60]` |
| Rock | stone, gravel, sandstone | `[140, 140, 135]` |
| Flora | leaves, vine, wheat | `[80, 130, 55]` |
| Wood | log, wood | `[140, 100, 60]` |
| Cultivated | (cultivated tokens) | `[110, 95, 55]` |
| Exotic | (exotic tokens) | `[160, 80, 180]` |
| Liquid | liquid, water | no dissolution |

### Perfiles por Familia (`MaterialFamilyProfiles.ts`)

Cada familia tiene valores diferentes de `roughness`, `metallic`, `microSurface`, `albedoScale`, `normalScale`, e intensidades de features como triplanar, wetness, micro-variation. `applyActiveTerrainMaterialProfiles()` los aplica en runtime.

---

## Capa 3 — Plugins de Shader

Los plugins usan el sistema `MaterialPluginBase` de Babylon.js para inyectar GLSL en hooks específicos del shader PBR compilado.

### DVEPBRMaterialPlugin

**Priority**: 20  
**Define**: `DVE_PBR` (activo siempre en materiales PBR del terreno)

**Hooks activos:**

#### `CUSTOM_VERTEX_DEFINITIONS` + `CUSTOM_VERTEX_UPDATE_POSITION`
- Declara atributos custom del stride (worldContext, voxelData, metadata, etc.)
- Lee `dve_lodMorphFactor` y aplica morphing suave de posición hacia posición lodificada

#### `CUSTOM_FRAGMENT_UPDATE_ALBEDO` (stage 1 — feature layering)

Ejecuta en orden de presencia de flags:

1. **visualV2** — normales mejoradas, variación de albedo base
2. **macroVariation** — muestra grande de ruido FBM para romper repetición a distancia
3. **materialTriplanar** — muestreo triplanar (X+Y+Z blend) para superficies no-horizontales
4. **materialWetness** — darkening + glossy en zonas bajas/expuestas a lluvia
5. **surfaceMetadata** — lee `metadata.xyzw`:
   - `metadata.x` = sunExposure (nibble max de 6 vecinos)
   - `metadata.y` = slopeAngle (dot product con normal local)
   - `metadata.z` = cavity (AO 70% + shelter 30%)
   - `metadata.w` = bakedHeight (normalizado Y en mundo)
6. **surfaceOverlays** — capas procedurales por familia: sand accumulation, moss on stone, grass side on rock
7. **nearCameraHighDetail** — boost de detalle near-camera con segunda muestra
8. **microVariation** — ruido de alta frecuencia para microdetalle de primer plano
9. **importedMaps** — muestrea `dve_voxel_normal` y `dve_voxel_material` cuando hay mapas importados

#### `CUSTOM_FRAGMENT_UPDATE_MICROSURFACE_AND_REFLECTIVITY`
- Ajusta `roughness` y `metallic` según familia, exposure, slope, wetness
- Modo lluvia: roughness baja, metallic sube levemente (superficie mojada reflectante)

#### `CUSTOM_FRAGMENT_UPDATE_NORMAL`
- G03: Transferencia de normales desde G-buffer de splats gaussianos al PBR base
- Normal perturbation con triplanar cuando el flag está activo

#### `CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION`
- E01: Niebla atmosférica volumétrica (density curve por altura)
- Ajuste final de emissive (glow voxels)
- LOD fade out en bordes del sector

---

### DVEDissolutionPlugin

**Priority**: 21 (ejecuta *después* del plugin PBR)  
**Condición**: solo para materiales orgánicos cuando `terrain.dissolution = true`  
**Defines**: `DVE_DISSOLUTION`, `DVE_DISSOLUTION_TEMPORAL`, `DVE_FAMILY_*`

#### Vertex Stage

**`CUSTOM_VERTEX_UPDATE_POSITION`** — micro-displacement GPU:
```glsl
// R22: jitter de alta frecuencia anclado al worldspace del vértice
float dve_microHash  = fract(sin(dot(pos.xyz, vec3(12.9898, 78.233, 45.164))) * 43758.5);
float dve_microHash2 = fract(sin(dot(pos.zyx, vec3(63.7264, 10.873, 28.689))) * 23421.6);
float dve_microAmp   = pullStrength * 0.06;
positionUpdated.xyz += normalUpdated * (dve_microDisp);
```
Amplitud: `pullStrength × 0.06` — apenas perceptible en plano, visible en aristas.

#### Fragment Stage — `CUSTOM_FRAGMENT_UPDATE_ALBEDO`

**1. Temporal dissolution modulation** (solo con `DVE_DISSOLUTION_TEMPORAL`):
```glsl
float timeSinceExpose  = dve_time - dve_dissolveStartTime;
float dve_temporalFactor = smoothstep(0.0, 0.8, timeSinceExpose);
float animatedProximity  = vDissolutionProximity * dve_temporalFactor;
```
Permite que la disolución aparezca progresivamente al exponer un voxel.

**2. Blue noise dissolution discard** (3 octavas, muy agresivo):
```glsl
// 3 muestras de blue noise a escalas distintas + combinadas
float combinedNoise    = mix(mix(n0, n1, 0.35), n2, 0.2);
float dissolveThreshold = animProx * intensity * 2.2 * adhesionDampen;
// R09: anti-aliased via fwidth
float dve_aaWidth = max(fwidth(dissolveThreshold) * 1.5, 0.002);
float edge = smoothstep(threshold - aaW, threshold + aaW, combinedNoise);
if (edge < 0.004) discard;
```

**3. Normal perturbation** (3-canal, ×1.3):
```glsl
vec3 dve_noiseNormal = normalize(vec3(
    texture2D(dve_blueNoise, uv*0.5 + vec2(0.3,0.7)).r * 2.0 - 1.0,
    texture2D(dve_blueNoise, uv*0.5 + vec2(0.7,0.1)).r * 2.0 - 1.0,
    1.0
) * 1.3);
normalW = normalize(normalW + dve_noiseNormal * vDissolutionProximity * 0.4);
```

#### Fragment Stage — `CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION`

**4. Contact shadow** (R03):
```glsl
float dve_contactShadow = vPullStrength * 0.35;
finalDiffuse.rgb *= (1.0 - dve_contactShadow);
```

**5. Color shift por familia** (R01):
- Soil: tinte tierra (`vec3(0.68, 0.42, 0.18)`)
- Rock: tinte mineral gris frío (`vec3(0.52, 0.48, 0.46)`)
- Flora: tinte verde degradado (`vec3(0.30, 0.52, 0.22)`)
- Wood: tinte madera (`vec3(0.58, 0.36, 0.16)`)
- Sand: tinte arena cálida

**F03 — Tinte multiplicativo** (evita blowout):
```glsl
finalDiffuse.rgb = mix(
    finalDiffuse.rgb,
    finalDiffuse.rgb * max(vec3(0.0), vec3(1.0) + edgeTint * 1.8),
    clamp(animProx * 0.85, 0.0, 1.0)
);
```

**6. Capillar band** (modelo Darcy simplificado):
Línea de humedad a ~30% del borde de disolución, más oscura y sataurada.

**7. SSS — Subsurface Scattering** (R12, ×1.1):
```glsl
float dve_sssWrap = max(0.0, dot(-dve_sunDir, vNormalW) + 0.35) / 1.35;
float dve_backLit  = max(0.0, dot( dve_sunDir, vNormalW) + 0.25) / 1.25;
vec3 dve_sss = (dve_sssWrap + dve_backLit * 0.6) * sssColor * 1.1;
finalDiffuse.rgb += dve_sss * vPullStrength * 0.55;
```

**8. Fresnel ×0.45 + Glitter ×0.8**:
Fresnel en ángulos rasantes de bordes; micro-glitter procedural en rock/exotic.

**9. pH weathering** (R17 — acid/alkali):
`vPhNormalized` en stride[27] modula el color. pH bajo (ácido) → verde más intenso. pH alto (alcalino) → desaturación mineral.

**10. Wet film** (lluvia, R17):
```glsl
float dve_rainCycle = 0.5 + 0.5 * sin(dve_time * 0.7 + vPositionW.x * 0.1);
float dve_wetFilm   = dve_weatherState * dve_rainCycle * 0.4 * vPullStrength;
// darkening + shine shift
finalDiffuse.rgb *= (1.0 - dve_wetFilm * 0.3);
```

**F04 — Specular occlusion**:
```glsl
#ifdef SPECULARTERM
finalSpecular.rgb *= (1.0 - vPullStrength * 0.55);
#endif
```
Suprime hotspots especulares en crevices de alta disolución.

**F01 — Emissive hot-glow** (borde de disolución):
```glsl
float dve_glowBand    = pow(max(0.0, 1.0 - abs(animProx - 0.42) * 3.6), 2.4)
                        * smoothstep(0.08, 0.25, animProx);
float dve_glowFlicker = (0.82 + 0.18 * fract(sin(dot(floor(pos.xz*8), vec2(127.1,311.7))) * 43758.5))
                        * (0.9 + 0.1 * sin(dve_time * 3.1 + pos.x * 1.7 + pos.z * 2.3));
// hotGlowColor: soil=orange, rock=gold, flora=green
finalEmissive.rgb += dve_hotGlowColor * dve_glowBand * dve_glowFlicker * 0.6;
```

#### Uniforms del DVEDissolutionPlugin

| Uniform | Tipo | Fuente | Propósito |
|---------|------|--------|-----------|
| `dve_dissolutionIntensity` | float | `terrain.dissolutionIntensity` | Escala global de disolución |
| `dve_dissolveStartTime` | float | `_dissolveStartTime` (por instancia) | Tiempo de inicio temporal |
| `dve_sunDir` | vec3 | `DirectionalLight.direction` de la escena | Dirección real del sol |
| `dve_seaLevel` | float | `terrain.seaLevel` (default: 32) | Zona de playa/orilla |
| `dve_weatherState` | float | `terrain.weatherState` (0–1) | 0=seco, 1=lluvia máxima |
| `dve_time` | float | `performance.now() * 0.001` | Reloj en segundos (F01) |

#### Sampler del DVEDissolutionPlugin

| Sampler | Formato | Tamaño | Generación |
|---------|---------|--------|------------|
| `dve_blueNoise` | RGBA8 | 64×64 | Procedural, Fisher-Yates con seed determinístico. Una sola instancia compartida (`_blueNoiseTexture` singleton). |

---

## Capa 4 — Post-proceso

**Archivo**: `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`

Todo el post-proceso se configura en `InitDVEPBR()` con tres pipelines de Babylon:

### DefaultRenderingPipeline (`"atom"`)

| Efecto | Estado | Parámetros base |
|--------|--------|-----------------|
| **Tonemapping ACES** | ON (OFF en pbr-premium) | `TONEMAPPING_ACES` |
| **Contrast** | 1.08–1.16 según preset | float |
| **Exposure** | 1.02–1.30 según preset | float |
| **Bloom** | ON | threshold 0.52–0.62 |
| **FXAA** | ON | `adaptScaleToCurrentViewport = true` |
| **Sharpen** (R20) | ON | edge=0.2, color=1.0 |
| **Color Curves** (R14) | ON | shadows: hue=30 (naranja), highlights: hue=200 (teal) |
| **Vignette** (F02) | ON | weight=2.2, centre (0,0), blendMode=MULTIPLY |
| **Film Grain** (F02) | ON | intensity=16 (premium) / 12, animated=true |
| **Depth of Field** | OFF | — |

### SSRRenderingPipeline (`"ssr"`)

| Parámetro | pbr-premium-v2 | universalis | baseline |
|-----------|----------------|-------------|---------|
| `samples` | 4 | 4 | 2 |
| `strength` | 0.84 | 0.88 | 0.80 |
| `roughnessFactor` | 0.10 | 0.08 | 0.22 |
| `maxSteps` | 50 | 48 | 64 |
| `maxDistance` | 128 | 128 | 128 |
| `step` | 3 | 3 | 2 |
| `blurDownsample` | 2 | 2 | 1 |
| `thickness` | 0.98 | 0.96 | 0.80 |
| `reflectivityThreshold` | 0.12 | 0.12 | 0.12 |

Nota: `environmentTexture = hdrTexture` (mismo skybox.hdr 512) para fallback de reflecciones fuera de pantalla.

### SSAO2RenderingPipeline (`"ssao"`) — R20

| Parámetro | pbr-premium-v2 | baseline |
|-----------|----------------|---------|
| `ssaoRatio` | 0.5 | 0.5 |
| `blurRatio` | 0.5 | 0.5 |
| `radius` | 1.5 | 1.5 |
| `totalStrength` | 0.9 | 0.8 |
| `base` | 0.1 | 0.1 |
| `samples` | 16 | 12 |
| `maxZ` | 200 | 200 |

---

## Capa 5 — Iluminación y Sombras

**Archivo**: `InitDVEBRPBR.ts` sección `afterCreate`

### Luces

| Luz | Tipo | Parámetros | Propósito |
|-----|------|------------|-----------|
| `HemisphericLight` | hemisférica | intensity=0.4, diffuse=(0.6,0.62,0.66), groundColor=(0.82,0.85,0.9) | Luz ambiente cielo/suelo |
| `DirectionalLight` (sol) | direccional | direction=(-1,-1,-0.5), intensity≈10, diffuse=(1,0.95,0.88) | Luz solar principal |

### Sombras — CascadedShadowGenerator (R13)

| Parámetro | Valor |
|-----------|-------|
| Tamaño de mapa | 512×512 |
| Cascadas | 2 (near + far) |
| Lambda | 0.9 |
| `stabilizeCascades` | true |
| `usePercentageCloserFiltering` | true |
| `filteringQuality` | QUALITY_MEDIUM |
| `setDarkness()` | 0.1 |

Los shadow casters se registran automáticamente via `onNewMeshAddedObservable` para meshes con `name === ""` (convención de todos los chunk meshes del engine).

### Weather Controller (R17)

Ejecuta cada frame en `onBeforeRenderObservable`:
```typescript
const dve_t = smoothstep(weatherState, 0.3 → 0.85 remap);
scene.fogDensity    = baseFog * (1 + dve_t * 0.65);
sunLight.intensity  = baseSun * (1 - dve_t * 0.42);
ssr.strength        = min(0.82 + dve_t * 0.18, 1.0);
```
`weatherState` es un float 0–1 expuesto en `(EngineSettings.settings.terrain as any).weatherState`.

### Skybox e IBL

- **HDR Skybox**: `assets/skybox.hdr` (512 resolución de muestra)
- **IBL intensity**: 0.68 (pbr-premium-v2) / 0.74 (universalis) / 0.42 (pbr-premium)
- **Procedural Skybox**: gradiente por altura con parámetros por preset (horizonStart, horizon, horizonEnd, startBlend, endBlend, sky color RGB)

---

## Capa 6 — Splats de Disolución

**Archivos**: `packages/vlox-babylon/src/Splats/SplatManager.ts`, `DVEGaussianSplatRenderer.ts`

### SplatManager

Se inicializa solo cuando `terrain.dissolutionSplats = true`.

**3 tipos de splats**:

1. **Dissolution splats** — emitidos por `DissolutionSplatEmitter.ts` durante el proceso de meshing:
   - `PROXIMITY_THRESHOLD = 0.35`
   - `MAX_SPLATS_PER_SECTION = 800`
   - Propiedades: pos[3], scale, opacity, color[3], shape

2. **Fracture splats** — emitidos al borrar un voxel (`MeshManager.onVoxelErased`):
   - Color derivado de la familia de material vía `familyDefaultColor()`
   - Perfil de fractura basado en `shearStrength` del voxel tag

3. **Atmospheric splats** — polvo ambiental cuando `terrain.atmosphericSplats = true`

**4 formas de splat**: circular / irregular / angular / elongated

**Renderizado**: Billboard quads (camRight × x + camUp × y), sin lighting, sin normales, sin SSS. Premultiplied alpha additive blend.

**G03 — Normal transfer**: Las normales de los splats se transfieren al G-buffer del PBR para que contribuyan a la iluminación del terrain en `DVEPBRMaterialPlugin.getCustomCode("fragment")` hook `UPDATE_NORMAL`.

---

## Capa 7 — LOD Morph

**Archivo**: `packages/vlox-babylon/src/LOD/LODSectorTracker.ts`

Se activa cuando `terrain.lodMorph = true`.

`LODSectorTracker.update(x, y, z)` se llama cada frame desde `onBeforeRenderObservable` con la posición de la cámara. Calcula un `lodMorphFactor` por sector basado en distancia a la cámara.

En el vertex shader del plugin PBR (`CUSTOM_VERTEX_UPDATE_POSITION`), el `dve_lodMorphFactor` suaviza la posición del vértice hacia la posición del LOD inferior, eliminando popping.

Los niveles de subdivisión del mesher (3×3 → 2×2 → 1×1) corresponden directamente a los niveles LOD: el LOD ES la subdivisión.

---

## Presets y Feature Flags

### Feature Flags (`TerrainSettingsData`)

Todos son `false` por defecto. Se activan vía URL query params en el demo o directamente por preset.

| Flag | Efecto visual |
|------|---------------|
| `visualV2` | Normales mejoradas, variación albedo base, cielo más cálido |
| `macroVariation` | Rompe repetición de texturas a media/larga distancia |
| `materialTriplanar` | Mapping triplanar en superficies no horizontales |
| `materialWetness` | Darkening + glossy en zonas bajas y bajo lluvia |
| `surfaceMetadata` | Metadata del mesher (exposure, cavity, height, shelter) en shader |
| `surfaceHeightGradient` | Blending dirigido por altura (lowland/midland/highland bias) |
| `surfaceOverlays` | Sand drift, moss on stone, grass side — capas procedurales |
| `nearCameraHighDetail` | Segunda muestra de detalle en proximidad a cámara |
| `microVariation` | Ruido de alta frecuencia para primer plano |
| `dissolution` | Todo el sistema de disolución/subdivisión |
| `dissolutionSplats` | Cascade de splats gaussianos |
| `dissolutionTemporal` | Animación temporal de aparición de disolución |
| `atmosphericSplats` | Partículas atmosféricas ambientales |
| `lodMorph` | Morph suave entre niveles de subdivisión LOD |

### Presets Activos

| Preset | Flags activos | FPS target | Uso |
|--------|---------------|------------|-----|
| `baseline` | ninguno | 120+ | Comparativa pura |
| `material-import` | importedMaps | 120+ | Ver mapas PBR importados |
| `optimum-inspired` | visualV2, macro, triplanar, wetness, surfOverlays, nearDetail, microVar, importedMaps | 100–120 | Calidad Optimum Realism |
| `universalis-inspired` | ídem + surfMetadata, heightGrad | 100–120 | Calidad Universalis |
| `pbr-premium` | todo excepto dissolution* | 80–100 | Alta calidad sin disolución |
| `pbr-premium-v2` | todo + dissolution + splats + temporal + atmospheric + lodMorph | 80–100 | Referencia anterior (sustituido por definitivo) |
| `definitivo` 🔵 | ídem pbr-premium-v2 con params ajustados: exposure=1.18, SSR str=0.88/rf=0.08/thickness=0.94, horizonCulling=false | 80–100 | **Nuevo estándar de producción** |

### Parámetros de Post-proceso por Preset (`definitivo` — estándar actual)

| Parámetro | Valor |
|-----------|-------|
| `contrast` | 1.10 |
| `exposure` | 1.18 |
| `toneMappingEnabled` | true (ACES) |
| `bloomThreshold` | 0.50 |
| `SSR.samples` | 4 |
| `SSR.strength` | 0.88 |
| `SSR.roughnessFactor` | 0.08 |
| `SSR.maxDistance` | 128 |
| `SSR.thickness` | 0.94 |
| `SSAO.totalStrength` | 0.9 |
| `SSAO.samples` | 16 |
| `environmentIntensity` (IBL) | 0.68 |
| `fogMode` | EXP2, density=0.0023 |
| `fogColor` | `(0.54, 0.66, 0.78)` |
| `clearColor` | `(0.58, 0.72, 0.86, 1)` |
| `sunLight.intensity` | 9.6 |
| `grain.intensity` | 16 |
| `vignetteWeight` | 2.2 |

---

## Constantes y Parámetros Clave

### Geometry buffer (stride 28)

| Offset | Canal | Uso en disolución |
|--------|-------|------------------|
| 0–2 | `position` | Sub-vértices con pull |
| 3 | `dissolutionProximity` | 0=interior, 1=borde |
| 4–6 | `normal` | Recalculada post-pull |
| 7 | `pullStrength` | Intensidad del pull |
| 8–10 | `textureIndex` | Atlas index |
| 11 | `subdivLevel` | 0=quad, 1=2×2, 2=3×3 |
| 12–13 | `UV` | Sub-UVs bilineales |
| 14–16 | `worldContext` | sunExposure, slopeAngle, cavity (READ ONLY en shader) |
| 17 | `pullDirectionBias` | Sesgo gravitacional |
| 18–21 | `voxelData` | Heredado |
| 22–25 | `metadata` | exposure, slope, cavity, height |
| 26 | `materialBlendFactor` | Blend con material vecino |
| 27 | `phNormalized` | pH/14 para weathering |

### Cámara y Escena

| Parámetro | Valor |
|-----------|-------|
| `camera.maxZ` | 600 |
| `scene.fogMode` | `FOGMODE_EXP2` |
| `worldSettings.max.y` | 256 |
| `sectorPower2Size` | (4, 8, 4) → 16×256×16 |
| `sectionPower2Size` | (4, 4, 4) → 16×16×16 |
| `maxSceneMeshes` | 800 |
| `textureSize` | [16, 16] (base) |

---

## Flujo de Datos por Frame

```
onBeforeRenderObservable:
    1. TextureManager.animatedTexture.tick(deltaTime)
       → update animated UInt16 texture
    2. SceneUBO.updateTime(time)
    3. SceneUBO.update() / syncUBO() por mat
    4. Camera position → LODSectorTracker.update()
    5. weatherState → fog density / sun intensity / ssr.strength
    6. DVEDissolutionPlugin._bindResources() por sub-mesh:
       → setTexture("dve_blueNoise", ...)
       → setFloat("dve_dissolutionIntensity", ...)
       → setFloat("dve_time", performance.now() * 0.001)
       → setFloat3("dve_sunDir", ...)
       → setFloat("dve_weatherState", ...)
   
GPU render loop:
    Per mesh:
        vertex shader:
            → micro-displacement (dissolution)
            → LOD morph (si lodMorph)
        fragment shader:
            → DVEPBRMaterialPlugin: feature layering albedo
            → DVEPBRMaterialPlugin: microsurface/reflectivity
            → DVEPBRMaterialPlugin: normal update + G03 splat normals
        → DVEPBRMaterialPlugin: SE-01 edge normal softening (dFdx/dFdy, BEFORE_LIGHTS)
            → Babylon PBR lights + shadows + IBL
            → DVEDissolutionPlugin: blue noise discard
            → DVEDissolutionPlugin: color shift, SSS, fresnel, glitter
            → DVEDissolutionPlugin: pH, wet film, contact shadow
            → DVEDissolutionPlugin: specular occlusion (F04)
            → DVEDissolutionPlugin: emissive hot-glow (F01)
            → DVEPBRMaterialPlugin: fog (E01), LOD fade
    
Post-process stack:
    SSAO2 → SSR → Bloom → FXAA → Sharpen
    → ColorCurves → Tonemapping ACES → Vignette → FilmGrain
    → SE-02 BilateralNormalSmooth (edge colour blend at cube face boundaries)
```

---

## Gaps Conocidos y Oportunidades de Mejora

Esta sección documenta limitaciones actuales y posibles mejoras identificadas durante el análisis.

### Gaps Técnicos Activos

| ID | Área | Descripción | Impacto |
|----|------|-------------|---------|
| G-01 | Shadows | CascadedShadowGenerator con **2 cascadas a 512px**. Quality medium + PCF. Sin PCSS. | Sombras blandas pero sin penumbra realista a distancia. |
| G-02 | IBL | HDR skybox a **512 muestras**. Sin re-muestreo dinámico. | Reflecciones de entorno fijas, sin respuesta a cambios de cielo. |
| G-03 | SSR | Sin fallback de planar reflection. Artefactos visibles en bordes de pantalla. | Reflejos desaparecen en bordes/overhead. |
| G-04 | SSAO | Half-resolution (ratio 0.5). Artefactos de submuestreo en detalles finos. | AO menos preciso en geometría subdividida. |
| G-05 | Dissolution | `dve_sunDir` tomado del primer `DirectionalLight` de la escena. Si hay múltiples luces, toma la primera. | Hardcodeado implícitamente al primer DirectionalLight. |
| G-06 | Blue noise | Singleton compartido, generado una vez con Fisher-Yates determinístico. No es blue noise verdadero (void-and-cluster). | Puede generar alias si la cámara no se mueve. |
| G-07 | Splats | **RESUELTO**: splats ahora lit (R05), SSS (G01), micro-movimiento (G02), normal transfer octahedral (G03). `DVEGaussianSplatRenderer` responde a la iluminación de la escena. | — |
| G-08 | LOD | LOD morph suaviza subdivision level pero **no hace morph de normales**. | Salto visible en normales al cambiar LOD aunque posición sea suave. |
| G-09 | Wetness | El rain cycle (`sin(dve_time * 0.7)`) es **global** — toda la escena moja/seca al mismo tiempo. | No hay variación espacial de sequedad (zonas bajo techo siguen igual que expuestas). |
| G-10 | Post-proceso | `blurDownsample = 2` en SSR para premium. Borra detalles finos en reflejos de agua/roca pulida. | Reflejos SSR algo borrosos en superficies lisas. |
| G-11 | Depth of Field | completamente deshabilitado (`depthOfFieldEnabled = false`). | Sin blur de profundidad — todo el campo en foco igual. |
| G-12 | Geometry | **SE-01 + SE-02 aplicados**: SE-01 (`dFdx/dFdy`) suaviza normales intra-mesh en BEFORE_LIGHTS; SE-02 (filtro bilateral post-proceso, `BilateralNormalSmooth.ts`) detecta píxeles en bordes de cara cúbica y mezcla el color usando el G-buffer de SSAO2 (normal type-6 + depth type-5). Activo en pbr-premium, pbr-premium-v2 y definitivo. Inter-chunk seam mejorado. | Bordes de cubo visiblemente suavizados. Seams inter-chunk con misma orientación de cara aún pueden mostrar hairline bajo luz rasante muy extrema. |
| G-13 | Materiales | 5/24 texture layers sin PBR maps importados (debug, liquids, foam) → fallback a albedo puro. | Líquidos y espuma sin normal/roughness maps reales. |

### Oportunidades de Mejora (Prioridad Alta)

| Pos | Feature | Por qué | Coste estimado |
|-----|---------|---------|----------------|
| 1 | **Depth of Field** | G-11: DoF bokeh en zonas lejanas añadiría profundidad cinematográfica sin coste de geometría. `pipeline.depthOfFieldEnabled = true` con `focalLength` dinámico. | Bajo — 3 líneas |
| 2 | **Normal morph en LOD** | G-08: Interpolar normales junto con posición en `CUSTOM_VERTEX_UPDATE_POSITION` elimina el seam visible. | Bajo — 4 líneas shader |
| 3 | **PCSS (sombras suaves con penumbra real)** | G-01: `ShadowGenerator.useContactHardeningShadowMap = true`. Penumbra escala con distancia al caster. | Medio — coste GPU |
| 4 | **Wetness espacial** | G-09: Usar `worldContext.x` (sunExposure) como máscara de shelter para que zonas cubiertas no se mojen. | Bajo — 1 shader change |
| 5 | **Blue noise temporal** | G-06: Animar el offset de muestreo por frame (`gl_FragCoord + frame * vec2(π, e)`) para eliminar patrones estáticos. | Bajo — 1 línea shader |
| 6 | **Normal smoothing inter-chunk (bilateral post-process)** | **RESUELTO SE-02**: `BilateralNormalSmooth.ts` — detecta bordes de cara cúbica vía divergencia de normales 3×3, aplica blur bilateral 5×5 ponderado por similitud de normal + proximidad de profundidad. Lee `PREPASS_NORMAL_TEXTURE_TYPE` (type-6) y `PREPASS_DEPTH_TEXTURE_TYPE` (type-5) del G-buffer de SSAO2. `strength=0.65`. | — |
| 7 | **Contact hardening AO** | SSAO actual 0.5 ratio. Considerar ratio 0.75 en pbr-premium-v2 para más detalle, o cambiar a GTAO. | Medio |

---

*Documento generado desde código fuente activo. Actualizar cuando cambien `DVEDissolutionPlugin.ts`, `DVEPBRMaterialPlugin.ts`, o `InitDVEBRPBR.ts`.*
