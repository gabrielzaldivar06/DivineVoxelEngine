# Material Layering Master Plan

## Objetivo

Construir un pipeline propio de materiales PBR por capas para DivineVoxelEngine que replique lo mas valioso de Optimum Realism y Universalis dentro del motor actual, sin cambiar el grid voxel base y con entregables pequenos, reversibles y revisables en cada iteracion.

## Leyenda De Estado

- `[cumplido]`: entregable ya integrado y validado en runtime o en tooling real.
- `[en progreso]`: existe implementacion parcial o slice activo, pero todavia no cumple el criterio de cierre completo.
- `[falta]`: todavia no existe como path formal, preset formal o herramienta repetible.

## Resumen Ejecutivo

- Fase activa real: `Etapa 1` y la base de `Etapa 2` ya quedaron cerradas; ahora el frente principal pasa a `Etapa 3` como cierre visual de `Hito C`, con `Etapa 5` y `Etapa 6` activos en paralelo sobre una base PBR mas limpia.
- Base visible ya integrada: `material-import`, `optimum-inspired` y `universalis-inspired` existen como presets/bancos reales de validacion.
- Banco multi-array actual: `material-import` ya valida `albedo + normal + material` con manifest temporal, catalogo ligero y verificacion de arrays antes del runtime.
- Validacion reciente: `material-import` y `universalis-inspired` ya alcanzaron `Warmup: ready` y `Stable: yes` tras reconstruir `dist`, sin `bootError` ni errores activos de consola al final de la corrida.
- Cuello de botella real: cerrar `Hito C` con `better grass`, blending lateral y deposicion anatomica sobre la base de layering fuerte ya integrada, y empujar `Etapa 5` sin volver a acoplar agua/atmosfera al benchmark de terreno.

## Principios

- No depender de OptiFine o Iris en runtime.
- No copiar codigo o assets restringidos al producto distribuible.
- Replicar conceptos, procesos visuales y estructura de materiales con implementacion propia.
- Mantener rollback inmediato por flag o preset de demo.
- Evitar archivos monoliticos; dividir por dominio: ingest, catalogo, arrays GPU, shader features, reglas de blending, presets.
- Priorizar primero lo que cambia mas la imagen con el menor riesgo tecnico.

## Modo Agresivo

### Decision De Ejecucion

Este roadmap se ejecuta en modo agresivo.

Eso significa:

- no esperar a tener el importador formal para empezar a renderizar materiales reales
- priorizar demo visible sobre automatizacion perfecta
- aceptar debt temporal controlada en tooling si acelera validacion visual
- correr trabajo en paralelo cuando no rompa el path principal
- mover la replica visual de Optimum y Universalis al frente del roadmap

### Regla De Prioridad

Cuando haya conflicto entre orden arquitectonico limpio y impacto visual rapido, se prioriza:

1. demo funcionando
2. materiales visibles en GPU
3. presets comparables
4. modularizacion suficiente
5. automatizacion total

### Lo Que Se Permite En Este Modo

- importar subsets locales desde `External` para pruebas directas
- crear manifests temporales y mappings manuales pequenos
- dejar scripts de apoyo locales antes del importador final
- introducir flags y presets experimentales antes del cierre arquitectonico

### Lo Que No Se Permite Ni En Este Modo

- meter dependencias runtime a formatos OptiFine o Iris
- dejar assets restringidos en el camino final distribuible sin reemplazo
- resolver todo en un solo archivo shader o script gigante

## Norte Visual

### De Optimum Realism

- Materiales fuertes con `albedo + normal + specular/material`.
- Better grass y overlays laterales.
- CTM y edge blending para romper cortes duros.
- Sensacion de microdetalle y riqueza superficial sin cambiar geometria.

### De Universalis

- Agua, niebla y atmosfera mas filmicas.
- Respuesta material mas convincente bajo luz, roughness y reflexion.
- Organizacion mental de shading por capas y etapas.
- Uso de mapas PBR como base, no como simple postproceso de color.

### De Arc

- Modularidad de features.
- Enfoque practico de rendimiento/calidad.
- Referencia mas segura si hace falta adaptar ideas de implementacion.

### De Noble

- Taxonomia de presets y menus de calidad.
- Separacion por dominios: terrain, water, atmosphere, camera, post.

## Restricciones De Uso

- Optimum Realism y Make it Grassy se usan como referencia visual local y fuente de prueba local, no como base de assets redistribuibles.
- Universalis se usa como referencia tecnica y visual, no como fuente para copiar bloques shader.
- Noble se usa como referencia de organizacion y perfiles, no como fuente directa de codigo.
- Arc es la referencia mas limpia para adaptacion de ideas, sujeto a mantener atribucion y revisar alcance exacto de lo reutilizado.

## Estado Actual Del Motor

