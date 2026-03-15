# PLAN DE CORRECCIONES VISUALES V1 13/03/2026

**Fuente:** QA Audit Report v2 — DivineVoxelEngine  
**Auditor:** QA Lead Senior + Technical Artist  
**Engine:** DVE / vlox-babylon  
**Stack:** Babylon.js v7.54.3 · WebGL2 · GLSL ES 3.0 · TypeScript 5.8+ · Webpack 5

---

## OBJETIVO PRINCIPAL

Reducir el aspecto cúbico de los voxels de **6/10 → 8/10** (Sprint 1) y **9/10** (Sprint 3).  
Pipeline objetivo: SubdivisionBuilder + SE-01 + SE-02 + triplanar ajustado + SSAO2 tuned.

---

## SPRINT 1 — Quick Wins (< 4h total) ✅ COMPLETADO 13/03/2026

### T1 — Triplanar blend weight softening ★★★★★ ✅
**Archivo:** `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts` ≈ línea 365–368  
**Esfuerzo:** < 5 minutos · 1 línea · riesgo cero  
**Impacto:** MÁXIMO — la ganancia anti-cúbica más alta de todo el plan

`N=6` produce una banda de mezcla de ~10° → transición dura, seam visible en 45°.  
`N=2.5` produce ~35° → fluye bien, imperceptible en movimiento.  
`N=1.5` sería demasiado blurry (pérdida de detalle).

```glsl
// ANTES (línea ~366):
vec3 weights = pow(abs(normalDir), vec3(6.0));

// DESPUÉS:
vec3 weights = pow(abs(normalDir), vec3(2.5));
```

Afecta solo a: `terrain.materialTriplanar && !isLiquid && !isTransparent && !disableUnstablePBRSurfaceContext`

---

### BUG-B05 — Bilateral texel size incorrecto (SE-02) ★★★★ ✅
**Archivo:** `packages/vlox-babylon/src/PostProcess/BilateralNormalSmooth.ts` ≈ línea 136  
**Esfuerzo:** 5 minutos · riesgo cero  
**Impacto:** SE-02 operaba a 2× granularidad incorrecta → sangrado de color cruzando caras

**Diagnóstico:** El PostProcess corre a `ratio: 0.5`. En `onApplyObservable`, el engine ya ha ligado el RT de salida (half-res). `engine.getRenderWidth()` sin argumentos devuelve el ancho del RT activo = **half-res**. Resultado: `dve_bnTexel = vec2(2/fullWidth, 2/fullHeight)`. El kernel 5×5 bilateral cubre `±4px` reales en las texturas full-res del G-buffer (PrePass SSAO) en lugar de `±2px`. Para una cara de voxel de 16×16px el blur sangra 4px dentro de la cara adyacente.

```typescript
// ANTES (onApplyObservable, línea ~136):
effect.setFloat2(
  "dve_bnTexel",
  1.0 / engine.getRenderWidth(),
  1.0 / engine.getRenderHeight()
);

// DESPUÉS:
effect.setFloat2(
  "dve_bnTexel",
  1.0 / engine.getRenderWidth(true),   // true = canvas size, no el RT activo
  1.0 / engine.getRenderHeight(true)
);
```

`Engine.getRenderWidth(true)` disponible desde Babylon.js v5.0.

---

### BUG-A01 — Presets faltantes en RENDERER_PRESET_CONFIGS ★★★ ✅
**Archivo:** `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts` ≈ líneas 56–95  
**Esfuerzo:** 30 minutos · riesgo ninguno

Los presets `"pbr-surface-lod"` y `"phase-4-geometry"` (definidos en TerrainPhase0.ts con `materialTriplanar: true`, `nearCameraHighDetail: true`, `microVariation: true`) **no tienen entrada en la tabla**. Caen al `DEFAULT_RENDERER_PRESET`:

| Campo | DEFAULT (incorrecto) | Valor esperado |
|---|---|---|
| `ssr.samples` | **2** | ≥ 4 |
| `bilateralStrength` | **0** (SE-02 off) | 0.55–0.60 |
| `environmentIntensity` | 0.58 | 0.64–0.66 |
| `ssao.samples` | 12 | 14 |

