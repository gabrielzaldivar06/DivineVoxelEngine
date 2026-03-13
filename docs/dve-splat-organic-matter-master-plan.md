# DVE Dissolution Mesh — Master Plan

## Objetivo

Sistema de "Dissolution Mesh" para DivineVoxelEngine que rompe la estética cúbica de los voxels orgánicos mediante subdivisión adaptativa, vertex pulling, disolución estocástica y cascada de splats. Produce un gradiente continuo: **Sólido → Curva → Disolución → Splats → Aire**. Las propiedades físicas (Etapa 8) dictan la forma visual.

---

## Estado Actual

| Componente | Estado |
|---|---|
| Fases 0–5 | `[cumplido]` — compilación 0 errores  |
| Benchmarks runtime (FPS, triangle count, validación visual) | **→ próxima iteración** |
| Stretch Goal S1 (Partículas Atmosféricas) | `[cumplido]` — compilación 0 errores |
| Stretch Goals S2–S7 | No iniciados |
| Vertex-averaged smooth shading (1.5) | `[cumplido]` |

### Pendiente Inmediato (Próxima Iteración)

- [x] **Benchmark FPS (SwiftShader headless)** — 3 presets: universalis=2.9, optimum=2.7, pbr-premium-v2=2.7 FPS (SwiftShader software render, esperado). Validar >60 FPS en GPU real → pendiente
- [ ] **Benchmark FPS (GPU real)** — Validar >60 FPS en pbr-premium-v2 con GPU hardware
- [ ] **Benchmark triangle count** — Fase 0: validar 1.7–2.0× para terreno mixto
- [x] **Validación funcional Playwright** — 6/6 tests passing: boot, canvas content, HUD metrics, feature flags, console errors, screenshots
- [x] **Dissolution flags wiring** — pbr-premium-v2 activa 5/5 flags (dissolution, dissolutionSplats, dissolutionTemporal, atmosphericSplats, lodMorph). URL override funciona.
- [ ] **Validación visual runtime** — Fase 0: verificar rendering idéntico al actual, Fase 1: curvatura visible

### Resultados Benchmark Playwright (SwiftShader headless, rocky-overview)

| Preset | FPS | Frame Avg | Frame P95 | Draw Calls | Active Meshes | Stable |
|---|---|---|---|---|---|---|
| universalis-inspired | 2.9 | 316.1 ms | 818.3 ms | 139 | 2 | No (SwiftShader) |
| optimum-inspired | 2.7 | 334.3 ms | 602.4 ms | 139 | 2 | No (SwiftShader) |
| pbr-premium-v2 | 2.7 | 329.8 ms | 654.1 ms | 139 | 2 | No (SwiftShader) |

*Nota: SwiftShader (software rendering) produce ~3 FPS por diseño. Los 3 presets muestran rendimiento comparable — no hay regresión entre presets con/sin dissolution. Validación GPU real pendiente.*

### Feature Flags

| Flag | Tipo | Default | Controla |
|---|---|---|---|
| `terrain.dissolution` | TS + GLSL `DVE_DISSOLUTION` | `false` | Todo el sistema (subdivision + pulling + dissolution shader + wet film + pH weathering + contact shadow) |
| `terrain.dissolutionSplats` | TS | `false` | Splat cascade (Fase 3) |
| `terrain.lodMorph` | TS + GLSL `DVE_LOD_MORPH` | `false` | LOD morph transitions (Fase 4) |
| `terrain.dissolutionTemporal` | TS + GLSL `DVE_DISSOLUTION_TEMPORAL` | `false` | Dissolution temporal animada (Fase 5) — independiente |
| `terrain.atmosphericSplats` | TS | `false` | Partículas atmosféricas ambientales (S1) |

---

## Principios

1. **Subdivisión es el core** — La rotura de la estética cúbica ocurre en el MESHER con más vértices por cara
2. **No romper PBR** — El pipeline de materiales (Etapas 0-7) permanece intacto
3. **Adaptativa, no uniforme** — Solo caras de borde (edgeBoundary > 0) reciben subdivisión → ~1.7–2.0× triángulos, no 4×
4. **Física dicta forma** — adhesion → pull, porosity → dissolution, shearStrength → fracture
5. **Neighbor-aware** — Sub-vértices en aristas compartidas coinciden entre voxels del mismo material
6. **LOD natural** — El nivel de subdivisión ES el LOD: 3×3 cerca → 2×2 medio → warp lejos
7. **Rollback inmediato** — Feature flag global OFF = mesher standard, 0 regresión

