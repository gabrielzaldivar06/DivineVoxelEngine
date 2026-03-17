# Island Test Plan

## Estado

- Propuesto
- Fecha: 2026-03-16

## Objetivo

Validar el fix de costa de Island de forma ordenada, separando:

- generador del mundo
- mesher `legacy/classic`
- mesher `Surface Nets`
- renderer `classic`
- renderer `pbr`
- capas visuales avanzadas (`dissolution`, `transitionMeshes`, overlays)

La meta es detectar rapido si el problema restante vive en:

1. ocupacion fisica del terreno
2. derivacion costera de `Surface Nets`
3. renderer/materiales
4. capas visuales avanzadas

## Relacion Con La Infraestructura Actual

### Docs relacionadas

- [docs/island-coastline-root-fix-plan.md](./island-coastline-root-fix-plan.md)
- [docs/DEBUGGING-CHECKLIST.md](./DEBUGGING-CHECKLIST.md)
- [docs/terrain-hybrid-rendering-spec.md](./terrain-hybrid-rendering-spec.md)

### Infraestructura e2e existente

- [tests/e2e/terrain-benchmark.spec.ts](../tests/e2e/terrain-benchmark.spec.ts)
- [tests/e2e/helpers.ts](../tests/e2e/helpers.ts)

El benchmark e2e actual ya resuelve:

- boot del demo
- espera de `window.__DVE_BOOT_STAGE__`
- lectura de `window.__DVE_TERRAIN_BENCHMARK__`
- verificacion de canvas/scene
- recoleccion de errores de consola

Este plan usa esa base como siguiente paso natural para automatizar Island.

## Precondiciones

1. Rebuild del stack:
   - `npm run build`

2. Demo disponible en:
   - `http://localhost:9002`

3. Hard reload al cambiar entre variantes importantes.

4. Empezar siempre por variantes con menos efectos visuales antes de pasar a presets mas agresivos.

## Compuerta De Seguridad

Antes de cualquier nuevo experimento visual en PBR:

1. URL 6 debe verse correcta.
2. URL 3 debe verse correcta.
3. URL 2 no debe introducir una topologia peor que URL 3.

Si alguna de esas tres falla, el siguiente cambio va en `Island.ts` o `MeshSectionSurfaceNets.ts`, no en shaders PBR.

## Criterios De Exito

### Exito minimo

- el agua toca la costa en Island
- no hay banda seca persistente entre playa y oceano
- no hay voxeles de tierra claramente flotando en la costa inmediata

### Exito por capa

- `legacy` muestra contacto agua-tierra aunque siga siendo mas cubico
- `Surface Nets` muestra la misma topologia base sin gaps grandes ni costa enterrada
- `pbr` no altera la topologia respecto de `classic`
- capas visuales avanzadas no reintroducen el bug raiz

## URLs Canonicas

### 1. PBR + Surface Nets + preset principal

`http://localhost:9002/?demo=island&terrain-scene=island&terrain-benchmark=definitivo&renderer=pbr&renderer-experimental=1`

Uso:

- validacion principal del camino moderno

### 2. Classic renderer + Surface Nets

`http://localhost:9002/?demo=island&terrain-scene=island&terrain-benchmark=definitivo&renderer=classic`

Uso:

- comparar si la topologia generada por `Surface Nets` esta bien sin depender del look PBR

### 3. Classic renderer + legacy mesh

`http://localhost:9002/?demo=island&terrain-scene=island&terrain-benchmark=definitivo&renderer=classic&terrain-surface-nets=0`

Uso:

- validar que la ocupacion fisica del mundo ya produzca contacto agua-tierra sin ayuda de `Surface Nets`

### 4. PBR renderer + legacy mesh

`http://localhost:9002/?demo=island&terrain-scene=island&terrain-benchmark=definitivo&renderer=pbr&renderer-experimental=1&terrain-surface-nets=0`

Uso:

- verificar que el renderer no cambia la topologia del caso 3

### 5. PBR + Surface Nets, sin extras visuales

`http://localhost:9002/?demo=island&terrain-scene=island&terrain-benchmark=definitivo&renderer=pbr&renderer-experimental=1&terrain-dissolution=0&terrain-transition-meshes=0&terrain-overlays=0`

Uso:

- aislar la forma base del fix sin capas visuales avanzadas

### 6. Classic + legacy, sin extras visuales

`http://localhost:9002/?demo=island&terrain-scene=island&terrain-benchmark=definitivo&renderer=classic&terrain-surface-nets=0&terrain-dissolution=0&terrain-transition-meshes=0&terrain-overlays=0`