```typescript
// Añadir a RENDERER_PRESET_CONFIGS en InitDVEBRPBR.ts:
"pbr-surface-lod": {
  environmentIntensity: 0.64,
  grainIntensity: 14,
  bilateralStrength: 0.55,
  ssr: {
    samples: 4, strength: 0.78, roughnessFactor: 0.14,
    step: 3, maxSteps: 50, maxDistance: 128, blurDownsample: 2, thickness: 0.9
  },
  ssao: { totalStrength: 0.85, samples: 14 },
},
"phase-4-geometry": {
  environmentIntensity: 0.66,
  grainIntensity: 14,
  bilateralStrength: 0.60,
  ssr: {
    samples: 4, strength: 0.82, roughnessFactor: 0.12,
    step: 3, maxSteps: 50, maxDistance: 128, blurDownsample: 2, thickness: 0.92
  },
  ssao: { totalStrength: 0.88, samples: 14 },
},
```

---

### BUG-G01 — Shadow observers sin cleanup ★★ (estabilidad) ✅
**Archivo:** `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts` ≈ líneas 804–820  
**Esfuerzo:** 30 minutos · riesgo ninguno

```typescript
// ANTES — observers sin referencia, no hay cleanup:
scene.onNewMeshAddedObservable.add((mesh) => { ... shadows.addShadowCaster(mesh); });
scene.onMeshRemovedObservable.add((mesh) => { ... shadows.removeShadowCaster(mesh); });

// DESPUÉS — capturar referencias y limpiar en onDispose:
const onMeshAdded = scene.onNewMeshAddedObservable.add((mesh) => {
  if (mesh.name === "") {
    shadows.addShadowCaster(mesh);
    mesh.receiveShadows = true;
  }
});
const onMeshRemoved = scene.onMeshRemovedObservable.add((mesh) => {
  if (mesh.name === "") shadows.removeShadowCaster(mesh);
});
scene.onDisposeObservable.addOnce(() => {
  scene.onNewMeshAddedObservable.remove(onMeshAdded);
  scene.onMeshRemovedObservable.remove(onMeshRemoved);
  shadows.dispose();
});
```

En reloads sin este fix: N draw calls extra en shadow map por chunk (N = número de reloads).

---

### BUG-G02 — HDRCubeTexture VRAM leak ★★ (estabilidad) ✅
**Archivo:** `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts` ≈ línea 650  
**Esfuerzo:** 5 minutos · riesgo ninguno

Un skybox HDR 512px ocupa ~3–6 MB VRAM (6 caras × 512² × 4 bytes × mip chain). En reload la nueva instancia reemplaza `environmentTexture` pero la anterior permanece en GPU indefinidamente (VRAM no es heap JS).

```typescript
// Añadir justo después de crear hdrTexture:
const hdrTexture = new HDRCubeTexture("assets/skybox.hdr", scene, 512);
initData.scene.environmentTexture = hdrTexture;

scene.onDisposeObservable.addOnce(() => {
  hdrTexture.dispose();
});
```

---

### BUG-N01 + BUG-N02 — Guards SE-01 (cross product + sign flip) ✅
**Archivo:** `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`  
**Ubicación:** Hook `CUSTOM_FRAGMENT_BEFORE_LIGHTS`  
**Esfuerzo:** 15 minutos · riesgo ninguno

Sin guard, `cross(dFdx(vPositionW), dFdy(vPositionW)) ≈ vec3(0)` en siluetas contra skybox o micro-triángulos degenerados → `normalize` produce NaN/garbage en algunos drivers WebGL.