- Ya existe un plugin PBR con features de `macroVariation`, `materialTriplanar`, `materialWetness`, `surfaceOverlays`, `microVariation` y `nearCameraHighDetail`.
- El path `material-import` ya genera assets de `albedo + normal + material` desde un manifest temporal y los entrega como arrays separados al renderer Babylon.
- `DVEBRPBRMaterial` ya hace binding de `dve_voxel_normal` y `dve_voxel_material`, y `DVEPBRMaterialPlugin` ya los samplea en el path experimental.
- El tuning base de familias ya esta extraido a una capa reutilizable de perfiles PBR por familia.
- Ya existen un validador de arrays importadas y un catalogo ligero de familias dentro del demo para no depender de wiring disperso.
- Ya existe un sistema de presets de benchmark para activar slices experimentales desde demo.
- `optimum-inspired` y `universalis-inspired` ya existen como presets comparables dentro del flujo actual.
- La arquitectura actual permite crecer por flags sin reescribir el mesher ni la simulacion.
- El benchmark `material-import` del beach scene ya arranca de forma reproducible, mantiene el mundo visible y hoy funciona como banco real de validacion para terreno PBR multi-array.
- El demo ya enruta `material-import` a texturas upscaled por defecto, activa `sharpTextureSampling` cuando corresponde y vuelve a montar el skybox PBR para no degradar la lectura del material.
- El generador de playa sigue creando agua real en runtime, pero los liquidos no forman parte del path importado de `normal + material`; hoy siguen un path separado y todavia no existe un preset dedicado de agua/atmosfera.
- El fix de startup del beach benchmark PBR ya vive en `packages/vlox-babylon`, no en el demo.
- El root build ya no es ambiguo: `npm run build` desde la raiz recompila `packages/vlox/src` y `packages/vlox-babylon/src` de forma explicita y segura.
- La fundacion PBR multi-array ya quedo cerrada: el path Babylon ya activa `normal + material` por capacidad real del material, el plugin tolera su propia fase de construccion y el benchmark valida runtime estable sobre `dist` reconstruido.

## Alineacion Actual

### Fase Real En La Que Estamos

La fase activa real ya no es `Etapa 0A`. El repo esta en esta situacion:

- `Etapa 0A`: `[cumplido]`. Ya existe una escena reproducible donde el subset local entra al motor y cambia visiblemente el resultado contra baseline.
- `Etapa 0B`: `[cumplido]` en version temporal. Ya hay manifest y wiring suficiente para no depender solo de paths sueltos, aunque todavia no es un importador formal ni una ruta general.
- `Etapa 1`: `[cumplido]`. Las arrays multiples ya quedaron cerradas como base: el renderer usa activacion por capacidad real del material, el benchmark vuelve a arrancar limpio y la ultima validacion termino estable sin boot error.
- `Etapa 2`: `[cumplido]`. El layering fuerte ya existe como base reusable en PBR, `optimum-inspired` ya valida runtime y la metadata de superficie ya participa en el shading sin requerir cambios extra de pipeline.
- `Etapa 5`: `[en progreso]`. `universalis-inspired` ya existe y valida runtime, pero agua y atmosfera todavia no estan cerradas como dominio premium independiente.
- `Etapa 6`: `[en progreso]`. Ya existe manifest temporal, catalogo ligero y validador, pero falta el importador local repetible de cierre.
- `Etapa 3`, `Etapa 7`: siguen en `[falta]` como fases formales de cierre, y `Etapa 3` pasa a ser el siguiente slice de implementacion.

### Lectura Operativa

La conclusion correcta hoy es:

- `material-import` ya dejo de ser una hipotesis de roadmap y paso a ser un path experimental vivo.
- El siguiente cuello de botella ya no es estabilizar arrays multiples ni seguir empujando plomeria de layering, sino cerrar visualmente `Hito C` con `better grass`, blending lateral y deposicion mas anatomica.
- El agua visible ya no debe usarse como criterio de cierre de `material-import`; esa ruta valida terreno importado, mientras que agua y atmosfera pertenecen a `Etapa 5`.
- El roadmap debe tratar `Etapa 1` como fundacion ya cerrada y mover el foco principal a `Etapa 2` y `Etapa 5`.

## Estado De Hitos Alcanzados

- `Hito 0`: `[cumplido]`. Ya existe demo temprana reproducible con subset local importado y comparativa frente a baseline.
- `Hito A`: `[cumplido]`. `material-import` ya muestra materiales reales conectados sobre el benchmark de playa.
- `Hito B`: `[cumplido]`. Las arrays multiples, el validador y los mapas `normal + material` ya quedaron integrados sobre un path limpio por defecto y con validacion runtime estable.
- `Hito C`: `[en progreso]`. El preset `optimum-inspired` ya existe, ya paso validacion runtime estable y el path PBR ya incorpora mascaras espaciales basicas de distancia/centro para overlays y microdetail, pero falta consolidar better grass, cavity-aware overlays y layering como cierre visual formal.
- `Hito D`: `[en progreso]`. Ya existen escenas y trabajo de metadata/surface context en paralelo, pero no es el frente principal de cierre.
- `Hito E`: `[en progreso]`. El preset `universalis-inspired` ya existe y valida runtime, pero su dominio agua/atmosfera todavia necesita cierre visual y tecnico propio.
- `Hito F`: `[en progreso]`. El manifest temporal, el validador y el catalogo ligero ya sirven para iterar, pero aun no existe el importador local repetible de cierre.