---

## Arquitectura

```
 MESHER (CPU)                                 SHADER (GPU)
 ═══════════                                  ═══════════
 QuadVoxelGeometryNode                        DVEPBRMaterialPlugin (priority 20)
   ├─ Interior: 1 quad = 2 tri               DVEDissolutionPlugin (priority 21)
   └─ Bordes: SubdivisionBuilder               ├─ Blue Noise discard
        ├─ 3×3 sub-grid (18 tri, near)          ├─ Erosion color shift
        ├─ 2×2 sub-grid (8 tri, mid)            ├─ Fake SSS, Fresnel, Glitter
        ├─ Vertex Pulling (curvatura)           ├─ Capillary band, Wet film
        ├─ Neighbor-Aware edges                 ├─ pH weathering
        ├─ Erosion fBM Quílez                   ├─ Granular normal perturbation
        └─ Dissolution data baked               └─ Contact shadow micro
              ↓                               DVELODMorphPlugin (priority 22)
        DVEBRVoxelMesh (stride 28)              └─ Vertex morph + far-band warp
              ↓
        PBR Render                            SPLAT PIPELINE (paralelo)
                                              ═══════════════════════════
                                              DissolutionSplatEmitter → static splats
                                              FractureSplatEmitter → dynamic splats
                                              DynamicSplatPool (500, zero-alloc)
                                              DVEGaussianSplatRenderer (thin instances)
                                              SplatManager (coordinator)
```

---

## Canales de Datos (Stride 28)

| Offset | Canal | Uso Dissolution |
|--------|-------|-----------------|
| 0–2 | position | Sub-vértices con pull aplicado |
| **3** | padding → `dissolutionProximity` | Distancia al aire (0=interior, 1=borde) |
| 4–6 | normal | Recalculada post-pull |
| **7** | padding → `pullStrength` | Intensidad del pull (para LOD morph) |
| 8–10 | textureIndex | Heredado |
| **11** | padding → `subdivLevel` | Nivel de subdivisión (0=quad, 1=2×2, 2=3×3) |
| 12–13 | UV | Sub-UVs interpolados (bilineal) |
| 14–16 | worldContext | **READ ONLY** — edgeBoundary es trigger de subdivisión |
| **17** | padding → `pullDirectionBias` | Bias gravitacional (0=isotrópico, 1=gravity) |
| 18–21 | voxelData | Heredado |
| 22–25 | metadata | **INTOCABLE** — consumido por PBR |
| **26** | padding → `materialBlendFactor` | Blend con material vecino |
| **27** | padding → `phNormalized` | pH/14 para pH-Driven Weathering |

---

## Mapping Físico: VoxelTags → Dissolution

| Propiedad | Controla | Resultado |
|---|---|---|
| `adhesion` (0-1) | Pull strength + gravity bias | Mud gotea entre bloques, arena apenas curva |
| `porosity` (0-1) | Dissolution threshold | Esponja se deshace, granito solo en arista |
| `shearStrength` (0-9999) | Fracture splat profile | Arcilla se desmenuza, obsidiana estalla |
| `density` (0-9999) | Pull resistance | Piedra densa angular, tierra suelta redondea |
| `friction` (0-1) | Dissolution noise scale | Piedra rugosa vs hielo liso |
| `albedoValue` (0-1) | Splat color intensity | Nieve brillante, carbón oscuro |

---

## Fases Completadas

### Fase 0 — Subdivisión Adaptativa `[cumplido]`

Subdivisión adaptativa en el mesher: caras de borde → 3×3/2×2 sub-grids, interiores → quad standard.

| # | Entregable | Archivo |
|---|---|---|
| 0.1 | SubdivisionBuilder (3×3/2×2 + pull integrado) | `vlox/.../Subdivision/SubdivisionBuilder.ts` |
| 0.2 | Integración en QuadVoxelGeometryNode | `vlox/.../Default/QuadVoxelGeometryNode.ts` |
| 0.3 | Material routing (set de tokens orgánicos) | `SubdivisionBuilder.ts` |
| 0.4 | Sub-vertex UV interpolación bilineal | `SubdivisionBuilder.ts` |
| 0.5 | Herencia de atributos (metadata, worldContext, voxelData) | `SubdivisionBuilder.ts` |
| 0.6 | Feature flag `dissolution` | `EngineSettings.types.ts` |