```glsl
// ANTES:
vec3 dve_dX = dFdx(vPositionW);
vec3 dve_dY = dFdy(vPositionW);
vec3 dve_derivN = normalize(cross(dve_dX, dve_dY));
dve_derivN *= sign(dot(dve_derivN, normalW));

// DESPUÉS (incluye también fix BUG-N01 — sign() → comparación):
{
  vec3 dve_dX = dFdx(vPositionW);
  vec3 dve_dY = dFdy(vPositionW);
  vec3 dve_cross = cross(dve_dX, dve_dY);
  if (dot(dve_cross, dve_cross) > 1e-6) {
    vec3 dve_derivN = normalize(dve_cross);
    dve_derivN *= (dot(dve_derivN, normalW) >= 0.0) ? 1.0 : -1.0;
    float dve_edgeFactor = smoothstep(0.04, 0.55, 1.0 - abs(dot(normalize(normalW), dve_derivN)));
    normalW = normalize(mix(normalW, dve_derivN, dve_edgeFactor * 0.72));
  }
}
```

**BUG-N01** incluido arriba: `sign(dot(...))` devuelve `0.0` cuando los vectores son perpendiculares → `normalize(vec3(0))` UB. Fix: usar `>= 0.0 ? 1.0 : -1.0`.

---

### T5 — SSAO2 radius tuning por preset ★★★★ ✅
**Archivo:** `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`  
**Esfuerzo:** 30 minutos

`ssao.radius = 1.5` está hardcoded para todos los presets. Con voxels de 1.0u, radio=1.5 da halos ~1.5 voxels. Aumentar a 2.5 en premium crea "chamfer visual" sin cambio geométrico: las esquinas aparecen redondeadas ~12px extra a distancia ~8 voxels.

**Cambio en interface:**
```typescript
// En interface RendererPresetCfg, campo ssao:
ssao: { totalStrength: number; samples: number; radius: number };
```

**Valores por preset:**
| Preset | radius actual | radius nuevo |
|---|---|---|
| DEFAULT | 1.5 | 1.5 |
| pbr-premium | 1.5 | **2.5** |
| pbr-premium-v2 | 1.5 | **2.2** |
| universalis-inspired | 1.5 | **2.2** |
| definitivo | 1.5 | **2.5** |
| pbr-surface-lod | 1.5 | **2.2** |
| phase-4-geometry | 1.5 | **2.2** |

**Aplicación en código:**
```typescript
// Línea donde se asigna ssao.radius (buscar: ssao.radius =):
ssao.radius = presetCfg.ssao.radius ?? 1.5;
```

---

## SPRINT 2 — Medium Effort (1 día) ✅ COMPLETADO 13/03/2026

### BUG-A02 — Dual source of truth SSR ★★ (mantenimiento) ✅
**Archivo:** `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts` ≈ línea 876  
**Esfuerzo:** 2h + testing

`applyTerrainPhase1RendererProfile()` sobreescribe silenciosamente los valores SSR de `RENDERER_PRESET_CONFIGS` tras su aplicación. Ejemplos de conflicto:

| Preset | Tabla `strength` | Profile override `strength` | Ganador real |
|---|---|---|---|
| pbr-premium | 0.72 | **0.66** | Profile (-0.06) |
| pbr-premium `samples` | 4 | **6** | Profile (+2) |
| pbr-premium-v2 | 0.80 | **0.84** | Profile (+0.04) |

**Fix:** `applyTerrainPhase1RendererProfile` debe gestionar SOLO: contraste, exposure, bloom, sunLight.  
Mover todos los campos SSR (`strength`, `samples`, `roughnessFactor`, etc.) de esa función a la tabla.

---

### BUG-B02 — Flag `_disposed` en BilateralNormalSmoothPostProcess ★ ✅
**Archivo:** `packages/vlox-babylon/src/PostProcess/BilateralNormalSmooth.ts`  
**Esfuerzo:** 15 minutos

Sin `_disposed`, si el orden es `dispose()` → `enabled = false`, `detachPostProcess` llama internamente `splice(-1, 1)` sobre el array de postprocesses de la cámara → puede remover el último PP legítimo ajeno a SE-02.

```typescript
private _disposed = false;

dispose(): void {
  if (this._disposed) return;
  this._disposed = true;
  this._pp.dispose();
}

set enabled(value: boolean) {
  if (this._disposed || this._enabled === value) return;
  this._enabled = value;
  if (value) {
    this._camera.attachPostProcess(this._pp);
  } else {
    this._camera.detachPostProcess(this._pp);
  }
}
```