## Arquitectura Objetivo

### Ruta Roja

La ruta roja es el camino minimo para obtener rapido un terreno que ya se vea claramente inspirado en Optimum Realism y luego empujar agua y atmosfera hacia Universalis.

### Ruta Roja Paso 1

Estado: `[cumplido]`

- subset local inicial de 5 materiales ya integrado de forma experimental
- arrays `albedo + normal + material` ya conectadas en el path PBR experimental
- preset `material-import` ya activo como banco de validacion

Estado actual: cumplido. El path ya quedo desacoplado del gating por nombre de benchmark, volvió a arrancar sin boot error y cerró estable en runtime sobre `material-import`.

### Ruta Roja Paso 2

Estado: `[en progreso]`

- layering fuerte sobre roca, tierra, arena y grass
- overlays propios minimos de grass, sand y moss
- preset `optimum-inspired`

Estado actual: parcialmente adelantado por features ya existentes del plugin PBR, pero todavia no esta consolidado como preset visual de cierre.

### Ruta Roja Paso 3

Estado: `[en progreso]`

- agua, fog y atmosfera mejoradas
- preset `universalis-inspired`

Estado actual: ya existe como preset activo y validado, pero la etapa sigue abierta hasta separar mejor agua y atmosfera como dominio premium propio con criterio de cierre independiente de `material-import`.

### Ruta Roja Paso 4

Estado: `[falta]`

- reemplazo progresivo de dependencias de prueba por recursos y reglas propias

### 1. Ingesta De Assets

Responsabilidad:
Traducir fuentes externas locales a un formato interno propio del motor.

Modulos esperados:

- escaneo de directorios externos
- deteccion de `base`, `_n`, `_s`, `.mcmeta`
- validacion de resolucion, consistencia y naming
- generacion de un manifest interno

### 2. Catalogo De Materiales

Responsabilidad:
Mapear voxel families a material families y reglas de shading.

Modulos esperados:

- catalogo de familias: dirt, sand, stone, grass, wood, leaves, water, exotic
- mapping voxel -> family
- mapping family -> layers base y overlays habilitados

### 3. Arrays GPU PBR

Responsabilidad:
Subir capas sincronizadas de texturas al renderer.

Arrays esperadas:

- `dve_voxel_albedo`
- `dve_voxel_normal`
- `dve_voxel_material`

Formato inicial sugerido para `dve_voxel_material`:

- `R`: roughness o smoothness normalizado
- `G`: reflectance/specular
- `B`: metalness o mascara reservada
- `A`: height o overlay weight reservado

### 4. Shader Features

Responsabilidad:
Combinar mapas PBR base con enriquecimiento procedural y blending dirigido por metadata.

Features esperadas:

- sampleo base de albedo, normal y material
- macro variation
- micro detail
- wetness
- triplanar selectivo
- surface overlays
- near detail
- height and slope blending
- parallax-lite opcional y acotado

### 5. Reglas De Blending

Responsabilidad:
Decidir donde y cuanto mezclar overlays y variantes.

Señales de entrada esperadas:

- familia material
- pendiente
- altura
- humedad
- exposicion al cielo
- conectividad vecinal
- distancia a camara

### 6. Presets De Demo

Responsabilidad:
Dar rutas claras de comparacion visual y regresion.

Presets esperados:

- `baseline`
- `material-import`
- `material-layers`
- `material-overlays`
- `optimum-inspired`
- `universalis-inspired`
- `pbr-premium-v2`

## Etapas

## Etapa 0A - Import Rapido Brutal

Estado: `[cumplido]`

### Objetivo

Saltar directo a un demo donde el motor ya consuma un subset real del pack externo local sin esperar al pipeline final.

### Alcance

- subset manual pequeno
- mappings manuales permitidos
- sin parser general
- objetivo puramente visual y tecnico

### Entregables

- lectura directa de 5 materiales clave desde `External`
- conexion temporal al path PBR
- preset de prueba inmediata
- comparativa visual contra baseline

### Criterio De Cierre

Hay una escena reproducible en la que roca, tierra, arena y grass ya usan mapas reales del subset local.

Estado actual: alcanzado en el beach benchmark experimental.

## Etapa 0B - Manifest Temporal De Combate

Estado: `[cumplido]`

### Objetivo

Ordenar el subset importado lo minimo suficiente para que deje de depender de wiring ad hoc.