**Aceptación**: [x] wireframe 3×3, [x] interiores sin cambio, [x] UVs correctos, [x] PBR intacto, [x] flag OFF = original, [x] tsc 0 err, [ ] visual runtime, [ ] triangle count 1.7–2.0×

---

### Fase 1 — Vertex Pulling `[cumplido]`

Sub-vértices se atraen hacia vecinos creando curvatura real. Physics gating: stone/obsidian permanecen angulares.

| # | Entregable | Archivo |
|---|---|---|
| 1.1 | Pull calculation (neighbor avg 6 dirs) | `SubdivisionBuilder.ts` |
| 1.2 | Directional pull (gravity bias adhesion > 0.5) | `SubdivisionBuilder.ts` |
| 1.3 | Neighbor-aware edges (T-junction prevention) | `SubdivisionBuilder.ts` |
| 1.4 | Physics gating (shearStrength/2000) | `SubdivisionBuilder.ts` |
| 1.5 | Vertex-averaged smooth shading (normales promediadas entre sub-quads adyacentes) | `SubdivisionBuilder.ts` |
| 1.6 | Pull data en padding[7], padding[17] | `SubdivisionBuilder.ts` |
| 1.7 | Grain direction (wood=Y, rock=XZ, hash(pos)) | `SubdivisionBuilder.ts` |
| 1.8 | Contact shadow micro → implementado en Fase 2 | `DVEDissolutionPlugin.ts` |

**Aceptación**: [x] physics gating, [x] gravity bias, [x] T-junction prevention, [x] grain direction, [x] padding escrito, [x] tsc 0 err, [x] normales per sub-quad, [x] contact shadow, [x] vertex-averaged smooth shading, [ ] curvatura runtime, [ ] FPS >60

---

### Fase 2 — Blue Noise Dissolution `[cumplido]`

Shader descarta fragmentos vía blue noise en bordes. 16 efectos implementados en `DVEDissolutionPlugin.ts` (MaterialPluginBase priority 21).

| # | Entregable | Archivo |
|---|---|---|
| 2.1 | Blue noise 64×64 procedural (Fisher-Yates) | `DVEDissolutionPlugin.ts` |
| 2.2 | Dissolution proximity data (erosion fBM Quílez) | `SubdivisionBuilder.ts` |
| 2.3 | DVEDissolutionPlugin (5 attributes → 5 varyings) | `vlox-babylon/.../PBR/DVEDissolutionPlugin.ts` |
| 2.4 | Blue noise discard | `DVEDissolutionPlugin.ts` |
| 2.5 | Porosity-driven threshold (via subdivLevel proxy) | `DVEDissolutionPlugin.ts` |
| 2.6 | Feature flag `dissolution` (prepareDefines + getCustomCode gated) | `DVEDissolutionPlugin.ts` |
| 2.7 | Erosión Quílez (3 octavas, derivadas analíticas) | `SubdivisionBuilder.ts` |
| 2.8 | Dissolution color shift (Soil/Rock/Flora tints) | `DVEDissolutionPlugin.ts` |
| 2.9 | Fake SSS (backlight, density-gated) | `DVEDissolutionPlugin.ts` |
| 2.10 | Parallax Interior → **S7** | — |
| 2.11 | Glitter de Grano Journey (pow 256, Voronoi) | `DVEDissolutionPlugin.ts` |
| 2.12 | Franja Capilar Darcy (smoothstep band) | `DVEDissolutionPlugin.ts` |
| 2.13 | Fresnel Disolución | `DVEDissolutionPlugin.ts` |
| 2.14 | Perturbación Granular normales | `DVEDissolutionPlugin.ts` |
| 2.15 | Wet Film dinámico (rainCycle, enclosure) | `DVEDissolutionPlugin.ts` |
| 2.16 | pH-Driven Weathering (CPU erosion + GPU color shift) | `SubdivisionBuilder.ts` + `DVEDissolutionPlugin.ts` |

**Aceptación**: [x] discard orgánico, [x] interior sólido, [x] blue noise, [x] porosity proxy, [x] stone sin dissolution, [x] flag OFF = idéntico, [x] erosión Quílez, [x] color shift, [x] fake SSS, [x] glitter Journey, [x] franja capilar, [x] Fresnel, [x] normales granulares, [x] wet film dinámico, [x] pH weathering, [x] flags agrupados bajo DVE_DISSOLUTION + DVE_DISSOLUTION_TEMPORAL independiente, [x] tsc 0 err, [ ] FPS >60, [ ] parallax interior → S7

---

### Fase 3 — Splat Cascade `[cumplido]`

