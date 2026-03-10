# Repo Operating Model

## Objetivo

Este documento resume como funciona realmente este repo en la practica, no solo como esta organizado en carpetas. La meta es reducir tiempo perdido en iteraciones futuras, evitar repetir caminos muertos de depuracion y dar una base comun para decidir rapidamente en que capa esta un problema.

No reemplaza la documentacion de features concretas. Sirve como mapa operativo del monorepo.

## Resumen Ejecutivo

- Este repo es un monorepo TypeScript con una separacion fuerte entre motor, renderers, demos, testing data y librerias base.
- El flujo real de trabajo no consume `src` directamente desde los demos: normalmente se edita `packages/*/src`, luego se regenera `dist`, y despues los demos/test consumen ese `dist`.
- `packages/vlox` es el motor y la orquestacion multi-hilo.
- `packages/vlox-babylon` es el adaptador/renderizador Babylon y contiene la mayor parte de la logica visual, materiales, texturas GPU y escenas voxel en Babylon.
- `demos/Vlox` es una aplicacion host de validacion. No deberia cargarse con fixes permanentes del renderer salvo que el problema sea realmente del bootstrap del demo.
- El roadmap de materiales ya no esta en fase teorica de import: `material-import` existe, arranca y es hoy un path experimental vivo del renderer PBR.
- Muchos bugs que "parecen del mundo" en realidad viven en capas distintas:
  - datos y voxel catalogo
  - sincronizacion entre workers
  - meshing / entrega de buffers
  - inicializacion del renderer
  - ciclo de vida de materiales Babylon
  - escena / camara / benchmark shell

## Estructura Real Del Repo

### 1. Capa Base: `libs/`

`libs/amodx/*` y `libs/amodx-elms/*` contienen utilidades base del ecosistema:

- threads
- math
- binary
- audio
- schemas
- flow
- controles y utilidades varias

Estas librerias soportan al motor, pero normalmente no son el primer lugar para depurar problemas visuales del renderer.

### 2. Capa Motor: `packages/vlox`

`packages/vlox/src` contiene el nucleo del engine:

- `Contexts/`: runtime distribuido por tipo de worker
- `World/`, `WorldSimulation/`: datos y simulacion del mundo
- `Mesher/`: generacion de mallas voxel
- `Textures/`: registro y compilacion de texturas lógicas
- `Voxels/`: catalogo voxel, LUTs, reglas y modelos
- `Renderer/`: contrato abstracto que implementan los adaptadores visuales
- `Init/StartRenderer.ts`: punto real de arranque del lado render

La idea central es que `vlox` no es Babylon. `vlox` coordina datos, workers, voxels, registros, sync y entrega al renderer una interfaz comun.

### 3. Capa Renderer Babylon: `packages/vlox-babylon`

`packages/vlox-babylon/src` es donde el motor se traduce a Babylon:

- `Init/`: bootstrap de render classic y PBR
- `Matereials/`: materiales Babylon por sustancia y variantes
- `Scene/`: implementaciones de escena voxel y buffer modes
- `Renderer/`: `DVEBabylonRenderer`, culling y managers propios
- `Meshes/`, `Voxels/`: puente entre datos voxel y mallas Babylon
- `Textures/`: arrays e integracion GPU
- `Shaders/`: shader code y plugins del material path

Este paquete es la capa correcta para bugs como:

- materiales negros
- mapas PBR no aplicados
- problemas de invalidacion de materiales
- buffer mode / visibilidad / scene wiring Babylon
- diferencias entre Classic y PBR con el mismo mundo

### 4. Capa Host De Validacion: `demos/Vlox`

`demos/Vlox` es el shell mas importante para validar cambios del motor y renderer.

Su responsabilidad real:

- crear `Engine`, `Scene`, `Camera` y workers del browser
- leer URL params y elegir benchmark / renderer / preset
- inicializar `InitDVEBRClassic` o `InitDVEPBR`
- llamar a `StartRenderer(...)`
- lanzar `start-world`
- montar HUD, benchmark UI y banderas de debug

No es el lugar ideal para fixes permanentes del renderer. Si un workaround en el demo arregla algo visual, normalmente solo demuestra el problema y luego debe bajar al paquete correcto.

### 5. Datos De Prueba Y Catalogo Compartido: `testing/VloxShared`