### Entregables

- manifest temporal pequeno
- tabla de mapping voxel -> material family -> layers
- primer catalogo de familias activas

### Criterio De Cierre

El subset inicial deja de depender de paths hardcodeados dispersos y puede regenerarse manualmente en minutos.

Estado actual: alcanzado de forma temporal mediante manifest y mappings de benchmark. Sigue pendiente la ruta formal y repetible de `Etapa 6`.

## Etapa 0 - Import Rapido Local

Estado: `[cumplido]` en modo experimental

### Objetivo

Conectar una fuente externa local de materiales a un slice minimo del motor para ver cambio real de imagen en pocos dias.

### Alcance

- Solo entorno local en `External`.
- Sin mezclar aun el pack completo en `static/assets/textures`.
- Sin CTM complejo.
- Sin parser general de OptiFine.

### Entregables

- Escaneo local de `Optimum Realism` para un subconjunto pequeno.
- Primer manifest temporal de materiales base.
- Soporte de prueba para estas familias:
  - dirt
  - sand
  - stone
  - grass-top
  - grass-side
- Preset demo `material-import`.

### Puntos De Insercion

- `packages/vlox-babylon/src/Textures/`
- `packages/vlox-babylon/src/Matereials/PBR/`
- `demos/Vlox/src/TerrainPhase0.ts`
- `testing/VloxShared/src/Data/TextureData.ts`
- `testing/VloxShared/src/Data/VoxelData.ts`

### Riesgo Principal

El mapping entre nombres del pack externo y ids internos del motor.

### Criterio De Cierre

El demo puede alternar entre `baseline` y `material-import` y se ven diferencias claras en roca, tierra, arena y grass con un subconjunto pequeno de assets.

## Etapa 1 - Fundacion PBR De Arrays Multiples

Estado: `[cumplido]`

### Objetivo

Pasar del shading enriquecido sobre una sola array a un pipeline real de `albedo + normal + material`.

### Alcance

- Mantener el mesher y el grid actuales.
- Mantener el `textureIndex` actual como llave base.
- Sin overlays CTM todavia.

### Entregables

- Texture arrays sincronizadas para albedo, normal y material.
- Soporte de binding multiple en `DVEBRPBRMaterial`.
- Sampleo de arrays PBR en `DVEPBRMaterialPlugin`.
- Primer tuning material real por familia.

### Puntos De Insercion

- `packages/vlox-babylon/src/Textures/ImageArrayTexture.ts`
- `packages/vlox-babylon/src/Matereials/PBR/DVEBRPBRMaterial.ts`
- `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`
- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`

### Riesgo Principal

Coste GPU y consistencia entre layers de arrays.

### Criterio De Cierre

Un mismo voxel puede resolver correctamente albedo, normal y roughness/spec sin hacks por material fijo y sin romper el path PBR actual.

Estado actual: cumplido. El voxel path ya resuelve arrays multiples en `material-import`, ya existe validador de arrays, catalogo ligero y perfiles por familia, y el cierre ya no depende de gating por nombre de benchmark. La ultima validacion sobre `dist` reconstruido dio `Warmup: ready`, `Stable: yes` y `bootError: null`.

### Ejecucion Paralela Permitida

Mientras se cierra esta etapa se puede trabajar en paralelo sobre:

- preset `material-import`
- tuning base de roca, dirt, sand, grass
- seleccion de subsets adicionales del pack local

## Etapa 2 - Material Layering Fuerte

Estado: `[cumplido]`

### Objetivo

Combinar mapas PBR reales con procesos procedurales del motor para obtener superficies mas ricas sin cambiar geometria.

### Alcance

- Reutilizar `macroVariation`, `microVariation`, `materialWetness`, `materialTriplanar` y `nearCameraHighDetail`.
- Convertirlos en complemento del PBR base, no en sustituto.

### Entregables

- Profiles de material por familia.
- Macro variation dirigida por family y pendiente.
- Micro detail mas fino cerca de camara.
- Wetness que afecte albedo, microSurface y reflectividad.
- Triplanar limitado a materiales donde realmente suma.
- normal detail layering en materiales seleccionados.
- separacion clara entre base PBR y enriquecimiento procedural.

### Puntos De Insercion

- `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`
- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`

### Riesgo Principal

Generar una imagen demasiado ruidosa o incoherente entre materiales.

### Criterio De Cierre

El terreno gana riqueza superficial visible a media y corta distancia sin sentirse sobreprocesado y sin requerir cambio de topologia.

### Resultado Esperado

Al cierre de esta etapa ya debe existir un preset que se sienta claramente `optimum-inspired` aunque aun no tenga CTM completo.

