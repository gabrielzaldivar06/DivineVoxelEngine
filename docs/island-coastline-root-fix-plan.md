# Island Coastline Root Fix Plan

## Estado

- Propuesto
- Fecha: 2026-03-16

## Estado Actual

- Fase 1 implementada en `Island.ts`
- Bug corregido: el campo de erosion compartido ahora usa `getPhysicalTerrainHeight(...)` y ya no una superficie distinta a la usada por `generate()` y `decorate()`
- Fase 2 implementada en `Island.ts`
- Fase 3 implementada en `Island.ts`
- Fase 4 implementada en `Island.ts`
- Fase 5 implementada en `MeshSectionSurfaceNets.ts`
- Bug corregido: la busqueda vecina de fluido en Phase 0.5 podia leer indices fuera del rango padded del grid
- Bug corregido: la deposicion ahora acumula soporte real por columna y `decorate()` reconoce superficies depositadas
- Bug corregido: la tapa costera derivada de `Surface Nets` ya no rellena columnas completas hasta `seaLevel`
- Estado corregido: el ultimo experimento de pulido visual PBR fue revertido porque degradaba o apagaba la lectura de escena
- Ajuste geometrico en evaluacion: la banda costera ahora atenúa ruido de alta frecuencia y amplía levemente el beach lift para reducir contacto dentado y microcortes en la orilla
- Ajuste geometrico en evaluacion: `getPhysicalTerrainHeight(...)` ahora ancla la playa fisica cerca de `WATER_LEVEL` en la franja exacta de costa y recorta menos shell fisica para cerrar el gap residual de 1-2 voxels
- Ajuste geometrico en evaluacion: la altura fisica costera ahora aplica continuidad horizontal local para rellenar pits costeros y reducir el borde cuadriculado sin tocar renderer ni mesher
- Estado corregido: el sesgo de cierre costero resulto demasiado agresivo y hacia retroceder el agua visible
- Ajuste geometrico en evaluacion: la costa ahora deja que el agua recupere solo superficies superiores debiles cerca de `seaLevel`, en lugar de seguir anadiendo masa solida de cierre
- Ajuste geometrico en evaluacion: la recuperacion costera ahora usa promedio local de altura fisica para evitar aperturas checkerboard y asimetricas entre columnas vecinas
- Hallazgo corregido: `generate()` seguia pudiendo pintar masa solida por encima de la superficie fisica efectiva; ahora los voxeles sobre `effectiveFloor` ya no se materializan como terreno real
- Cambio de estrategia en evaluacion: la franja costera ahora usa un modo de ocupacion heightfield fisica en `generate()` y `decorate()`, para que `legacy` no materialice como cubos una shell volumetrica pensada para suavizado
- Pendiente siguiente: Fase 6 (validacion cruzada por preset / renderer) y luego ajuste fino solo en generador o mesher

## Protocolo Seguro De Continuacion

1. Congelar PBR como baseline hasta que `classic legacy` y `classic Surface Nets` confirmen la topologia correcta.
2. No volver a usar heuristicas globales en shader de agua basadas solo en `vPositionW.y` contra `dve_seaLevel` para espuma de orilla.
3. Cualquier siguiente mejora visual costera debe depender de una senal local real de contacto costero derivada por geometria o metadata, no de altura global.
4. Cada cambio nuevo debe validarse primero en este orden:
   - URL 6
   - URL 3
   - URL 2
   - URL 5
   - URL 1
5. Si un cambio rompe `renderer=pbr`, se revierte antes de seguir ajustando costa.

## Documento De Validacion

- [docs/island-test-plan.md](./island-test-plan.md)

## Objetivo

Corregir de forma robusta el problema de:

- costa sin contacto visible entre agua y tierra
- anillo de agua costera subyacente o invisible
- voxeles o fragmentos de tierra visualmente flotando en la isla
- divergencia entre `legacy/classic` y `Surface Nets`

La solucion debe respetar la arquitectura del repo:

- la simulacion voxel sigue siendo la fuente de verdad
- la capa visual derivada no debe contaminar la ocupacion logica del mundo
- el fix debe funcionar tanto en `legacy` como en `Surface Nets`

## Resumen Del Problema Real

El problema raiz no esta en el shader de agua ni en el renderer PBR.

Tampoco nace en `Surface Nets` exclusivamente.

La causa principal es que `Island.ts` mezcla en un solo campo logico tres cosas distintas:

1. masa fisica real del terreno
2. shell auxiliar para suavizado / isosurface
3. silueta costera visible

Esa mezcla hace que:

- el agua se pinte demasiado tarde porque ya existe una banda de "terreno" ocupando la costa
- `legacy` renderice esa banda como voxeles solidos cubicos
- `Surface Nets` la convierta en masa submarina / costa enterrada
- ruido y deposicion creen pequenos componentes desconectados o aparentes voxeles flotantes

## Archivos Duenos

### Capa de verdad del mundo

- `demos/Vlox/src/Contexts/Generator/Types/Island.ts`

### Meshing clasico y Surface Nets

- `packages/vlox/src/Mesher/Voxels/Base/MeshSectionBase.ts`
- `packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts`

### Geometria liquida clasica

- `packages/vlox/src/Mesher/Voxels/Models/Nodes/Custom/Liquid/LiquidGeometryNode.ts`

### Validacion de presets / routing

- `demos/Vlox/src/TerrainPhase0.ts`
- `demos/Vlox/src/Demo.ts`

## No Objetivos

- No arreglar el problema principal desde shaders PBR.
- No usar `transitionMeshes`, `dissolution` o splats como workaround del contacto costero.
- No introducir marching cubes global, subvoxels globales o malla continua.
- No depender de ajustes exclusivos del demo para una solucion que pertenece al generador.

## Principio Arquitectonico Del Fix

Separar explicitamente:

1. `physical occupancy`
2. `visual smoothing shell`
3. `water fill`

La ocupacion fisica decide:

- donde existe terreno real
- donde puede existir agua
- donde se apoya la decoracion
- que ven `legacy` y `Surface Nets` como mascara base del mundo

La shell visual auxiliar decide solo:

- como se suaviza la silueta en `Surface Nets`
- como se deriva metadata o soporte visual adicional

La shell visual no debe pintarse como voxel solido real en el mundo.

## Plan De Implementacion

### Fase 1 - Formalizar ocupacion fisica en Island

**Archivo dueno:** `demos/Vlox/src/Contexts/Generator/Types/Island.ts`

#### Cambios

1. Introducir una funcion dedicada, por ejemplo:
   - `getPhysicalTerrainHeight(x, z)` o equivalente
   - o una funcion de clasificacion `isPhysicalSolid(x, y, z)`

2. Hacer que esta capa fisica:
   - represente la masa real del terreno visible y soportante
   - excluya la shell auxiliar usada para suavizado
   - decaiga agresivamente cerca de la costa para permitir contacto agua-tierra

3. Separar la logica que hoy vive implicitamente en:
   - `getTerrainHeight(...)`
   - `getIslandDensity(...)`
   - `bodyFieldToLevel(...)`

#### Regla clave

La banda `bodyField in (-0.5, 0]` no puede seguir pintandose como terreno fisico por defecto.

#### Resultado esperado

- `legacy` deja de ver shell costera como masa cubica real
- el agua gana espacio real para tocar la playa

#### Estado

- Implementada
- Notas:
   - se introdujeron `getPhysicalTerrainHeight(...)` y `getPhysicalOccupancyField(...)`
   - `generate()` y `decorate()` ya consumen esa capa fisica
   - se corrigio una inconsistencia donde la erosion seguia usando `getTerrainHeight(...)`

### Fase 2 - Redefinir lower bulge como masa profunda, no como costa fisica

**Archivo dueno:** `demos/Vlox/src/Contexts/Generator/Types/Island.ts`

