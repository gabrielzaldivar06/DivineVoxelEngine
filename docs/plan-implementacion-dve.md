# Plan de Implementación DVE

## ~~Fase 1 — Bugs críticos: BVHTool~~ ✅ Sprint 1 completado
> **Hacer antes de cualquier otra cosa**

| Archivo | Descripción | Tipo | Estado |
|---|---|---|---|
| `BVHTool.ts` → `BVH_TriangleIntersect` | Corregir orden de vértices: pasar `v1, v2, v3` en lugar de `v2, v1, v3`. El orden actual invierte la orientación de cara en Möller-Trumbore — raycasts fallan silenciosamente en geometría orientada hacia la cámara. | `bug crítico` | ✅ |
| `BVHTool.ts` → `VoxelGeometryIntersect` | Corregir índices de normal post-hit: usar `indices[finalIndex]`, `indices[finalIndex+1]`, `indices[finalIndex+2]` para v1/v2/v3 respectivamente. Los tres usaban el mismo índice. | `bug crítico` | ✅ |
| `BVHTool.ts` → `VoxelGeometryIntersect` | Implementar interpolación baricéntrica real de la normal: `n = v1N*(1-u-v) + v2N*u + v3N*v` usando `finalTriResult.u/v`. | `bug crítico` | ✅ |
| `BVHTool.ts` → `VoxelGeometryIntersect` | Eliminar los dos `console.log` dentro del loop de triángulos. En escenas reales degradan el rendimiento del raycast varios órdenes de magnitud. | `bug crítico` | ✅ |

---

## ~~Fase 2 — Offsets y datos de vértice~~ ✅ Sprint 2 completado
> **Frágil hoy, roto mañana**

| Archivo | Descripción | Tipo | Estado |
|---|---|---|---|
| `VoxelMeshVertexStructCursor` (librería vlox) | Exponer constantes estáticas para los offsets de disolución: `DissolutionProximityOffset`, `PullStrengthOffset`, `SubdivLevelOffset`, `PullDirectionBiasOffset`, `PhNormalizedOffset`, `SubdivAOOffset`. Mismo patrón que ya existe para `PositionOffset`, `NormalOffset`, etc. | `refactor` | ✅ |
| `DVEBRVoxelMesh.ts` | Reemplazar los 6 números mágicos (`3, 7, 11, 17, 27, 26`) con las nuevas constantes del cursor. El orden actual tiene `subdivAO` en 26 y `phNormalized` en 27 — invertidos respecto al orden del código. | `refactor` | ✅ |
| `DVEBRVoxelMesh.ts` / `DVEBRItemMesh.ts` | Añadir comentario explícito junto a `textureIndex` explicando por qué VoxelMesh usa 3 componentes e ItemMesh usa 1. Previene la "unificación" que lo romperá en 6 meses. | `documentación` | ✅ |

---

## ~~Fase 3 — Acoplamiento implícito y clasificación de materiales~~ ✅ Sprint 3 completado
> **Escalabilidad del sistema**

| Archivo | Descripción | Tipo | Estado |
|---|---|---|---|
| `SharedVoxelAttributes.ts` (archivo nuevo) | Crear un archivo canónico que declare los atributos compartidos entre plugins. `DVEDissolutionPlugin` y `DVELODMorphPlugin` referencian el mismo `pullStrength` — actualmente solo uno lo declara y el otro asume que ya está registrado. | `arquitectura` | ✅ |
| `DVELODMorphPlugin.ts` | Declarar explícitamente `pullStrength` y `subdivLevel` en `getAttributes()` del LOD plugin usando `SharedVoxelAttributes`. El plugin no depende del orden de inicialización de otro plugin para funcionar. | `arquitectura` | ✅ |
| `MaterialFamilyProfiles.ts` → `classifyTerrainMaterial` | Reemplazar detección por `string.includes()` con la tabla `FAMILY_KEYWORD_REGISTRY` (array de `[substring, TerrainMaterialFamily]` ordenado por prioridad). Elimina ambigüedad en nombres como `"muddy_log"` — `"log"` aparece antes que `"mud"` → familia `Wood`. | `refactor` | ✅ |

---

## Fase 4 — Performance y separación de responsabilidades ✅
> **Necesario antes de escalar el mundo**

| Archivo | Descripción | Tipo | Estado |
|---|---|---|---|
| `DVEBRVoxelMesh.ts` / `DVEBRItemMesh.ts` | Cambiar `new Buffer(engine, vertices, false)` a `updatable: true` y exponer método `updateBuffer(newData)`. Los chunks de terreno se regeneran constantemente — crear/descartar buffers GPU en cada actualización genera stalls de driver y GC. | `performance` | ✅ |
| `DVEBRVoxelMesh.ts` | Implementar un pool de buffers GPU por tamaño de chunk. Pre-asignar N buffers al inicio y reciclarlos en lugar de crear/destruir en cada rebuild. Crítico para mundos con erosión, disolución, o edición frecuente. | `performance` | ✅ |
| `BVHTool.ts` → `BVHRaycast.ts` + `BVHViewer.ts` | Separar `VoxelMeshIntersect` (física pura, sin referencias a `InstancedMesh`) en su propio archivo. `BVHViewer` y la lógica de visualización de debug van a un archivo separado que importa la función de raycast. La función de physics no debe crear objetos de escena. | `arquitectura` | ✅ |
| `BVHTool.ts` → `STACK_SIZE` | Documentar con comentario: `STACK_SIZE = ceil(log2(maxTriangles))` — para sector 16×16×16 con DC, calcular el máximo real. Añadir assert en desarrollo que detecte overflow antes de que `intersectResult.error` lo enmascare silenciosamente. | `documentación` | ✅ |
| `DVEDissolutionPlugin.ts` → `getOrCreateBlueNoiseTexture` | Reemplazar Fisher-Yates sobre `i & 0xff` con void-and-cluster real o importar una textura blue noise pre-generada de 64×64. No urgente para disolución, pero necesario antes de usar la textura para TAA o dithering de transparencia. | `calidad visual` | ✅ |