`testing/VloxShared/dist/Data/*` provee datos usados por demos y tests:

- `VoxelData`
- `TextureData`

En la practica es una pieza clave para benchmarks. Si falta un material, una textura o una capa importada, muchas veces el origen esta aqui o en como esos datos son consumidos por `vlox-babylon`.

### 6. Otros Frentes

- `demos/VloxMinimal`: ejemplo host mas simple
- `testing/Vlox`: harness de pruebas mas orientado a validar integracion
- `games/*`: capas de producto/lib de juego, no el primer lugar para depurar renderer base
- `docs/*`: diseño, roadmaps y planes tecnicos por feature
- `External/*`: material de referencia o apoyo. No debe convertirse en una segunda fuente de verdad para codigo que ya vive en `packages/*/src`.

Si aparece codigo duplicado en `External/*`, la fuente de verdad sigue siendo la implementacion interna del paquete correspondiente salvo que una decision explicita del repo diga lo contrario.

## Modelo De Build Que Realmente Usa El Repo

## Lo Importante

La mayoria del repo funciona con este patron:

1. Editar `src` dentro del paquete correspondiente.
2. Regenerar su `dist` con el script raiz adecuado.
3. Rebuild del demo o harness que consume ese `dist`.
4. Validar en browser o prueba local.

### Por Que Esto Importa

El demo `Vlox` consume `../../packages/*/dist`, no los `src` vivos del paquete.

Eso significa que editar solo `packages/vlox-babylon/src/...` no cambia el comportamiento del demo hasta que se regenere `packages/vlox-babylon/dist`.

### Scripts Reales Clave

Desde la raiz:

- `npm run init:divinevoxel:vlox`
- `npm run init:divinevoxel:vlox-babylon`
- `npm run init:all`

Para rebuild del demo:

- desde `demos/Vlox`: `npx webpack --config webpack.config.dev.cjs`

### Consecuencia Operativa

Si el cambio es visual y esta en Babylon, la secuencia correcta suele ser:

1. editar `packages/vlox-babylon/src/...`
2. ejecutar `npm run init:divinevoxel:vlox-babylon`
3. ejecutar webpack en `demos/Vlox`
4. abrir o recargar la URL exacta del benchmark

## Flujo Real De Runtime

## 1. Entrada Del Demo

`demos/Vlox/src/index.ts`:

- espera `DOMContentLoaded`
- lee params de URL
- si no hay `demo`, monta selector
- si si hay, carga `Demo.ts`

## 2. Bootstrap Del Demo

`demos/Vlox/src/Demo.ts` hace lo siguiente:

1. crea canvas y contenedor
2. crea workers de `World`, `Mesher`, `Generator`
3. crea `Babylon Engine`, `Scene`, `Camera`, luz base
4. lee flags y preset desde URL
5. sincroniza `EngineSettings`
6. elige renderer Classic o PBR
7. expone globals de debug en `window`
8. llama `StartRenderer(...)`
9. monta HUD y benchmark UI
10. corre `start-world`

Ademas publica señales muy utiles de debug:

- `window.__DVE_BOOT_STAGE__`
- `window.__DVE_SCENE__`
- `window.__DVE_BABYLON_RENDERER__`
- `window.__DVE_TERRAIN_BENCHMARK__`

Estas globals son parte del flujo real de investigacion en browser y conviene mantenerlas.

## 3. Arranque Del Motor Render

`packages/vlox/src/Init/StartRenderer.ts` es el centro de arranque del lado render.

Hace, en esencia:

1. crea `DivineVoxelEngineRender`
2. inicializa `Threads` para el contexto render
3. sincroniza `EngineSettings`
4. conecta world worker, meshers y generators
5. espera que existan tareas base como `sync-data`
6. genera el `syncData` inicial desde voxels/materials/substances
7. inicializa tasks del renderer y mesher
8. envia `sync-data` a threads relevantes
9. llama `await DVER.renderer.init(DVER)`

Esto marca una frontera clave:

- Si el bug ocurre antes de `renderer.init`, suele ser un problema de arranque, sync, datos o workers.
- Si ocurre despues y hay geometria pero no imagen correcta, suele ser del renderer.

## 4. Adaptador Babylon

`packages/vlox-babylon/src/Renderer/DVEBabylonRenderer.ts` implementa `DVERenderer`.

