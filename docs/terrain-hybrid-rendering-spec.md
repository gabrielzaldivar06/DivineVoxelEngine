# Especificacion Tecnica: Evolucion Hibrida del Terreno

## Estado

- Propuesto
- Fecha: 2026-03-08

## Objetivo

Definir una estrategia tecnica segura para mejorar el aspecto visual, la silueta y la fisica perceptual del terreno sin comprometer la arquitectura voxel, el rendimiento por chunks/workers ni la futura integracion con simulacion de organismos autonomos.

La meta es lograr "realismo barato": una mejora visual fuerte con coste tecnico controlado y con capacidad de rollback rapido.

## Problema

El terreno actual conserva una lectura cubicada fuerte. Esa decision favorece la simulacion, el meshing por chunks y la edicion del mundo, pero limita:

- la naturalidad de laderas y bordes
- la riqueza visual de materiales como roca, barro, nieve y arena
- la credibilidad de erosion, sedimentacion y humedad
- la futura integracion con ecosistemas autonomos que modifiquen la superficie

Un rediseño completo hacia marching cubes, subvoxels globales o mallas continuas aumentaria demasiado el coste en:

- meshing
- colisiones
- memoria
- sincronizacion entre workers
- complejidad de debug y mantenimiento

## Decision Arquitectonica

Mantener la simulacion del mundo en voxels/chunks como fuente de verdad y añadir una capa derivada de superficie para renderizado hibrido.

La estrategia recomendada es:

1. Mantener la grilla voxel actual para simulacion, IA, edicion y persistencia.
2. Generar metadatos de superficie por chunk a partir del mundo voxel.
3. Mejorar el realismo visual primero en shaders/materiales.
4. Mejorar la silueta solo en materiales organicos y solo cerca de camara.
5. Gobernar todo con feature flags, presupuestos de rendimiento, snapshots visuales y entregas incrementales.

## Principios

- La simulacion manda; el render interpreta.
- Todo cambio visual debe tener fallback inmediato.
- La geometria adicional debe estar limitada a superficie visible y radio corto.
- Ninguna mejora visual justifica romper el frame time objetivo.
- Los cambios grandes se introducen detras de flags y con medicion obligatoria.
- Las decisiones arquitectonicas relevantes se registran en ADRs.

## Restricciones del Sistema Actual

Segun el analisis del repo actual:

- El motor ya separa meshing, materiales y renderer.
- El flujo Babylon soporta materiales y plugins de shader sin rehacer el pipeline completo.
- La mejora barata mas viable es material-driven rendering, no cambio global de geometria.
- La mezcla de tipos de mesh en un mismo flujo existe, pero una solucion totalmente libre por vertice costaria mas de lo deseable.

Archivos relevantes del estado actual:

- [packages/vlox/src/Mesher/Voxels/Models/RenderedMaterials.ts](C:/dev/dev5/DivineVoxelEngine/packages/vlox/src/Mesher/Voxels/Models/RenderedMaterials.ts)
- [packages/vlox/src/Mesher/Voxels/Models/VoxelModelBuilder.ts](C:/dev/dev5/DivineVoxelEngine/packages/vlox/src/Mesher/Voxels/Models/VoxelModelBuilder.ts)
- [packages/vlox-babylon/src/Matereials/MaterialInterface.ts](C:/dev/dev5/DivineVoxelEngine/packages/vlox-babylon/src/Matereials/MaterialInterface.ts)
- [packages/vlox-babylon/src/Matereials/PBR/DVEBRPBRMaterial.ts](C:/dev/dev5/DivineVoxelEngine/packages/vlox-babylon/src/Matereials/PBR/DVEBRPBRMaterial.ts)

## Arquitectura Objetivo

### Capa 1: Mundo Logico

Se mantiene sin cambios estructurales profundos:

- voxels como fuente de verdad
- actualizacion por chunks
- workers de simulacion/meshing
- edicion discreta del terreno

Responsabilidades:

- almacenamiento de estado del mundo
- reglas de simulacion
- modificaciones por organismos
- fisica logica del terreno

### Capa 2: Metadatos de Superficie

Se introduce una capa derivada por chunk para describir la superficie visible.

Campos sugeridos por voxel expuesto:

- `surfaceMaterial`
- `slope`
- `skyExposure`
- `humidity`
- `erosionLevel`
- `sedimentLevel`
- `edgeType`
- `surfaceFlags`

Notas:

- No es una fuente de verdad.
- Se recalcula incrementalmente cuando cambia el chunk o sus vecinos relevantes.
- Debe ser consumible por Babylon hoy y por WebGPU mañana.

### Capa 3: Render Hibrido de Superficie

Esta capa produce realismo visual sin tocar la simulacion base.

Tecnicas principales:

- triplanar mapping para materiales naturales
- normal maps por material
- detail maps de alta frecuencia
- blending por pendiente, altura y humedad
- roughness variable por material y estado
- wetness y darkening en zonas humedas
- macro variation para romper repeticion a media y gran escala
- micro variation para enriquecer primer plano y lectura cercana
- overlays superficiales de barro, nieve, musgo o sedimento