---

### T6 — Depth of Field ground plane (opt-in) ★★★ perceptual ✅
**Archivo:** `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`  
**Esfuerzo:** 1h · opt-in / configurable

DoF circular enfocado ~12–20 units, blur exponencial a partir de 60 units. Las texturas cuadradas del suelo lejano pierden nitidez, el patrón de grid se vuelve indistinguible. Efectivo con `defaultCameraFov` bajo (58–62°).

Solo activar en `definitivo` y `pbr-premium-v2` como opt-in:

```typescript
if (presetCfg.depthOfField?.enabled) {
  pipeline.depthOfFieldEnabled = true;
  pipeline.depthOfField.focalLength   = 50;
  pipeline.depthOfField.fStop        = 1.8;
  pipeline.depthOfField.focusDistance = 1500;  // ~15 units world space
  pipeline.depthOfField.lensSize     = 32;
}
```

Añadir campo opcional a la interface:
```typescript
depthOfField?: { enabled: boolean };
```

---

### T8 — Specular occlusion en aristas ★★★ ✅
**Archivo:** `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`  
**Esfuerzo:** 2h · hook `CUSTOM_FRAGMENT_BEFORE_LIGHTS`

SE-01 reduce el especular en aristas de forma implícita (via `normalW` blended). Mejora incremental: multiplicar `specularEnvironmentReflectance` por `(1.0 - dve_edgeFactor * 0.4)` para reducir explícitamente la reflexión ambiental en aristas.

Requiere conservar `dve_edgeFactor` como variable accesible en el fragmento (ya se calcula en SE-01 block).

```glsl
// Añadir tras el cálculo de dve_edgeFactor en CUSTOM_FRAGMENT_BEFORE_LIGHTS:
specularEnvironmentReflectance *= (1.0 - dve_edgeFactor * 0.4);
```

---

### BUG-L01 — RemeshRequests huérfanos en LOD sector prune ★ ✅
**Archivo:** `packages/vlox-babylon/src/LOD/LODSectorTracker.ts` ≈ líneas 149–152  
**Esfuerzo:** 1h

Al prunear un sector, los `RemeshRequest` pendientes permanecen en `_remeshQueue`. El mesher intenta reconstruir geometría para coordenadas huérfanas (trabajo desperdiciado).

```typescript
// En el bucle de pruning, reemplazar delete sencillo por:
for (const key of this._states.keys()) {
  if (!activeKeys.has(key)) {
    this._states.delete(key);
    const parts = key.split("_");
    const [dimId, sx, sy, sz] = [+parts[0], +parts[1], +parts[2], +parts[3]];
    for (let i = this._remeshQueue.length - 1; i >= 0; i--) {
      const r = this._remeshQueue[i];
      if (r.dimensionId === dimId && r.x === sx && r.y === sy && r.z === sz)
        this._remeshQueue.splice(i, 1);
    }
  }
}
```

---

## SPRINT 3 — Major Refactor (2–3 días)

### T2 — Triplanar Normal Map Whiteout Blend ★★★★ (mat-import)
**Archivo:** `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`  
**Condición:** solo activo con `enableImportedMaterialMaps`  
**Esfuerzo:** 1 día

**Problema actual:** El albedo tiene triplanar con 3 proyecciones suavizadas. Las normal maps se samplea con UV plana (single projection). Inconsistencia: el albedo fluye entre caras pero la normal map "rompe" en la transición.