Estado actual: ya existe un preset `optimum-inspired`, ya quedo validado en runtime con `Warmup: ready`, `Stable: yes` y `bootError: null`, el shader PBR ya desacopla la mascara base de wetness del efecto visual de wetness para que overlays y microdetail funcionen tambien cuando el preset no activa agua, y el plugin PBR ya consume la metadata de superficie existente del mesh (`top exposure`, `slope`, `cavity`, `top flag`) para endurecer layering sin tocar el pipeline de buffers. Lo que sigue abierto ya no pertenece a esta etapa sino al cierre visual de `Etapa 3` y al enriquecimiento posterior de `Etapa 4`.

## Etapa 3 - Better Grass Y CTM Propio Minimo

Estado: `[en progreso]`

### Objetivo

Replicar lo mas rentable de `Make it Grassy` y del CTM de Optimum usando reglas internas simplificadas del motor.

### Alcance

- No parsear el sistema completo de OptiFine.
- Empezar con overlays y conectividad minima.

### Entregables

- Overlay lateral de grass.
- Deposicion de arena en bordes y superficies favorables.
- Acumulacion de musgo sobre roca segun humedad y pendiente.
- Variantes conectadas para un subconjunto pequeno de materiales.
- heuristica simple de conectividad lateral sin parser completo de OptiFine.

### Reglas Minimas Iniciales

- grass side enhancement
- dirt to grass edge blending
- sand accumulation
- moss on stone

### Puntos De Insercion

- `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`
- modulo nuevo de reglas CTM propias en `packages/vlox-babylon/src/Matereials/PBR/`
- metadata de superficie si hace falta soporte extra

### Riesgo Principal

Explosión de ramas shader si cada material define su propia logica aislada.

### Criterio De Cierre

El terreno pierde cortes laterales duros en superficies organicas y ya aparece un look claramente inspirado en Optimum sin depender de su formato.

### Nota De Prioridad

Si el resultado visual es excelente con heuristicas propias, no se persigue compatibilidad CTM mas profunda en esta fase.

Estado actual: ya existe una primera pasada dentro de `DVEPBRMaterialPlugin.ts` que introduce `grass side enhancement` y `dirt to grass edge blending` heuristico sobre el path PBR reutilizando metadata de superficie y la clasificacion de familias ya existente. Sobre esa base, una segunda pasada ya separa mejor `sand accumulation` y `moss on stone` con mascaras de shelter/cavity/edge/dryness para roca, suelo y flora sin agregar buffers ni queries de mundo. Ademas, la conectividad minima shader-local ya tuvo una segunda iteracion mas direccional usando orientacion de side faces, `connectedPatch` heuristico y edge bias local para flora/suelo, suficiente para que el look deje de depender solo de ruido isotropico. La iteracion actual refina mejor `better grass` y `dirt to grass` con `UV edge fade`, `slope shoulder blending` y `undercut exposure`, y refuerza arena/musgo con `grain settling`, `dry interaction` y `moss vertical creep` sobre roca. Para revisar estos materiales de forma mas directa en demo, el scene preset `material-showcase` ahora apunta a `classic`, usa un showcase elevado con pedestales bastante mas altos y gruesos, suma una luz puntual dedicada, añade swatches 2D en el HUD y desactiva el culling y el overlay decorativo solo para ese scene, de modo que el debug del path PBR no quede bloqueado por visibilidad del benchmark. Ademas, ese scene ahora corre como inspector limpio: camara diagonal mas cercana, sin fog, sin skybox dominante y sin particulas ambiente, y ya aparece como opcion dedicada dentro del selector de benchmarks PBR. Tambien se corrigio definitivamente la base de `dve_sand`: el voxel vuelve a apuntar a `dve_sand` en lugar de `dve_dirt`, deja de marcarse transparente y los assets canonicos `dve_sand` ya existen en los roots de texturas usados por el demo. El slice recompilo y ya valido runtime estable sobre `optimum-inspired` y `material-import`. El faltante principal para cerrar la etapa queda en juzgar si el umbral visual ya alcanza para declarar `Hito C` practicamente cerrado.

## Etapa 4 - Metadata De Superficie Y Blending Dirigido

Estado: `[en progreso]`

### Objetivo

Usar datos del mundo para decidir mejor las mezclas de materiales y overlays.

### Alcance

- Integrar altura, humedad, exposicion, pendiente y contexto local.
- No cambiar la simulacion como fuente de verdad.

### Entregables

- Señales internas para shading derivadas del mundo.
- Blending por altura y pendiente.
- Variacion por exposicion al cielo.
- Humedad y deposicion dirigidas por metadata.

### Puntos De Insercion

- `packages/vlox/src/World/SnapShot/`
- `packages/vlox/src/World/WorldSpaces.ts`
- `packages/vlox-babylon/src/Matereials/PBR/`
- posibles buffers o atributos extra del renderer

### Riesgo Principal

Cruzar demasiada logica de mundo con render y perder reversibilidad.

### Criterio De Cierre

Dos superficies con la misma textura base pueden verse distintas por contexto fisico del mundo, no solo por ruido procedural.

