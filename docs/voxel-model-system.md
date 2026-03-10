# Voxel Model System Guide

## Objetivo

Este documento explica como usar el sistema de Geometry, Model y `dve_model_data` que ya existe en el repo. La meta es que el equipo trate esta parte del engine como una capacidad real del motor, no como un ejemplo suelto del README.

Para una secuencia corta de authoring y validacion, ver [voxel-model-authoring-checklist.md](./voxel-model-authoring-checklist.md).

La fuente de verdad actual vive en:

- `packages/vlox/src/Voxels/Geometry/*`
- `packages/vlox/src/Voxels/Models/*`
- `packages/vlox/src/Voxels/Functions/Geometry/*`

La carpeta `External/geometry` no agrega capacidades nuevas y no debe usarse como referencia principal.

## Modelo Mental Rapido

La cadena real es esta:

1. La geometria define las piezas disponibles.
2. El modelo compone y transforma esas piezas.
3. El voxel inyecta inputs y estados via `dve_model_data`.

En la practica:

- `Geometry` describe nodos geometricos reutilizables.
- `Model` decide que geometria se usa en cada estado o condicion.
- `dve_model_data` conecta el voxel concreto con ese modelo y le pasa inputs.

## Tipos De Geometria Soportados

Definidos en [packages/vlox/src/Voxels/Geometry/VoxelGeometry.types.ts](../packages/vlox/src/Voxels/Geometry/VoxelGeometry.types.ts).

- `box`: volumen rectangular con seis caras.
- `quad`: plano de cuatro puntos.
- `triangle`: plano de tres puntos.
- `custom`: nodo especial para flujos avanzados o no cubicos.

Tambien soporta argumentos de tipo:

- `texture`
- `box-uv`
- `uv`
- `vector3`
- `int`
- `float`
- `boolean`
- `arg-list`

Eso les permite parametrizar texturas, UVs, rotaciones, offsets y grupos de argumentos sin duplicar geometria.

## Como Se Compone Un Modelo

Definido en [packages/vlox/src/Voxels/Models/VoxelModel.types.ts](../packages/vlox/src/Voxels/Models/VoxelModel.types.ts).

Un `VoxelModelData` tiene estas piezas importantes:

- `arguments`: parametros del modelo.
- `stateSchema`: estados binarios o enumerados del voxel.
- `relationsSchema`: condiciones basadas en vecinos.
- `stateNodes`: geometria que se activa para un estado dado.
- `conditonalNodes`: geometria que se activa por relaciones.

Cada entrada de `stateNodes` o `conditonalNodes` enlaza geometria concreta y puede aplicar:

- `position`
- `rotation`
- `scale`
- `flip`
- `cullingProcedure`
- `inputs`

Eso significa que una sola geometria se puede reutilizar muchas veces con distintas transformaciones, en vez de definir una geometria nueva para cada orientacion o variante.

## Flujo De Inputs

El voxel no necesita describir la forma completa. Solo necesita apuntar al modelo correcto y pasarle inputs.

La ruta real es:

1. El voxel define `dve_model_data.id`.
2. El voxel entrega `dve_model_data.inputs` por mod o variante.
3. El modelo referencia sus argumentos con `@argName`.
4. La compilacion de geometria resuelve esos valores y construye la variante final.

Archivos clave:

- [packages/vlox/src/Voxels/Functions/Geometry/BuildGeometryLUT.ts](../packages/vlox/src/Voxels/Functions/Geometry/BuildGeometryLUT.ts)
- [packages/vlox/src/Voxels/Functions/Geometry/Inputs/BuldInputs.ts](../packages/vlox/src/Voxels/Functions/Geometry/Inputs/BuldInputs.ts)

## Patrones De Uso Que Ya Pueden Repetir

### 1. Pieza Plana O Panel

Referencia:

- [packages/vlox/src/Voxels/Models/Defaults/PanelVoxelGeometry.ts](../packages/vlox/src/Voxels/Models/Defaults/PanelVoxelGeometry.ts)
- [packages/vlox/src/Voxels/Models/Defaults/PanelVoxelModels.ts](../packages/vlox/src/Voxels/Models/Defaults/PanelVoxelModels.ts)

Uso tipico:

- paneles delgados
- carteles
- superficies tipo alfombra
- piezas adosadas a una cara

Patron:

- una sola geometria base
- seis orientaciones posibles via `stateSchema`
- cambios por `rotation` y `position`

## 2. Pieza Decorativa Cruzada

Referencia:

- [packages/vlox/src/Voxels/Models/Defaults/PanelVoxelModels.ts](../packages/vlox/src/Voxels/Models/Defaults/PanelVoxelModels.ts)
- [packages/vlox/src/Voxels/Models/Defaults/Examples.ts](../packages/vlox/src/Voxels/Models/Defaults/Examples.ts)

Uso tipico:

- vegetacion tipo X
- cadenas visuales
- elementos delgados vistos desde varios angulos

Patron:

- dos `quad` diagonales dentro del mismo estado
- mismos inputs compartidos
- sin necesidad de geometria volumetrica completa

## 3. Pieza Compleja Orientable

Referencia:

- [packages/vlox/src/Voxels/Models/Defaults/StairVoxelModel.ts](../packages/vlox/src/Voxels/Models/Defaults/StairVoxelModel.ts)
- [packages/vlox/src/Voxels/Models/Defaults/Examples.ts](../packages/vlox/src/Voxels/Models/Defaults/Examples.ts)

Uso tipico:

- escaleras
- postes
- cercas
- piezas que dependen de orientacion y conexiones

Patron:

- varias geometrias por estado
- combinaciones de `placement`, `rotation` y conectividad
- uso de `relationsSchema` cuando el vecino importa

## Alcances Reales Para El Equipo

Con este sistema ustedes ya pueden:

- crear voxels no cubicos sin salir inmediatamente a meshes externas
- reutilizar una misma geometria con muchos materiales o variantes
- construir librerias de piezas voxel complejas y consistentes
- representar orientacion, conexiones y variantes sin duplicar todo el mesh
- mantener AO, culling y reglas del mesher dentro del flujo del engine

Eso hace viable una capa propia de assets voxel parametrizados, siempre que se mantenga la separacion correcta entre geometria base, modelo y voxel.

## Limites Que Conviene Tener Claros

Esto no significa automaticamente:

- importar cualquier mesh arbitraria del exterior y esperar que entre intacta al flujo voxel
- ignorar reglas de culling, AO o compilacion del LUT
- usar `External/geometry` como lugar de implementacion activa

Si hace falta salir del flujo normal, `custom` y `doNotBuildRules` abren una puerta, pero eso ya entra en una capa mas avanzada y exige revisar el pipeline de compilacion de geometria.

## Recomendacion De Trabajo

Para escalar mejor dentro del equipo, conviene mantener esta disciplina:

1. Definir geometria reusable primero.
2. Componer modelos a partir de esa geometria.
3. Hacer que el voxel solo entregue estado e inputs.

Eso evita duplicacion, reduce combinaciones innecesarias y mantiene mas claro donde vive cada decision.

## Nota Sobre `External/geometry`

`External/geometry` no debe reintroducir una segunda fuente de verdad. Si vuelve a existir material ahi, debe tratarse como referencia temporal y no como implementacion activa.

La regla para el equipo sigue siendo:

- la fuente de verdad vive en `packages/vlox/src/Voxels/Geometry`
- cualquier cambio funcional debe hacerse primero ahi
- una copia paralela en `External/*` solo se acepta si esta explicitamente documentada como referencia