**Implementación (Whiteout blend — Mikkelsen 2017):**
```glsl
#ifdef DVE_TRIPLANAR_NORMAL_ENABLED
{
  vec3 dveBlendN = dveBlendWeights(dveNormalW);
  vec3 nX = dveSampleDetailNormal(dveWorldUV.yz);
  vec3 nY = dveSampleDetailNormal(dveWorldUV.xz + vec2(0.33));
  vec3 nZ = dveSampleDetailNormal(dveWorldUV.xy + vec2(0.67));
  // Whiteout reorientation per axis:
  nX = vec3(nX.xy, abs(nX.z));
  nY = vec3(nY.xy, abs(nY.z));
  nZ = vec3(nZ.xy, abs(nZ.z));
  vec3 dveDetailNormal = normalize(
    nX.zyx * dveBlendN.x +
    nY.xzy * dveBlendN.y +
    nZ.xyz * dveBlendN.z
  );
  normalW = perturbNormalBase(normalW, dveDetailNormal);
}
#endif
```

---

### T3 — Vertex AO cross-boundary smoothing ★★
**Archivo:** `packages/vlox-babylon/src/Builder/SubdivisionBuilder.ts`  
**Esfuerzo:** 2 días · requiere pipeline change

**Problema:** Dos subvértices en posición mundial idéntica (face-Up de un voxel y face-North del adyacente superior) tienen `vSubdivAO` calculados independientemente → seam de AO visible en close-up.

**Alternativa pragmática (baja complejidad):** suavizar en shader para reducir sensibilidad del contraste en extremos:
```glsl
vSubdivAO = smoothstep(0.1, 0.9, vSubdivAO);
```

---

### BUG-S01 — edgeAdjacency South face (verificar winding primero)
**Archivo:** `packages/vlox-babylon/src/Builder/SubdivisionBuilder.ts` ≈ líneas 76–86  
**Esfuerzo:** 30 min fix + 1h verificación de winding order

**Diagnóstico:** La entrada `South=3` de `edgeAdjacency` es idéntica a `North=2`:
```typescript
/* North=2 */ [VoxelFaces.Up, VoxelFaces.East,  VoxelFaces.Down, VoxelFaces.West ],
/* South=3 */ [VoxelFaces.Up, VoxelFaces.East,  VoxelFaces.Down, VoxelFaces.West ],  // ← sospechoso
```

Análisis geométrico: la cara South mira en `-Z`. Visto desde fuera (-Z), la dirección "derecha" del observador es `-X` = West. Por tanto, el borde paramétrico `i=N` (derecha) bordea **West**, no East.

```typescript
// Fix propuesto (verificar winding orden primero en QuadVoxelGeometryNode.ts):
/* South=3 */ [VoxelFaces.Up, VoxelFaces.West, VoxelFaces.Down, VoxelFaces.East ],
```

**⚠️ IMPORTANTE:** Verificar el winding order del quad South en `QuadVoxelGeometryNode.ts` antes de aplicar. Si el eje-i paramétrico de South sigue la misma dirección de mundo que North (mismo winding), la tabla actual puede ser correcta.

---

## TABLA RESUMEN DE BUGS

| ID | Sev | Archivo | Descripción | Sprint |
|---|---|---|---|---|
| T1 ✅ | — | `DVEPBRMaterialPlugin.ts:~366` | triplanar pow `6.0`→`2.5` | S1 |
| BUG-B05 ✅ | MAYOR | `BilateralNormalSmooth.ts:~136` | `getRenderWidth(true)` texel size | S1 |
| BUG-A01 ✅ | MAYOR | `InitDVEBRPBR.ts:56–95` | Presets `pbr-surface-lod`, `phase-4-geometry` faltantes en tabla | S1 |
| BUG-G01 ✅ | MAYOR | `InitDVEBRPBR.ts:~804` | Shadow observers sin cleanup (reloads) | S1 |
| BUG-G02 ✅ | MAYOR | `InitDVEBRPBR.ts:~650` | `HDRCubeTexture` VRAM leak | S1 |
| BUG-N02 ✅ | MENOR | `DVEPBRMaterialPlugin.ts` SE-01 | Guard `dot(cross,cross) > 1e-6` | S1 |
| BUG-N01 ✅ | MENOR | `DVEPBRMaterialPlugin.ts` SE-01 | `sign()` → `>= 0.0` flip | S1 |
| T5 ✅ | — | `InitDVEBRPBR.ts` | SSAO radius al preset table (1.5→2.5 premium) | S1 |
| BUG-A02 ✅ | MAYOR | `InitDVEBRPBR.ts:~876` | Dual source of truth SSR | **S2** |
| BUG-B02 ✅ | MENOR | `BilateralNormalSmooth.ts` | Flag `_disposed` faltante | **S2** |
| T6 ✅ | — | `InitDVEBRPBR.ts` | DoF ground plane opt-in | **S2** |
| T8 ✅ | — | `DVEPBRMaterialPlugin.ts` | Specular occlusion aristas | **S2** |
| BUG-L01 ✅ | MENOR | `LODSectorTracker.ts:~149` | RemeshRequests huérfanos | **S2** |
| T2 ✅ | — | `DVEPBRMaterialPlugin.ts` | Whiteout normal triplanar (mat-import) | **S3** |
| T3 ✅ | — | `DVEPBRMaterialPlugin.ts` | AO cross-boundary smoothing | **S3** |
| BUG-S01 ↩️ REVERTIDO | MAYOR | `SubdivisionBuilder.ts:~76` | edgeAdjacency South incorrecto — fix era ERRÓNEO: BottomRight de South face = East (confirmado por CalcConstants). Original [Up,East,Down,West] es correcto. | **S3** |