Responsabilidades:

- mantener referencia singleton al renderer Babylon
- elegir buffer mode (`single` o `multi`) segun `EngineSettings`
- crear `sectorMeshes`
- inicializar culling
- inicializar la `voxelScene` cuando aplica

No contiene toda la logica visual. Es el coordinador del adaptador Babylon.

## 5. Creacion De Texturas Y Materiales Babylon

`packages/vlox-babylon/src/Init/Default/CreateDefaultRenderer.ts` es el centro comun de Classic y PBR.

Hace varias cosas importantes:

1. compila y registra texturas mediante `TextureManager`
2. crea image arrays y texturas de animacion GPU
3. construye la lista de sustancias por defecto:
   - `dve_glow`
   - `dve_flora`
   - `dve_flora_transparent`
   - `dve_solid`
   - `dve_transparent`
   - `dve_liquid`
4. agrega materiales especiales como `dve_item` y `dve_voxel_particle`
5. registra materiales en `renderer.materials`
6. instala un `onBeforeRenderObservable` para:
   - tick de texturas animadas
   - update de UBO / scene options
   - sync de materiales cuando hace falta
7. ejecuta `afterCreate(...)` del init concreto

Este archivo es uno de los mejores puntos de inspeccion cuando un problema afecta tanto a Classic como a PBR o cuando parece haber un desfase entre datos GPU, texturas y materiales vivos.

## 6. Inicializacion Classic Y PBR

Classic y PBR comparten `CreateDefaultRenderer`, pero difieren en como crean el material y en las fases posteriores de perfilado de escena.

### Classic

Usa su propio material/shader path y suele ser mejor baseline de verificacion de mundo/camara/meshing.

### PBR

`packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts` hace ademas:

- preparar entorno HDR
- crear `DefaultRenderingPipeline`
- crear SSR
- crear luces y sombras
- aplicar perfiles de atmosfera y renderer
- ajustar materiales PBR por preset/benchmark

En problemas de imported materials o beach benchmark, este archivo es uno de los centros mas importantes.

## Donde Vive Cada Tipo De Problema

## Si El Mundo No Existe O No Se Entrega

Mirar primero:

- `packages/vlox/src/Init/StartRenderer.ts`
- `packages/vlox/src/Contexts/*`
- `packages/vlox/src/World/*`
- workers del demo en `demos/Vlox/src/Contexts/*`

Señales tipicas:

- `start-world` no hace nada
- workers no reciben `sync-data`
- no crecen meshes reales
- errores de buffers transferidos o snapshots

## Si Hay Mundo Pero La Imagen Es Incorrecta

Mirar primero:

- `packages/vlox-babylon/src/Init/Default/CreateDefaultRenderer.ts`
- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`
- `packages/vlox-babylon/src/Matereials/*`
- `packages/vlox-babylon/src/Renderer/*`

Señales tipicas:

- benchmark estable pero canvas negro
- materiales sin mapas o sin textura correcta
- diferencias Classic vs PBR con misma escena
- reflejos, fog, atmosphere o SSR rotos

## Si Solo Falla Un Benchmark O Preset

Mirar primero:

- `demos/Vlox/src/TerrainPhase0.ts`
- `demos/Vlox/src/TerrainBenchmarkScenes.ts`
- `demos/Vlox/src/ImportedMaterialBenchmark.ts`
- `EngineSettings.settings.terrain`

Muchas rutas visuales en este repo dependen de presets y flags, no solo del renderer base.

## Estado Actual Del Camino De Materiales

En este momento conviene pensar el roadmap asi:

- `Etapa 0A` y `Etapa 0B` ya quedaron cubiertas de forma experimental para el caso `material-import`.
- La fase activa real es `Etapa 1`: arrays PBR multiples ya conectadas, pero todavia con inestabilidad shader y fallbacks en Babylon.
- Las features de layering mas ambiciosas (`macroVariation`, `wetness`, `surfaceOverlays`, `near detail`) ya existen como piezas del plugin, pero no deben tratarse como etapa cerrada mientras la base multi-array siga fragil.

Eso evita una lectura equivocada del repo: hoy el problema principal ya no es "como meter materiales externos por primera vez", sino "como estabilizar y generalizar el path multi-array que ya esta corriendo".

## Lecciones Duras Ya Ganadas

Estas son conclusiones practicas que conviene no redescubrir.

### 1. `stable: true` No Significa Imagen Correcta

El benchmark puede marcarse estable mientras el canvas sigue negro. `stable` no es una señal suficiente para afirmar que el renderer PBR ya compilo o que la escena ya esta visible.

### 2. Hay Que Separar "Mundo Entregado" De "Material Visible"

En la investigacion del beach benchmark PBR se confirmo que:

- habia mallas activas
- el mundo si existia
- el benchmark llegaba a `stable`
- pero el canvas seguia negro

Eso movio correctamente el foco desde world generation hacia el ciclo de vida de materiales Babylon.

### 3. `markAsDirty(127)` En Materiales Vivos De Babylon Fue La Prueba Clave

Cuando se llamo manualmente `markAsDirty(127)` sobre los `PBRMaterial` vivos en `scene.materials`, la playa aparecio inmediatamente.

Eso demostro que el problema no era puramente de geometria, camara o HUD, sino de invalidacion/recompilacion efectiva del material en runtime.

### 4. No Confiar En `instanceof PBRMaterial` En Este Bundle

En este repo hay suficiente complejidad de bundling como para que la identidad de modulo haga fallar `instanceof` en runtime aunque el material si sea un `PBRMaterial` funcional.

Para scans de runtime de materiales en escena conviene usar deteccion estructural, por ejemplo:

- `material.getClassName?.() === "PBRMaterial"`
- o `material.constructor?.name === "PBRMaterial"`

### 5. Si El Fix Es Del Renderer, No Debe Quedarse En El Demo

Durante la investigacion PBR, un workaround en `demos/Vlox/src/Demo.ts` sirvio para demostrar la causa, pero no era el lugar correcto para dejar la solucion final. La solucion limpia quedo en `InitDVEBRPBR.ts`.

### 6. El Demo Es Un Shell, No La Fuente De Verdad Del Renderer

El demo es excelente para:

- exponer globals
- montar HUD
- parametrizar benchmarks
- reproducir bugs

Pero cuando la raiz es del adaptador Babylon, la solucion estable debe vivir en `packages/vlox-babylon`.

### 7. Display Index No Debe Volver A Bloquear Startup

`CreateDisplayIndex(...)` debe mantenerse fuera del critical path del arranque visible. Sirve como tooling/inspeccion, no como requisito para que el mundo aparezca.

### 8. Verificar Con Medicion, No Solo A Ojo

Para problemas visuales intermitentes, el metodo mas fuerte usado aqui fue:

- leer overlay del benchmark
- inspeccionar `window.__DVE_*`
- muestrear brillo del canvas en browser
- comparar `avg/min/max`

Eso evita confundir "parece roto" con "esta cargando lento" o "el HUD ya aparecio".

### 9. `material-import` Puede Arrancar Y Seguir Inestable

El beach benchmark PBR ya puede llegar a `demo:world-started`, marcar `stable: true` y mostrar HUD/fps correctos, pero aun asi emitir errores de compilacion y fallback shader en Babylon.

Conclusion practica:

- "ya arranca" no equivale a "Etapa 1 cerrada"
- la validacion de este path debe incluir consola shader, no solo canvas visible

### 10. Un Dev Server Viejo Puede Contaminar La Lectura Del Problema

En este repo es facil reutilizar sin querer un webpack dev server con bundle viejo, overlay viejo o puerto ocupado.

Cuando una validacion no cuadra con el codigo actual, conviene confirmar:

- puerto realmente nuevo o proceso limpio
- URL exacta
- bundle recien reconstruido

Abrir una instancia limpia en otro puerto puede ahorrar mas tiempo que seguir depurando sobre un host dudoso.

### 11. `External/*` No Debe Convertirse En Codigo Espejo

La duplicacion de archivos de geometria bajo `External/geometry` no aporto una nueva capa de ownership; solo abrio una segunda fuente potencial de drift.

Regla reutilizable:

- `External/*` puede alojar referencia, input o material de prueba
- el codigo fuente vivo sigue perteneciendo a `packages/*/src`

### 12. Mas Geometria No Cambia La Resolucion Del Mundo

El sistema de modelos voxel ya soporta `box`, `quad`, `triangle` y `custom`, y eso permite aumentar mucho la resolucion visual dentro de una celda voxel.

Pero esa capacidad no cambia por si sola:

- el tamano del grid
- la resolucion logica del mundo
- la granularidad base de simulacion

Esa distincion es importante para no mezclar decisiones de geometria con decisiones de materiales o de resolucion del terreno.

## Workflow Recomendado Para Futuras Investigaciones

## Paso 1. Clasificar El Problema

Preguntas:

- hay mundo o no hay mundo
- hay meshes o no hay meshes
- classic funciona y PBR no
- la escena existe pero el canvas esta negro
- falla solo un preset / benchmark / URL

## Paso 2. Elegir La Capa Correcta

- datos/workers: `packages/vlox`
- renderer/materiales: `packages/vlox-babylon`
- shell/URL/HUD: `demos/Vlox`
- catalogo de prueba: `testing/VloxShared`

## Paso 3. Reproducir En La URL Exacta

No depurar con una escena "parecida" si el problema se reporto en una URL concreta. En este repo muchas rutas cambian por query params.

## Paso 4. Validar Despues De Cada Rebuild Real

Recordatorio:

- editar `src`
- regenerar `dist`
- rebuild del demo
- abrir pagina nueva o recargar hard

## Paso 5. Subir El Fix A La Capa Dueña

Si un workaround en el demo demuestra el problema, usarlo como instrumento de prueba y luego mover la solucion al paquete correcto.

## Archivos Clave Que Conviene Tener En La Cabeza

### Runtime / Arranque

- `packages/vlox/src/Init/StartRenderer.ts`
- `packages/vlox/src/Contexts/Render/DivineVoxelEngineRender.ts`
- `demos/Vlox/src/Demo.ts`

### Babylon Core

- `packages/vlox-babylon/src/Renderer/DVEBabylonRenderer.ts`
- `packages/vlox-babylon/src/Init/Default/CreateDefaultRenderer.ts`
- `packages/vlox-babylon/src/Init/Classic/InitDVEBRClassic.ts`
- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`