#### Cambios

1. Mantener `lowerBulge` solo para:
   - interior profundo
   - volumen inferior estable de la isla

2. Reducir su influencia fuertemente en la banda costera:
   - alrededor de `WATER_LEVEL`
   - y cerca de `shoreDistance` pequeno

3. Evitar que el radio submarino profundo sea mayor que la silueta fisica visible justo en la costa.

#### Resultado esperado

- desaparece la panza submarina que desplaza el agua hacia afuera
- mejora el contacto real agua-tierra sin trucos de mesher

#### Estado

- Implementada
- Notas:
   - `lowerBulge` ahora pierde fuerza en la banda costera
   - la masa profunda se recupera progresivamente solo a mayor profundidad bajo `WATER_LEVEL`

### Fase 3 - Hacer que el agua use la ocupacion fisica y no la shell visual

**Archivo dueno:** `demos/Vlox/src/Contexts/Generator/Types/Island.ts`

#### Cambios

1. Reescribir la decision de pintado de agua para usar la mascara fisica.

2. Regla objetivo:
   - si `y <= WATER_LEVEL` y no hay terreno fisico ocupando ese voxel, debe poder pintarse agua

3. La shell de suavizado no debe bloquear agua.

#### Resultado esperado

- la costa aparece tambien en `legacy`
- el anillo costero deja de quedar enterrado

#### Estado

- Implementada
- Notas:
   - `generate()` ahora usa helpers explicitos de solido fisico y `water fill`
   - la decision de agua ya no queda escondida como `else` implicito del campo mixto
   - el agua se pinta contra la ocupacion fisica efectiva tras erosion

### Fase 4 - Rehacer decoracion y erosion contra superficie fisica unificada

**Archivo dueno:** `demos/Vlox/src/Contexts/Generator/Types/Island.ts`

#### Cambios

1. Hacer que `decorate()` use la misma superficie fisica que `generate()`.

2. Limitar ruido y deposicion para que no creen pequenos componentes desconectados:
   - revisar deposicion sobre columnas sin soporte inferior suficiente
   - revisar ruido costero cerca del umbral de ocupacion

3. Si hace falta, introducir una regla de conectividad minima o soporte vertical local para deposicion costera.

#### Resultado esperado

- se reducen voxeles flotantes y pequenos islotes de tierra espuria

#### Estado

- Implementada
- Notas:
   - `decorate()` ahora usa la misma altura fisica erosionada/depositada que `generate()`
   - la deposicion exige soporte fisico inferior antes de pintar sedimento elevado
   - el campo fisico atenúa ruido costero superficial para reducir componentes desconectados cerca del umbral

### Fase 5 - Reintroducir suavizado como capa derivada para Surface Nets

**Archivos duenos:**

- `packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts`
- opcionalmente metadata derivada por chunk en infraestructura futura

#### Cambios

1. Hacer que `Surface Nets` lea la ocupacion fisica como verdad base.

2. Si necesita shell auxiliar para cruces del isosurface:
   - derivarla en el mesher
   - o derivarla en una capa no persistente
   - nunca volver a pintarla como voxel solido del mundo

3. Mantener `legacy` y `Surface Nets` sincronizados en mascara fisica, aunque difieran en interpretacion visual.

#### Resultado esperado

- `Surface Nets` recupera suavidad sin volver a esconder agua costera

#### Estado

- Implementada
- Notas:
   - Phase 0.5 ahora deriva una tapa costera acotada desde la ocupacion fisica y fluido real cercano
   - se elimino la inyeccion amplia por columna completa; la ayuda visual queda limitada a la franja superior de costa
   - se agrego control de bounds para el grid padded y se corrigio una lectura fuera de rango en la vecindad de fluido

### Fase 6 - Validacion cruzada por preset y ruta de renderer

**Archivos de soporte:**

- `demos/Vlox/src/TerrainPhase0.ts`
- `demos/Vlox/src/Demo.ts`

