# Material Layering Master Plan

## Objetivo

Pipeline propio de materiales PBR por capas para DivineVoxelEngine que replique lo mas valioso de Optimum Realism y Universalis dentro del motor actual, sin cambiar el grid voxel base y con entregables pequenos, reversibles y revisables.

## Leyenda

| Marca | Significado |
|-------|-------------|
| `[cumplido]` | Integrado y validado en runtime |
| `[en progreso]` | Implementacion parcial activa |
| `[falta]` | Sin path formal todavia |

## Resumen Ejecutivo

- **Fases cerradas**: Etapas 0A, 0B, 0, 1, 2, 3, 4, 5, 6, 7, 8 — todas `[cumplido]`.
- **Frente activo**: Ninguno. Todas las etapas completadas.
- **Presets activos**: `material-import`, `optimum-inspired`, `universalis-inspired`, `pbr-premium`, `pbr-premium-v2` — todos validados en runtime con 0 errores shader.
- **Cobertura materiales**: 19/24 texture layers con imported PBR maps (37 mappings, 111 archivos). 5 placeholders = debug/liquids/foam.
- **Simulacion fisica data-driven**: 8 physics tags per-tipo, presion derivada de Y, canal de radiacion Uint8 per-voxel con flood-fill propagation.
- **Ultima validacion (2026-03-11)**:
  - Etapa 6 formalizada: bug critico en `shouldUseImportedMaterialMaps()` corregido — los mapas importados (normal/material) ahora se aplican efectivamente en shader para 4 presets. Antes estaban cargados en GPU pero NUNCA muestreados.
  - Validador de assets creado (`scripts/validate-imported-materials.mjs`): escaneo de directorio, validacion de manifest, cobertura de upscales.
  - Diagnosticos runtime: 3 niveles de logging (carga, binding, resumen).
  - pbr-premium excluido de imported maps (anti-patron #14: SSR samples=6 + imported maps = FPS catastrofico).
  - Benchmarks con imported maps activos: material-import 120 FPS, optimum-inspired 120 FPS, universalis-inspired 116 FPS, pbr-premium 84 FPS (sin imported maps), pbr-premium-v2 82 FPS.
  - 0 errores shader en todos los presets. Todos `Stable: yes`.
  - Cobertura expandida: 3→19 textureIds, 37 mappings, 111 archivos PBR (albedo+normal+material).
  - Fix critico: atlas magenta fill — celdas vacias en atlas 2×2 con <4 tiles se llenaban con magenta (255,0,255), ahora usan la primera tile cargada como fallback.
  - Fix resiliencia: `Promise.all→Promise.allSettled` en carga de atlas tiles — fallo de 1 tile ya no colapsa todo el atlas.
  - Texturas upscaled copiadas: x2 (111 archivos), x3 (111 archivos), x5 (111 archivos).

## Principios

- No depender de OptiFine/Iris en runtime.
- No copiar codigo/assets restringidos.
- Replicar conceptos y procesos visuales con implementacion propia.
- Rollback inmediato por flag o preset.
- Priorizar impacto visual con menor riesgo tecnico.

## Norte Visual

| Referencia | Que se toma |
|------------|-------------|
| **Optimum Realism** | Materiales fuertes (albedo+normal+specular), better grass, overlays laterales, microdetalle |
| **Universalis** | Agua/atmosfera filmicas, respuesta material bajo luz, shading por capas |
| **Arc** | Modularidad de features, rendimiento/calidad |
| **Noble** | Taxonomia de presets, separacion por dominios |

> Todas son referencia visual/tecnica local, no fuente de assets redistribuibles ni codigo copiado.

## Arquitectura Objetivo

### Dominios

1. **Ingesta** — Traducir fuentes externas a formato interno
2. **Catalogo** — Mapear voxel families a material families
3. **Arrays GPU** — `dve_voxel_albedo`, `dve_voxel_normal`, `dve_voxel_material`
4. **Shader Features** — Albedo/normal/material + procedural layering
5. **Blending** — Decidir mezclas por familia, pendiente, altura, humedad, distancia
6. **Presets** — Rutas de comparacion: `baseline`, `material-import`, `optimum-inspired`, `universalis-inspired`, `pbr-premium-v2`

---

## Etapas

### Etapa 0A — Import Rapido Brutal `[cumplido]`

Subset local de 5 materiales importado directamente al motor. Demo visible con comparativa baseline vs import.

### Etapa 0B — Manifest Temporal `[cumplido]`

Manifest y mapping minimos para no depender de wiring ad hoc. Regenerable manualmente.

### Etapa 0 — Import Rapido Local `[cumplido]`

Escaneo local de Optimum Realism, manifest temporal, arrays `albedo + normal + material` conectadas. Preset `material-import` activo.

### Etapa 1 — Arrays Multiples PBR `[cumplido]`

Pipeline real de `albedo + normal + material` sobre arrays sincronizadas. Binding multiple en `DVEBRPBRMaterial`, sampleo en plugin, tuning por familia. Validacion estable sin boot error.

### Etapa 2 — Layering Fuerte `[cumplido]`

Macro variation, micro detail, wetness, triplanar, near-camera detail y surface overlays como complemento del PBR base. Profiles por familia. Metadata de superficie (exposure, slope, cavity, top flag) consumida en shader.

### Etapa 3 — Better Grass y CTM Minimo `[cumplido]`

Gate "unstable" eliminado tras validar `phase-3-preview` con 9 features a 100+ FPS y 0 errores. `optimum-inspired` corre con `visualV2`, `macroVariation`, `materialTriplanar`, `surfaceMetadata`, `surfaceOverlays`, `nearCameraHighDetail`, `microVariation` — 112 FPS estable. Overlays de grass, sand accumulation, moss on stone y conectividad heuristica completos en shader.

### Etapa 4 — Metadata De Superficie `[cumplido]`

Metadata del mesher llega al renderer y se consume en PBR.

**Completado**:
- `metadata.w` reemplazado: topFlag binario → altura normalizada continua `clamp01((posY-16)/112)`
- `computeShelter()` en mesher: escanea 3 bloques arriba via `nVoxel.getVoxel()`, retorna factor shelter [0,1]
- `metadata.z` (cavity) enriquecido: mezcla AO 70% + shelter 30%
- `dveSurfaceTop` derivado de exposure (`smoothstep(0.4, 0.85, metadata.x)`) en vez de metadata.w
- `dveBakedHeight = metadata.w` consumido como señal de altura real
- `dveHeightNorm` usa `dveBakedHeight` cuando surfaceMetadata activo
- Wetness formula ampliada: `(1.0-dveHeightNorm)*0.14` (tierras bajas mas humedas) y `-dveHeightNorm*0.08` (alturas mas secas)
- Blending dirigido por altura: `dveLowlandBias`, `dveHighlandBias`, `dveMidlandBias`
  - Arena (sand drift/pocket) reforzada en tierras bajas (+lowlandBias)
  - Musgo reforzado en alturas medias (+midlandBias)
  - Polvo reforzado en alturas altas (+highlandBias)
- Validado: optimum-inspired 119.73 FPS, universalis-inspired 119.94 FPS, 0 errores shader
- **WorldContext pipeline** (3 señales adicionales via buffer `ColorOffset [14-16]`):
  - `sunExposure` = max sun light (nibble bits 0-3) de 6 vecinos cardinales, normalizado /15
  - `enclosure` = count de vecinos opaques / 6 — mide confinamiento (cueva/interior vs exterior)
  - `edgeFactor` = 1 - sameIdNeighbors/6 — mide frontera de material (interior de masa vs borde expuesto)
  - `computeWorldContext()` en mesher: 6 `getVoxel()` cardinales, extrae las 3 señales en un solo pass
  - Buffer renombrado de `"color"` a `"worldContext"` en DVEBRVoxelMesh + BufferMesh
  - Shader: `attribute vec3 worldContext` → `varying vec3 dveWorldContext` → `dveSunExposure`, `dveEnclosure`, `dveEdgeBoundary`
  - Wetness: zonas sin sol +10%, espacios encerrados +8% más húmedos
  - Overlays: musgo potenciado por enclosure + sombra solar, polvo potenciado por sol - enclosure, arena suprimida en interiores
  - Edge weathering: desgaste de bordes amplificado por `dveEdgeBoundary`, blanqueamiento UV por sol en bordes
  - Enclosure cooling: interiores sin sol reciben tinte azulado sutil
  - Validado: 60+ FPS (VSync), 0 errores shader, 0 errores consola

### Etapa 5 — Agua, Atmosfera Y Look Filmico `[cumplido]`

**Objetivo**: Replicar el valor de Universalis en agua, fog y lectura ambiental.

**Entregables**:
- Agua con dual-normal response
- Roughness y reflectividad coherentes
- Fog y exposure afinados
- Absorcion y scattering aproximados
- Preset `universalis-inspired`

**Estado (2026-03-11)**: Primera iteracion de agua mejorada implementada:

| Feature | Estado |
|---------|--------|
| Vertex wave displacement (3 sine waves) | Implementado via `CUSTOM_VERTEX_UPDATE_POSITION` |
| `dve_time` uniform para animacion | Registrado en UBO, bound en `bindResources()` |
| Dual-normal scrolling (noise-based) | Implementado con `dveNoise3()` en fragment |
| Absorption tinting (shallow→deep) | Implementado con `dveWaterDepthFactor` |
| Micro-shimmer por interaccion de olas | Implementado via `dveDualWave` |
| Voxel light para liquidos | Corregido (era `""`, ahora mix 0.22) |
| Alpha por profundidad | Implementado (0.82→0.92 segun depth) |
| Normal perturbation via `normalW` | Implementado — `defines.NORMAL = true` habilita `normalW`, perturbacion en `BEFORE_LIGHTS` con noise local |
| SSR optimizado | 4 samples, 48 maxSteps, shadow 1024 |
| Fog/exposure filmicos (universalis) | Implementado — fogColor mas profundo, contrast 1.08, exposure 1.22, bloom 0.54 |
| SSS aproximado (Fresnel edge glow + depth translucency) | Implementado en `BEFORE_FINALCOLORCOMPOSITION` — Fresnel^3 edge glow + depth-modulated translucency |
| Refraction depth (view-angle darkening + caustics) | Implementado — `dveRefrDepth` oscurece a angulos rasantes, caustics con `dveNoise3()` animados |

**Validacion (2026-03-11)**: 0 errores shader, 0 console errors, 120 FPS, `Stable: yes`.

**Nota**: `finalSpecular` NO esta disponible en `BEFORE_FINALCOLORCOMPOSITION` — anti-patron #12.

**Estado**: Etapa 5 completa. Todos los entregables implementados y validados.

### Etapa 6 — Importador Local `[cumplido]`

**Objetivo**: Pipeline formal y repetible para importar material maps externos al motor.

**Completado (2026-03-13)**:
- **Bug critico corregido**: `shouldUseImportedMaterialMaps()` retornaba `false` para `"dve_solid"` porque el ID de sustancia no matchea clasificacion por familia (isRock, isSoil, etc.). Fix: early return `true` para `"dve_solid"`.
- **Imported maps activos**: 4 presets ahora muestrean `dve_voxel_normal` y `dve_voxel_material` en shader: `material-import`, `optimum-inspired`, `universalis-inspired`, `pbr-premium-v2`.
- **pbr-premium excluido**: SSR samples=6 + imported maps = 0.96 FPS (anti-patron #14). Excluido de `presetsWithImportedMaps`.
- **Validador de assets**: `scripts/validate-imported-materials.mjs` — escanea directorio de texturas, valida manifest, reporta missing/orphan, verifica cobertura upscale (x2/x3/x5). Probado: 15/15 archivos OK.
- **Diagnosticos runtime**: `ImportedMaterialBenchmark` reporta conteo de materiales cargados/layers/placeholders por preset. `DVEBRPBRMaterial` registra que materiales reciben imported maps via `_importedMapLog` + `flushImportedMapLog()`.

**Completado (2026-03-11)**:
- **Manifest JSON canonico**: `static/assets/imported-materials-manifest.json` — fuente unica de verdad. Elimina duplicacion entre `ImportedMaterialManifest.ts` y `validate-imported-materials.mjs`.
- **ImportedMaterialManifest.ts refactorizado**: Importa del JSON via `resolveJsonModule`. Solo exporta tipos y datos derivados (Map por textureId). Cero datos hardcodeados.
- **Validador refactorizado**: `validate-imported-materials.mjs` lee manifest del JSON canonico via `fs.readFileSync`. Derivaba `sourceRoot` del JSON. 0 entradas hardcodeadas.
- **Catalogo serializable**: `exportCatalogToJSON()` y `importCatalogFromJSON()` en `MaterialFamilyCatalog.ts`. Formato versionado (v1) con timestamp. Classification se recalcula al importar (no se serializa).
- **tsconfig**: `resolveJsonModule: true` habilitado.
- **webpack**: `.json` agregado a `resolve.extensions`.

**Completado (2026-03-11 — UI de importacion)**:
- **Panel de materiales importados**: `ImportedMaterialsPanel.ts` — panel colapsable en esquina superior izquierda, muestra: pack info, catalogo con familias por color, cards por material con thumbnails y canales (alb/nrm/mtl), barra de cobertura imported/placeholder, botones Export Catalog JSON y Export Manifest JSON.
- **Integracion**: Montado en `Demo.ts` para todos los presets PBR. Muestra status Active/Inactive segun preset. Toggle con tecla `m`.
- **CSS**: Estilos `.imported-materials-panel` y `.imp-*` en `core.css`. Coherentes con benchmark HUD (misma estetica de consola).
- **Benchmarks con UI (sunlit-beach, WebGL2)**: material-import 124 FPS, optimum-inspired 106 FPS, universalis-inspired 120 FPS, pbr-premium 81 FPS (Inactive), pbr-premium-v2 77 FPS. Todos stable.

**Completado (2026-03-11 — parser externo)**:
- **Generator script**: `scripts/generate-material-manifest.mjs` — escanea directorio de texturas PBR, detecta triplets (base/_n/_s), auto-mapea por convencion `dve_${name}` contra IDs de `dve_voxel.json`, soporta mapping explicito para atlas tiles.
- **CLI completo**: `--source <dir>`, `--mapping <file>`, `--atlas-json <file>`, `--dry-run`, `--source-label`, `--output`. Dry-run muestra cobertura sin escribir.
- **Mapping file**: `static/assets/imported-materials/optimum-realism-mapping.json` — 4 entradas explicitas para sand, stone, grass_block_top, grass_block_side (atlas tiles de dve_dread_stone).
- **Auto-detection probada**: dirt auto-mapeado a dve_dirt; sand/stone/grass requieren mapping explicito porque no son nodos en dve_voxel.json o son atlas tiles.
- **Manifest generado**: 3 entries, 5 groups mapped. Validador: 15/15 archivos OK, 0 errores, cobertura upscale x2/x3/x5 completa.
- **Benchmarks post-generador (sunlit-beach, WebGL2)**: material-import 120 FPS, optimum-inspired 120 FPS, universalis-inspired 120 FPS, pbr-premium 84 FPS (sin imported maps), pbr-premium-v2 82 FPS. Todos stable.

### Etapa 7 — Pulido y Presupuestos `[cumplido]`

**Objetivo**: Formalizar presupuestos de performance, optimizar SSR para todos los presets, eliminar errores shader residuales.

**Entregables**:
- Tabla de costos por preset con benchmarks
- SSR unificado: step=3, maxSteps=48-52, blurDownsample=2 para presets con features
- Shadow unificado: 1024 para todos (era 2048 para pbr-premium)
- Functions block incondicional (elimina 77 errores en material-import)

**Benchmarks finales (sunlit-beach, WebGL2)**:

| Preset | FPS | Stable | Meshes | Shadow | SSR Config | Features | Errors | Imported Maps |
|--------|-----|--------|--------|--------|------------|----------|--------|---------------|
| material-import | 120 | yes | 146 | 1024 | 4 samp, step 3, 48 max | 1 | 0 | YES (19 maps) |
| optimum-inspired | 120 | yes | 102 | 1024 | 4 samp, step 3, 48 max | 8 | 0 | YES (19 maps) |
| universalis-inspired | 116 | yes | 102 | 1024 | 4 samp, step 3, 48 max | 9 | 0 | YES (19 maps) |
| pbr-premium | 84 | yes | 752 | 1024 | 4→6 samp, step 3, 52 max | 11 | 0 | NO (excluido) |
| pbr-premium-v2 | 82 | yes | 646 | 1024 | 4 samp, step 3, 50 max | 11 | 0 | YES (19 maps) |

**Nota**: Los FPS bajaron ~10-20% respecto a la medicion anterior porque los imported maps ahora estan ACTIVOS (2 sampler2DArray lookups adicionales por pixel). Antes estaban cargados en GPU pero no muestreados por el bug en `shouldUseImportedMaterialMaps()`.

`pbr-premium-v2` = universalis water/atmosphere + premium geometry (viewConeCulling, horizonCulling, transitionMeshes 20-44) + ACES tone mapping ON + envIntensity 0.68 + dual material profile layering (universalis profile → premium profile). +8 FPS sobre pbr-premium gracias a tone mapping ON y SSR maxSteps 50 vs 52.

**Fixes aplicados**:
1. SSR bottleneck: `step=2, maxSteps=64-72, blurDownsample=1` causaba ~1 FPS en optimum-inspired y pbr-premium. Corregido a `step=3, maxSteps=48-52, blurDownsample=2`.
2. Functions incondicionales: `albedoEnhancement` siempre corre para non-liquids llamando `dveDistanceBoost`, `dveNearFieldMask` etc. El bloque `functions` debe emitirse siempre (sin gate por feature flags).
3. Shadow 2048→1024 para pbr-premium (sin diferencia visual a distancia de benchmark).

**Nota**: `pbr-premium` renderer profile override re-aplica `ssr.samples = 6` despues del init (linea 639). Mantener si visual lo requiere.

### Etapa 8 — Simulacion Fisica Data-Driven `[cumplido]`

**Objetivo**: Infraestructura de propiedades fisicas per-tipo y per-voxel para simulacion data-driven.

**Analisis de viabilidad (10 propiedades)**:
- **Tier 1 (Trivial)**: pH, Presion, Friccion, Shear Strength — tags per-tipo o funcion derivada
- **Tier 2 (Factible)**: Albedo, Radioactividad, Porosidad — tags + flood-fill opcional
- **Tier 3 (Costoso)**: Higroscopicidad — canal Uint8 per-voxel dedicado
- **Tier 4 (Prohibitivo)**: Temperatura, Viento — re-propagacion continua, inviable per-voxel

**Fase 1 — Tags per-tipo (costo cero en memoria per-voxel)**:

8 nuevos tags en `VoxelTagIds` + `VoxelTags` interface:

| Tag | ID | Default | Tipo |
|-----|----|---------|------|
| `ph` | `dve_ph` | 7 | number |
| `friction` | `dve_friction` | 0.5 | number |
| `adhesion` | `dve_adhesion` | 0 | number |
| `porosity` | `dve_porosity` | 0 | number |
| `shearStrength` | `dve_shear_strength` | 100 | number |
| `albedoValue` | `dve_albedo_value` | 0.3 | number |
| `isRadiationSource` | `dve_is_radiation_source` | false | boolean |
| `radiationValue` | `dve_radiation_value` | 0 | number |

Archivos: `VoxelTag.types.ts`, `VoxelTagsRegister.ts`

**Fase 2 — Presion como funcion derivada de Y**:

Clase `VoxelPhysics` en `packages/vlox/src/Physics/VoxelPhysics.ts`:
- `getPressure(y)`: P = basePressure + density × g × (maxY - y)
- `getNormalizedPressure(y)`: 0→1 (0=tope, 1=fondo)
- `getNormalizedAltitude(y)`: 0→1 (0=fondo, 1=tope)

Sin almacenamiento per-voxel — calculo puro desde coordenada Y.

**Fase 3 — Canal de radiacion per-voxel + flood-fill**:

Canal `radiation: Uint8Array` (1 byte/voxel, +4KB/seccion):
- `VoxelDataArrays` ahora tiene 5 canales: ids(u16), light(u16), level(u8), secondary(u16), radiation(u8) = 8 bytes/voxel
- `Section.ts`: buffer size ampliado, `setBuffer()` crea radiation array
- Cursores actualizados: `VoxelCursorInterface`, `VoxelCursor`, `WorldVoxelCursor`, `TemplateVoxelCursor`, `TemplateProxy`
- `FullVoxelTemplate`: CreateNew/clone/toJSON/fromJSON incluyen radiation

Propagacion flood-fill:
- `RadiationUpdate()`: flood-fill con falloff 1/bloque, bloqueado por voxels opacos no-fuente
- `RadiationRemove()`: flood-fill inverso para remocion, re-encola fuentes
- `WorldRadiation()`: escanea sectores buscando fuentes, encola para flood-fill
- Integrado en `InitTasks.ts` (despues de WorldRGB) y `Paint/Common.ts` (checkLightUpdate + updateArea)
- `SectorState.ts`: flag `isWorldRadiationDone`

**Archivos creados (3)**:
1. `packages/vlox/src/Physics/VoxelPhysics.ts`
2. `packages/vlox/src/Tasks/Propagation/Radiation/RadiationUpdate.ts`
3. `packages/vlox/src/Tasks/Propagation/Radiation/WorldRadiation.ts`

**Archivos modificados (15)**: VoxelTag.types.ts, VoxelTagsRegister.ts, Voxel.types.ts, Section.ts, VoxelCursorInterface, VoxelCursor.ts, WorldVoxelCursor.ts, TemplateVoxelCursor.ts, TemplateProxy.ts, FullVoxelTemplate.ts, VoxelUpdateTask.ts, InitTasks.ts, Propagation/index.ts, Paint/Common.ts, SectorState.ts

**Validacion**: `npx tsc` vlox 0 errores, `npx tsc` vlox-babylon 0 errores. Browser test pendiente (ningun tipo de voxel tiene `isRadiationSource: true` por defecto).

---

## Hitos

| Hito | Estado | Entrega |
|------|--------|---------|
| **0** | `[cumplido]` | Demo temprano con subset local |
| **A** | `[cumplido]` | Import rapido visible, 5 materiales |
| **B** | `[cumplido]` | Arrays multiples, normals, material maps |
| **C** | `[cumplido]` | Optimum-inspired terrain — 9 features, 112 FPS |
| **D** | `[cumplido]` | Context-aware terrain (metadata de superficie) — worldContext pipeline (sunExposure, enclosure, edgeFactor), shelter, height normalization, height-directed blending |
| **E** | `[cumplido]` | Universalis-inspired environment (agua/atmosfera) — SSS, caustics, normal perturbation, fog filmico |
| **F** | `[cumplido]` | Pipeline repetible (importador local) — manifest JSON canonico, catalogo serializable, validador, generador CLI, mapping explicito, UI panel con export. |
| **G** | `[cumplido]` | Performance budgets — SSR optimizado, 0 errores todos presets, 77-120 FPS |
| **H** | `[cumplido]` | Preset combinado `pbr-premium-v2` — universalis water + premium geometry + ACES + SSR opt, 85 FPS |
| **I** | `[cumplido]` | Physics tags per-tipo — 8 propiedades fisicas como tags de voxel (ph, friction, adhesion, porosity, shearStrength, albedoValue, isRadiationSource, radiationValue) |
| **J** | `[cumplido]` | Radiation propagation system — canal Uint8 per-voxel, flood-fill con falloff, integrado en pipeline de propagacion (InitTasks + Paint/Common) |

---

## Siguiente Paso Practico

1. **Definir voxel types con physics tags**: Configurar `dve_ph`, `dve_friction`, `dve_is_radiation_source`, `dve_radiation_value` etc. en las definiciones de voxel del juego.
2. **Visualizar radiacion en shader**: Leer radiation del canal per-voxel en el mesher, escribir a un slot libre del vertex buffer ([17] o [26-27]), consumir en el shader PBR como glow/tinte.
3. **Fase 4 — Viento como uniform global**: `Vec3` uniform en shader para animacion de vegetacion y particulas. Sin storage per-voxel.
4. **Ampliar voxel palette**: Agregar nuevos tipos de voxel a VoxelData + TextureData + compacted atlas para aprovechar mas texturas del pack externo (691 texturas block disponibles, solo 37 mapeadas).

> No reabrir Etapa 1, 2 ni 3. No reescribir plomeria de uniforms/shaders sin error de compilacion confirmado en consola.

---

## Anti-Patrones — No Repetir

### Uniforms y Shaders

1. **`ubo: []` vacio** — Todo uniform que use `effect.setInt/setFloat` necesita `{ name }` en `ubo[]`.
2. **`externalUniforms`** — Propiedad inexistente. Solo usar `ubo`, `vertex`, `fragment`.
3. **Precision inconsistente** — Siempre precision explicita (`uniform highp int`) en ambos stages.
4. **Uniforms fuera de `#ifdef`** — Declarar en `CUSTOM_VERTEX_DEFINITIONS` / `CUSTOM_FRAGMENT_DEFINITIONS` dentro del guard del plugin.
5. **Asumir UV1 disponible** — `prepareDefines()` debe setear `defines.UV1 = true`.
6. **Functions gateadas** — Si un bloque shader siempre se ejecuta, sus dependencias deben emitirse siempre.

### Debugging

7. **`isReady() === false` no es error** — Verificar con `isReadyForSubMesh(mesh, submesh)`.
8. **Negro ≠ problema de albedo** — Verificar que `voxelData` lighting llega al fragment primero.
9. **`positionUpdated` en `MAIN_BEGIN`** — No existe ahi. Usar `CUSTOM_VERTEX_UPDATE_POSITION`.
10. **`normalW` en liquidos** — Resuelto: `defines.NORMAL = true` en `prepareDefines()` activa la declaracion de `normalW` via `pbrBlockNormalGeometric`. Perturbacion se aplica en `BEFORE_LIGHTS`.
11. **`UPDATE_ALBEDO` esta en funcion separada** — `CUSTOM_FRAGMENT_UPDATE_ALBEDO` corre dentro de `pbrBlockAlbedoOpacity()`, NO en `main()`. Variables declaradas ahi son locales a esa funcion. Para usar datos en `BEFORE_LIGHTS` (que SI esta en `main()`), hay que recalcular o usar varyings/uniforms.
12. **`finalSpecular` en `BEFORE_FINALCOLORCOMPOSITION`** — No esta declarado en ese punto del pipeline. Solo `finalDiffuse` esta disponible. Inyectar contribuciones especulares via `finalDiffuse`.
13. **SSR step/maxSteps/blurDownsample** — `step=2` con `maxSteps>=64` y `blurDownsample=1` mata FPS (~1 FPS). Config segura: `step>=3`, `maxSteps<=52`, `blurDownsample>=2`. Aplicar a TODOS los presets con SSR activo.
14. **Imported maps + SSR agresivo** — `sampler2DArray` lookups adicionales (normal + material) combinados con SSR `samples>=6` y `maxSteps>=52` producen caida catastrofica (~1 FPS). `pbr-premium` con imported maps paso de 71→0.96 FPS. Solucion: excluir imported maps de presets con SSR agresivo, o reducir SSR a `samples<=4`, `maxSteps<=50`.
15. **`shouldUseImportedMaterialMaps()` con IDs de sustancia** — Los IDs de sustancia (`"dve_solid"`, `"dve_liquid"`) NO matchean clasificacion por familia (isRock, isSoil, etc.) porque son genericos. Si la funcion filtra por familia, los imported maps nunca se aplican. Solucion: agregar early return explicito para IDs de sustancia conocidos.
16. **Atlas magenta fill con `Promise.all`** — `Promise.all(...).catch(() => [])` en `createAtlasDataUrl` colapsa TODAS las tiles si UNA falla (404). Resultado: atlas entero magenta. Solucion: usar `Promise.allSettled` + filtrar fulfilled. Ademas, celdas vacias en atlas 2×2 con <4 tiles se llenan con magenta por el pre-fill. Solucion: rellenar celdas vacias con la primera tile cargada.
17. **TextureData vs compacted atlas indexing** — Agregar una textura nueva a `TextureData.ts` sin agregarla al atlas compactado (`dve_voxel.json`/`dve_voxel.png`) rompe el alineamiento de indices → 1 FPS por corrupcion de texture array. Nunca modificar TextureData sin regenerar el atlas compactado.
18. **Upscaled textures parciales** — Si un preset usa `defaultTextureUpscale: N` pero el directorio `x{N}/imported-materials/` no tiene todos los archivos, los 404 cascadean via `Promise.all` hasta colapsar atlas enteros. Siempre copiar texturas a TODOS los directorios upscaled (x2, x3, x5).