Uso:

- baseline minimo de verdad fisica

## Orden Recomendado De Ejecucion

1. URL 6
2. URL 3
3. URL 2
4. URL 5
5. URL 4
6. URL 1

Justificacion:

- primero se valida la verdad fisica mas desnuda
- luego se valida el mesher moderno
- por ultimo se reintroducen renderer y capas visuales

## Checklist Manual Por URL

### Checklist visual minima

1. ¿El agua toca la arena o la tierra costera?
2. ¿Hay gap vacio persistente de varios voxels?
3. ¿Se ve una panza submarina que empuja el agua mar afuera?
4. ¿Hay voxeles o fragmentos de tierra claramente flotando cerca de costa?
5. ¿La costa cambia topologicamente al cambiar solo renderer?

### Checklist de HUD / runtime

1. `window.__DVE_BOOT_STAGE__ === "demo:world-started"`
2. `window.__DVE_TERRAIN_BENCHMARK__` existe
3. `stable === true` cuando termine el warmup
4. `activeMeshes > 0`
5. sin errores fatales en consola

## Matriz De Diagnostico Rapido

### Caso A

- URL 3 falla
- URL 2 falla
- URL 1 falla

Lectura:

- sigue mal la ocupacion fisica / generador

Zona duena:

- [demos/Vlox/src/Contexts/Generator/Types/Island.ts](../demos/Vlox/src/Contexts/Generator/Types/Island.ts)

### Caso B

- URL 3 se ve bien
- URL 2 falla
- URL 1 falla

Lectura:

- problema restante en `Surface Nets`

Zona duena:

- [packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts](../packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts)

### Caso C

- URL 2 se ve bien
- URL 1 falla

Lectura:

- problema visual / renderer / material

Zona duena:

- `packages/vlox-babylon/*`

### Caso D

- URL 5 se ve bien
- URL 1 se ve mal

Lectura:

- una capa visual avanzada reintroduce el artefacto

Zonas dueñas probables:

- `transitionMeshes`
- `dissolution`
- overlays / material plugin

### Caso E

- URL 3 muestra contacto agua-tierra
- URL 3 aun muestra voxeles flotantes cerca de costa

Lectura:

- problema restante en deposicion / conectividad / ruido fisico

Zona duena:

- [demos/Vlox/src/Contexts/Generator/Types/Island.ts](../demos/Vlox/src/Contexts/Generator/Types/Island.ts)

## Plantilla De Reporte Manual

Usar una linea por URL:

`[URL N] contacto: si/no | gap: ninguno/leve/fuerte | masa submarina: si/no | voxeles flotando: si/no | renderer/topologia consistente: si/no`

Ejemplo:

`[URL 3] contacto: si | gap: leve | masa submarina: no | voxeles flotando: no | renderer/topologia consistente: si`

## Plan De Automatizacion

### Etapa 1 - Benchmark funcional Island

Extender [tests/e2e/terrain-benchmark.spec.ts](../tests/e2e/terrain-benchmark.spec.ts) o crear un spec dedicado de Island que:

1. abra las 6 URLs canonicas
2. espere `demo:world-started`
3. espere snapshot estable
4. capture screenshot por variante
5. falle si hay errores fatales de consola

### Etapa 2 - Comparacion de topologia observable

Agregar asserts de snapshot sobre:

- `renderer`
- `preset`
- flags activas/inactivas
- `stable`
- `activeMeshes`

### Etapa 3 - Validacion visual asistida

Guardar screenshots con nombres canonicos:

- `island-pbr-surface-nets.png`
- `island-classic-surface-nets.png`
- `island-classic-legacy.png`
- `island-pbr-legacy.png`
- `island-pbr-surface-nets-baseline.png`
- `island-classic-legacy-baseline.png`

## Riesgos Del Plan De Pruebas

### Riesgo 1

- confundir look visual con topologia real

Mitigacion:

- comparar siempre classic vs pbr con misma geometria

### Riesgo 2

- probar primero presets avanzados y perder la lectura de la causa

Mitigacion:

- empezar por URLs 6 y 3

### Riesgo 3

- asumir que `stable === true` implica que la costa ya se ve bien

Mitigacion:

- combinar HUD + inspeccion visual + consola

## Cierre Del Plan

La Fase 6 del fix de Island se considera cerrada cuando:

- las 6 URLs fueron probadas
- la topologia base queda explicada y consistente entre `legacy` y `Surface Nets`
- cualquier bug restante queda aislado a renderer/material o capa visual avanzada
- existe un path claro para convertir la validacion manual en e2e automatizado