#### Casos obligatorios

1. `legacy/classic` + Island
2. `Surface Nets` + Island
3. PBR + Island
4. Classic renderer + Island
5. presets con `dissolution` y `transitionMeshes` apagados
6. presets con capas visuales encendidas solo despues del fix base

## Invariantes Del Sistema

Estas condiciones deben cumplirse despues del fix.

### Invariante 1 - Contacto costero basico

Para columnas costeras:

- si `y <= WATER_LEVEL`
- y no existe terreno fisico en ese voxel
- entonces puede existir agua ahi

### Invariante 2 - Mascara fisica unica

`legacy` y `Surface Nets` deben compartir la misma ocupacion fisica base del mundo.

### Invariante 3 - Shell visual no persistente

Ninguna banda auxiliar de suavizado puede pintarse como voxel solido fisico del mundo.

### Invariante 4 - Decoracion unificada

`decorate()` no puede usar una superficie distinta a la que usa `generate()` como terreno fisico.

### Invariante 5 - Sin micro-islas espurias

No deben aparecer pequenos grupos de voxeles solidos desconectados cerca de la costa salvo que respondan a una forma fisica intencional y conectada.

## Matriz De Riesgos

### Riesgo A - Legacy pierde grosor visible en la costa

**Causa:** quitar shell sin redefinir bien la masa fisica real.

**Mitigacion:** introducir primero una funcion fisica explicita, no solo recortar umbrales.

### Riesgo B - Surface Nets pierde cruces y vuelve a mostrar agujeros

**Causa:** quitar shell del mundo sin reintroducir derivacion visual local.

**Mitigacion:** mover shell a `MeshSectionSurfaceNets.ts` solo despues de estabilizar la mascara fisica.

### Riesgo C - Decoracion queda hundida o flotando

**Causa:** `decorate()` sigue usando una nocion vieja de superficie.

**Mitigacion:** actualizar `decorate()` en la misma iteracion que `generate()`.

### Riesgo D - Erosion y deposicion vuelven a producir artefactos

**Causa:** operar sobre superficie ambigua o con thresholds inconsistentes.

**Mitigacion:** validar erosion/deposicion contra superficie fisica y soporte local.

## Estrategia De Testing

### Verificacion visual minima

1. costa visible en Island sin gap vacio persistente
2. contacto agua-tierra visible en legacy
3. contacto agua-tierra visible en Surface Nets
4. sin masa submarina sobredimensionada en la orilla inmediata
5. sin voxeles de tierra flotando cerca de playa

### Verificacion estructural recomendada

1. muestreo radial de columnas desde interior hacia mar
2. comparacion de mascara fisica entre `legacy` y `Surface Nets`
3. conteo de componentes conectadas pequenas cerca de costa
4. validacion con presets visuales apagados primero

### Orden seguro de validacion

1. `legacy/classic`, sin dissolution ni transition meshes
2. `Surface Nets`, sin dissolution ni transition meshes
3. PBR visual baseline
4. presets avanzados (`definitivo`, etc.)

## Orden De Ejecucion Recomendado

1. Formalizar ocupacion fisica en `Island.ts`
2. Separar lower bulge profundo de costa fisica
3. Rehacer water fill contra mascara fisica
4. Rehacer decoracion / erosion superficial contra la misma superficie
5. Reintroducir shell auxiliar solo en `Surface Nets` como capa derivada
6. Validar legacy
7. Validar Surface Nets
8. Rehabilitar capas visuales avanzadas como verificacion final

## Criterio De Aceptacion Final

El fix se considera correcto cuando:

- la costa existe y toca el agua en Island tanto en `legacy` como en `Surface Nets`
- no dependemos de hacks de shader o de renderer para que aparezca la costa
- los voxeles flotantes costeros desaparecen o quedan reducidos a casos justificables por erosion conectada
- la arquitectura vuelve a respetar que la simulacion voxel es la fuente de verdad y la capa visual es derivada