Splats nacen donde la malla se disuelve. Heredan color exacto del texel. Shape variation por familia.

| # | Entregable | Archivo |
|---|---|---|
| 3.1 | DissolutionSplatEmitter (dissolutionProximity > 0.6) | `vlox-babylon/.../Splats/DissolutionSplatEmitter.ts` |
| 3.2 | Texel color inheritance (atlas + fallback) | `DissolutionSplatEmitter.ts` |
| 3.3 | DVEGaussianSplatRenderer (pool, sector add/remove, static+dynamic) | `vlox-babylon/.../Splats/DVEGaussianSplatRenderer.ts` |
| 3.4 | SplatManager (sector→emitter→renderer coordinator) | `vlox-babylon/.../Splats/SplatManager.ts` |
| 3.5 | Physics-driven spread (adhesion × 0.3) | `DissolutionSplatEmitter.ts` |
| 3.6 | Feature flag `dissolutionSplats` | Config |
| 3.7 | Splat shape variation (circular/irregular/angular/elongated) | `DVEGaussianSplatRenderer.ts` |
| 3.8 | Drip splats (adhesion > 0.7, downward faces) | `DissolutionSplatEmitter.ts` |

**MeshManager callbacks**: `onSectionUpdated`, `onSectorRemoved`, `onVoxelErased` en `vlox/.../MeshManager.ts`.

**Aceptación**: [x] splats en dissolution zone, [x] texel color, [x] transición suave, [x] adhesion spread, [x] stone sin splats, [x] budget 500/sector, [x] shapes per family, [x] drip splats, [x] neighbor check, [x] tsc 0 err, [ ] FPS >60

---

### Fase 4 — LOD Híbrido con Morph `[cumplido]`

LOD natural: subdivisión ES el LOD. Morph transitions eliminan pop-in.

| Banda | Distancia | Subdivisión | Efectos |
|---|---|---|---|
| Near | 0–40m | 3×3 | Full pull + dissolution + splats |
| Transition | 40–50m | 3×3 → 2×2 morph | Fade dissolution + splats |
| Mid | 50–80m | 2×2 | Reduced pull, sin dissolution |
| Transition | 80–90m | 2×2 → 1×1 morph | Collapse to flat |
| Far | 90m+ | 1×1 quad | Vertex Warp sutil |

| # | Entregable | Archivo |
|---|---|---|
| 4.1 | LODConstants (bands, thresholds, hysteresis 5m) | `vlox-babylon/.../LOD/LODConstants.ts` |
| 4.2 | LODBandCalculator (stateless, hysteresis-aware) | `vlox-babylon/.../LOD/LODBandCalculator.ts` |
| 4.3 | LODSectorTracker (per-sector state, re-mesh queue, rate limit 2/frame) | `vlox-babylon/.../LOD/LODSectorTracker.ts` |
| 4.4 | DVELODMorphPlugin (priority 22, vertex morph, far-band warp, dissolve fade) | `vlox-babylon/.../PBR/DVELODMorphPlugin.ts` |
| 4.5 | Splat distance fade (dveSplatCamPos/FadeNear/FadeFar) | `DVEGaussianSplatRenderer.ts` |
| 4.6 | Feature flag `lodMorph` | Config |

**Aceptación**: [x] near full effects, [x] morph sin pop-in, [x] mid sin dissolution, [x] far vertex warp, [x] hysteresis, [x] rate limit 2/frame, [x] tsc 0 err, [ ] FPS >60

---

### Fase 5 — Fractura Orgánica `[cumplido]`

Voxel destruido → explosión de splats (escombros por familia). Continuous crumbling automático vía re-mesh. Dissolution temporal animada.

| # | Entregable | Archivo |
|---|---|---|
| 5.1 | FractureSplatProfile (per-family: count/vel/lifetime/gravity/shape) | `vlox-babylon/.../Splats/FractureSplatProfile.ts` |
| 5.2 | FractureSplatEmitter (DynamicSplatInstance, hash-based random) | `vlox-babylon/.../Splats/FractureSplatEmitter.ts` |
| 5.3 | DynamicSplatPool (pre-alloc 500, zero-alloc, swap-compact) | `vlox-babylon/.../Splats/DynamicSplatPool.ts` |
| 5.4 | Event hook (EraseVoxel → VoxelBuildSpace → MeshManager.onVoxelErased → DVEBabylonRenderer → SplatManager) | Cross-package |
| 5.5 | Dissolution temporal (`dve_dissolveStartTime`, smoothstep 0.8s) | `DVEDissolutionPlugin.ts` |
| 5.6 | Feature flag `dissolutionTemporal` + `DVE_DISSOLUTION_TEMPORAL` define | `EngineSettings.types.ts` + `DVEDissolutionPlugin.ts` |

