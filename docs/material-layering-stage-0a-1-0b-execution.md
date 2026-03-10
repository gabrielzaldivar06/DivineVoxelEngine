# Material Layering Stage 0A 1 0B Execution Notes

## Objetivo

Consolidar la salida de los subagentes lanzados en paralelo para `Etapa 0A`, `Etapa 1` y `Etapa 0B` y convertirla en una guia operativa inmediata.

## Resumen Ejecutivo

La conclusion combinada de los tres subagentes es que el camino agresivo es viable.

- `Etapa 0A` puede cerrarse rapido con un subset pequeno de materiales locales importados desde `External`.
- `Etapa 1` no requiere reescribir el renderer; el soporte multi-array cabe dentro del path PBR actual con cambios aditivos.
- `Etapa 0B` puede resolverse con un manifest temporal pequeno en TypeScript para matar wiring disperso sin construir aun el importador formal.

## Etapa 0A

### Subset Inicial Recomendado

Materiales candidatos para la primera importacion local:

1. `dirt`
2. `sand`
3. `stone`
4. `grass-top`
5. `grass-side`

### Mapping Inicial Esperado

- `dve_dirt` -> dirt
- `dve_sand` -> sand
- `dve_stone` o equivalente de prueba -> stone
- `dve_dream_grass` o equivalente de top face -> grass-top
- variante lateral de grassy stone o grass block -> grass-side

### Archivos Externos Esperados

Directorio base esperado:

- `External/Optimum Realism R3.5.1 128x [Kappa, BSL,etc] WIP/assets/minecraft/textures/block/`

Triples esperados por material:

- `dirt.png`, `dirt_n.png`, `dirt_s.png`
- `sand.png`, `sand_n.png`, `sand_s.png`
- `stone.png`, `stone_n.png`, `stone_s.png`
- `grass_block_top.png`, `grass_block_top_n.png`, `grass_block_top_s.png`
- `grass_block_side.png`, `grass_block_side_n.png`, `grass_block_side_s.png`

### Riesgos Detectados

- el canal de `_s.png` puede no coincidir exactamente con el unpacking actual del motor
- normals tangent-space pueden requerir ajuste de convencion
- grass top y grass side no son el mismo recurso, asi que el primer slice debe respetar split por cara
- `dve_sand` hoy parece usar textura de dirt en datos de prueba, asi que necesitara correccion explicita

### Toques Minimos Estimados

- `testing/VloxShared/src/Data/TextureData.ts`
- `testing/VloxShared/src/Data/VoxelData.ts`
- `demos/Vlox/src/TerrainPhase0.ts`
- posible alta de un voxel de stone simple de prueba si hace falta

## Etapa 1

### Conclusión Central

El path PBR actual ya tiene casi toda la infraestructura necesaria. El trabajo principal es ampliar el binding desde una sola texture array a tres arrays sincronizadas.

### Arrays Objetivo

- `dve_voxel_albedo` o mantener `dve_voxel` como albedo
- `dve_voxel_normal`
- `dve_voxel_material`

### Archivos Que Deben Cambiar

- `packages/vlox-babylon/src/Matereials/PBR/DVEBRPBRMaterial.ts`
- `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`
- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`

### Archivos Que Ya Parecen Servir

- `packages/vlox-babylon/src/Textures/ImageArrayTexture.ts`
- `packages/vlox-babylon/src/Init/Default/CreateDefaultRenderer.ts`

### Flujo Actual Detectado

1. `TextureData[]` registra tipos
2. `TextureManager` compila texturas
3. `ImageArrayTexture` crea `TEXTURE_2D_ARRAY`
4. `DVEBRPBRMaterial` enlaza la textura al material
5. `DVEPBRMaterialPlugin` declara uniforms y samplea en shader

### Implementacion Minima Recomendada

1. registrar dos tipos extra para normal y material
2. hacer que `DVEBRPBRMaterial` cargue las tres arrays si existen
3. ampliar `getSamplers()` y el codigo shader del plugin
4. samplear normal map y material map condicionalmente
5. degradar con fallback limpio si faltan arrays

### Bloqueador Critico

La sincronizacion de indices entre arrays.

La misma capa numerica debe apuntar al mismo material en albedo, normal y material map.

## Etapa 0B

### Conclusión Central

No hace falta un importador formal todavia. Basta un manifest temporal pequeno para centralizar referencias externas e internas.

### Ubicacion Recomendada

- `packages/vlox-babylon/src/Data/ImportedMaterialManifest.ts`

### Formato Recomendado

TypeScript object exportado, no JSON todavia.

Razones:

- subset pequeno
- tipado rapido
- cero parse runtime extra
- facil de borrar o sustituir despues

### Campos Minimos Sugeridos

- version o formato
- source
- sourceRoot
- lista de materiales
- mapping `externalName -> albedoId normalId materialId`
- mapping `material family -> voxel targets`

### Archivos Minimos Estimados

- `packages/vlox-babylon/src/Data/ImportedMaterialManifest.ts`
- `testing/VloxShared/src/Data/TextureData.ts`
- `testing/VloxShared/src/Data/VoxelData.ts`
- loader minimo o wiring puntual en `packages/vlox-babylon/src/Init/`
- preset en `demos/Vlox/src/TerrainPhase0.ts` o `Demo.ts`

## Orden De Ejecucion Real

La salida consolidada recomienda este orden real:

1. definir subset de 5 materiales
2. crear manifest temporal pequeno
3. registrar arrays extra de normal y material
4. ampliar binding del path PBR
5. activar preset `material-import`
6. validar baseline vs import

## Decisiones Operativas

### Decision 1

Se acepta wiring temporal pequeno si queda concentrado en el manifest temporal y no disperso por el repo.

### Decision 2

La prioridad tecnica inmediata no es CTM ni overlays complejos; es cerrar `albedo + normal + material`.

### Decision 3

El primer demo debe buscar validacion visual rapida sobre:

- dirt
- sand
- stone
- grass top
- grass side

### Decision 4

Si el unpacking del mapa `_s` no coincide con lo esperado, se adapta el decoder del shader antes de ampliar el subset.

## Siguiente Slice Recomendado

Primer slice de implementacion:

1. `ImportedMaterialManifest.ts`
2. preset `material-import`
3. carga de arrays extra para normal y material
4. subset local de 5 materiales
5. comparativa visual contra baseline

## Criterio De Exito

El slice queda aprobado cuando el demo renderiza el subset con diferencia visual evidente y sin romper el path PBR existente cuando el preset esta apagado.