### Datos Y Benchmarking

- `testing/VloxShared/dist/Data/VoxelData.js`
- `testing/VloxShared/dist/Data/TextureData.js`
- `demos/Vlox/src/TerrainPhase0.ts`
- `demos/Vlox/src/ImportedMaterialBenchmark.ts`
- `demos/Vlox/src/TerrainBenchmarkScenes.ts`

### Documentacion Ya Util Del Repo

- `docs/material-layering-master-plan.md`
- `docs/terrain-hybrid-rendering-spec.md`
- `memories/repo/build_notes.md`
- `memories/repo/pbr_runtime_findings.md`

## Lo Que Este Documento No Dice

No intenta describir cada subsistema interno de `vlox` ni cada shader. Su funcion es mas simple:

- explicar la topologia real del repo
- dejar claro donde vive cada responsabilidad
- capturar el flujo de build/runtime correcto
- evitar repetir errores metodologicos ya cometidos

## Conclusion Operativa

Si vamos a iterar rapido en este repo, la disciplina clave es esta:

- no mezclar shell del demo con renderer base
- no asumir que `stable` implica imagen visible
- no asumir que una escena visible implica shader path sano
- no depurar PBR como si fuera problema de world generation sin probar primero materiales vivos
- no olvidar que los demos consumen `dist`
- no confiar en un dev server viejo cuando el resultado no coincide con el bundle esperado
- no confiar en una sola senal visual cuando podemos medir runtime, canvas y scene state

Ese enfoque ya ahorro varias iteraciones en la investigacion PBR y deberia volverse la forma normal de trabajar aqui.

## Como Mantener Este Documento

- Actualizar este archivo cuando cambie la topologia real del repo, el flujo de build o la frontera de responsabilidades entre motor, renderer y demo.
- Actualizar la seccion de lecciones solo cuando aparezca una nueva categoria de hallazgo reutilizable, no por cada incidente puntual.
- No usar este archivo como diario de incidentes ni como backlog de tareas.
- Los hallazgos concretos por investigacion deben vivir separados en `memories/repo/*`.
- El estado de ejecucion y roadmap debe seguir viviendo en los documentos de fase dentro de `docs/`.

## Referencia Rapida

Para la secuencia corta de depuracion diaria, ver [DEBUGGING-CHECKLIST.md](./DEBUGGING-CHECKLIST.md).