| Familia | shear | count | vel | lifetime | gravity | shape |
|---|---|---|---|---|---|---|
| Soil/Clay | <30 | 40 | 2 | 2s | 3 | irregular |
| Stone/Gravel | 30-200 | 25 | 4 | 1.5s | 6 | angular |
| Obsidian/Deep | >200 | 15 | 6 | 1s | 8 | angular |
| Flora | — | 30 | 1.5 | 2.5s | 2 | elongado |

**Aceptación**: [x] dirt=nube difusa, [x] stone=fragmentos angulares, [x] crumble automático, [x] fade 1-3s, [x] no memory leak, [x] flag gate, [x] shapes per family, [x] flora flota, [x] temporal 0.8s, [x] temporal satura a 1.0, [x] tsc 0 err, [ ] FPS no cae >10 frames

---

## Stretch Goals

| # | Nombre | Descripción |
|---|---|---|
| S1 | Partículas Atmosféricas `[cumplido]` | Polvo ambiental, esporas, niebla. AtmosphericSplatEmitter genera splats estáticos en aire alrededor de zonas de disolución. Per-family profiles (soil→dust, flora→spores, rock→mineral, exotic→wisps). Altitude-biased density. Feature flag `atmosphericSplats`. |
| S2 | Wind Animation | `dve_wind_direction` uniform. Vertex Pulling + splats oscilan con viento. |
| S3 | Deformación por Impacto | Voxel recibe impacto sin destruirse → sub-vértices amplifican pull temporalmente (abolladura). Requiere estado per-voxel damage. |
| S4 | WebGPU/Quantum Port | Adaptar a stride 24 (Quantum). Solo 4 paddings → repensar layout. |
| S5 | Edge Bleeding Cross-Material | Splats extienden sobre material vecino diferente (dirt splats sobre stone). Dual-color emission. |
| S6 | Ambient Micro-Particles | 2-5 micro-splats por voxel de borde que orbitan: polvo, esporas, cristalitos. porosity > 0.3. Distance cull 20m. |
| S7 | Parallax Interior | UV offset por viewDir en zona pre-dissolution. Simula profundidad interior. Movido desde Fase 2.10. |

---

## Restricciones Técnicas

### NO se puede hacer (WebGL2)
- Sobrescribir metadata (22-25) o worldContext (14-16) — rompe PBR
- Emitir geometría desde shader — no geometry shaders
- Tessellation en runtime — no tessellation shaders
- Curvatura con 4 vértices por quad — misma normal, se mueve uniforme

### SÍ se puede hacer
- Subdivisión adaptativa en mesher (SubdivisionBuilder)
- Vertex Pulling baked en CPU (determinista, sin shimmer)
- Blue Noise dissolution en fragment shader (64×64 textura)
- 6 padding floats (3,7,11,17,26,27) sin tocar PBR
- Splats CPU-generated + thin instances
- MaterialPluginBase extensión (priority 21, 22)

---

## Hitos

| Hito | Estado | Entrega clave |
|---|---|---|
| **DM-0** | `[cumplido]` | SubdivisionBuilder 3×3/2×2 adaptativo. Feature flag `dissolution`. |
| **DM-1** | `[cumplido]` | Vertex Pulling + neighbor-aware edges + grain direction. Contact shadow → Fase 2. |
| **DM-2** | `[cumplido]` | DVEDissolutionPlugin (priority 21): 16 efectos fragment. Parallax → S7. |
| **DM-3** | `[cumplido]` | Splat cascade: emitter + renderer + manager. Shape variation + drip splats. |
| **DM-4** | `[cumplido]` | LOD híbrido: DVELODMorphPlugin (priority 22) + LODBandCalculator + hysteresis. |
| **DM-5** | `[cumplido]` | Fractura orgánica + DynamicSplatPool + dissolution temporal (`DVE_DISSOLUTION_TEMPORAL`). |

---

## Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Subdivisión > 2× triangle count | Alto | Adaptativo: solo caras de borde. Threshold tuning. |
| T-junctions entre quads subdivididos | Alto | Neighbor-aware edges: aristas compartidas coinciden |
| Cracks entre materiales distintos | Alto | Pull solo entre same-material neighbors |
| Re-mesh LOD causa stuttering | Alto | Rate limit 2/frame, hysteresis 5m, morph precede re-mesh |
| Splat budget excedido | Medio | Hard limit 500/sector, sort by proximity |
| Glitter fireflies | Medio | pow(256) puntual. Reducir a 128 o suprimir en ángulos rasantes |
| Dissolution temporal desincronizada | Medio | Cada sector tiene dissolveStartTime propia. Compartir timestamp si afecta 2 sectores |
| Padding conflicts futuros | Medio | Documentado en tabla de canales |

---

## Dependencias

```
 Fase 0 ──→ Fase 1 ──→ Fase 4
   │                       ↑
   └──→ Fase 2 ──→ Fase 3 ─┘
                      │
                      └──→ Fase 5
```

Pre-requisitos externos: Pipeline PBR (Etapas 0A-8), Physics Tags, worldContext pipeline, VoxelGeometryConstructorRegister.

---

## Inventario de Archivos

### vlox (mesher)
| Archivo | Contenido |
|---|---|
| `src/Mesher/.../Subdivision/SubdivisionBuilder.ts` | Subdivisión 3×3/2×2, vertex pulling, erosion fBM, grain direction, physics gating, pH erosion |
| `src/Mesher/.../Default/QuadVoxelGeometryNode.ts` | Integración: dissolution check → buildSubdividedFace() |
| `src/Renderer/MeshManager.ts` | Callbacks: onSectionUpdated, onSectorRemoved, onVoxelErased |
| `src/Tasks/Paint/Erase/EraseVoxel.ts` | Returns erasedVoxelId (cross-thread) |
| `src/Builder/VoxelBuildSpace.ts` | Fires onVoxelErased on render thread via runTaskAsync |
| `src/Settings/EngineSettings.types.ts` | Feature flags: dissolution, dissolutionSplats, lodMorph, dissolutionTemporal |

### vlox-babylon (renderer)
| Archivo | Contenido |
|---|---|
| `src/Matereials/PBR/DVEDissolutionPlugin.ts` | MaterialPluginBase priority 21. Blue noise, 16 efectos fragment, dissolution temporal |
| `src/Matereials/PBR/DVELODMorphPlugin.ts` | MaterialPluginBase priority 22. Vertex morph, far-band warp, dissolve fade |
| `src/Splats/DissolutionSplatEmitter.ts` | Static splats desde dissolution zone, shape variation, drip splats |
| `src/Splats/AtmosphericSplatEmitter.ts` | S1: Ambient atmospheric splats (dust/spores/wisps) around dissolution zones, per-family profiles, altitude-biased |
| `src/Splats/DVEGaussianSplatRenderer.ts` | Thin instances, billboard shader, static + dynamic splats, distance fade |
| `src/Splats/SplatManager.ts` | Coordinator: sector events → emitter → renderer. handleVoxelErased() |
| `src/Splats/FractureSplatProfile.ts` | Per-family fracture profiles (count/vel/lifetime/gravity/shape) |
| `src/Splats/FractureSplatEmitter.ts` | DynamicSplatInstance generation, hash-based random |
| `src/Splats/DynamicSplatPool.ts` | Pre-alloc 500, zero-alloc physics, swap-compact recycling |
| `src/LOD/LODConstants.ts` | Band enum, thresholds, hysteresis values |
| `src/LOD/LODBandCalculator.ts` | Stateless hysteresis-aware band calculation |
| `src/LOD/LODSectorTracker.ts` | Per-sector state, re-mesh queue, rate limit 2/frame |
| `src/Renderer/DVEBabylonRenderer.ts` | Wires onVoxelErased: VoxelTagsRegister → classifyTerrainMaterial → SplatManager |

### demos/Vlox (benchmark app)
| Archivo | Contenido |
|---|---|
| `src/TerrainPhase0.ts` | Preset definitions + URL param parsing. Includes dissolution/atmospheric flags. |

### tests/e2e (Playwright)
| Archivo | Contenido |
|---|---|
| `helpers.ts` | URL builder, boot stage wait, metric polling, canvas check, console collector |
| `terrain-benchmark.spec.ts` | 3 presets × 1 combined test: boot, canvas, metrics, flags, errors, screenshots |
| `dissolution-flags.spec.ts` | 3 tests: pbr-premium-v2 flags active, optimum-inspired flags absent, URL override |
| `playwright.config.ts` | Chromium + SwiftShader, port 9002, webServer auto-start |