Estado actual: la metadata de superficie generada por el mesher ya llega al renderer Babylon y ya se consume dentro del path PBR para `optimum-inspired`, aportando exposure, slope, cavity y top-awareness reales al shading. Lo pendiente ya no es plomeria basica sino ampliar estas senales con contexto del mundo mas rico y reglas de blending dirigidas.

## Etapa 5 - Agua, Atmsofera Y Look Filmico

Estado: `[en progreso]`

### Objetivo

Replicar el valor alto de Universalis en agua, fog y lectura ambiental dentro del stack Babylon actual.

### Alcance

- No copiar shader code de Universalis.
- Rehacer el look con el sistema PBR, SSR y fog ya existentes.

### Entregables

- Agua con dual normal response o layering equivalente.
- Roughness y reflectividad mas coherentes.
- Fog y exposure afinados para materiales ricos.
- Preset `universalis-inspired`.
- tuning de absorcion y scattering aproximados dentro del stack actual.

### Puntos De Insercion

- `packages/vlox-babylon/src/Init/PBR/InitDVEBRPBR.ts`
- materiales de liquidos dentro del path PBR
- preset nuevo en `demos/Vlox/src/TerrainPhase0.ts`

### Riesgo Principal

Que el agua y la atmosfera tapen o laven el trabajo de materiales.

### Criterio De Cierre

El escenario gana profundidad atmosferica y agua mas creible sin saltar a un pipeline de shaderpack completo.

Estado actual: el preset `universalis-inspired` ya existe y ya fue validado en runtime, pero esta etapa sigue abierta hasta separar y pulir mejor el dominio agua/atmosfera como slice premium propio.

## Etapa 6 - Importador Local Y Catalogo Formal

Estado: `[en progreso]`

### Objetivo

Convertir el experimento manual de import rapido en una herramienta local repetible y limpia.

### Alcance

- Herramienta de desarrollo, no dependencia runtime del pack externo.
- Manifest interno propio del motor.

### Entregables

- Escaneo automatizado de packs externos locales.
- Generacion de manifest de materiales internos.
- Pipeline de validacion de mapas faltantes o inconsistentes.
- Catalogo formal de material families y reglas asociadas.

### Puntos De Insercion

- `scripts/`
- `packages/vlox-babylon/src/Textures/`
- posible carpeta nueva de docs tecnicos o manifests

### Riesgo Principal

Que el importador se vuelva un parser enorme de formatos ajenos.

### Criterio De Cierre

El equipo puede regenerar el subset local de materiales sin pasos manuales fragiles.

Estado actual: ya existen manifest temporal, validador de arrays y catalogo ligero de familias; falta el importador local repetible y formal.

## Etapa 7 - Pulido, Presupuestos Y Cierre De Camino Premium

Estado: `[falta]`

### Objetivo

Cerrar un camino premium estable con calidad alta y presupuesto visual controlado.

### Alcance

- Ajuste fino de materiales, mips, anisotropia, overlays y distancia.
- Revisar costo GPU y costo de arrays.

### Entregables

- Preset final `pbr-premium-v2`.
- Tabla de costo por feature.
- Reglas de activacion por benchmark o calidad.
- Documentacion de cierre y comparativa final.

### Criterio De Cierre

El renderer premium ofrece una mejora visual clara sobre el baseline con degradacion controlada y flags definidos para rollback o tuning.

## Hitos Entregables

## Hito 0

Estado: `[cumplido]`

Demo brutal temprano.

Entrega:

- subset local importado directamente
- preset `material-import`
- comparativa baseline vs import real

Estado actual: alcanzado.

## Hito A

Estado: `[cumplido]`

Import rapido visible.

Entrega:

- preset `material-import`
- 5 materiales base conectados
- primer comparativo visual

Estado actual: alcanzado.

## Hito B

Estado: `[cumplido]`

Fundacion PBR real.

Entrega:

- arrays multiples
- normals y material maps funcionando
- tuning base por familia

Estado actual: alcanzado. El path funciona como base limpia de arrays multiples, el benchmark es visible y estable en la ultima validacion y ya no depende de wiring acoplado al nombre del benchmark para activar mapas importados.

## Hito C

Estado: `[en progreso]`

Optimum-inspired terrain.

Entrega:

- overlays propios
- better grass propio
- sand and moss layering
- layering fuerte con normals y material maps reales

Estado actual: en progreso. `optimum-inspired` ya paso validacion runtime estable, el path PBR ya endurecio overlays y microdetail con mascaras espaciales, ya consume metadata real de superficie para exposure/slope/cavity/top, ya tiene una primera pasada de `better grass` heuristico y `dirt to grass edge blending` sobre flora/suelo, ya reforzo `sand accumulation` y `moss on stone` con mascaras mas anatomicas dentro del mismo overlay pass y ya introdujo una conectividad minima heuristica con una segunda iteracion mas direccional para variantes laterales en flora/suelo. La pasada mas reciente agrega shoulder blending lateral, fading intra-quad y comportamiento mas geologico para arena/musgo en roca. El bloqueo restante del hito queda reducido a decidir si este umbral visual ya alcanza el cierre practico.