La geometria base sigue siendo mayoritariamente voxel.

### Capa 4: Silueta Hibrida Cercana

Solo se activa en materiales organicos y cerca del jugador.

Piezas de transicion recomendadas:

- rampas
- medias alturas
- esquinas convexas
- esquinas concavas
- caps de nieve/barro/sedimento
- bordes erosionados

Reglas:

- aplicar solo en superficie visible
- aplicar solo en chunks cercanos
- fallback automatico a cubo normal a media/larga distancia
- roca estructural y construccion artificial se mantienen cubicas por defecto

## Tecnicas Recomendadas

### A. Realismo barato obligatorio

Debe implementarse primero:

- triplanar mapping
- detail normal maps
- slope blending
- wetness
- roughness por material
- AO y color variation por vertice cuando sea posible

Justificacion:

- es la mejora de mayor impacto por menor coste
- no altera colisiones ni logica del mundo
- aprovecha bien Babylon Material Plugins y PBR

### B. Silueta de bajo coste

Debe implementarse despues de estabilizar A:

- piezas de transicion
- overlays de superficie
- LOD cercano para geometria enriquecida

Justificacion:

- mejora la lectura del relieve sin exigir una malla continua completa
- conserva edicion voxel y simulacion por chunks

### C. Tecnicas descartadas como primera fase

No recomendadas al inicio:

- reducir globalmente el tamaño del voxel
- subvoxels globales
- marching cubes global
- fisica sobre malla triangulada
- dependencia obligatoria de WebGPU para el camino principal

Motivo:

- complejidad demasiado alta para el beneficio incremental esperado en esta etapa

## Fisica del Terreno

La fisica recomendada es basada en materiales y reglas discretas, no simulacion continua de malla.

Propiedades sugeridas por material:

- `hardness`
- `density`
- `cohesion`
- `moistureRetention`
- `erosionResistance`
- `thermalResistance`
- `collapseSupportNeeded`

Comportamientos esperados:

- arena cae o se redistribuye
- barro cambia segun humedad
- nieve colapsa o se acumula
- roca permanece estable salvo eventos fuertes
- sedimento se deposita en zonas bajas

Estos cambios deben impactar primero el estado voxel y luego el render superficial.

## Integracion con Organismos Autonomos

Los organismos no deben modificar directamente la malla renderizada.

Flujo recomendado:

1. El organismo modifica voxels o parametros del chunk.
2. El chunk actualiza metadatos de superficie.
3. El mesher/render interpreta el nuevo estado.

Ejemplos de efectos:

- excavacion local
- compactacion del suelo
- aumento de humedad
- transporte de sedimento
- crecimiento de musgo o cobertura organica
- alteracion de pendientes blandas

## Feature Flags

Todo el roadmap debe entrar detras de flags controlables.

Flags iniciales sugeridos:

- `terrain_visual_v2`
- `terrain_macro_variation`
- `terrain_surface_metadata`
- `terrain_surface_overlays`
- `terrain_transition_meshes`
- `terrain_near_camera_high_detail`
- `terrain_micro_variation`
- `terrain_material_wetness`
- `terrain_material_triplanar`

Buenas practicas:

- `off` siempre significa comportamiento estable actual
- `on` significa el comportamiento nuevo
- cada flag debe tener propietario y fecha objetivo de retiro
- no dispersar `if/else` arbitrarios por el codigo; centralizar decisiones

## Presupuestos de Rendimiento

Se deben definir antes de implementar cambios visuales.

Escenas canonicas de benchmark:

1. Montaña rocosa exterior
2. Zona humeda o bosque
3. Cueva o interior con relieve cercano

Metricas minimas de control:

- FPS medio
- frame time p95
- draw calls
- active meshes

Presupuesto inicial agresivo:

- no bloquear iteracion visual temprana por no cumplir presupuesto final
- solo frenar una fase si rompe claramente estabilidad, visibilidad o costo de forma grosera
- postergar medicion fina de meshing, GPU y simulacion hasta abrir `surface metadata`

## Validacion

### Validacion funcional

- comportamiento correcto con flags `off`
- comportamiento correcto con flags `on`
- fallback inmediato al camino estable

### Validacion visual

- snapshots de escenas canonicas
- revision manual rapida del look en el mismo entorno de ejecucion
- comparacion puntual contra baseline cuando una iteracion ya parezca candidata a quedarse

### Validacion de rendimiento

- una corrida baseline estable
- una corrida comparativa solo al cerrar una iteracion importante
- sin bloquear exploracion temprana por benchmark fino en cada paso

### Validacion arquitectonica

- ADR para decisiones grandes
- revisiones de PR enfocadas en costo de flags y deuda tecnica
- documentar consecuencias, riesgos y rollback

## Fases de Implementacion

### Fase 0: Baseline minimo y guardrails

Entregables:

- escenas de benchmark
- una corrida baseline reproducible
- flags base
- snapshots visuales
- ADR inicial de estrategia hibrida

Salida aceptable:

- baseline reproducible una vez
- pipeline listo para comparar `off` vs `on` cuando una variante ya merezca medicion

### Fase 1: Materiales de realismo barato sobre camino estable

Entregables:

- refinamiento shader en renderer clasico estable
- macro variation explicita para breakup de color y valor a escala de patch
- micro variation explicita para primer plano y lectura de material cercana
- triplanar mapping perceptual
- wetness y diferenciacion por humedad
- diferenciacion por clase de material
- una iteracion adicional agresiva de shader para pendiente, borde y lectura superficial antes de tocar mesher

Salida aceptable:

- mejora visual clara y obvia
- rollback inmediato por flag
- una sola corrida comparativa contra baseline al cierre de fase

### Fase 2: Metadatos de superficie

Entregables:

- pipeline de `surface metadata`
- actualizacion incremental por chunk
- consumo por renderer desacoplado
- solo iniciar cuando la fase visual shader-first ya este cerrada y congelada

Salida aceptable:

- chunks recalculados solo cuando corresponde
- estructura reusable por futuras features

### Fase 3: Overlays y silueta organica cercana

Entregables:

- caps y overlays
- rampas y esquinas organicas
- activacion por proximidad y material

Salida aceptable:

- mejora de silueta en primer plano
- fallback correcto a cubo normal fuera del radio objetivo

Nota:

- en el camino clasico estable esta fase puede cerrarse como aproximacion visual basada en shader y metadata
- las piezas geometricas reales se abren como fase dedicada separada para no contaminar el rollout estable

### Fase 4: Ruta geometrica dedicada para transiciones y caps fisicos

Entregables:

- piezas geometricas reales para `transition meshes`
- caps fisicos de superficie para materiales blandos/organicos
- activacion por proximidad, material y presupuesto de chunk
- fallback limpio a cubo normal cuando la fase este `off`
- canal de validacion separado del camino clasico estable shader-only

Salida aceptable:

- silueta realmente enriquecida en primer plano
- piezas limitadas a radio corto y materiales elegidos
- sin romper colisiones ni persistencia voxel como fuente de verdad
- sin acoplar el rollout geometrico al shader baseline del camino estable

### Fase 5: LOD y degradacion elegante

Entregables:

- presets de calidad
- degradacion por distancia
- materiales congelables/optimizados cuando aplique

Salida aceptable:

- comportamiento estable en low/medium/high
- control de costo visual por preset

### Fase 6: Integracion con ecosistema autonomo

Entregables:

- organismos alteran estado voxel y metadatos
- erosion/sedimento/humedad afectan render superficial

Salida aceptable:

- la simulacion modifica el terreno sin acoplarse a una malla concreta

## ADRs Recomendados

Se recomienda crear al menos estos ADRs:

1. Adoptar capa hibrida de superficie para render.
2. Mantener simulacion voxel como fuente de verdad.
3. Usar piezas de transicion en lugar de marching cubes global.
4. Introducir feature flags y presupuestos de rendimiento para cambios de terreno.

Cada ADR debe contener:

- contexto
- decision
- alternativas evaluadas
- consecuencias
- riesgos
- fecha y responsables

## Riesgos Principales

### Riesgo 1: explosion de variantes de materiales

Mitigacion:

- usar plugins/material flags compartidos
- evitar una variante de shader por bioma sin control

### Riesgo 2: aumento excesivo del tiempo de meshing

Mitigacion:

- limitar enriquecimiento geometrico a superficie visible y radio corto
- medir por fase

### Riesgo 3: divergencia entre mundo logico y mundo visible

Mitigacion:

- el render siempre deriva del voxel, nunca lo reemplaza como verdad fisica

### Riesgo 4: deuda por feature flags

Mitigacion:

- fecha de expiracion
- owner definido
- tarea de retiro asociada desde el alta del flag

## Rollout Seguro

El rollout debe seguir este orden:

1. Desarrollo local con flag `off` por defecto.
2. Activacion agresiva en demos internas para iterar look.
3. Comparacion puntual contra baseline cuando el cambio ya se vea suficientemente bueno.
4. Activacion parcial por preset o entorno de prueba.
5. Activacion por defecto una vez confirmada estabilidad minima.
6. Retiro de flags temporales.

El objetivo es permitir rollback inmediato sin revertir commits complejos.

## Definition of Done

Una fase se considera completada solo si:

- existe implementacion funcional
- existe rollback por flag
- hay validacion visual sobre escenas canonicas
- hay una comparacion minima contra baseline al cierre de fase
- existe documentacion minima de decision y consecuencias

## Recomendacion Final

La ruta mas efectiva con un ritmo mas agresivo es:

1. Exprimir al maximo shading y materiales en el renderer clasico estable.
2. Medir solo cuando una iteracion visual ya merezca consolidacion.
3. Introducir metadatos de superficie recien despues de cerrar esa mejora visual.
4. Mejorar silueta solo en superficie organica cercana.
5. Integrar fisica de materiales y organismos sobre esa base.

Resumen ejecutivo:

La simulacion sigue siendo cubica y barata.
La apariencia se vuelve organica, rica y escalable.
