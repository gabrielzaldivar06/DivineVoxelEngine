# Plan de corrección de bugs del Mesher

## Paso 1 — Bugs confirmados (arreglar y validar)

| # | Archivo | Bug | Severidad | Estado |
|---|---|---|---|---|
| 1 | `Triangle.ts` → `setUVs` | Las 4 asignaciones escriben en `vertices[0]`. `vertices[1]` y `vertices[2]` quedan en `{x:0, y:0}`. Triángulos texturizados tienen UVs colapsadas. | **Crítico** | ✅ |
| 2 | `TransformTriangle.ts` | Centroide calcula `/ 4` en lugar de `/ 3`. Escala y rotación pivotan sobre punto incorrecto. | **Alto** | ✅ |
| 3 | `TriangleVertexData.ts` → `TriangleScalarVertexData.subtract()` | Usa `+=` en lugar de `-=`. El método hace lo mismo que `add()`. | **Alto** | ✅ |
| 4 | `GetBounds.ts` | `EPSILON = 0` y bloque de expansión comentado. Quads planos generan bounds con grosor 0 — BVH falla en intersecciones. El bloque comentado además tiene asignaciones invertidas en Y (`maxY -= ε`, `minY += ε` debería ser al revés). | **Alto** | ✅ |
| 5 | `InitTask.ts` → `BuildSector` | `performance.now()` capturado pero nunca usado. Código de profiling olvidado. | **Bajo** | ✅ |

## Paso 2 — Defectos de diseño (evaluar antes de Surface Nets)

| # | Archivo | Problema | Impacto | Estado |
|---|---|---|---|---|
| 6 | `MeshTexture.ts` | `width = height = Math.sqrt(textureData.length / 4)` — asume textura cuadrada. Solo afecta items mesh, no terreno. | Bajo (solo sprites rectangulares) | ✅ |
| 7 | `ProtoMeshBuffer.ts` → `setIndex` | `curentIndex` calculado sin `Math.floor()`. No es bug activo porque `sectorSize` es múltiplo de `vertexFloatSize` por construcción, pero falta protección defensiva. | Latente | ✅ |

## Paso 3 — Evaluación Surface Nets (post-bugs)

| Tarea | Descripción | Estado |
|---|---|---|
| Definir campo de densidad | `levelCache` añadido a `VoxelGeometryBuilderCacheSpace`. Sólidos con level>0 usan su level, sólidos con level=0 obtienen 15. Aire=0. Threshold configurable vía `surfaceNetsIsoLevel` (default 8). | ✅ |
| Prototipo SurfaceNetsMeshSection | `MeshSectionSurfaceNets.ts` — loop propio que itera todas las celdas del chunk (no solo las no-enterradas). Fase 1: calcula vértices de superficie por interpolación de edges cruzados en cubo 2×2×2. Fase 2: emite quads entre 4 vértices adyacentes donde hay cambio de signo. Deduplicación: cada celda solo emite quads en las 3 aristas positivas (X+, Y+, Z+). | ✅ |
| AO/lighting completo | `ShadeSurfaceNetsFace.ts` — sampling hemisférico de 26 vecinos para AO (no depende de LUTs axis-aligned). Light: gradiente máximo por canal SRGB desde vecinos. AO capped a 3 como el sistema original. | ✅ |
| Flag EngineSettings | `surfaceNets: boolean` + `surfaceNetsIsoLevel: number` en `TerrainSettingsData`. `MeshSection.ts` despacha a `MeshSectionSurfaceNets` cuando está activo. | ✅ |