## Hito D

Estado: `[en progreso]`

Context-aware terrain.

Entrega:

- metadata de superficie integrada
- blending por altura, pendiente y humedad

Estado actual: en progreso. La integracion inicial ya existe porque la metadata de superficie del mesh ya se usa en `DVEPBRMaterialPlugin.ts`; el siguiente salto es combinarla con senales mas ricas de mundo para humedad, altura y blending dirigido. Sigue sin deber bloquear cierres de etapas previas.

## Hito E

Estado: `[en progreso]`

Universalis-inspired environment.

Entrega:

- agua y atmosfera mejoradas
- preset visual dedicado

Estado actual: en progreso. El agua ya existe en generacion y render, y ya existe un preset `universalis-inspired`, pero todavia falta cerrarlo como ruta dedicada y no solo como benchmark activo.

## Hito F

Estado: `[en progreso]`

Pipeline repetible.

Entrega:

- importador local
- catalogo formal
- ruta de regeneracion limpia

Estado actual: en progreso. Ya existen partes del pipeline repetible, pero falta el importador local formal.

## Orden Recomendado De Ejecucion

Desde el estado actual:

1. Etapa 3
2. Etapa 5
3. Etapa 4
4. Etapa 6
5. Etapa 7

## Tracks Paralelos

### Track A - Camino Visual Principal

- Etapa 3
- Etapa 5

### Track B - Orden Y Sostenibilidad

- Etapa 0B
- Etapa 4
- Etapa 6
- Etapa 7

### Intencion

Track A empuja la calidad visible lo antes posible.
Track B evita que el experimento se vuelva inmanejable.
Track B nunca debe bloquear a Track A salvo por un problema tecnico real de runtime.

## Siguiente Paso Practico

El siguiente slice correcto en modo agresivo es entrar en `Etapa 3`, no volver a abrir `Etapa 1` ni seguir empujando plomeria de `Etapa 2`:

- decidir si la iteracion actual de `better grass`, `dirt to grass`, `sand accumulation` y `moss on stone` ya alcanza el umbral de cierre practico de `Etapa 3`
- si hace falta, reservar solo una ultima pasada menor de calibracion, no una nueva expansion de arquitectura
- mantener `Etapa 5` viva como camino paralelo de agua/atmosfera, sin volver a cargar ese criterio sobre `material-import`
- dejar `Etapa 4` y `Etapa 6` como soporte del camino visual, no como bloqueo del siguiente slice

Con eso la base cerrada de `Etapa 1` se convierte en una plataforma real para empujar `Etapa 2` y transformar las features procedurales ya existentes en layering PBR fuerte con criterio visual de cierre.

Orden operativo actualizado:

1. consolidar `Etapa 2` alrededor de `optimum-inspired`
2. seguir empujando `Etapa 5` sobre `universalis-inspired`
3. formalizar `Etapa 6` con importador local repetible
4. abrir `Etapa 3` cuando layering y overlays propios ya tengan base suficiente

## Secuencia Recomendada Inmediata

Las ultimas validaciones de runtime, las referencias en `External` y la documentacion publica de Babylon convergen en esta secuencia:

1. consolidar `optimum-inspired` como preset de cierre visual de layering fuerte
2. empujar `universalis-inspired` como dominio dedicado de agua, fog y atmosfera
3. ejecutar ambas cosas en secuencia: primero cerrar visualmente `Etapa 2`, despues profundizar `Etapa 5` sobre una base estable

### Recomendacion 1 - Limpiar `material-import`

- mantener `material-import` como banco de validacion de `albedo + normal + material` para terreno
- reducir hacks de liquidos que hoy contaminan el benchmark y hacen mas dificil leer si falla el path multi-array o falla el agua
- mover cualquier tuning reutilizable de familias fuera del wiring estrictamente ligado al preset cuando no afecte velocidad de iteracion

### Recomendacion 2 - Abrir `universalis-inspired`

- crear un preset dedicado para agua/atmosfera en vez de seguir parchando liquidos dentro de `material-import`
- tratar el agua como dominio propio: roughness, reflectividad, absorcion, fog, exposure y lectura ambiental
- usar como referencia conceptual la separacion vista en Universalis y la propia documentacion de Babylon sobre environment mapping, reflection y refraction

### Recomendacion 3 - Orden De Ejecucion

- no mezclar criterio de cierre de terreno importado con criterio de cierre de agua filmica
- considerar `material-import` cerrado cuando el terreno resuelva arrays multiples sin hacks por material fijo y sin depender de tolerancia a fallbacks shader
- una vez cerrada la fundacion, empujar `Etapa 5` con una escena costera dedicada y comparativa clara frente a baseline y frente al nuevo preset visual

