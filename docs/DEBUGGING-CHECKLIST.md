# Debugging Checklist

Checklist corto para no repetir rutas de depuracion equivocadas en DivineVoxelEngine.

## Pre-Debug

### 1. Confirmar que `dist` fue regenerado

Si el cambio fue en `packages/*` o `libs/*`, hay que regenerar el `dist` correcto antes de validar.

**Comando canónico único (desde vlox-babylon/src):**

```powershell
cd packages/vlox-babylon/src; npx tsc -b
```

`tsc -b` usa TypeScript Project References — detecta automáticamente si `vlox` necesita recompilarse primero y lo hace antes de compilar `vlox-babylon`. Un solo comando siempre deja los dos dists al día.

**Por qué funciona:**
- `packages/vlox-babylon/src/tsconfig.json` tiene `references` apuntando a `packages/vlox/src`
- `packages/vlox-babylon` solo necesita `tsc -b` (no `tsc` a secas)
- `composite: true` en vlox habilita el tracking de timestamps

**⚠️ CRÍTICO — El demo lee de dist, no de src:**
```
demos/Vlox/webpack.config.dev.cjs líneas 6-9:
  vloxDistPath     = packages/vlox/dist
  vloxBabylonDistPath = packages/vlox-babylon/dist
```
Si se corre webpack sin haber corrido `tsc -b` primero, el webpack usa el dist anterior (código viejo). Los cambios en `packages/*/src` se ignoran silenciosamente. Los shaders pueden compilar con código roto → meshes invisibles sin error aparente de webpack.

**Señal de que la config está rota:** si alguien reemplaza `tsc -b` por `tsc` en vlox-babylon, vuelve al problema anterior — vlox-babylon leerá tipos del junction en `node_modules/@divinevoxel/vlox` que apunta a `packages/vlox/dist`.

Recordatorio: el demo consume `dist`, no los `src` vivos del paquete.

### 2. Rebuild del demo y hard reload

Desde `demos/Vlox`:

- `npx webpack --config webpack.config.dev.cjs`

Luego abrir la URL exacta del problema y hacer hard reload.

## Clasificacion Del Problema

### 3. Separar "mundo existe" de "material es visible"

- Si hay meshes pero el canvas esta negro, no asumir fallo de world generation.
- Si no hay meshes o no crecen, mirar primero workers/sync/world.
- `stable: true` en el benchmark no implica que la escena ya sea visible.

### 4. Comparar Classic contra PBR

- Si Classic funciona y PBR no, el problema esta en el path PBR, materiales o pipeline visual.
- Si ambos fallan, mirar primero world delivery, datos o setup comun.

## Elegir La Capa Correcta

### 5. Si sospechas world / worker / sync

Mirar primero:

- `packages/vlox/src/Init/StartRenderer.ts`
- `packages/vlox/src/Contexts/*`
- `demos/Vlox/src/Contexts/*`
- `packages/vlox/src/World/*`

Si `surfaceNets=true` pero el terreno visible sigue saliendo cubico, revisar esta bifurcacion antes de culpar a `EngineSettings`:

- `packages/vlox/src/WorldSimulation/Internal/WorldSimulationTasks.ts`
- `packages/vlox/src/Mesher/Voxels/MeshSection.ts`
- `packages/vlox/src/Mesher/Voxels/MeshSectionSnapShot.ts`

Punto critico:

- con `useSharedMemory=false`, el build visible entra por `BuildSectionSnapShot`
- si `MeshSectionSnapShot` llama directo al mesher base, Surface Nets queda bypassed aunque la flag este activa
- en ese caso la escena se ve cubica aunque el main thread muestre `surfaceNets=true`

### 6. Si sospechas renderer / materiales

Mirar primero:

- `packages/vlox-babylon/src/Init/Default/CreateDefaultRenderer.ts`
- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`
- `packages/vlox-babylon/src/Matereials/*`
- `packages/vlox-babylon/src/Renderer/*`

## Verificacion En Runtime

### 7. Usar las globals del demo

Inspeccionar en browser cuando haga falta:

- `window.__DVE_BOOT_STAGE__`
- `window.__DVE_SCENE__`
- `window.__DVE_BABYLON_RENDERER__`
- `window.__DVE_TERRAIN_BENCHMARK__`

### 8. No confiar en `instanceof` para materiales Babylon

En runtime, para detectar PBR materiales vivos, preferir:

- `material.getClassName?.() === "PBRMaterial"`
- `material.constructor?.name === "PBRMaterial"`

No confiar en `instanceof PBRMaterial` si hay posibilidad de identidad distinta de modulo en el bundle.

### 9. Si PBR esta negro pero la escena existe, probar invalidacion controlada

Si al invalidar los `PBRMaterial` vivos aparece la imagen, el problema esta en el ciclo de vida del material, no en world generation.

Senal fuerte de esta investigacion:

- `markAsDirty(127)` sobre materiales vivos de `scene.materials` puede desbloquear recompilacion visible en PBR.

## Benchmarks Y Presets

### 10. Si falla solo una URL o benchmark

Mirar:

- `demos/Vlox/src/TerrainPhase0.ts`
- `demos/Vlox/src/TerrainBenchmarkScenes.ts`
- `demos/Vlox/src/ImportedMaterialBenchmark.ts`
- `EngineSettings.settings.terrain`

Muchos cambios de comportamiento dependen de query params y presets.

### 11. Si faltan materiales importados

Recordar que los arrays espejados deben mantenerse sincronizados:

- `dve_voxel`
- `dve_voxel_normal`
- `dve_voxel_material`

Si aparece un texture id nuevo en voxel data, debe existir tambien en todas las arrays relevantes.

## Cierre Correcto Del Fix

### 12. Subir la solucion a la capa dueña

- Si el problema es del renderer, el fix debe terminar en `packages/vlox-babylon`, no en `demos/Vlox`.
- Si el workaround en el demo solo prueba la causa, luego hay que moverlo al paquete correcto.

## Archivos Clave

- `packages/vlox/src/Init/StartRenderer.ts`
- `packages/vlox/src/Contexts/Render/DivineVoxelEngineRender.ts`
- `packages/vlox-babylon/src/Renderer/DVEBabylonRenderer.ts`
- `packages/vlox-babylon/src/Init/Default/CreateDefaultRenderer.ts`
- `packages/vlox-babylon/src/Init/Classic/InitDVEBRClassic.ts`
- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`
- `demos/Vlox/src/Demo.ts`
- `testing/VloxShared/dist/Data/VoxelData.js`
- `testing/VloxShared/dist/Data/TextureData.js`

## Navegacion Relacionada

- Modelo operativo completo: [repo-operating-model.md](./repo-operating-model.md)
- Roadmap de materiales: [material-layering-master-plan.md](./material-layering-master-plan.md)