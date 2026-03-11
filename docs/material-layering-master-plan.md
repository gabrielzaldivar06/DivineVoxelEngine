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

- **Fases cerradas**: Etapas 0A, 0B, 0, 1, 2, 3, 5 — todas `[cumplido]`.
- **Frente activo**: Etapa 4 (metadata ampliada) `[en progreso]`, Etapa 6 (importador) `[en progreso]`, Etapa 7 (presupuestos) `[falta]`.
- **Presets activos**: `material-import`, `optimum-inspired`, `universalis-inspired` — todos validados en runtime con 0 errores shader y 90-120 FPS.
- **Ultima validacion (2026-03-11)**:
  - Etapa 5 completa — SSS aproximado, caustics, normal perturbation, refraction depth, fog filmico.
  - Water: Fresnel edge glow, depth translucency, animated caustics, dual-normal shimmer — 120 FPS, 0 errores.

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

### Etapa 4 — Metadata De Superficie `[en progreso]`

Metadata del mesher llega al renderer y se consume en PBR. Pendiente: ampliar senales con contexto de mundo mas rico (humedad, altura, blending dirigido).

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

### Etapa 6 — Importador Local `[en progreso]`

Manifest temporal, validador de arrays y catalogo ligero existen. Falta importador local formal y repetible.

### Etapa 7 — Pulido y Presupuestos `[falta]`

Preset final `pbr-premium-v2`, tabla de costo por feature, reglas de activacion por calidad, documentacion de cierre.

---

## Hitos

| Hito | Estado | Entrega |
|------|--------|---------|
| **0** | `[cumplido]` | Demo temprano con subset local |
| **A** | `[cumplido]` | Import rapido visible, 5 materiales |
| **B** | `[cumplido]` | Arrays multiples, normals, material maps |
| **C** | `[cumplido]` | Optimum-inspired terrain — 9 features, 112 FPS |
| **D** | `[en progreso]` | Context-aware terrain (metadata de superficie) |
| **E** | `[cumplido]` | Universalis-inspired environment (agua/atmosfera) — SSS, caustics, normal perturbation, fog filmico |
| **F** | `[en progreso]` | Pipeline repetible (importador local) |

---

## Siguiente Paso Practico

1. **Etapa 7 — abrir**: Formalizar presupuestos de performance y quality tiers. La optimizacion actual (SSR 4/48/3/2, shadow 1024) funciona pero necesita tabla de costos por feature.
2. **Etapa 6 — formalizar**: Importador local repetible ahora que el camino visual esta estable.
3. **Etapa 4 — continuar**: Ampliar metadata de superficie con contexto de mundo mas rico.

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