## Backlog De Baja Friccion

Los siguientes slices reaprovechan infraestructura ya presente en el repo y pueden mover el roadmap sin pedir cambios arquitectonicos grandes.

### Slice 1 - Preset `optimum-inspired`

Estado: `[cumplido]`

- objetivo: consolidar bajo un nombre unico la mejor combinacion actual de `macroVariation`, `materialTriplanar`, `surfaceOverlays`, `microVariation` y `nearCameraHighDetail`
- por que es de baja friccion: reutiliza flags y tuning ya existentes en `TerrainPhase0` y en el path PBR actual
- etapa que empuja: `Etapa 2`
- criterio de cierre corto: existe preset comparativo estable frente a `baseline` y `material-import`

Estado actual: el preset ya existe y ya forma parte del camino visual activo.

### Slice 2 - Harden de `Etapa 1`

Estado: `[cumplido]`

- objetivo: reducir dependencias de warmup, refreshes y fallbacks shader en `material-import`
- por que es de baja friccion: no pide nuevas features visuales, solo limpiar el path multi-array ya vivo
- etapa que empuja: `Etapa 1`
- criterio de cierre corto: el benchmark arranca y mantiene materiales correctos sin hacks por material fijo

Estado actual: cumplido. El path multi-array ya se estabilizo sobre una base reutilizable y la ultima validacion runtime cerró sin boot error y con estado estable.

### Slice 3 - Perfiles PBR Por Familia

Estado: `[cumplido]`

- objetivo: separar tuning base de dirt, sand, stone, grass, wood, leaves, water y exotic en una capa reutilizable
- por que es de baja friccion: encaja sobre el perfil material ya aplicado en `InitDVEBRPBR` y evita seguir metiendo ifs dispersos por preset
- etapa que empuja: `Etapa 1`
- criterio de cierre corto: roughness, reflectividad y respuesta base quedan definidas por familia y no por benchmark aislado

Estado actual: ya extraido a una capa reutilizable de perfiles por familia.

### Slice 4 - Validador De Arrays PBR

Estado: `[cumplido]`

- objetivo: detectar antes del runtime desalineaciones entre `dve_voxel`, `dve_voxel_normal` y `dve_voxel_material`
- por que es de baja friccion: se puede resolver como script de desarrollo sin tocar el renderer
- etapa que empuja: `Etapa 1`
- criterio de cierre corto: existe una verificacion reproducible que falla si los arrays no mantienen orden y cobertura sincronizados

Estado actual: ya existe y corre sobre el benchmark importado antes del runtime.

### Slice 5 - Catalogo Ligero De Familias

Estado: `[cumplido]`

- objetivo: centralizar mapping voxel -> familia material sin esperar al importador formal completo
- por que es de baja friccion: ordena lo que ya existe y prepara `Etapa 6` sin introducir una herramienta grande
- etapa que empuja: `Etapa 6`
- criterio de cierre corto: una tabla unica gobierna las familias usadas por presets, import manifest y perfiles PBR

Estado actual: ya existe en forma ligera dentro del demo/runtime path.

### Slice 6 - Preset `universalis-inspired`

Estado: `[cumplido]`

- objetivo: abrir un banco dedicado para agua, fog y atmosfera sin seguir recargando `material-import`
- por que es de baja friccion: el mundo ya genera agua, el renderer ya tiene skybox, fog y PBR; falta aislar la validacion en un preset propio
- etapa que empuja: `Etapa 5`
- criterio de cierre corto: existe preset dedicado con tuning de agua/atmsofera y comparativa costera reproducible

Estado actual: el preset ya existe y fue validado en runtime reciente.

### Slice 7 - Comparativa Rapida De Presets

Estado: `[falta]`

- objetivo: acelerar lectura visual entre `baseline`, `material-import`, `optimum-inspired` y `universalis-inspired`
- por que es de baja friccion: reaprovecha el sistema de presets y solo mejora el flujo de validacion
- etapa que empuja: soporte transversal para todas las etapas
- criterio de cierre corto: existe una ruta de comparacion directa que evita cambiar manualmente demasiados parametros

## Orden Recomendado De Baja Friccion

1. consolidar visualmente `optimum-inspired`
2. consolidar visualmente `universalis-inspired`
3. construir comparativa rapida de presets
4. formalizar importador local
5. abrir overlays/CTM propio minimo

## Lo Que Ya Se Puede Hacer Sin Friccion Alta

- crear presets nuevos apoyados en flags existentes
- mover tuning repetido a perfiles reutilizables por familia
- agregar scripts de validacion de datos antes del runtime
- ordenar manifiestos y mappings temporales sin construir aun el importador formal
- separar agua y atmosfera como preset antes de perseguir una solucion mas cara de shader o reflections dinamicas