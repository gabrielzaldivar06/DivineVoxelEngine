# Material Layering Master Plan

## Objetivo

Construir un pipeline propio de materiales PBR por capas para DivineVoxelEngine que replique lo mas valioso de Optimum Realism y Universalis dentro del motor actual, sin cambiar el grid voxel base y con entregables pequenos, reversibles y revisables en cada iteracion.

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
- Ya existe un sistema de presets de benchmark para activar slices experimentales desde demo.
- La arquitectura actual permite crecer por flags sin reescribir el mesher ni la simulacion.
- El fix de startup del beach benchmark PBR ya vive en `packages/vlox-babylon`, no en el demo, pero el path `material-import` aun presenta fallbacks y errores de compilacion shader que impiden declarar cerrada la fundacion PBR.

## Alineacion Actual

### Fase Real En La Que Estamos

La fase activa real ya no es `Etapa 0A`. El repo esta en esta situacion:

- `Etapa 0A`: cumplida a nivel experimental. Ya existe una escena reproducible donde el subset local entra al motor y cambia visiblemente el resultado contra baseline.
- `Etapa 0B`: cumplida en version temporal. Ya hay manifest y wiring suficiente para no depender solo de paths sueltos, aunque todavia no es un importador formal ni una ruta general.
- `Etapa 1`: iniciada y parcialmente integrada. Las arrays multiples existen y el shader PBR ya intenta consumirlas, pero la estabilidad del path aun no alcanza criterio de cierre.
- `Etapa 2+`: todavia no son el frente principal. Varias piezas existen como features sueltas, pero todavia no estan consolidadas encima de una base PBR multi-array estable.

### Lectura Operativa

La conclusion correcta hoy es:

- `material-import` ya dejo de ser una hipotesis de roadmap y paso a ser un path experimental vivo.
- El siguiente cuello de botella no es "hacer aparecer los mapas" sino estabilizar el path PBR multi-array para que deje de depender de tolerancia a fallbacks shader.
- El roadmap debe tratar `Etapa 1` como fase actual en ejecucion y no como trabajo futuro aun no empezado.

## Arquitectura Objetivo

## Ruta Roja

La ruta roja es el camino minimo para obtener rapido un terreno que ya se vea claramente inspirado en Optimum Realism y luego empujar agua y atmosfera hacia Universalis.

### Ruta Roja Paso 1

- subset local inicial de 5 materiales ya integrado de forma experimental
- arrays `albedo + normal + material` ya conectadas en el path PBR experimental
- preset `material-import` ya activo como banco de validacion

Estado actual: ya funcional en el benchmark experimental. Falta endurecerlo para que deje de ser un path fragil de validacion y pueda considerarse fundacion PBR cerrada.

### Ruta Roja Paso 2

- layering fuerte sobre roca, tierra, arena y grass
- overlays propios minimos de grass, sand y moss
- preset `optimum-inspired`

### Ruta Roja Paso 3

- agua, fog y atmosfera mejoradas
- preset `universalis-inspired`

### Ruta Roja Paso 4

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

Estado actual: parcialmente alcanzado. El voxel path ya resuelve arrays multiples en el benchmark `material-import`, pero siguen apareciendo errores de compilacion y fallbacks shader en Babylon, asi que la etapa sigue abierta.

### Ejecucion Paralela Permitida

Mientras se cierra esta etapa se puede trabajar en paralelo sobre:

- preset `material-import`
- tuning base de roca, dirt, sand, grass
- seleccion de subsets adicionales del pack local

## Etapa 2 - Material Layering Fuerte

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

## Etapa 3 - Better Grass Y CTM Propio Minimo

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

## Etapa 4 - Metadata De Superficie Y Blending Dirigido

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

## Etapa 5 - Agua, Atmsofera Y Look Filmico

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

## Etapa 6 - Importador Local Y Catalogo Formal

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

## Etapa 7 - Pulido, Presupuestos Y Cierre De Camino Premium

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

Demo brutal temprano.

Entrega:

- subset local importado directamente
- preset `material-import`
- comparativa baseline vs import real

## Hito A

Import rapido visible.

Entrega:

- preset `material-import`
- 5 materiales base conectados
- primer comparativo visual

## Hito B

Fundacion PBR real.

Entrega:

- arrays multiples
- normals y material maps funcionando
- tuning base por familia

## Hito C

Optimum-inspired terrain.

Entrega:

- overlays propios
- better grass propio
- sand and moss layering
- layering fuerte con normals y material maps reales

## Hito D

Context-aware terrain.

Entrega:

- metadata de superficie integrada
- blending por altura, pendiente y humedad

## Hito E

Universalis-inspired environment.

Entrega:

- agua y atmosfera mejoradas
- preset visual dedicado

## Hito F

Pipeline repetible.

Entrega:

- importador local
- catalogo formal
- ruta de regeneracion limpia

## Orden Recomendado De Ejecucion

1. Etapa 1
2. Etapa 2
3. Etapa 3
4. Etapa 5
5. Etapa 0B
6. Etapa 4
7. Etapa 6
8. Etapa 7

## Tracks Paralelos

### Track A - Camino Visual Principal

- Etapa 1
- Etapa 2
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

El siguiente slice correcto en modo agresivo es cerrar de verdad `Etapa 1`, no volver a abrir `Etapa 0A`:

- estabilizar el preset `material-import` en la URL exacta del benchmark que hoy ya arranca
- eliminar o reducir errores de compilacion y fallback shader del path PBR multi-array
- mover wiring especifico de benchmark hacia una base reutilizable de familias/materiales cuando no afecte la velocidad de iteracion
- conservar `Etapa 0B` solo como soporte de orden, no como bloqueo del camino visual

Con eso queda preparada una base real para empujar `Etapa 2` y convertir las features procedurales ya existentes en layering PBR fuerte sobre una fundacion estable.