---

## PROYECCIÓN DE CALIDAD VISUAL

| Métrica | Actual | + Sprint 1 | + Sprint 2 | + Sprint 3 |
|---|---|---|---|---|
| Anti-cubismo (premium presets) | 6 / 10 | **8 / 10** | 8.5 / 10 | **9 / 10** |
| Anti-cubismo (presets base) | 4 / 10 | 5.5 / 10 | 6 / 10 | 6.5 / 10 |
| Estabilidad / sin leaks | 5 / 10 | **8 / 10** | 9 / 10 | 9 / 10 |
| Fidelidad configs de preset | 6 / 10 | **9 / 10** | 9.5 / 10 | 9.5 / 10 |

**Las dos correcciones de mayor ROI:** T1 (triplanar `N=2.5`) + BUG-B05 (`getRenderWidth(true)`) — ambas toman < 10 minutos y son las que más contribuyen a la reducción del aspecto cúbico.

---

## CONTEXTO: ESTADO DE SE-01 / SE-02

### SE-01 — intra-mesh normal softening
- **Hook:** `CUSTOM_FRAGMENT_BEFORE_LIGHTS` en `DVEPBRMaterialPlugin.ts`
- **Función:** suaviza el highlight especular en aristas dentro del mismo mesh via `dFdx/dFdy`
- **Estado:** activo, funcional. Guards BUG-N01 + BUG-N02 ✅ aplicados 13/03/2026. T8 specular occlusion ✅ aplicado 13/03/2026.

### SE-02 — screen-space bilateral normal filter
- **Archivo:** `packages/vlox-babylon/src/PostProcess/BilateralNormalSmooth.ts`
- **Clase:** `BilateralNormalSmoothPostProcess` con `enabled`, `strength`, `dispose()`
- **GLSL:** `dve_bilateralNormSmooth` — 3×3 edge detection + 5×5 bilateral blur
- **G-buffer:** `PREPASS_NORMAL_TEXTURE_TYPE` (type-6) + `PREPASS_DEPTH_TEXTURE_TYPE` (type-5)
- **ratio:** `0.5` (half-res, ~22 texture reads/px vs ~88 full-res)
- **Estado:** funcional. Pendiente: BUG-B05 (texel size) + BUG-B02 (_disposed flag)
- **Integración:** `InitDVEBRPBR.ts` → instanciado condicionalmente si `presetCfg.bilateralStrength > 0`

### Guards ya aplicados (confirmados ✅)
- BUG-C01: `if (dot(sn_raw, sn_raw) < 0.01) continue;` en ambos loops GLSL (líneas 44, 95 del shader)
- BUG-M01: DEFAULT_RENDERER_PRESET con `step=3, maxSteps=48, blurDownsample=2`
- BUG-M03: clase con `dispose()` + `scene.onDisposeObservable.addOnce`
