---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 10 · Runtime styles / Estilos en tiempo de ejecución
info: Software Architecture – Architectural styles at runtime (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 10
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Architectural styles at Runtime" es="Estilos arquitectónicos en tiempo de ejecución" />

<div class="text-xl opacity-80"><T en="Behaviour" es="Comportamiento" /></div>

---

# <T en="Runtime - Behaviour" es="Estilos según comportamiento" />

<En>

- Also called: Components and connectors

</En>
<Es>

- Funcionamiento en tiempo de ejecución
- Componentes y conectores

</Es>

<En><img src="/images/runtime-behaviour-en.jpg" class="absolute mix-blend-multiply" style="left: 19.0%; top: 37.3%; width: 57.6%" /></En>
<Es><img src="/images/runtime-behaviour-es.jpg" class="absolute mix-blend-multiply" style="left: 26.1%; top: 46.8%; width: 57.6%" /></Es>

---
layout: section
---

# <T en="1st part. Basic and monolith styles" es="Primera parte Estilos básicos y monolitos" />

---
layout: section
---

# <T en="Data flow" es="Flujos de datos" />

<div class="text-sm opacity-80">

<En>

Batch · Pipes & Filters · Pipes & Filters with uniform interface

</En>
<Es>

Secuencial Batch · Pipes & Filters · Pipes & Filters Interfaz Uniforme

</Es>

</div>

---

# <T en="Batch" es="Secuencial - Batch" />

<En>

- Independent programs are executed sequentially
- Data is passed from one program to the next

</En>
<Es>

- Programas separados son ejecutados en orden
- Los datos deben pasarse de un programa al siguiente

</Es>

<DragDiagram class="mt-6" :width="900" :height="80" :box-width="150" :nodes="[
  { id: 'p1', en: 'Program 1', es: 'Programa 1', x: 100, y: 40, kind: 'code' },
  { id: 'p2', en: 'Program 2', es: 'Programa 2', x: 450, y: 40, kind: 'code' },
  { id: 'p3', en: 'Program 3', es: 'Programa 3', x: 800, y: 40, kind: 'code' },
]" :links="[
  { from: 'p1', to: 'p2', en: 'data', es: 'datos', connector: true },
  { from: 'p2', to: 'p3', en: 'data', es: 'datos', connector: true },
]" />

<div class="absolute right-14 bottom-8 flex items-end gap-4">
<div class="border border-black px-3 py-1 text-sm font-serif w-64"><b><T en="Note" es="Nota" /></b><br><T en="The batch style is the grandfather of the software architecture styles" es="El estilo secuencial (batch) es el abuelo de los estilos arquitectónicos" /></div>
<img src="/images/batch-grandfather.jpg" class="h-44" />
</div>

---

# <T en="Batch" es="Secuencial - Batch" />

<En>

- Elements:
  - Independent executable programs
- Constraints
  - Output of one stage is linked to input of the next
  - A program usually waits for the previous one to finish its execution

</En>
<Es>

- Elementos:
  - Programas ejecutables independientes
- Restricciones
  - Encadenar salida de un programa a entrada de otro
  - Normalmente, un programa debe esperar a que termine la ejecución el programa anterior

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="70" :box-width="150" :nodes="[
  { id: 'p1', en: 'Program 1', es: 'Programa 1', x: 100, y: 35, kind: 'code' },
  { id: 'p2', en: 'Program 2', es: 'Programa 2', x: 450, y: 35, kind: 'code' },
  { id: 'p3', en: 'Program 3', es: 'Programa 3', x: 800, y: 35, kind: 'code' },
]" :links="[
  { from: 'p1', to: 'p2', en: 'data', es: 'datos', connector: true },
  { from: 'p2', to: 'p3', en: 'data', es: 'datos', connector: true },
]" />
</div>

---

# <T en="Batch" es="Secuencial - Batch" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Low coupling between components
  - Re-configurability
  - Debugging
    - It is possible to debug each input independently

</En>
<Es>

- Ventajas
  - Débil acoplamiento entre componentes
  - Re-configurabilidad
  - Depuración
    - Se puede depurar cada entrada de forma independiente

</Es>

</div>
<div>

<En>

- Challenges
  - No interactive interface
  - Requires external intervention
  - No support for concurrency
    - Low throughput
  - High latency

</En>
<Es>

- Retos
  - No proporciona una interfaz interactiva
  - Requiere intervención externa
  - No hay soporte para concurrencia
    - Baja productividad (*throughput*)
  - Alta latencia

</Es>

<div class="border border-black px-3 py-1 text-xs mt-2">
<b><T en="Definitions" es="Definiciones" /></b><br>
<T en="Throughput: the rate at which a system processes work. Example: jobs per second" es="Productividad (throughput): velocidad a la que el sistema procesa trabajo. Ejemplo: trabajos por segundo" /><br>
<T en="Latency: the delay of one process. Example: 2 seconds" es="Latencia: retardo de un proceso. Ejemplo: 2 segundos" />
</div>

</div>
</div>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="70" :box-width="150" :nodes="[
  { id: 'p1', en: 'Program 1', es: 'Programa 1', x: 100, y: 35, kind: 'code' },
  { id: 'p2', en: 'Program 2', es: 'Programa 2', x: 450, y: 35, kind: 'code' },
  { id: 'p3', en: 'Program 3', es: 'Programa 3', x: 800, y: 35, kind: 'code' },
]" :links="[
  { from: 'p1', to: 'p2', en: 'data', es: 'datos', connector: true },
  { from: 'p2', to: 'p3', en: 'data', es: 'datos', connector: true },
]" />
</div>

---

# Pipes & Filters

<En>

- Data flows through pipes and is processed by filters

</En>
<Es>

- Datos fluyen a través de tuberías (pipes) y son procesados mediante filtros

</Es>

<div class="absolute left-14 top-36 w-[520px]">
<DragDiagram :width="520" :height="150" :box-width="96" :nodes="[
  { id: 'f1', en: 'Filter', es: 'Filtro', x: 56, y: 75 },
  { id: 'f2', en: 'Filter', es: 'Filtro', x: 156, y: 30 },
  { id: 'f3', en: 'Filter', es: 'Filtro', x: 156, y: 120 },
  { id: 'f4', en: 'Filter', es: 'Filtro', x: 312, y: 75 },
  { id: 'f5', en: 'Filter', es: 'Filtro', x: 464, y: 75 },
]" :links="[
  { from: 'f1', to: 'f2', connector: true }, { from: 'f1', to: 'f3', connector: true },
  { from: 'f2', to: 'f4', connector: true }, { from: 'f3', to: 'f4', connector: true },
  { from: 'f4', to: 'f5', connector: true },
]" />
</div>

<img src="/images/pipes-filters-3-en.jpg" class="absolute right-14 bottom-8 h-60" />

---

# Pipes & Filters

<En>

- Elements
  - Filter: component that transforms data
    - Filters can be executed concurrently
    - Types of filters:
      - Data sources (input to the system)
      - Flow
      - Sinks (output of the system)
  - Pipe: Takes output data from one filter to the input of another filter
    - Properties to consider:
      - Buffer size
      - Data format
      - Interaction protocol

</En>
<Es>

- Elementos
  - Filtro: componente que transforma los datos.
    - Los filtros pueden ejecutarse concurrentemente
    - Tipos de filtros
      - Fuentes de datos (entrada al sistema)
      - Flujo
      - Sumideros (sinks) (salida del sistema)
  - Tubería (Pipe): Lleva datos de salida de un filtro a entrada de otro filtro
    - Propiedades a considerar:
      - Tamaño de búffer
      - Formato de datos
      - Protocolo de interacción

</Es>

<div class="absolute right-10 bottom-6 w-[460px]">
<DragDiagram :width="460" :height="150" :box-width="96" :legend="false" :nodes="[
  { id: 'f1', en: 'Filter', es: 'Filtro', x: 56, y: 75 },
  { id: 'f2', en: 'Filter', es: 'Filtro', x: 138, y: 30 },
  { id: 'f3', en: 'Filter', es: 'Filtro', x: 138, y: 120 },
  { id: 'f4', en: 'Filter', es: 'Filtro', x: 276, y: 75 },
  { id: 'f5', en: 'Filter', es: 'Filtro', x: 404, y: 75 },
]" :links="[
  { from: 'f1', to: 'f2', connector: true }, { from: 'f1', to: 'f3', connector: true },
  { from: 'f2', to: 'f4', connector: true }, { from: 'f3', to: 'f4', connector: true },
  { from: 'f4', to: 'f5', connector: true },
]" />
</div>

---

# Pipes & Filters

<En>

- Constraints
  - Pipes connect outputs from one filter to inputs of other filters
  - Filters must agree on the exchange format they admit

</En>
<Es>

- Restricciones
  - Tuberías conectan salidas de un filtro a entrada de otro
  - Los filtros deben estar de acuerdo sobre los formatos que admiten

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="170" :box-width="120" :nodes="[
  { id: 'f1', en: 'Filter', es: 'Filtro', x: 68, y: 85 },
  { id: 'f2', en: 'Filter', es: 'Filtro', x: 270, y: 40 },
  { id: 'f3', en: 'Filter', es: 'Filtro', x: 270, y: 130 },
  { id: 'f4', en: 'Filter', es: 'Filtro', x: 540, y: 85 },
  { id: 'f5', en: 'Filter', es: 'Filtro', x: 832, y: 85 },
]" :links="[
  { from: 'f1', to: 'f2', connector: true }, { from: 'f1', to: 'f3', connector: true },
  { from: 'f2', to: 'f4', connector: true }, { from: 'f3', to: 'f4', connector: true },
  { from: 'f4', to: 'f5', connector: true },
]" />
</div>

---

# Pipes & Filters

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Better understanding of global system
    - Total behavior = sum of each filter behavior
  - Reusability:
    - Filters can be recombined
  - Evolution and extensibility:
    - It is possible to create/add new filters
    - It is possible to substitute old filters by new ones
  - Testability
    - Independent verification of each filter
  - Performance
    - It enables concurrent execution of filters

</En>
<Es>

- Ventajas
  - Comprensión global sistema
    - Comportamiento total = suma comportamiento de cada filtro
  - Reconfiguración:
    - Filtros pueden recombinarse
  - Evolución y extensibilidad:
    - Crear/añadir nuevos filtros
    - Se pueden sustituir filtros viejos por nuevos
  - Testabilidad
    - Verificación independiente de cada filtro
  - Rendimiento
    - Permite ejecución concurrente entre filtros

</Es>

</div>
<div>

<En>

- Challenges
  - Possible delays with long pipes
  - It can be difficult to pass complex data structures
  - No interactivity
    - A filter cannot interact with its environment
  - Backpressure
    - Consumers receive more data than they can process

</En>
<Es>

- Retos
  - Posibles retardos si hay tuberías largas
  - Difícil pasar estructuras de datos complejas
  - No hay interactividad
    - Un filtro no puede interactuar con su entorno
  - Contrapresión (*backpressure*)
    - Los consumidores reciben más datos de los que pueden procesar

</Es>

<div class="mt-2 w-[420px]">
<DragDiagram :width="420" :height="150" :box-width="96" :legend="false" :nodes="[
  { id: 'f1', en: 'Filter', es: 'Filtro', x: 56, y: 75 },
  { id: 'f2', en: 'Filter', es: 'Filtro', x: 126, y: 30 },
  { id: 'f3', en: 'Filter', es: 'Filtro', x: 126, y: 120 },
  { id: 'f4', en: 'Filter', es: 'Filtro', x: 252, y: 75 },
  { id: 'f5', en: 'Filter', es: 'Filtro', x: 364, y: 75 },
]" :links="[
  { from: 'f1', to: 'f2', connector: true }, { from: 'f1', to: 'f3', connector: true },
  { from: 'f2', to: 'f4', connector: true }, { from: 'f3', to: 'f4', connector: true },
  { from: 'f4', to: 'f5', connector: true },
]" />
</div>

</div>
</div>

---

# Pipes & Filters

<En>

- Examples & Applications
  - Unix
    - who | wc -l
  - Yahoo Pipes
  - Java Streams
  - Flow based programming
    - https://en.wikipedia.org/wiki/Flow-based_programming
  - Stream programming

</En>
<Es>

- Aplicaciones
  - Unix
    - who | wc -l
  - Yahoo Pipes
  - Java Streams
  - Flow based programming
    - https://en.wikipedia.org/wiki/Flow-based_programming
  - Stream programming

</Es>

<div class="absolute right-10 bottom-6 w-[420px]">
<DragDiagram :width="420" :height="150" :box-width="96" :legend="false" :nodes="[
  { id: 'f1', en: 'Filter', es: 'Filtro', x: 56, y: 75 },
  { id: 'f2', en: 'Filter', es: 'Filtro', x: 126, y: 30 },
  { id: 'f3', en: 'Filter', es: 'Filtro', x: 126, y: 120 },
  { id: 'f4', en: 'Filter', es: 'Filtro', x: 252, y: 75 },
  { id: 'f5', en: 'Filter', es: 'Filtro', x: 364, y: 75 },
]" :links="[
  { from: 'f1', to: 'f2', connector: true }, { from: 'f1', to: 'f3', connector: true },
  { from: 'f2', to: 'f4', connector: true }, { from: 'f3', to: 'f4', connector: true },
  { from: 'f4', to: 'f5', connector: true },
]" />
</div>

---

# <T en="Pipes & Filters - uniform interface" es="Pipes & Filters - interfaz uniforme" />

<En>

- Variant of Pipes & Filters where filters have the same interface
- Elements
  - The same as in Pipes & Filters
- Constraints
  - Filters must have a uniform interface

</En>
<Es>

- Variación de *Pipes &* *Filters* en la que los filtros tienen la misma interfaz
- Elementos
  - Los mismos que en Pipes & Filters
- Restricciones
  - Los filtros deben tener una interfaz uniforme

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="170" :box-width="120" :nodes="[
  { id: 'f1', en: 'Filter', es: 'Filtro', x: 68, y: 85 },
  { id: 'f2', en: 'Filter', es: 'Filtro', x: 270, y: 40 },
  { id: 'f3', en: 'Filter', es: 'Filtro', x: 270, y: 130 },
  { id: 'f4', en: 'Filter', es: 'Filtro', x: 540, y: 85 },
  { id: 'f5', en: 'Filter', es: 'Filtro', x: 832, y: 85 },
]" :links="[
  { from: 'f1', to: 'f2', connector: true, en: 'text', es: 'texto' }, { from: 'f1', to: 'f3', connector: true, en: 'text', es: 'texto' },
  { from: 'f2', to: 'f4', connector: true, en: 'text', es: 'texto' }, { from: 'f3', to: 'f4', connector: true, en: 'text', es: 'texto' },
  { from: 'f4', to: 'f5', connector: true, en: 'text', es: 'texto' },
]" />
</div>

---

# <T en="Pipes & Filters - uniform interface" es="Pipes & Filters - interfaz uniforme" />

<En>

- Advantages:
  - Independent development of filters
    - Easier because the interface is known
  - Re-configurability
  - Facilitates system understanding
- Challenges:
  - Performance can be affected if data have to be converted to the uniform interface
    - Marshalling

</En>
<Es>

- Ventajas:
  - Facilita desarrollo independiente de filtros
    - Más fácil porque el interfaz es conocido
  - Reconfigurabilidad
  - Facilita la comprensión del sistema
- Retos:
  - Empeora rendimiento si los datos deben transformarse desde su representación original
    - Marshalling

</Es>

<div class="absolute right-10 bottom-6 w-[460px]">
<DragDiagram :width="460" :height="150" :box-width="96" :legend="false" :nodes="[
  { id: 'f1', en: 'Filter', es: 'Filtro', x: 56, y: 75 },
  { id: 'f2', en: 'Filter', es: 'Filtro', x: 138, y: 30 },
  { id: 'f3', en: 'Filter', es: 'Filtro', x: 138, y: 120 },
  { id: 'f4', en: 'Filter', es: 'Filtro', x: 276, y: 75 },
  { id: 'f5', en: 'Filter', es: 'Filtro', x: 404, y: 75 },
]" :links="[
  { from: 'f1', to: 'f2', connector: true, en: 'text', es: 'texto' }, { from: 'f1', to: 'f3', connector: true, en: 'text', es: 'texto' },
  { from: 'f2', to: 'f4', connector: true, en: 'text', es: 'texto' }, { from: 'f3', to: 'f4', connector: true, en: 'text', es: 'texto' },
  { from: 'f4', to: 'f5', connector: true, en: 'text', es: 'texto' },
]" />
</div>

---

# <T en="Pipes & Filters - uniform interface" es="Pipes & Filters - interfaz uniforme" />

<En>

- Examples:
  - Unix operating system
    - Programs with a text input (*stdin*) and 2 text outputs (*stdout* y *stderr*)
  - Web architecture: REST

</En>
<Es>

- Ejemplos:
  - Sistema operativo Unix
    - Programas con una entrada (*stdin*) y dos salidas (*stdout* y *stderr*)
  - Arquitectura de la Web: REST

</Es>

<div class="absolute right-10 bottom-6 w-[460px]">
<DragDiagram :width="460" :height="150" :box-width="96" :legend="false" :nodes="[
  { id: 'f1', en: 'Filter', es: 'Filtro', x: 56, y: 75 },
  { id: 'f2', en: 'Filter', es: 'Filtro', x: 138, y: 30 },
  { id: 'f3', en: 'Filter', es: 'Filtro', x: 138, y: 120 },
  { id: 'f4', en: 'Filter', es: 'Filtro', x: 276, y: 75 },
  { id: 'f5', en: 'Filter', es: 'Filtro', x: 404, y: 75 },
]" :links="[
  { from: 'f1', to: 'f2', connector: true, en: 'text', es: 'texto' }, { from: 'f1', to: 'f3', connector: true, en: 'text', es: 'texto' },
  { from: 'f2', to: 'f4', connector: true, en: 'text', es: 'texto' }, { from: 'f3', to: 'f4', connector: true, en: 'text', es: 'texto' },
  { from: 'f4', to: 'f5', connector: true, en: 'text', es: 'texto' },
]" />
</div>

---
layout: section
---

# <T en="Job organization" es="Organización del trabajo" />

<div class="text-sm opacity-80">

<En>

Master-Slave

</En>
<Es>

Master-Slave

</Es>

</div>

---

# Master-Slave

<En>

- Master divides work in sub-tasks
- Assigns each sub-task to different nodes
- The computational result is obtained as the combination of the slaves results results

</En>
<Es>

- Maestro divide el trabajo en subtareas
- Asigna cada subtarea a diferentes nodos
- El resultado computacional se obtiene a partir de los resultados de los nodos esclavos

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[760px]">
<DragDiagram :width="760" :height="200" :box-width="120" :nodes="[
  { id: 'pb', en: 'Problem', es: 'Problema', x: 70, y: 35, kind: 'data' },
  { id: 'm', en: 'Master', es: 'Maestro (master)', x: 380, y: 35, w: 140 },
  { id: 'sol', en: 'Solution', es: 'Solución', x: 690, y: 35, kind: 'result' },
  { id: 's1', en: 'Slave 1', es: 'Esclavo 1', x: 129, y: 175, kind: 'server' },
  { id: 's2', en: 'Slave 2', es: 'Esclavo 2', x: 380, y: 175, kind: 'server' },
  { id: 'sn', en: 'Slave N', es: 'Esclavo N', x: 630, y: 175, kind: 'server' },
]" :links="[
  { from: 'pb', to: 'm' }, { from: 'm', to: 'sol' },
  { from: 'm', to: 's1', both: true, en: 'task 1 / result 1', es: 'tarea 1 / resultado 1' },
  { from: 'm', to: 's2', both: true, en: 'task 2 / result 2', es: 'tarea 2 / resultado 2' },
  { from: 'm', to: 'sn', both: true, en: 'task N / result N', es: 'tarea N / resultado N' },
]" />
</div>

---

# Master-Slave

<En>

- Elements
  - Master: Coordinates execution
  - Slave: does a task and returns the result
- Constraints
  - Slave nodes are only in charge of the computation
  - Control is done by the Master node

</En>
<Es>

- Elementos
  - Master: Se encarga de coordinar la ejecución
  - Slave: realiza una tarea y devuelte un resultado
- Restricciones
  - Los *slave* se encargan únicamente de realizar la computación
  - El control es realizado desde el nodo *Master*

</Es>

<div class="absolute right-10 bottom-6 w-[520px]">
<DragDiagram :width="520" :height="180" :box-width="112" :legend="false" :nodes="[
  { id: 'pb', en: 'Problem', es: 'Problema', x: 66, y: 35, kind: 'data' },
  { id: 'm', en: 'Master', es: 'Maestro (master)', x: 260, y: 35, w: 132 },
  { id: 'sol', en: 'Solution', es: 'Solución', x: 454, y: 35, kind: 'result' },
  { id: 's1', en: 'Slave 1', es: 'Esclavo 1', x: 88, y: 155, kind: 'server' },
  { id: 's2', en: 'Slave 2', es: 'Esclavo 2', x: 260, y: 155, kind: 'server' },
  { id: 'sn', en: 'Slave N', es: 'Esclavo N', x: 431, y: 155, kind: 'server' },
]" :links="[
  { from: 'pb', to: 'm' }, { from: 'm', to: 'sol' },
  { from: 'm', to: 's1', both: true }, { from: 'm', to: 'sn', both: true },
  { from: 'm', to: 's2', both: true, en: 'tasks / results', es: 'tareas / resultados' },
]" />
</div>

---

# Master-Slave

<En>

- Advantages
  - Parallel computation
  - Fault tolerance
- Challenges
  - Difficult to coordinate work between *slaves*
  - Dependency on Master node
  - Dependency on physical configuration

</En>
<Es>

- Ventajas
  - Computación paralela
  - Tolerancia a fallos
- Retos
  - Dificultad de coordinación entre nodos *slave*
  - Dependencia de nodo *Master*
  - Dependencia de configuración física

</Es>

<div class="absolute right-10 bottom-6 w-[520px]">
<DragDiagram :width="520" :height="180" :box-width="112" :legend="false" :nodes="[
  { id: 'pb', en: 'Problem', es: 'Problema', x: 66, y: 35, kind: 'data' },
  { id: 'm', en: 'Master', es: 'Maestro (master)', x: 260, y: 35, w: 132 },
  { id: 'sol', en: 'Solution', es: 'Solución', x: 454, y: 35, kind: 'result' },
  { id: 's1', en: 'Slave 1', es: 'Esclavo 1', x: 88, y: 155, kind: 'server' },
  { id: 's2', en: 'Slave 2', es: 'Esclavo 2', x: 260, y: 155, kind: 'server' },
  { id: 'sn', en: 'Slave N', es: 'Esclavo N', x: 431, y: 155, kind: 'server' },
]" :links="[
  { from: 'pb', to: 'm' }, { from: 'm', to: 'sol' },
  { from: 'm', to: 's1', both: true }, { from: 'm', to: 'sn', both: true },
  { from: 'm', to: 's2', both: true, en: 'tasks / results', es: 'tareas / resultados' },
]" />
</div>

---

# Master-Slave

<En>

- Applications:
  - Process control systems
  - Embedded systems
  - Fault tolerant systems
  - Search systems

</En>
<Es>

- Aplicaciones:
  - Sistemas de control de procesos
  - Sistemas empotrados
  - Sistemas tolerantes a fallos
  - Sistemas de búsqueda de soluciones precisas

</Es>

<div class="absolute right-10 bottom-6 w-[520px]">
<DragDiagram :width="520" :height="180" :box-width="112" :legend="false" :nodes="[
  { id: 'pb', en: 'Problem', es: 'Problema', x: 66, y: 35, kind: 'data' },
  { id: 'm', en: 'Master', es: 'Maestro (master)', x: 260, y: 35, w: 132 },
  { id: 'sol', en: 'Solution', es: 'Solución', x: 454, y: 35, kind: 'result' },
  { id: 's1', en: 'Slave 1', es: 'Esclavo 1', x: 88, y: 155, kind: 'server' },
  { id: 's2', en: 'Slave 2', es: 'Esclavo 2', x: 260, y: 155, kind: 'server' },
  { id: 'sn', en: 'Slave N', es: 'Esclavo N', x: 431, y: 155, kind: 'server' },
]" :links="[
  { from: 'pb', to: 'm' }, { from: 'm', to: 'sol' },
  { from: 'm', to: 's1', both: true }, { from: 'm', to: 'sn', both: true },
  { from: 'm', to: 's2', both: true, en: 'tasks / results', es: 'tareas / resultados' },
]" />
</div>

---
layout: section
---

# <T en="Interactive systems" es="Sistemas interactivos" />

<div class="text-sm opacity-80">

<En>

MVC: Model - view - controller · MVC variants · PAC: Presentation - Abstraction - Control

</En>
<Es>

MVC: Modelo - vista - controlador · Variaciones de MVC · PAC: Presentación - Abstracción - Control · DCI : Datos - Contexto - Interacción

</Es>

</div>

---

# MVC

<En>

- MVC: Model - View - Controller
  - Proposed by Trygve Reenskaug (end of 70’s)
  - Popular solution for GUIs
  - Controller separates model from view
  - *"Mental model"* offered through views

</En>
<Es>

- MVC: Modelo - Vista - Controlador
  - Trygve Reenskaug, finales de los 70
- Solución popular para GUIs
  - Controlador separa modelo de la vista que se ofrece al usuario
  - El usuario trabaja con "*modelo mental*" del modelo real, que sólo se ofrece a través de vistas

</Es>

<div class="absolute right-10 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="290" :box-width="140" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 55, y: 130, w: 100, kind: 'human' },
  { id: 'v1', en: 'View 1: icons', es: 'Vista 1: iconos', x: 265, y: 40, w: 140, kind: 'interface' },
  { id: 'v2', en: 'View 2: 3D scene', es: 'Vista 2: escena 3D', x: 265, y: 130, w: 140, kind: 'interface' },
  { id: 'c', en: 'Controller', es: 'Controlador', x: 265, y: 255, w: 140 },
  { id: 'm', en: 'Model: cube, sphere, cone', es: 'Modelo: cubo, esfera, cono', x: 478, y: 130, w: 150, kind: 'data' },
]" :links="[
  { from: 'v1', to: 'user', en: 'mental model', es: 'modelo mental' }, { from: 'v2', to: 'user' },
  { from: 'user', to: 'c', en: 'events', es: 'eventos' },
  { from: 'c', to: 'v2', en: 'updates', es: 'actualiza' }, { from: 'c', to: 'm', en: 'updates', es: 'actualiza' },
  { from: 'm', to: 'v1', en: 'state', es: 'estado', dashed: true }, { from: 'm', to: 'v2', dashed: true },
]" />
</div>

---

# MVC

<En>

- Model: Business logic and state
- View: Shows data to the user
- Controller: Coordinates interaction, views and model

</En>
<Es>

- Modelo: Lógica de negocio y estado
- Vista: Muestra datos al usuario
- Controlador: Coordina interacción, vistas y modelo

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[620px]">
<DragDiagram :width="620" :height="290" :box-width="140" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 57, y: 130, w: 100, kind: 'human' },
  { id: 'v1', en: 'View 1: icons', es: 'Vista 1: iconos', x: 293, y: 40, w: 140, kind: 'interface' },
  { id: 'v2', en: 'View 2: 3D scene', es: 'Vista 2: escena 3D', x: 293, y: 130, w: 140, kind: 'interface' },
  { id: 'c', en: 'Controller', es: 'Controlador', x: 293, y: 255, w: 140 },
  { id: 'm', en: 'Model: cube, sphere, cone', es: 'Modelo: cubo, esfera, cono', x: 538, y: 130, w: 150, kind: 'data' },
]" :links="[
  { from: 'v1', to: 'user', en: 'mental model', es: 'modelo mental' }, { from: 'v2', to: 'user' },
  { from: 'user', to: 'c', en: 'events', es: 'eventos' },
  { from: 'c', to: 'v2', en: 'updates', es: 'actualiza' }, { from: 'c', to: 'm', en: 'updates', es: 'actualiza' },
  { from: 'm', to: 'v1', en: 'state', es: 'estado', dashed: true }, { from: 'm', to: 'v2', dashed: true },
]" />
</div>

---

# MVC

<En>

- Elements
  - Model: represents business logic and state
  - View: Offers state representation to the user
  - Controller: Coordinates interaction, views and model

</En>
<Es>

- Elementos
  - Modelo
    - Representa lógica de negocio y estado
    - Enlace con almacén de datos y actualización
  - Vista
    - Muestra contenidos de un modelo
  - Controlador
    - Recibe interacciones del usuario con la vista
    - Coordina acciones a realizar por modelo
    - Creación/coordinación de vistas

</Es>

<div class="absolute right-8 bottom-6 w-[470px]">
<DragDiagram :width="470" :height="290" :box-width="140" :legend="false" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 55, y: 130, w: 100, kind: 'human' },
  { id: 'v1', en: 'View 1: icons', es: 'Vista 1: iconos', x: 222, y: 40, w: 140, kind: 'interface' },
  { id: 'v2', en: 'View 2: 3D scene', es: 'Vista 2: escena 3D', x: 222, y: 130, w: 140, kind: 'interface' },
  { id: 'c', en: 'Controller', es: 'Controlador', x: 222, y: 255, w: 140 },
  { id: 'm', en: 'Model: cube, sphere, cone', es: 'Modelo: cubo, esfera, cono', x: 388, y: 130, w: 150, kind: 'data' },
]" :links="[
  { from: 'v1', to: 'user', en: 'mental model', es: 'modelo mental' }, { from: 'v2', to: 'user' },
  { from: 'user', to: 'c', en: 'events', es: 'eventos' },
  { from: 'c', to: 'v2', en: 'updates', es: 'actualiza' }, { from: 'c', to: 'm', en: 'updates', es: 'actualiza' },
  { from: 'm', to: 'v1', en: 'state', es: 'estado', dashed: true }, { from: 'm', to: 'v2', dashed: true },
]" />
</div>

---

# MVC

<En>

- Constraints
  - Controller processes user events
    - Creates/removes views
    - Handles interaction
  - Views only show values
  - Models are independent of controllers/views

</En>
<Es>

- Restricciones
  - El controlador se encarga de procesar los eventos del usuario
  - La vista se encarga únicamente de mostrar valores del modelo
  - Modelo es independiente de controladores/vistas

</Es>

<div class="absolute right-8 bottom-6 w-[470px]">
<DragDiagram :width="470" :height="290" :box-width="140" :legend="false" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 55, y: 130, w: 100, kind: 'human' },
  { id: 'v1', en: 'View 1: icons', es: 'Vista 1: iconos', x: 222, y: 40, w: 140, kind: 'interface' },
  { id: 'v2', en: 'View 2: 3D scene', es: 'Vista 2: escena 3D', x: 222, y: 130, w: 140, kind: 'interface' },
  { id: 'c', en: 'Controller', es: 'Controlador', x: 222, y: 255, w: 140 },
  { id: 'm', en: 'Model: cube, sphere, cone', es: 'Modelo: cubo, esfera, cono', x: 388, y: 130, w: 150, kind: 'data' },
]" :links="[
  { from: 'v1', to: 'user', en: 'mental model', es: 'modelo mental' }, { from: 'v2', to: 'user' },
  { from: 'user', to: 'c', en: 'events', es: 'eventos' },
  { from: 'c', to: 'v2', en: 'updates', es: 'actualiza' }, { from: 'c', to: 'm', en: 'updates', es: 'actualiza' },
  { from: 'm', to: 'v1', en: 'state', es: 'estado', dashed: true }, { from: 'm', to: 'v2', dashed: true },
]" />
</div>

---

# MVC

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Supports multiple views of the same model
  - Views synchronization
  - Separation of concerns
    - Interaction (controller), state (model)
  - It is easy to create new views and controllers
  - Easy to modify *look & feel*
  - Creation of generic frameworks

</En>
<Es>

- Ventajas
  - Múltiples vistas del mismo modelo
  - Sincronización de vistas
  - Separación de incumbencias
    - Interacción (controlador), funcionalidad (modelo)
  - Facilidad para crear nuevas vistas y controladores
    - Intercambiar *look &* *feel*
  - Potencial para creación de marcos genéricos

</Es>

</div>
<div>

<En>

- Challenges
  - More complex development of GUIs
  - Coupling between controllers and views
  - Controllers and views depend on the model interface
  - Some difficulties for GUI tools

</En>
<Es>

- Retos
  - Mayor complejidad en el desarrollo de GUIs
  - Acoplamiento entre controladores y vistas
  - Controladores y vistas dependen de la interfaz del modelo
  - Dificultades con herramientas GUI

</Es>

</div>
</div>

---

# MVC

<En>

- Applications
  - Lots of web frameworks follow MVC
    - Ruby on Rails, Spring MVC, Play, etc.
  - Some variants
    - Push: controllers send orders to views
      - Ruby on Rails, Struts1
    - Pull: controllers receive orders from views
      - Play framework, Struts2

</En>
<Es>

- Aplicaciones
  - Muchos marcos de aplicación Web siguen MVC
    - Ruby on Rails, Spring MVC, Play, etc.
  - Diferencia
    - Push: el controlador envía órdenes a la vista
      - Ruby on Rails, Struts1
    - Pull: el controlador recibe órdenes de la vista
      - Play! Framework, Struts2

</Es>

<div class="absolute right-8 bottom-6 w-[420px]">
<DragDiagram :width="470" :height="290" :box-width="140" :legend="false" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 55, y: 130, w: 100, kind: 'human' },
  { id: 'v1', en: 'View 1: icons', es: 'Vista 1: iconos', x: 222, y: 40, w: 140, kind: 'interface' },
  { id: 'v2', en: 'View 2: 3D scene', es: 'Vista 2: escena 3D', x: 222, y: 130, w: 140, kind: 'interface' },
  { id: 'c', en: 'Controller', es: 'Controlador', x: 222, y: 255, w: 140 },
  { id: 'm', en: 'Model: cube, sphere, cone', es: 'Modelo: cubo, esfera, cono', x: 388, y: 130, w: 150, kind: 'data' },
]" :links="[
  { from: 'v1', to: 'user', en: 'mental model', es: 'modelo mental' }, { from: 'v2', to: 'user' },
  { from: 'user', to: 'c', en: 'events', es: 'eventos' },
  { from: 'c', to: 'v2', en: 'updates', es: 'actualiza' }, { from: 'c', to: 'm', en: 'updates', es: 'actualiza' },
  { from: 'm', to: 'v1', en: 'state', es: 'estado', dashed: true }, { from: 'm', to: 'v2', dashed: true },
]" />
</div>

---

# <T en="MVC variants" es="Variaciones de MVC" />

<En>

- PAC
- Model-View-Presenter
- Model View ViewModel
- Model View Update
- ...

</En>
<Es>

- PAC
- Model-View-Presenter
- Model View ViewModel
- Model View Update
- ...

</Es>

<div class="absolute right-8 bottom-6 w-[520px]">
<DragDiagram :width="520" :height="290" :box-width="140" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 55, y: 130, w: 100, kind: 'human' },
  { id: 'v1', en: 'View 1: icons', es: 'Vista 1: iconos', x: 246, y: 40, w: 140, kind: 'interface' },
  { id: 'v2', en: 'View 2: 3D scene', es: 'Vista 2: escena 3D', x: 246, y: 130, w: 140, kind: 'interface' },
  { id: 'c', en: 'Controller', es: 'Controlador', x: 246, y: 255, w: 140 },
  { id: 'm', en: 'Model: cube, sphere, cone', es: 'Modelo: cubo, esfera, cono', x: 438, y: 130, w: 150, kind: 'data' },
]" :links="[
  { from: 'v1', to: 'user', en: 'mental model', es: 'modelo mental' }, { from: 'v2', to: 'user' },
  { from: 'user', to: 'c', en: 'events', es: 'eventos' },
  { from: 'c', to: 'v2', en: 'updates', es: 'actualiza' }, { from: 'c', to: 'm', en: 'updates', es: 'actualiza' },
  { from: 'm', to: 'v1', en: 'state', es: 'estado', dashed: true }, { from: 'm', to: 'v2', dashed: true },
]" />
</div>

---

# PAC

<En>

- PAC: Presentation-Abstraction-Control
  - Hierarchy of agents
  - Each agent contains 3 components

</En>
<Es>

- PAC: Presentación-Abstracción-Control
  - Jerarquía de agentes
  - Cada agente contiene 3 componentes

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="240" :box-width="100" :nodes="[
  { id: 'at', en: 'Abstraction', es: 'Abstracción', x: 325, y: 62, w: 108, kind: 'data' },
  { id: 'ct', en: 'Control', es: 'Control', x: 450, y: 62, w: 100 },
  { id: 'pt', en: 'Presentation', es: 'Presentación', x: 575, y: 62, w: 108, kind: 'interface' },
  { id: 'al', en: 'Abstraction', es: 'Abstracción', x: 67, y: 205, w: 108, kind: 'data' },
  { id: 'cl', en: 'Control', es: 'Control', x: 192, y: 205, w: 100 },
  { id: 'pl', en: 'Presentation', es: 'Presentación', x: 317, y: 205, w: 108, kind: 'interface' },
  { id: 'ar', en: 'Abstraction', es: 'Abstracción', x: 583, y: 205, w: 108, kind: 'data' },
  { id: 'cr', en: 'Control', es: 'Control', x: 708, y: 205, w: 100 },
  { id: 'pr', en: 'Presentation', es: 'Presentación', x: 833, y: 205, w: 108, kind: 'interface' },
]" :links="[
  { from: 'ct', to: 'at', both: true }, { from: 'ct', to: 'pt', both: true },
  { from: 'cl', to: 'al', both: true }, { from: 'cl', to: 'pl', both: true },
  { from: 'cr', to: 'ar', both: true }, { from: 'cr', to: 'pr', both: true },
  { from: 'ct', to: 'cl', both: true }, { from: 'ct', to: 'cr', both: true },
]" :groups="[
  { id: 'gt', en: 'PAC agent', es: 'Agente PAC', nodes: ['at', 'ct', 'pt'] },
  { id: 'gl', en: 'PAC agent', es: 'Agente PAC', nodes: ['al', 'cl', 'pl'] },
  { id: 'gr', en: 'PAC agent', es: 'Agente PAC', nodes: ['ar', 'cr', 'pr'] },
]" />
</div>

---

# <T en="PAC" es="PAC" />

<En><img src="/images/pac-2-en.jpg" class="absolute mix-blend-multiply" style="left: 8.7%; top: 15.0%; width: 86.6%" /></En>
<Es><img src="/images/pac-2-es.jpg" class="absolute mix-blend-multiply" style="left: 11.6%; top: 15.0%; width: 88.1%" /></Es>

---

# PAC

<En>

- Elements
  - Agents with
    - Presentation: visualization aspects
    - Abstraction: data model of an agent
    - Control: connects presentation and abstraction components and enables communication between agents
  - Hierarchical relationship between agents
- Constraints
  - Each agent is in charge of some functionality
  - No direct communication between abstraction and presentation in each agent
  - Communication through the control component

</En>
<Es>

- Elementos
  - Agentes con
    - Presentación: aspecto de visualización
    - Abstracción: modelo de datos de un agente
    - Control: conecta los componentes anteriores y permite la comunicación entre agentes
  - Relación jerárquica entre agentes
- Restricciones
  - Cada agente se encarga de un aspecto de la funcionalidad
  - En cada agente no hay comunicación directa entre Abstracción y Presentación
  - Comunicación a través de componente de control

</Es>



---

# PAC

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Separation of concerns
    - Identifies functionalities
  - Support for changes and extensions
    - It is possible to modify an agent without affecting others
  - Multitask
    - Agents can reside in different threads, processes or machines

</En>
<Es>

- Ventajas
  - Separación de responsabilidades
  - Soporte para cambios y extensiones
    - modificar un agente sin modificar el resto
  - Multitarea
    - Los agentes pueden ejecutarse en paralelo

</Es>

</div>
<div>

<En>

- Challenges
  - Complexity of the system
    - Too many agents create a complex structure that is difficult to maintain
  - Complexity of the control components
    - The control components handle the communication
    - Their quality is essential for the quality of the system
  - Performance
    - Communication overhead between agents

</En>
<Es>

- Retos
  - Complejidad del sistema
    - Demasiados agentes generan una estructura compleja y difícil de mantener
  - Complejidad de los componentes de control
    - Los componentes de control gestionan la comunicación
    - Su calidad es fundamental para la calidad del sistema
  - Rendimiento
    - Sobrecarga de comunicación entre agentes

</Es>

</div>
</div>



---

# PAC

<En>

- Applications
  - Network monitoring systems
  - Mobile robots
  - Drupal is based on PAC
- Relationships
  - This pattern is related to MVC
    - In MVC, the presentation component is split into view and controller
    - MVC has no control components and no agent hierarchy
  - This pattern was rediscovered as Hierarchical MVC

</En>
<Es>

- Aplicaciones
  - Sistema de monitorización de redes
  - Robots móviles
  - Drupal se basa en PAC
- Relaciones
  - Relacionado con MVC
    - En MVC el componente de Presentación se separa en Vista y Controlador
    - En MVC no hay componentes de control ni jerarquía de agentes.
  - Redescubierto y rebautizado como MVC jerárquico

</Es>

<div class="absolute right-8 bottom-6 w-[560px]">
<DragDiagram :width="800" :height="240" :box-width="100" :legend="false" :nodes="[
  { id: 'at', en: 'Abstraction', es: 'Abstracción', x: 275, y: 62, w: 108, kind: 'data' },
  { id: 'ct', en: 'Control', es: 'Control', x: 400, y: 62, w: 100 },
  { id: 'pt', en: 'Presentation', es: 'Presentación', x: 525, y: 62, w: 108, kind: 'interface' },
  { id: 'al', en: 'Abstraction', es: 'Abstracción', x: 67, y: 205, w: 108, kind: 'data' },
  { id: 'cl', en: 'Control', es: 'Control', x: 192, y: 205, w: 100 },
  { id: 'pl', en: 'Presentation', es: 'Presentación', x: 317, y: 205, w: 108, kind: 'interface' },
  { id: 'ar', en: 'Abstraction', es: 'Abstracción', x: 483, y: 205, w: 108, kind: 'data' },
  { id: 'cr', en: 'Control', es: 'Control', x: 608, y: 205, w: 100 },
  { id: 'pr', en: 'Presentation', es: 'Presentación', x: 733, y: 205, w: 108, kind: 'interface' },
]" :links="[
  { from: 'ct', to: 'at', both: true }, { from: 'ct', to: 'pt', both: true },
  { from: 'cl', to: 'al', both: true }, { from: 'cl', to: 'pl', both: true },
  { from: 'cr', to: 'ar', both: true }, { from: 'cr', to: 'pr', both: true },
  { from: 'ct', to: 'cl', both: true }, { from: 'ct', to: 'cr', both: true },
]" :groups="[
  { id: 'gt', en: 'PAC agent', es: 'Agente PAC', nodes: ['at', 'ct', 'pt'] },
  { id: 'gl', en: 'PAC agent', es: 'Agente PAC', nodes: ['al', 'cl', 'pl'] },
  { id: 'gr', en: 'PAC agent', es: 'Agente PAC', nodes: ['ar', 'cr', 'pr'] },
]" />
</div>

---
layout: section
---

# <T en="Repository" es="Repositorio" />

<div class="text-sm opacity-80">

<En>

Shared data · Blackboard · Rule based

</En>
<Es>

Datos compartidos · Blackboard · Basados en reglas

</Es>

</div>

---

# <T en="Shared data" es="Datos compartidos" />

<En>

- Independent components access the same state
  - Applications based on centralized data repositories

</En>
<Es>

- Varios componentes independientes acceden al mismo estado
  - Aplicaciones basadas en un modelo centralizado

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[700px]">
<DragDiagram :width="760" :height="170" :box-width="130" :nodes="[
  { id: 'sd', en: 'Shared data', es: 'Datos compartidos', x: 380, y: 30, w: 160, kind: 'data' },
  { id: 'c1', en: 'Component 1', es: 'Componente 1', x: 75, y: 145 },
  { id: 'c2', en: 'Component 2', es: 'Componente 2', x: 380, y: 145 },
  { id: 'cn', en: 'Component N', es: 'Componente N', x: 685, y: 145 },
]" :links="[
  { from: 'c1', to: 'sd', both: true }, { from: 'c2', to: 'sd', both: true, en: 'read / write', es: 'leer / escribir' }, { from: 'cn', to: 'sd', both: true },
]" />
</div>

---

# <T en="Shared data" es="Datos compartidos" />

<En>

- Elements
  - Shared data
    - Database or centralized repository
  - Components
    - Processors that interact with shared data

</En>
<Es>

- Elementos
  - Almacén de datos
    - Base de datos o repositorio centralizado
  - Componentes
    - Procesadores que acceden a la memoria compartida

</Es>

<div class="absolute right-10 bottom-6 w-[560px]">
<DragDiagram :width="600" :height="170" :box-width="130" :legend="false" :nodes="[
  { id: 'sd', en: 'Shared data', es: 'Datos compartidos', x: 300, y: 30, w: 160, kind: 'data' },
  { id: 'c1', en: 'Component 1', es: 'Componente 1', x: 75, y: 145 },
  { id: 'c2', en: 'Component 2', es: 'Componente 2', x: 300, y: 145 },
  { id: 'cn', en: 'Component N', es: 'Componente N', x: 525, y: 145 },
]" :links="[
  { from: 'c1', to: 'sd', both: true }, { from: 'c2', to: 'sd', both: true, en: 'read / write', es: 'leer / escribir' }, { from: 'cn', to: 'sd', both: true },
]" />
</div>

---

# <T en="Shared data" es="Datos compartidos" />

<En>

- Constraints
  - Components interact with the global state
  - Components don't communicate between each other
    - Only through shared state
  - Shared data repository handles data stability and consistency

</En>
<Es>

- Restricciones
  - Componentes actúan sobre el estado global
  - Los componentes no se comunican entre sí
    - Sólo a través del estado compartido
  - El estado garantiza la estabilidad de los datos

</Es>

<div class="absolute right-10 bottom-6 w-[560px]">
<DragDiagram :width="600" :height="170" :box-width="130" :legend="false" :nodes="[
  { id: 'sd', en: 'Shared data', es: 'Datos compartidos', x: 300, y: 30, w: 160, kind: 'data' },
  { id: 'c1', en: 'Component 1', es: 'Componente 1', x: 75, y: 145 },
  { id: 'c2', en: 'Component 2', es: 'Componente 2', x: 300, y: 145 },
  { id: 'cn', en: 'Component N', es: 'Componente N', x: 525, y: 145 },
]" :links="[
  { from: 'c1', to: 'sd', both: true }, { from: 'c2', to: 'sd', both: true, en: 'read / write', es: 'leer / escribir' }, { from: 'cn', to: 'sd', both: true },
]" />
</div>

---

# <T en="Shared data" es="Datos compartidos" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Independent components
    - They don't need to be aware of the existence of other components
  - It facilitates the communication between components
  - Data consistency
    - Centralized global state
    - Unique *Backup* of all the system state

</En>
<Es>

- Ventajas
  - Componentes independientes
    - No necesitan conocer existencia de otros componentes
  - Facilita comunicación entre componentes
  - Consistencia de datos
    - Estado global centralizado
    - *Backup* único de todo el sistema

</Es>

</div>
<div>

<En>

- Challenges
  - Single point of failure
    - A failure in the central repository can affect the whole system
    - It can be difficult to distribute the central data
  - Possible bottleneck
    - Inefficient communication
    - Problems for scalability
  - Synchronization to access the shared data

</En>
<Es>

- Retos
  - Punto único de fallo
    - Un fallo en el repositorio central puede afectar a todo el sistema
    - Distribuir los datos centrales puede ser difícil
  - Posible cuello de botella
    - Comunicación ineficiente
    - Problemas de escalabilidad
  - Sincronización para acceder a los datos compartidos

</Es>

</div>
</div>



---

# <T en="Shared data" es="Datos compartidos" />

<En>

- Applications
  - Lots of systems use this approach
- Some variants
  - This style is also known as:
    - Shared Memory, Repository, Shared data, etc.
  - Blackboard
  - Rule based systems

</En>
<Es>

- Aplicaciones
  - Gran cantidad de sistemas utilizan este esquema
- Algunas variantes
  - Este patrón se conoce también como:
    - Shared Memory, Repository, Shared data, etc.
  - Blackboard
  - Sistemas basados en reglas

</Es>

<div class="absolute right-10 bottom-6 w-[500px]">
<DragDiagram :width="560" :height="170" :box-width="130" :legend="false" :nodes="[
  { id: 'sd', en: 'Shared data', es: 'Datos compartidos', x: 280, y: 30, w: 160, kind: 'data' },
  { id: 'c1', en: 'Component 1', es: 'Componente 1', x: 75, y: 145 },
  { id: 'c2', en: 'Component 2', es: 'Componente 2', x: 280, y: 145 },
  { id: 'cn', en: 'Component N', es: 'Componente N', x: 485, y: 145 },
]" :links="[
  { from: 'c1', to: 'sd', both: true }, { from: 'c2', to: 'sd', both: true, en: 'read / write', es: 'leer / escribir' }, { from: 'cn', to: 'sd', both: true },
]" />
</div>

---

# Blackboard

<En>

- Complex problems which are difficult to solve
  - Knowledge sources solve parts of the problem
  - Each knowledge source aggregates partial solutions to the *blackboard*
  - Also called *"Shared Knowledge Base"*

</En>
<Es>

- Problemas complejos de difícil solución
  - Se dividen en *fuentes de conocimiento* que resuelven partes del problema
  - Cada fuente de conocimiento agrega soluciones parciales en el *blackboard*
  - También conocido como *"Base de conocimiento compartida"*

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="200" :box-width="130" :nodes="[
  { id: 'bb', en: 'Blackboard', es: 'Pizarra (blackboard)', x: 324, y: 30, w: 170, kind: 'data' },
  { id: 'k1', en: 'Knowledge source 1', es: 'Fuente de conocimiento 1', x: 79, y: 164 },
  { id: 'k2', en: 'Knowledge source 2', es: 'Fuente de conocimiento 2', x: 324, y: 164 },
  { id: 'kn', en: 'Knowledge source N', es: 'Fuente de conocimiento N', x: 583, y: 164 },
  { id: 'ctl', en: 'Control', es: 'Control', x: 825, y: 30, kind: 'decision' },
]" :links="[
  { from: 'k1', to: 'bb', both: true }, { from: 'k2', to: 'bb', both: true, en: 'partial solutions', es: 'soluciones parciales' }, { from: 'kn', to: 'bb', both: true },
  { from: 'ctl', to: 'bb', en: 'checks', es: 'comprueba', dashed: true },
  { from: 'ctl', to: 'kn', en: 'activates', es: 'activa', dashed: true },
]" />
</div>

---

# Blackboard

<En>

- Elements
  - *Blackboard*: Central data repository
  - Knowledge source: solves part of the problem and aggregates partial results
  - Control: Manages tasks and checks the work state

</En>
<Es>

- Elementos
  - *Blackboard*: Almacén de datos central
  - Fuente de conocimiento: resuelve una parte del problema y va añadiendo los resultados parciales
  - Control: Organiza tareas y chequea estado del trabajo

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="200" :box-width="130" :legend="false" :nodes="[
  { id: 'bb', en: 'Blackboard', es: 'Pizarra (blackboard)', x: 324, y: 30, w: 170, kind: 'data' },
  { id: 'k1', en: 'Knowledge source 1', es: 'Fuente de conocimiento 1', x: 79, y: 164 },
  { id: 'k2', en: 'Knowledge source 2', es: 'Fuente de conocimiento 2', x: 324, y: 164 },
  { id: 'kn', en: 'Knowledge source N', es: 'Fuente de conocimiento N', x: 583, y: 164 },
  { id: 'ctl', en: 'Control', es: 'Control', x: 825, y: 30, kind: 'decision' },
]" :links="[
  { from: 'k1', to: 'bb', both: true }, { from: 'k2', to: 'bb', both: true, en: 'partial solutions', es: 'soluciones parciales' }, { from: 'kn', to: 'bb', both: true },
  { from: 'ctl', to: 'bb', en: 'checks', es: 'comprueba', dashed: true },
  { from: 'ctl', to: 'kn', en: 'activates', es: 'activa', dashed: true },
]" />
</div>

---

# Blackboard

<En>

- Constraints
  - Problem can be divided in parts
  - Each knowledge source solves a part of the problem
  - *Blackboard* contains partial solutions that are improving

</En>
<Es>

- Restricciones
  - El problema se descompone en partes
  - Cada fuente de conocimiento sólo resuelve una parte del problema
  - El *blackboard* contiene soluciones parciales que van mejorándose

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="200" :box-width="130" :legend="false" :nodes="[
  { id: 'bb', en: 'Blackboard', es: 'Pizarra (blackboard)', x: 324, y: 30, w: 170, kind: 'data' },
  { id: 'k1', en: 'Knowledge source 1', es: 'Fuente de conocimiento 1', x: 79, y: 164 },
  { id: 'k2', en: 'Knowledge source 2', es: 'Fuente de conocimiento 2', x: 324, y: 164 },
  { id: 'kn', en: 'Knowledge source N', es: 'Fuente de conocimiento N', x: 583, y: 164 },
  { id: 'ctl', en: 'Control', es: 'Control', x: 825, y: 30, kind: 'decision' },
]" :links="[
  { from: 'k1', to: 'bb', both: true }, { from: 'k2', to: 'bb', both: true, en: 'partial solutions', es: 'soluciones parciales' }, { from: 'kn', to: 'bb', both: true },
  { from: 'ctl', to: 'bb', en: 'checks', es: 'comprueba', dashed: true },
  { from: 'ctl', to: 'kn', en: 'activates', es: 'activa', dashed: true },
]" />
</div>

---

# Blackboard

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Experimentability
    - Can be used for open problems
    - Facilitates strategy changes
  - Reusability
    - Knowledge sources can be reused
  - Fault tolerance

</En>
<Es>

- Ventajas
  - Experimentación
    - Aplicable para problemas abiertos
    - Facilita cambio de estrategias
  - Reusabilidad
    - Fuentes de conocimiento reutilizables
  - Tolerancia a fallos

</Es>

</div>
<div>

<En>

- Challenges
  - Debugging
    - No guarantee that the system finds the right solution
    - It is difficult to define the control strategy
  - Performance
    - It may need to review incorrect hypotheses
  - High development cost
    - Implementation of parallelism
    - Access to the blackboard must be synchronized

</En>
<Es>

- Retos
  - Depuración
    - No hay garantía de que el sistema encuentre la solución correcta
    - Es difícil definir la estrategia de control
  - Rendimiento
    - Puede necesitar revisar hipótesis incorrectas
  - Alto coste de desarrollo
    - Implementación del paralelismo
    - El acceso al *blackboard* debe sincronizarse

</Es>

</div>
</div>



---

# Blackboard

<En>

- Applications
  - Some speech recognition systems: HEARSAY-II
  - Pattern recognition
  - Weather forecasts
  - Analysis of molecular structure: Crystalis
  - It is reappearing in multi-agent systems

</En>
<Es>

- Aplicaciones
  - Sistemas de reconocimiento del habla: HEARSAY-II
  - Reconocimiento de patrones
  - Predicción atmosférica
  - Análisis de estructura molecular: Crystalis
  - Se está volviendo a utilizar en sistemas de agentes múltiples

</Es>

<div class="absolute right-10 bottom-6 w-[560px]">
<DragDiagram :width="700" :height="200" :box-width="130" :legend="false" :nodes="[
  { id: 'bb', en: 'Blackboard', es: 'Pizarra (blackboard)', x: 252, y: 30, w: 170, kind: 'data' },
  { id: 'k1', en: 'Knowledge source 1', es: 'Fuente de conocimiento 1', x: 79, y: 164 },
  { id: 'k2', en: 'Knowledge source 2', es: 'Fuente de conocimiento 2', x: 252, y: 164 },
  { id: 'kn', en: 'Knowledge source N', es: 'Fuente de conocimiento N', x: 439, y: 164 },
  { id: 'ctl', en: 'Control', es: 'Control', x: 625, y: 30, kind: 'decision' },
]" :links="[
  { from: 'k1', to: 'bb', both: true }, { from: 'k2', to: 'bb', both: true, en: 'partial solutions', es: 'soluciones parciales' }, { from: 'kn', to: 'bb', both: true },
  { from: 'ctl', to: 'bb', en: 'checks', es: 'comprueba', dashed: true },
  { from: 'ctl', to: 'kn', en: 'activates', es: 'activa', dashed: true },
]" />
</div>

---

# <T en="Rule based systems" es="Sistemas basados en reglas" />

<En>

- Variant of shared data
  - Shared data = Knowledge base
    - Contains rules and facts

</En>
<Es>

- Variante de datos compartidos
  - Datos compartidos = Base de conocimiento
    - Contiene reglas y hechos

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="200" :box-width="150" :nodes="[
  { id: 'kb', en: 'Knowledge base: rules + facts', es: 'Base de conocimiento: reglas + hechos', x: 110, y: 35, w: 190, kind: 'data' },
  { id: 'ie', en: 'Inference engine', es: 'Motor de inferencia', x: 110, y: 165, w: 170 },
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 470, y: 100, kind: 'interface' },
]" :links="[
  { from: 'ie', to: 'kb', en: 'reads, adds facts', es: 'lee, añade hechos' },
  { from: 'ui', to: 'ie', en: 'queries', es: 'consultas' },
]" />
</div>

---

# <T en="Rule based systems" es="Sistemas basados en reglas" />

<En>

- Elements:
  - Knowledge base: Rules and facts about some domain
  - User interface: Queries/modifies knowledge base
  - Inference engine: Answers queries from data and knowledge base

</En>
<Es>

- Elementos:
  - Base de conocimiento: Conjunto de hechos y reglas sobre un determinado dominio
  - Interfaz de usuario: Accede a la base de conocimiento para consultar/modificar
  - Motor de inferencia: Sistema encargado de responder consultas a partir de los datos y la base de conocimiento

</Es>

<div class="absolute right-12 bottom-6 w-[520px]">
<DragDiagram :width="560" :height="200" :box-width="150" :legend="false" :nodes="[
  { id: 'kb', en: 'Knowledge base: rules + facts', es: 'Base de conocimiento: reglas + hechos', x: 110, y: 35, w: 190, kind: 'data' },
  { id: 'ie', en: 'Inference engine', es: 'Motor de inferencia', x: 110, y: 165, w: 170 },
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 470, y: 100, kind: 'interface' },
]" :links="[
  { from: 'ie', to: 'kb', en: 'reads, adds facts', es: 'lee, añade hechos' },
  { from: 'ui', to: 'ie', en: 'queries', es: 'consultas' },
]" />
</div>

---

# <T en="Rule based systems" es="Sistemas basados en reglas" />

<En>

- Constraints:
  - Domain knowledge captured in knowledge base
  - Limit imperative access to knowledge base
    - It is based on rules like:
      - IF *antecedents* THEN *consequent*
    - Limits expressiveness with regards to imperative languages

</En>
<Es>

- Restricciones:
  - El conocimiento del dominio está en la base de conocimiento
  - Base de conocimiento declarativa
    - Se basa en reglas del tipo:
      - IF *antecedentes* THEN *consecuente*
    - Expresividad limitada respecto a lenguajes imperativos

</Es>

<div class="absolute right-12 bottom-6 w-[520px]">
<DragDiagram :width="560" :height="200" :box-width="150" :legend="false" :nodes="[
  { id: 'kb', en: 'Knowledge base: rules + facts', es: 'Base de conocimiento: reglas + hechos', x: 110, y: 35, w: 190, kind: 'data' },
  { id: 'ie', en: 'Inference engine', es: 'Motor de inferencia', x: 110, y: 165, w: 170 },
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 470, y: 100, kind: 'interface' },
]" :links="[
  { from: 'ie', to: 'kb', en: 'reads, adds facts', es: 'lee, añade hechos' },
  { from: 'ui', to: 'ie', en: 'queries', es: 'consultas' },
]" />
</div>

---

# <T en="Rule based systems" es="Sistemas basados en reglas" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Maintainability
    - It may be easy to modify the knowledge base
    - Specially tailored to be modified by domain experts
  - Separation of concerns
    - Algorithm
    - Domain knowledge
  - Reusability

</En>
<Es>

- Ventajas
  - Mantenibilidad
    - Solución declarativa
    - Puede ser gestionada por expertos del dominio
  - Separación de responsabilidades
    - Algoritmo
    - Conocimiento del dominio
  - Reutilización

</Es>

</div>
<div>

<En>

- Challenges
  - Debugging
  - Performance
  - Creation and maintenance of rules
    - Introspection
    - Automatic learning of rules
    - Update of rules at runtime

</En>
<Es>

- Retos
  - Depuración
  - Rendimiento
  - Creación y mantenimiento de reglas
    - Introspección
    - Aprendizaje automático de reglas
    - Actualización de reglas en tiempo de ejecución

</Es>

</div>
</div>



---

# <T en="Rule based systems" es="Sistemas basados en reglas" />

<En>

- Applications
  - Expert system
  - Production systems
  - Rules libraries in Java
    - JRules, Drools, JESS
  - Declarative, rule based languages
    - Prolog (logic programming)
  - BRMS (Business Rules Management Systems)

</En>
<Es>

- Aplicaciones
  - Sistemas expertos
  - Sistemas de producción
  - Librerías de reglas en Java
    - JRules, Drools, JESS
  - Lenguajes basados en reglas
    - Prolog
  - BRMS - Business rules management systems

</Es>

<div class="absolute right-12 bottom-6 w-[480px]">
<DragDiagram :width="520" :height="200" :box-width="150" :legend="false" :nodes="[
  { id: 'kb', en: 'Knowledge base: rules + facts', es: 'Base de conocimiento: reglas + hechos', x: 110, y: 35, w: 190, kind: 'data' },
  { id: 'ie', en: 'Inference engine', es: 'Motor de inferencia', x: 110, y: 165, w: 170 },
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 430, y: 100, kind: 'interface' },
]" :links="[
  { from: 'ie', to: 'kb', en: 'reads, adds facts', es: 'lee, añade hechos' },
  { from: 'ui', to: 'ie', en: 'queries', es: 'consultas' },
]" />
</div>

---
layout: section
---

# <T en="Invocation" es="Invocación" />

<div class="text-sm opacity-80">

<En>

Call-return · Client-Server · Event based architectures · Publish-Subscribe · Actor models

</En>
<Es>

Call-return · Cliente-Servidor · Arquitecturas basadas en eventos · Publish-Subscribe · Modelos de Actores

</Es>

</div>

---

# Call-return

<En>

- A component calls another component and waits for the answer

</En>
<Es>

- Un componente realiza una llamada a otro componente y espera a recibir la respuesta

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="110" :box-width="150" :nodes="[
  { id: 'a', en: 'Component A', es: 'Componente A', x: 90, y: 55 },
  { id: 'b', en: 'Component B', es: 'Componente B', x: 470, y: 55 },
]" :links="[
  { from: 'a', to: 'b', en: 'call', es: 'llamada', curve: 22 },
  { from: 'b', to: 'a', en: 'return', es: 'retorno', curve: 22 },
]" />
</div>

---

# Call-return

<En>

- Elements
  - Component that does the call
  - Component that sends the answer
- Constraints
  - Synchronous communication:
    - The caller waits for the answer

</En>
<Es>

- Elementos
  - Componente que realiza la llamada
  - Componente que devuelve la respuesta
- Restricciones
  - Comunicación síncrona:
    - Componente que realiza llamada queda esperando la respuesta.

</Es>

<div class="absolute right-12 bottom-6 w-[500px]">
<DragDiagram :width="560" :height="110" :box-width="150" :legend="false" :nodes="[
  { id: 'a', en: 'Component A', es: 'Componente A', x: 90, y: 55 },
  { id: 'b', en: 'Component B', es: 'Componente B', x: 470, y: 55 },
]" :links="[
  { from: 'a', to: 'b', en: 'call', es: 'llamada', curve: 22 },
  { from: 'b', to: 'a', en: 'return', es: 'retorno', curve: 22 },
]" />
</div>

---

# Call-return

<En>

- Advantages
  - Easy to implement
- Challenges
  - Problems for concurrent computation
    - If component is blocked waiting for the answer
      - It can be using unneeded resources
  - Distributed environments
    - Little utilization of computational capabilities

</En>
<Es>

- Ventajas
  - Sencillo de implementar
- Retos
  - Problemas para ejecución concurrente
    - Componente queda bloqueado esperando respuesta
      - Puede estar ocupando recursos generando bloqueos
  - Entornos distribuidos
    - Poco aprovechamiento de capacidades computacionales

</Es>

---

# <T en="Client-Server" es="Cliente-Servidor" />

<En>

- Variant of layers
  - 2 layers physically separated (2-tier)
- Functionality is divided in several servers
- Clients connect to services
  - Interface request/response

</En>
<Es>

- Variación de sistemas en capas
  - 2 capas separadas físicamente (2-tier)
- Funcionalidad separada en varios servidores
- Clientes se conectan a los servicios
  - Interfaz Petición/respuesta

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="600" :height="150" :box-width="130" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 80, y: 75, kind: 'device' },
  { id: 's', en: 'Server', es: 'Servidor', x: 480, y: 75, kind: 'server' },
]" :links="[
  { from: 'c', to: 's', en: 'request', es: 'petición', curve: 24 },
  { from: 's', to: 'c', en: 'response', es: 'respuesta', curve: 24 },
]" :groups="[
  { id: 'net', en: 'Network', es: 'Red', nodes: ['s'] },
]" />
</div>

---

# <T en="Client-Server" es="Cliente-Servidor" />

<En>

- Elements
  - Server: offers services through a query/answer protocol
  - Client: does queries and process answers
  - Network protocol: communication management between clients and servers

</En>
<Es>

- Elementos
  - Servidor: ofrece servicios a través de un protocolo petición/respuesta
  - Cliente: realiza peticiones y procesa las respuestas
  - Protocolo de red: gestión de comunicación entre clientes y servidores

</Es>

<div class="absolute right-12 bottom-6 w-[520px]">
<DragDiagram :width="600" :height="150" :box-width="130" :legend="false" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 80, y: 75, kind: 'device' },
  { id: 's', en: 'Server', es: 'Servidor', x: 480, y: 75, kind: 'server' },
]" :links="[
  { from: 'c', to: 's', en: 'request', es: 'petición', curve: 24 },
  { from: 's', to: 'c', en: 'response', es: 'respuesta', curve: 24 },
]" :groups="[
  { id: 'net', en: 'Network', es: 'Red', nodes: ['s'] },
]" />
</div>

---

# <T en="Client-Server" es="Cliente-Servidor" />

<En>

- Constraints
  - Clients communicate with servers
    - Not the other way
  - Clients are independent from other clients
  - Servers don't have knowledge about clients
  - Network protocol establishes some communication warranties

</En>
<Es>

- Restricciones
  - Clientes se comunican con servidores
    - No al revés
  - Clientes son independientes de otros clientes
  - Los servidores no conocen a los clientes
  - Protocolo de red ofrece garantías de comunicación

</Es>

<div class="absolute right-12 bottom-6 w-[520px]">
<DragDiagram :width="600" :height="150" :box-width="130" :legend="false" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 80, y: 75, kind: 'device' },
  { id: 's', en: 'Server', es: 'Servidor', x: 480, y: 75, kind: 'server' },
]" :links="[
  { from: 'c', to: 's', en: 'request', es: 'petición', curve: 24 },
  { from: 's', to: 'c', en: 'response', es: 'respuesta', curve: 24 },
]" :groups="[
  { id: 'net', en: 'Network', es: 'Red', nodes: ['s'] },
]" />
</div>

---

# <T en="Client-Server" es="Cliente-Servidor" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Distribution
    - Servers can be distributed
  - Low coupling
    - Separation of functionality between clients/servers
    - Independent development
  - Scalability
  - Availability
    - Functionality available to all clients
    - But not all the servers need to offer all functionality

</En>
<Es>

- Ventajas
  - Servidores pueden estar distribuidos
  - Separación de funcionalidad cliente/servidor
    - Desarrollo independiente
    - Escalabilidad
  - Funcionalidad general disponible para todos los clientes
    - Aunque no todos los servidores deben ofrecer toda la funcionalidad

</Es>

</div>
<div>

<En>

- Challenges
  - Each server can be a single point of failure
    - Server attacks
  - Unpredictable performance
    - Dependency on the system and the network
    - Problems when servers belong to other organizations
      - How can we guarantee the quality of service?

</En>
<Es>

- Retos
  - Cada servidor puede ser un punto único de fallo
    - Ataques a servidores
  - Rendimiento impredecible
    - Dependencia del sistema y de la red
    - Problemas cuando los servidores pertenecen a otras organizaciones
      - ¿Cómo se garantiza la calidad de servicio?

</Es>

</div>
</div>



---

# <T en="Client-Server" es="Cliente-Servidor" />

<En>

- Variants
  - Stateless
  - Replicated server
  - With cache

</En>
<Es>

- Variantes
  - Sin estado
  - Servidor replicado
  - Con caché

</Es>

<div class="absolute right-12 bottom-6 w-[520px]">
<DragDiagram :width="600" :height="150" :box-width="130" :legend="false" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 80, y: 75, kind: 'device' },
  { id: 's', en: 'Server', es: 'Servidor', x: 480, y: 75, kind: 'server' },
]" :links="[
  { from: 'c', to: 's', en: 'request', es: 'petición', curve: 24 },
  { from: 's', to: 'c', en: 'response', es: 'respuesta', curve: 24 },
]" :groups="[
  { id: 'net', en: 'Network', es: 'Red', nodes: ['s'] },
]" />
</div>

---

# <T en="Client-Server stateless" es="Cliente-Servidor sin estado" />

<En>

- Constraint
  - Server does not store information about clients
  - Same query implies same answer

</En>
<Es>

- Restricción:
  - El servidor no almacena información sobre los clientes
  - Ante la misma petición responde la misma respuesta

</Es>

<div class="absolute right-12 bottom-6 w-[520px]">
<DragDiagram :width="600" :height="150" :box-width="130" :legend="false" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 80, y: 75, kind: 'device' },
  { id: 's', en: 'Server', es: 'Servidor', x: 480, y: 75, kind: 'server' },
]" :links="[
  { from: 'c', to: 's', en: 'query', es: 'consulta', curve: 24 },
  { from: 's', to: 'c', en: 'answer', es: 'respuesta', curve: 24 },
]" :groups="[
  { id: 'net', en: 'Network', es: 'Red', nodes: ['s'] },
]" />
</div>

---

# <T en="Client-Server stateless" es="Cliente-Servidor sin estado" />

<En>

- Advantages
  - Scalability
- Challenges
  - Application state management
    - Client must remember requests
    - Handle information between requests

</En>
<Es>

- Ventajas
  - Escalabilidad
- Retos
  - Gestión del estado de la aplicación
    - Cliente debe recordar peticiones
    - Estrategias mantener información entre peticiones

</Es>

---

# <T en="Replicated server" es="Servidor Replicado" />

<En>

- Constraint
  - Several servers offer the same service
    - Offer the client the appearance that there is only one server

</En>
<Es>

- Restricción
  - Varios servidores ofrecen el mismo servicio
    - Ofrecer al cliente la ilusión de que solamente hay un servidor

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[620px]">
<DragDiagram :width="640" :height="230" :box-width="120" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 70, y: 115, kind: 'device' },
  { id: 'as', en: 'Abstract server', es: 'Servidor abstracto', x: 300, y: 115, w: 130, kind: 'interface' },
  { id: 's1', en: 'Server 1', es: 'Servidor 1', x: 540, y: 45, kind: 'server' },
  { id: 's2', en: 'Server 2', es: 'Servidor 2', x: 540, y: 115, kind: 'server' },
  { id: 's3', en: 'Server 3', es: 'Servidor 3', x: 540, y: 185, kind: 'server' },
]" :links="[
  { from: 'c', to: 'as', en: 'query', es: 'petición', curve: 18 },
  { from: 'as', to: 'c', en: 'answer', es: 'respuesta', curve: 18 },
  { from: 'as', to: 's1' },
  { from: 'as', to: 's2' },
  { from: 'as', to: 's3' },
]" :groups="[
  { id: 'net', en: 'Network', es: 'Red', nodes: ['as', 's1', 's2', 's3'] },
]" />
</div>

---

# <T en="Replicated server" es="Servidor Replicado" />

<En>

- Advantages
  - Better answer times
  - Less latency
  - Fault tolerance
- Challenges
  - Consistency management between replicated servers
  - Synchronization

</En>
<Es>

- Ventajas
  - Mejora tiempos de respuesta
  - Menor latencia
  - Tolerancia a fallos
- Retos
  - Mantenimiento de la consistencia entre servidores replicados
  - Sincronización

</Es>

---

# <T en="Client-server with cache" es="Cliente-servidor con caché" />

<En>

- Cache = mediator between client/server
  - Stores copies of previous answers to the server
    - When a query is received it return the cached answer without asking the original server

</En>
<Es>

- Caché = mediador entre cliente/servidor
  - Almacena copias de respuestas anteriores a peticiones del servidor
    - Cuando se repite la petición, se devuelve la respuesta sin necesidad de consultar el servidor

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[620px]">
<DragDiagram :width="640" :height="150" :box-width="120" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 70, y: 75, kind: 'device' },
  { id: 'k', en: 'Cache', es: 'Caché', x: 310, y: 75, kind: 'data' },
  { id: 's', en: 'Server', es: 'Servidor', x: 550, y: 75, kind: 'server' },
]" :links="[
  { from: 'c', to: 'k', en: 'query', es: 'petición', curve: 22 },
  { from: 'k', to: 'c', en: 'answer', es: 'respuesta', curve: 22 },
  { from: 'k', to: 's', dashed: true, curve: 22 },
  { from: 's', to: 'k', dashed: true, curve: 22 },
]" :groups="[
  { id: 'net', en: 'Network', es: 'Red', nodes: ['k', 's'] },
]" />
</div>

---

# <T en="Client-server with cache" es="Cliente-servidor con caché" />

<En>

- Elements:
  - Intermediate cache nodes
- Constraints
  - Some queries are directly answered by the cache node
  - Cache node has a policy for answer management
    - Expiration time

</En>
<Es>

- Elementos:
  - Añade nodos intermedios con caché
- Restricciones
  - Algunas peticiones se resuelven en el nodo caché
  - El nodo caché contiene política de gestión de respuestas
    - Concepto de tiempo de expiración

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="640" :height="150" :box-width="120" :legend="false" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 70, y: 75, kind: 'device' },
  { id: 'k', en: 'Cache', es: 'Caché', x: 310, y: 75, kind: 'data' },
  { id: 's', en: 'Server', es: 'Servidor', x: 550, y: 75, kind: 'server' },
]" :links="[
  { from: 'c', to: 'k', en: 'query', es: 'petición', curve: 22 },
  { from: 'k', to: 'c', en: 'answer', es: 'respuesta', curve: 22 },
  { from: 'k', to: 's', dashed: true, curve: 22 },
  { from: 's', to: 'k', dashed: true, curve: 22 },
]" :groups="[
  { id: 'net', en: 'Network', es: 'Red', nodes: ['k', 's'] },
]" />
</div>

---

# <T en="Client-server with cache" es="Cliente-servidor con caché" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages:
  - Less network overload
    - Lots of repeated requests can be stored in the cache
  - Less answer time
    - Cached answers arrive earlier

</En>
<Es>

- Ventajas:
  - Menor carga en la red
    - Muchas peticiones repetidas se almacenan en caché
  - Menor tiempo de respuesta
    - Respuestas de caché llegan antes

</Es>

</div>
<div>

<En>

- Challenges
  - Complexity of configuration
  - Expiration policy
  - Not appropriate for some domains
    - When answers must be very accurate
    - Example: real-time systems

</En>
<Es>

- Retos
  - Complejidad de configuración
  - Política de expiración
  - No es apropiado para algunos dominios
    - Cuando las respuestas deben ser muy precisas
    - Ejemplo: sistemas de tiempo real

</Es>

</div>
</div>



---

# <T en="Event driven architecture (EDA)" es="Arquitectura basada en eventos (EDA)" />

<En>

- Components communicate with events
  - An event is something that has happened

</En>
<Es>

- Los componentes se comunican mediante eventos
  - Un evento es algo que ha ocurrido

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[760px]">
<DragDiagram :width="760" :height="90" :box-width="150" :nodes="[
  { id: 'p', en: 'Event producer', es: 'Productor de eventos', x: 85, y: 45 },
  { id: 'pr', en: 'Event processor', es: 'Procesador de eventos', x: 380, y: 45, kind: 'connector' },
  { id: 'c', en: 'Event consumer', es: 'Consumidor de eventos', x: 675, y: 45 },
]" :links="[
  { from: 'p', to: 'pr', en: 'event', es: 'evento' },
  { from: 'pr', to: 'c', en: 'event', es: 'evento' },
]" />
</div>

---

# <T en="Event driven architecture" es="Basados en eventos" />

<En>

- Elements:
  - Event:
    - Something that has happened (≠ request)
  - Event producer
    - Event generator (sensors, systems, ...)
  - Event consumer
    - DB, applications, scorecards, ...
  - Event processor
    - Transmission channel
    - Filters and transforms events

</En>
<Es>

- Elementos:
  - Evento:
    - Algo que ha ocurrido (≠ petición)
  - Productor de eventos
    - Generador de eventos (sensores, sistemas, ...)
  - Consumidor de eventos
    - BD, aplicaciones, cuadros de mando, ...
  - Procesador de eventos
    - Canal de transmisión
    - Procesador que filtra y transforma eventos

</Es>

<div class="absolute right-12 bottom-6 w-[600px]">
<DragDiagram :width="700" :height="90" :box-width="150" :legend="false" :nodes="[
  { id: 'p', en: 'Event producer', es: 'Productor de eventos', x: 85, y: 45 },
  { id: 'pr', en: 'Event processor', es: 'Procesador de eventos', x: 350, y: 45, kind: 'connector' },
  { id: 'c', en: 'Event consumer', es: 'Consumidor de eventos', x: 615, y: 45 },
]" :links="[
  { from: 'p', to: 'pr', en: 'event', es: 'evento' },
  { from: 'pr', to: 'c', en: 'event', es: 'evento' },
]" />
</div>

---

# <T en="Event driven architecture" es="Basados en eventos" />

<En>

- Constraints:
  - Asynchronous communication
    - Producers generate events at any moment
    - Consumers can be notified of events at any moment
  - Relationship one-to-many
    - An event can be sent to several consumers

</En>
<Es>

- Restricciones:
  - Comunicación asíncrona
    - Productores generan eventos en cualquier momento
    - A los consumidores les llegan eventos en cualquier momento
  - Relación uno-a-muchos
    - Un evento puede ser enviado a varios consumidores

</Es>

<div class="absolute right-12 bottom-6 w-[600px]">
<DragDiagram :width="700" :height="90" :box-width="150" :legend="false" :nodes="[
  { id: 'p', en: 'Event producer', es: 'Productor de eventos', x: 85, y: 45 },
  { id: 'pr', en: 'Event processor', es: 'Procesador de eventos', x: 350, y: 45, kind: 'connector' },
  { id: 'c', en: 'Event consumer', es: 'Consumidor de eventos', x: 615, y: 45 },
]" :links="[
  { from: 'p', to: 'pr', en: 'event', es: 'evento' },
  { from: 'pr', to: 'c', en: 'event', es: 'evento' },
]" />
</div>

---

# <T en="Event driven architecture" es="Basados en eventos" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Decoupling
    - Producer does not depend on consumer, nor vice versa.
  - Timelessness
    - Events are published without any need to wait for the termination of any cycle
  - Asynchronous
    - In order to publish an event there is no need to finish any process

</En>
<Es>

- Ventajas
  - Desacoplamiento
    - Productor de eventos no depende del consumidor, ni viceversa.
  - Atemporalidad
    - Los eventos se publican sin necesidad de esperar por la finalización de un ciclo
  - Asincronicidad
    - Para publicar un evento no es necesario esperar a terminar de procesar otro evento

</Es>

</div>
<div>

<En>

- Challenges
  - Execution is not sequential
    - Possible lack of control
  - Consistency
  - Difficult to debug

</En>
<Es>

- Retos
  - La ejecución no es secuencial
    - Posible falta de control
  - Consistencia
  - Difícil de depurar

</Es>

</div>
</div>



---

# <T en="Event driven architecture" es="Basados en eventos" />

<En>

- Applications
  - Event processing networks
  - *Event-Stream-Processing (ESP)*
  - *Complex-event-processing*
- Variants
  - Publish-subscribe
  - Actor models
- Related patterns
  - CQRS, Event sourcing

</En>
<Es>

- Aplicaciones
  - Redes de procesamiento de eventos
  - *Event-Stream-Processing* *(ESP)*
  - *Complex-event-processing*
- Variaciones
  - Publish-subscribe
  - Modelos de actores
- Patrones relacionados
  - CQRS, Event sourcing

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="700" :height="90" :box-width="150" :legend="false" :nodes="[
  { id: 'p', en: 'Event producer', es: 'Productor de eventos', x: 85, y: 45 },
  { id: 'pr', en: 'Event processor', es: 'Procesador de eventos', x: 350, y: 45, kind: 'connector' },
  { id: 'c', en: 'Event consumer', es: 'Consumidor de eventos', x: 615, y: 45 },
]" :links="[
  { from: 'p', to: 'pr', en: 'event', es: 'evento' },
  { from: 'pr', to: 'c', en: 'event', es: 'evento' },
]" />
</div>

---

# Publish-subscribe

<En>

- Components subscribe to a channel to receive messages from other components

</En>
<Es>

- Componentes se subscriben a un canal para recibir mensajes de otros componentes

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[700px]">
<DragDiagram :width="760" :height="210" :box-width="130" :nodes="[
  { id: 'a', en: 'Component A', es: 'Componente A', x: 114, y: 30 },
  { id: 'b', en: 'Component B', es: 'Componente B', x: 380, y: 30 },
  { id: 'c', en: 'Component C', es: 'Componente C', x: 646, y: 30 },
  { id: 'bus', en: 'Event bus', es: 'Bus de eventos', x: 380, y: 105, w: 700, kind: 'connector' },
  { id: 'd', en: 'Component D', es: 'Componente D', x: 228, y: 180 },
  { id: 'e', en: 'Component E', es: 'Componente E', x: 532, y: 180 },
]" :links="[
  { from: 'a', to: 'bus', en: 'publish', es: 'publica' },
  { from: 'bus', to: 'b', en: 'notify', es: 'notifica' },
  { from: 'bus', to: 'c' },
  { from: 'd', to: 'bus', both: true },
  { from: 'e', to: 'bus' },
]" />
</div>

---

# Publish-subscribe

<En>

- Elements:
  - Component:
    - Component that subscribes to a channel
  - Publication port
    - It is registered to publish messages
  - Subscription port
    - It is registered to receive some kind of messages
  - Event bus (message channel):
    - Transmits messages to subscribers

</En>
<Es>

- Elementos:
  - Componente:
    - Componente que se suscribe al bus de eventos
  - Puerto de publicación
    - Se registra para publicar mensajes
  - Puerto de suscripción
    - Se registra para recibir cierto tipo de mensajes
  - Bus de eventos (canal de mensajes):
    - Transmite mensajes a los suscriptores

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="700" :height="210" :box-width="130" :legend="false" :nodes="[
  { id: 'a', en: 'Component A', es: 'Componente A', x: 105, y: 30 },
  { id: 'b', en: 'Component B', es: 'Componente B', x: 350, y: 30 },
  { id: 'c', en: 'Component C', es: 'Componente C', x: 595, y: 30 },
  { id: 'bus', en: 'Event bus', es: 'Bus de eventos', x: 350, y: 105, w: 640, kind: 'connector' },
  { id: 'd', en: 'Component D', es: 'Componente D', x: 210, y: 180 },
  { id: 'e', en: 'Component E', es: 'Componente E', x: 489, y: 180 },
]" :links="[
  { from: 'a', to: 'bus', en: 'publish', es: 'publica' },
  { from: 'bus', to: 'b', en: 'notify', es: 'notifica' },
  { from: 'bus', to: 'c' },
  { from: 'd', to: 'bus', both: true },
  { from: 'e', to: 'bus' },
]" />
</div>

---

# Publish-subscribe

<En>

- Constraints:
  - Separation between subscription/publication port
    - A component may have both ports
  - Non-direct communication
    - Asynchronous communication in general
    - Components delegate communication responsibility to the channel

</En>
<Es>

- Restricciones:
  - Separación puerto de suscripción/publicación
    - Un componente puede tener ambos puertos
  - Comunicación no directa
    - En general, comunicación asíncrona
    - A través de canal de mensajes
    - Componentes delegan responsabilidad al canal

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="700" :height="210" :box-width="130" :legend="false" :nodes="[
  { id: 'a', en: 'Component A', es: 'Componente A', x: 105, y: 30 },
  { id: 'b', en: 'Component B', es: 'Componente B', x: 350, y: 30 },
  { id: 'c', en: 'Component C', es: 'Componente C', x: 595, y: 30 },
  { id: 'bus', en: 'Event bus', es: 'Bus de eventos', x: 350, y: 105, w: 640, kind: 'connector' },
  { id: 'd', en: 'Component D', es: 'Componente D', x: 210, y: 180 },
  { id: 'e', en: 'Component E', es: 'Componente E', x: 489, y: 180 },
]" :links="[
  { from: 'a', to: 'bus', en: 'publish', es: 'publica' },
  { from: 'bus', to: 'b', en: 'notify', es: 'notifica' },
  { from: 'bus', to: 'c' },
  { from: 'd', to: 'bus', both: true },
  { from: 'e', to: 'bus' },
]" />
</div>

---

# Publish-subscribe

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Communication quality
    - Improves performance
    - Debugging
  - Low coupling between components
    - Consumers do not depend on publishers
    - ...nor vice versa...
  - Scalability

</En>
<Es>

- Ventajas
  - Calidad de comunicación
    - Mayor eficiencia
    - Depuración
  - Bajo acoplamiento
    - Suscriptores no dependen de publicadores
    - ...ni viceversa
  - Escalabilidad

</Es>

</div>
<div>

<En>

- Challenges
  - It adds a new level of indirection
    - Direct communication can be more efficient in some domains
  - Complex implementation
    - It may need COTS (commercial off-the-shelf) products

</En>
<Es>

- Retos
  - Añade un nuevo nivel de indirección
    - La comunicación directa puede ser más eficiente en algunos dominios
  - Implementación compleja
    - Puede necesitar productos COTS (*commercial off-the-shelf*)

</Es>

</div>
</div>



---

# <T en="Actor models" es="Modelos de Actores" />

<En>

- Used for concurrent computation
  - Actors instead of objects
  - There is no shared state between actors
  - Asynchronous message passing
- Theoretical developments since 1973 (Carl Hewitt)
  - Applications in telecommunications (Erlang)

</En>
<Es>

- Utilizados para computación concurrente
  - Actores en lugar de objetos
  - No hay estado compartido entre actores
  - Paso de mensajes asíncrono
- Desarrollos teóricos desde 1973 (Carl Hewitt)
  - Aplicaciones en telecomunicaciones (Erlang)

</Es>

<img src="/images/actor-models.jpg" class="absolute mix-blend-multiply" style="left: 55.4%; top: 65.6%; width: 31.4%" />

---

# <T en="Actor models" es="Modelos de actores" />

<En>

- Elements
  - Actor: computational entity with state
    - It communicates with other actors sending messages
    - It process messages one by one
  - Messages
  - Addresses: Identify actors (*mailing address*)

</En>
<Es>

- Elementos
  - Actor: entidad computacional con estado
    - Se comunica con los actores enviando mensajes
    - Procesa los mensajes de uno en uno
  - Mensajes
  - Direcciones: Identifican a los actores (*mailing* *address*)

</Es>

<img src="/images/actor-models.jpg" class="absolute mix-blend-multiply" style="left: 55.4%; top: 65.6%; width: 31.4%" />

---

# <T en="Actor models" es="Modelos de actores" />

<En>

- Constraints
  - An actor can only:
    - Send messages to other actors
      - Messages are immutable
    - Create new actors
    - Modify how it will process next message
  - Actors are decoupled
    - Receiver does not depend on sender

</En>
<Es>

- Restricciones (1)
  - Un actor solamente puede:
    - Enviar mensajes a otros actores
      - Los mensajes son inmutables
    - Crear nuevos actores
    - Modificar cómo va a procesar siguiente mensaje
  - Los actores están desacoplados
    - El receptor no depende del emisor

</Es>

<img src="/images/actor-models.jpg" class="absolute mix-blend-multiply" style="left: 55.4%; top: 65.6%; width: 31.4%" />

---

# <T en="Actor models" es="Modelos de actores" />

<En>

- Constraints (2)
  - Local addresses
    - An actor can only send messages to known addresses
    - Because they were given to it or because he created them
  - Parallelism:
    - All actions are in parallel
    - No shared global state
    - Messages can arrive in any order

</En>
<Es>

- Restricciones (2)
  - Paralelismo:
    - Todas las acciones pueden hacerse en paralelo
    - No hay estado global compartido
    - Los mensajes pueden llegar en cualquier orden
  - Direcciones locales
    - Un actor sólo puede enviar mensajes a direcciones conocidas (porque se le pasaron o porque las crea)

</Es>

<img src="/images/actor-models.jpg" class="absolute mix-blend-multiply" style="left: 55.4%; top: 65.6%; width: 31.4%" />

---

# <T en="Actor models" es="Modelos de actores" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - High parallelism
  - Transparency and scalability
    - Internal and external addresses
  - Non-local actor models
    - Web services, multi-agent systems

</En>
<Es>

- Ventajas
  - Alto paralelismo
  - Transparencia y escalabilidad
    - Direcciones internas y externas
  - Modelos de actores no locales
    - Servicios web, sistemas multiagente

</Es>

</div>
<div>

<En>

- Challenges
  - Message sending
    - How to handle the messages that arrive
  - Coordination of actors
  - Systems are not consistent by definition

</En>
<Es>

- Retos
  - Envío de mensajes
    - Cómo gestionar los mensajes que llegan
  - Coordinación de actores
  - Los sistemas no son consistentes por definición

</Es>

</div>
</div>
---

# <T en="Actor models" es="Modelos de actores" />

<En>

- Implementations
  - Erlang (programming language)
  - Akka (library)
- Applications
  - Reactive systems
  - Examples: Ericsson, Facebook, twitter

</En>
<Es>

- Implementaciones
  - Erlang (lenguaje de programación)
  - Akka
- Aplicaciones
  - Sistemas reactivos
  - Ejemplos: Ericsson, Facebook, twitter

</Es>

<img src="/images/actor-models.jpg" class="absolute mix-blend-multiply" style="left: 55.4%; top: 65.6%; width: 31.4%" />

---

# CQRS

<En>

- *Command Query Responsibility Segregation*
  - Separate models in 2 parts
    - Command: Does changes (updates information)
    - Query: Only queries (get information)

</En>
<Es>

- *Command Query Responsibility Segregation*
  - Separar el modelo en 2 partes
    - Command (*comando*): realiza cambios (actualiza la información)
    - Query (*consulta*): solo consulta (obtiene la información)

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[700px]">
<DragDiagram :width="700" :height="170" :box-width="130" :nodes="[
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 80, y: 85, kind: 'interface' },
  { id: 'm', en: 'Model', es: 'Modelo', x: 340, y: 85 },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 620, y: 85, kind: 'data' },
]" :links="[
  { from: 'ui', to: 'm', both: true },
  { from: 'm', to: 'db', both: true },
]" :groups="[
  { id: 'app', en: 'Application', es: 'Aplicación', nodes: ['m'] },
]" />
</div>

---

# CQRS

<En>

- *Command Query Responsibility Segregation*
  - Separate models in 2 parts
    - Command: Does changes (updates information)
    - Query: Only queries (get information)

</En>
<Es>

- *Command Query Responsibility Segregation*
  - Separar el modelo en 2 partes
    - Command (*comando*): realiza cambios (actualiza la información)
    - Query (*consulta*): solo consulta (obtiene la información)

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[700px]">
<DragDiagram :width="700" :height="200" :box-width="130" :nodes="[
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 80, y: 100, kind: 'interface' },
  { id: 'q', en: 'Query model', es: 'Modelo de consulta', x: 340, y: 50 },
  { id: 'cm', en: 'Command model', es: 'Modelo de comandos', x: 340, y: 150 },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 620, y: 100, kind: 'data' },
]" :links="[
  { from: 'q', to: 'ui', en: 'results', es: 'resultados' },
  { from: 'ui', to: 'cm', en: 'commands', es: 'comandos' },
  { from: 'db', to: 'q', en: 'reads', es: 'lee' },
  { from: 'cm', to: 'db', en: 'updates', es: 'actualiza' },
]" :groups="[
  { id: 'app', en: 'Application', es: 'Aplicación', nodes: ['q', 'cm'] },
]" />
</div>

---

# CQRS

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Scalability
  - Optimize queries (read-only)
  - Asynchronous commands
- Facilitates team decomposition and organization
  - One team for read access (queries)
  - Another team for write/update access (command)

</En>
<Es>

- Ventajas
  - Escalabilidad
    - Optimizar consultas (sólo lectura)
    - Comandos asíncronos
  - Facilita descomposición de equipos

</Es>

</div>
<div>

<En>

- Challenges
  - Hybrid operations
    - Both query and command
    - Example: `pop()` in a stack
  - Complexity
    - It can be too complex for simple CRUD applications
  - Synchronization
    - Queries can read data that is not updated
- Applications
  - Axon Framework

</En>
<Es>

- Retos
  - Operaciones híbridas
    - Consulta y comando a la vez
    - Ejemplo: `pop()` en una pila
  - Complejidad
    - Puede ser demasiado complejo para aplicaciones CRUD sencillas
  - Sincronización
    - Las consultas pueden leer datos no actualizados
- Aplicaciones
  - Axon Framework

</Es>

</div>
</div>



---

# Event Sourcing

<En>

- All changes to application state are stored as a sequence of events
  - Every change is captured in an event store
    - It is possible to trace and undo changes

</En>
<Es>

- Capturar cambios del estado mediante eventos
  - Permite seguir traza de cómo se llegó a un determinado estado
  - *Event* *Store*
    - Siempre se añaden eventos (no se cambian)

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[720px]">
<DragDiagram :width="760" :height="222" :box-width="130" :nodes="[
  { id: 'cmd', en: 'Command', es: 'Comando', x: 62, y: 72, w: 100 },
  { id: 'st', en: 'Event store', es: 'Almacén de eventos', x: 300, y: 72, kind: 'data' },
  { id: 'drv', en: 'Event driver', es: 'Gestor de eventos', x: 480, y: 127 },
  { id: 's1', en: 'Snapshot 1', es: 'Instantánea 1', x: 680, y: 62, kind: 'data' },
  { id: 's2', en: 'Snapshot 2', es: 'Instantánea 2', x: 680, y: 127, kind: 'data' },
  { id: 's3', en: 'Snapshot 3', es: 'Instantánea 3', x: 680, y: 192, kind: 'data' },
]" :links="[
  { from: 'cmd', to: 'st', en: 'appends event', es: 'añade evento' },
  { from: 'st', to: 'drv' },
  { from: 'drv', to: 's1' },
  { from: 'drv', to: 's2' },
  { from: 'drv', to: 's3' },
]" :groups="[
  { id: 'w', en: 'Write', es: 'Escritura', nodes: ['cmd', 'st'] },
  { id: 'r', en: 'Read', es: 'Lectura', nodes: ['s1', 's2', 's3'] },
]" />
</div>

---

# Event Sourcing

<En>

- Elements
  - Events: something that has happened, in the past
  - Event store: Events are always added (append-only)
  - Event driver: handles the different events
  - Snapshots of aggregated state (optional)

</En>
<Es>

- Elementos
  - Eventos: algo que ha ocurrido, en el pasado
  - Almacén de eventos: siempre se añaden eventos (solo añadir)
  - Gestor de eventos: gestiona los diferentes eventos
  - Instantáneas del estado agregado (opcional)

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[720px]">
<DragDiagram :width="760" :height="222" :box-width="130" :legend="false" :nodes="[
  { id: 'cmd', en: 'Command', es: 'Comando', x: 62, y: 72, w: 100 },
  { id: 'st', en: 'Event store', es: 'Almacén de eventos', x: 300, y: 72, kind: 'data' },
  { id: 'drv', en: 'Event driver', es: 'Gestor de eventos', x: 480, y: 127 },
  { id: 's1', en: 'Snapshot 1', es: 'Instantánea 1', x: 680, y: 62, kind: 'data' },
  { id: 's2', en: 'Snapshot 2', es: 'Instantánea 2', x: 680, y: 127, kind: 'data' },
  { id: 's3', en: 'Snapshot 3', es: 'Instantánea 3', x: 680, y: 192, kind: 'data' },
]" :links="[
  { from: 'cmd', to: 'st', en: 'appends event', es: 'añade evento' },
  { from: 'st', to: 'drv' },
  { from: 'drv', to: 's1' },
  { from: 'drv', to: 's2' },
  { from: 'drv', to: 's3' },
]" :groups="[
  { id: 'w', en: 'Write', es: 'Escritura', nodes: ['cmd', 'st'] },
  { id: 'r', en: 'Read', es: 'Lectura', nodes: ['s1', 's2', 's3'] },
]" />
</div>

---

# Event Sourcing

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Fault tolerance
  - Traceability
    - Determine the state of the application at any time
  - Rebuild and event replay
    - Discard a state and replay the events to rebuild a new state
  - Scalability
    - An append-only database can be optimized

</En>
<Es>

- Ventajas
  - Tolerancia a fallos
  - Trazabilidad
    - Determinar el estado de la aplicación en cada momento
  - Reconstrucción y repetición de eventos
    - Descartar un estado y repetir los eventos para reconstruir un estado nuevo
  - Escalabilidad
    - Una base de datos de solo añadir se puede optimizar

</Es>

</div>
<div>

<En>

- Challenges
  - Novelty of development
    - Different from traditional systems
  - Eventual consistency
  - Software updates
    - Different versions of events together?
  - Resource management
    - Granularity of events
    - The event store grows with time
    - Snapshots can be used for optimization

</En>
<Es>

- Retos
  - Novedad del desarrollo
    - Diferente de los sistemas tradicionales
  - Consistencia eventual
  - Actualizaciones del software
    - ¿Diferentes versiones de eventos a la vez?
  - Gestión de recursos
    - Granularidad de los eventos
    - El almacén de eventos crece con el tiempo
    - Se pueden usar instantáneas para optimizar

</Es>

</div>
</div>



---

# <T en="Event Sourcing" es="Event sourcing" />

<En>

- Applications
  - Database systems
    - Datomic
    - EventStore

</En>
<Es>

- Aplicaciones
  - Sistemas de bases de datos
    - Datomic, EventStore

</Es>

---
layout: section
---

# <T en="Adaptable Systems" es="Sistemas adaptables" />

<div class="text-sm opacity-80">

<En>

Plugins · Microkernel · Reflection · Interpreters and DSL · Mobile code · - Code on demand · - Remote evaluation · - Mobile agents

</En>
<Es>

Plugins · Microkernel · Reflection · Intérpretes y DSL · Código móvil · Código bajo demanda

</Es>

</div>

---

# Plugins

<En>

- It allows to extend the system using plugins that add new functionality

</En>
<Es>

- Permite extender el sistema mediante la incorporación de *plugins* que añaden nuevas funcionalidades

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="200" :box-width="130" :nodes="[
  { id: 'pa', en: 'Plugin A', es: 'Plugin A', x: 75, y: 40, kind: 'code' },
  { id: 'pb', en: 'Plugin B', es: 'Plugin B', x: 345, y: 40, kind: 'code' },
  { id: 're', en: 'Runtime engine', es: 'Motor de ejecución', x: 210, y: 160 },
  { id: 'bs', en: 'Base system', es: 'Sistema base', x: 480, y: 160 },
]" :links="[
  { from: 're', to: 'pa', en: 'loads, runs', es: 'carga, ejecuta' },
  { from: 're', to: 'pb' },
  { from: 'pb', to: 'pa', en: 'depends on', es: 'depende de', dashed: true },
  { from: 'bs', to: 're', both: true },
]" />
</div>

---

# Plugins

<En>

- Elements
  - Base system:
    - System that allows plugins
  - *Plugins:* Components that can be added/removed dynamically
  - Runtime engine:
    - Starts, localizes, initializes, executes, and stops plugins

</En>
<Es>

- Elementos
  - Sistema base:
    - Sistema que admite la incorporación de *plugins*
  - *Plugins**:* Componentes que pueden añadirse o eliminarse dinámicamente
  - Motor de ejecución:
    - Arranca, localiza, inicializa, ejecuta y detiene *plugins*

</Es>

<div class="absolute right-12 bottom-6 w-[480px]">
<DragDiagram :width="560" :height="200" :box-width="130" :legend="false" :nodes="[
  { id: 'pa', en: 'Plugin A', es: 'Plugin A', x: 75, y: 40, kind: 'code' },
  { id: 'pb', en: 'Plugin B', es: 'Plugin B', x: 345, y: 40, kind: 'code' },
  { id: 're', en: 'Runtime engine', es: 'Motor de ejecución', x: 210, y: 160 },
  { id: 'bs', en: 'Base system', es: 'Sistema base', x: 480, y: 160 },
]" :links="[
  { from: 're', to: 'pa', en: 'loads, runs', es: 'carga, ejecuta' },
  { from: 're', to: 'pb' },
  { from: 'pb', to: 'pa', en: 'depends on', es: 'depende de', dashed: true },
  { from: 'bs', to: 're', both: true },
]" />
</div>

---

# Plugins

<En>

- Constraints
  - Runtime engine manages plugins
  - System can add/remove plugins
  - Some plugins can depend on other plugins
    - The plugin must declare dependencies and the exported API

</En>
<Es>

- Restricciones
  - El motor en tiempo de ejecución se encarga de la gestión de los *plugins*
  - El sistema admite añadir/eliminar *plugins*
  - Los *plugins* pueden depender de otros
    - Debe declarar sus dependencias y el API que exporta

</Es>

<div class="absolute right-12 bottom-6 w-[480px]">
<DragDiagram :width="560" :height="200" :box-width="130" :legend="false" :nodes="[
  { id: 'pa', en: 'Plugin A', es: 'Plugin A', x: 75, y: 40, kind: 'code' },
  { id: 'pb', en: 'Plugin B', es: 'Plugin B', x: 345, y: 40, kind: 'code' },
  { id: 're', en: 'Runtime engine', es: 'Motor de ejecución', x: 210, y: 160 },
  { id: 'bs', en: 'Base system', es: 'Sistema base', x: 480, y: 160 },
]" :links="[
  { from: 're', to: 'pa', en: 'loads, runs', es: 'carga, ejecuta' },
  { from: 're', to: 'pb' },
  { from: 'pb', to: 'pa', en: 'depends on', es: 'depende de', dashed: true },
  { from: 'bs', to: 're', both: true },
]" />
</div>

---

# Plugins

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Extensibility
    - Application can get new functionalities in some ways that were not foreseen by the original developers
  - Customization
    - Application can have a small kernel that is extended on demand

</En>
<Es>

- Ventajas
  - Extensibilidad
    - Mejorar funcionamiento de aplicación de forma no prevista inicialmente
  - Personalización
    - Aplicación puede crecer bajo demanda
    - Adaptarse a nuevos requisitos

</Es>

</div>
<div>

<En>

- Challenges
  - Consistency
    - Plugins must be added to the system in a sound way
  - Performance
    - Delay to search and configure plugins
  - Security
    - Plugins from third parties can compromise security
  - Management of plugins and their dependencies

</En>
<Es>

- Retos
  - Consistencia
    - Los *plugins* deben añadirse al sistema de forma correcta
  - Rendimiento
    - Retardo para buscar y configurar *plugins*
  - Seguridad
    - Los *plugins* de terceros pueden comprometer la seguridad
  - Gestión de *plugins* y de sus dependencias

</Es>

</div>
</div>



---

# Plugins

<En>

- Examples
  - Eclipse
  - Firefox
- Technologies
  - Component systems: OSGi

</En>
<Es>

- Ejemplos
  - Eclipse
  - Firefox
- Tecnologías
  - Sistemas de componentes: OSGi

</Es>

---

# Microkernel

<En>

- Identify minimal functionality in a microkernel
- Extra functionality is added using internal servers
- External server handles communication with other systems

</En>
<Es>

- Identificar funcionalidad mínima en *microkernel*
- La funcionalidad *extra* se implementa mediante servidores internos
- La comunicación al exterior se realiza mediante servidor externo

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="215" :box-width="120" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 65, y: 120, w: 100, kind: 'device' },
  { id: 'ad', en: 'Adapter', es: 'Adaptador', x: 200, y: 120, w: 110, kind: 'interface' },
  { id: 'ex', en: 'External server', es: 'Servidor externo', x: 365, y: 120, w: 130, kind: 'server' },
  { id: 'mk', en: 'Microkernel', es: 'Microkernel', x: 545, y: 120, w: 130 },
  { id: 'i1', en: 'Internal server 1', es: 'Servidor interno 1', x: 775, y: 70, w: 160, kind: 'server' },
  { id: 'i2', en: 'Internal server 2', es: 'Servidor interno 2', x: 775, y: 170, w: 160, kind: 'server' },
]" :links="[
  { from: 'c', to: 'ad' },
  { from: 'ad', to: 'ex' },
  { from: 'ex', to: 'mk', both: true },
  { from: 'mk', to: 'i1', both: true },
  { from: 'mk', to: 'i2', both: true },
]" :groups="[
  { id: 'sys', en: 'System', es: 'Sistema', nodes: ['ex', 'mk', 'i1', 'i2'] },
]" />
</div>

---

# Microkernel

<En>

- Elements
  - Microkernel: Minimal functionality
  - Internal server: Extra functionality
  - External server: Offers external API
  - Client: External application
    - Adapter: Component that establish communication with external server

</En>
<Es>

- Elementos
  - *Microkernel*: Funcionalidad mínima
  - Servidor interno: Funcionalidad extra
  - Servidor externo: Ofrece API externa
  - Cliente: Aplicación externa
    - Adaptador: Componente que se comunica con servidor externo

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="215" :box-width="120" :legend="false" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 65, y: 120, w: 100, kind: 'device' },
  { id: 'ad', en: 'Adapter', es: 'Adaptador', x: 200, y: 120, w: 110, kind: 'interface' },
  { id: 'ex', en: 'External server', es: 'Servidor externo', x: 365, y: 120, w: 130, kind: 'server' },
  { id: 'mk', en: 'Microkernel', es: 'Microkernel', x: 545, y: 120, w: 130 },
  { id: 'i1', en: 'Internal server 1', es: 'Servidor interno 1', x: 775, y: 70, w: 160, kind: 'server' },
  { id: 'i2', en: 'Internal server 2', es: 'Servidor interno 2', x: 775, y: 170, w: 160, kind: 'server' },
]" :links="[
  { from: 'c', to: 'ad' },
  { from: 'ad', to: 'ex' },
  { from: 'ex', to: 'mk', both: true },
  { from: 'mk', to: 'i1', both: true },
  { from: 'mk', to: 'i2', both: true },
]" :groups="[
  { id: 'sys', en: 'System', es: 'Sistema', nodes: ['ex', 'mk', 'i1', 'i2'] },
]" />
</div>

---

# Microkernel

<En>

- Constraints:
  - *Microkernel* implements only minimal functionality
  - The rest of the functionality is implemented using internal servers
  - Communication with clients by external servers

</En>
<Es>

- Restricciones:
  - El *microkernel* implementa solamente la funcionalidad mínima
  - El resto de funcionalidad es implementada por servidores internos
  - La comunicación del cliente con el sistema se realiza a través de los servidores externos

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="215" :box-width="120" :legend="false" :nodes="[
  { id: 'c', en: 'Client', es: 'Cliente', x: 65, y: 120, w: 100, kind: 'device' },
  { id: 'ad', en: 'Adapter', es: 'Adaptador', x: 200, y: 120, w: 110, kind: 'interface' },
  { id: 'ex', en: 'External server', es: 'Servidor externo', x: 365, y: 120, w: 130, kind: 'server' },
  { id: 'mk', en: 'Microkernel', es: 'Microkernel', x: 545, y: 120, w: 130 },
  { id: 'i1', en: 'Internal server 1', es: 'Servidor interno 1', x: 775, y: 70, w: 160, kind: 'server' },
  { id: 'i2', en: 'Internal server 2', es: 'Servidor interno 2', x: 775, y: 170, w: 160, kind: 'server' },
]" :links="[
  { from: 'c', to: 'ad' },
  { from: 'ad', to: 'ex' },
  { from: 'ex', to: 'mk', both: true },
  { from: 'mk', to: 'i1', both: true },
  { from: 'mk', to: 'i2', both: true },
]" :groups="[
  { id: 'sys', en: 'System', es: 'Sistema', nodes: ['ex', 'mk', 'i1', 'i2'] },
]" />
</div>

---

# Microkernel

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Portability
    - It is only needed to port the kernel
  - Flexibility and extensibility
    - Adding new functionality with new internal servers
  - Security and reliability
    - Critical parts of the system are encapsulated
    - Errors in external parts don't affect the microkernel

</En>
<Es>

- Ventajas
  - Portabilidad
    - Sólo es necesario portar el kernel
  - Flexibilidad y extensibilidad
    - Añadir nueva funcionalidad mediante nuevos servidores internos
  - Seguridad y fiabilidad
    - Encapsular partes críticas
    - Los errores en partes externas no afectan al microkernel

</Es>

</div>
<div>

<En>

- Challenges
  - Performance
    - A monolithic system can be more efficient
  - Design complexity
    - Identify the components of the microkernel
    - It can be difficult to move parts to internal servers
  - Single point of failure
    - If the microkernel fails, the whole system can fail

</En>
<Es>

- Retos
  - Rendimiento
    - Un sistema monolítico puede ser más eficiente
  - Complejidad del diseño
    - Identificar los componentes del *microkernel*
    - Puede ser difícil separar partes en servidores internos
  - Punto único de fallo
    - Si el *microkernel* falla, todo el sistema puede fallar

</Es>

</div>
</div>



---

# Microkernel

<En>

- Applications
  - Operating systems
  - Games
  - Editors

</En>
<Es>

- Aplicaciones
  - Sistemas operativos
  - Juegos
  - Editores

</Es>

---

# Reflection

<En>

- Change the structure and behavior of an application dynamically
  - Systems that can modify themselves
- Elements
  - Base level: Implements application logic
  - Metalevel: Aspects that can be modified
  - Metaobject protocol: Interface that can modify the metalevel

</En>
<Es>

- Cambiar la estructura y comportamiento de una aplicación de forma dinámica
  - Sistemas que pueden modificarse a sí mismos
- Elementos
  - Nivel base: Implementa lógica de la aplicación
  - Metanivel: Aspectos que pueden modificarse
  - Protocolo metaobjetos: Interfaz que permite modificar el metanivel

</Es>

<div class="absolute right-12 bottom-6 w-[440px]">
<DragDiagram :width="480" :height="230" :box-width="170" :nodes="[
  { id: 'meta', en: 'Metalevel', es: 'Metanivel', x: 330, y: 40 },
  { id: 'mop', en: 'Metaobject protocol', es: 'Protocolo de metaobjetos', x: 115, y: 115, kind: 'interface' },
  { id: 'base', en: 'Base level', es: 'Nivel base', x: 330, y: 190 },
]" :links="[
  { from: 'base', to: 'meta', en: 'uses', es: 'usa' },
  { from: 'mop', to: 'meta', en: 'modifies', es: 'modifica' },
  { from: 'base', to: 'mop', dashed: true },
]" />
</div>

---

# Reflection

<En>

- Constraints
  - Base level uses metalevel aspects for its behavior
  - At runtime, it is possible to modify the metalevel using the metaobject protocol

</En>
<Es>

- Restricciones
  - El nivel base utiliza aspectos del metanivel para su funcionamiento
  - Durante la ejecución, el sistema puede modificar el metanivel mediante el protocolo metaobjetos

</Es>

<div class="absolute right-12 bottom-6 w-[440px]">
<DragDiagram :width="480" :height="230" :box-width="170" :nodes="[
  { id: 'meta', en: 'Metalevel', es: 'Metanivel', x: 330, y: 40 },
  { id: 'mop', en: 'Metaobject protocol', es: 'Protocolo de metaobjetos', x: 115, y: 115, kind: 'interface' },
  { id: 'base', en: 'Base level', es: 'Nivel base', x: 330, y: 190 },
]" :links="[
  { from: 'base', to: 'meta', en: 'uses', es: 'usa' },
  { from: 'mop', to: 'meta', en: 'modifies', es: 'modifica' },
  { from: 'base', to: 'mop', dashed: true },
]" />
</div>

---

# Reflection

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Flexibility
    - Adapt to changing conditions
    - Change behavior of running system without changing source code or stopping execution

</En>
<Es>

- Ventajas
  - Flexibilidad
    - El sistema puede adaptarse a condiciones cambiantes
    - No es necesario modificar código fuente ni detener ejecución para realizar cambios en sistema

</Es>

</div>
<div>

<En>

- Challenges
  - Implementation
    - Not all languages support metaprogramming
    - It is more difficult to combine with static type systems
  - Performance
    - It can be necessary to limit reflection with some optimizations
  - Security
    - Maintenance of consistency

</En>
<Es>

- Retos
  - Implementación
    - No todos los lenguajes permiten metaprogramación
    - Más difícil de combinar con sistemas de tipos estáticos
  - Rendimiento
    - Puede ser necesario limitar la reflexión con optimizaciones
  - Seguridad
    - Mantenimiento de la consistencia

</Es>

</div>
</div>



---

# Reflection

<En>

- Applications
  - Most dynamic languages support reflection
    - Scheme, CLOS, Ruby, Python, ....
  - Intelligent systems
  - Self-modifiable code

</En>
<Es>

- Aplicaciones
  - Muchos lenguajes dinámicos soportan reflectividad
    - Scheme, CLOS, Ruby, Python, ....
  - Sistemas inteligentes
  - Código auto-modificable

</Es>

<div class="absolute right-12 bottom-6 w-[440px]">
<DragDiagram :width="480" :height="230" :box-width="170" :legend="false" :nodes="[
  { id: 'meta', en: 'Metalevel', es: 'Metanivel', x: 330, y: 40 },
  { id: 'mop', en: 'Metaobject protocol', es: 'Protocolo de metaobjetos', x: 115, y: 115, kind: 'interface' },
  { id: 'base', en: 'Base level', es: 'Nivel base', x: 330, y: 190 },
]" :links="[
  { from: 'base', to: 'meta', en: 'uses', es: 'usa' },
  { from: 'mop', to: 'meta', en: 'modifies', es: 'modifica' },
  { from: 'base', to: 'mop', dashed: true },
]" />
</div>

---

# <T en="Interpreters and DSLs" es="Intérpretes y DSLs" />

<En>

- Include a domain specific language (DSL) that is interpreted by the system

</En>
<Es>

- Incluyen un lenguaje de dominio específico que es interpretado por el sistema

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="215" :box-width="140" :nodes="[
  { id: 'u', en: 'User', es: 'Usuario', x: 52, y: 100, w: 96, kind: 'human' },
  { id: 'p', en: 'Program in the DSL', es: 'Programa en el DSL', x: 250, y: 100, w: 130, kind: 'code' },
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 470, y: 60, w: 150 },
  { id: 'ctx', en: 'Context', es: 'Contexto', x: 470, y: 170, w: 150, kind: 'context' },
]" :links="[
  { from: 'u', to: 'p', en: 'writes', es: 'escribe' },
  { from: 'p', to: 'i' },
  { from: 'i', to: 'ctx', both: true },
]" :groups="[
  { id: 'app', en: 'Application', es: 'Aplicación', nodes: ['i', 'ctx'] },
]" />
</div>

---

# <T en="Interpreters and DSLs" es="Intérpretes y DSLs" />

<En>

- Elements
  - Interpreter: Module that executes the program
  - Program: Written in the DSL
    - DSL can be designed so the end user can write programs
  - Context: Environment where the program is executed

</En>
<Es>

- Elementos
  - Intérprete: Módulo que ejecuta el programa
  - Programa: Escrito en lenguaje de dominio específico (DSL)
    - El DSL puede estar pensado para que el propio usuario final pueda escribir sus programas en él
  - Contexto: Entorno en el que se ejecuta el programa

</Es>

<div class="absolute right-12 bottom-6 w-[500px]">
<DragDiagram :width="560" :height="215" :box-width="140" :legend="false" :nodes="[
  { id: 'u', en: 'User', es: 'Usuario', x: 52, y: 100, w: 96, kind: 'human' },
  { id: 'p', en: 'Program in the DSL', es: 'Programa en el DSL', x: 250, y: 100, w: 130, kind: 'code' },
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 470, y: 60, w: 150 },
  { id: 'ctx', en: 'Context', es: 'Contexto', x: 470, y: 170, w: 150, kind: 'context' },
]" :links="[
  { from: 'u', to: 'p', en: 'writes', es: 'escribe' },
  { from: 'p', to: 'i' },
  { from: 'i', to: 'ctx', both: true },
]" :groups="[
  { id: 'app', en: 'Application', es: 'Aplicación', nodes: ['i', 'ctx'] },
]" />
</div>

---

# <T en="Interpreters and DSLs" es="Intérpretes y DSLs" />

<En>

- Constraints
  - Interpreter runs the program interacting with the context
  - It is necessary to define a DSL
    - Syntax (grammar, parsing,...)
    - Semantics (behavior)

</En>
<Es>

- Restricciones
  - El intérprete ejecuta un programa modificando el contexto
  - Es necesario definir el DSL
    - Sintaxis (gramática)
    - Semántica (comportamiento)

</Es>

<div class="absolute right-12 bottom-6 w-[500px]">
<DragDiagram :width="560" :height="215" :box-width="140" :legend="false" :nodes="[
  { id: 'u', en: 'User', es: 'Usuario', x: 52, y: 100, w: 96, kind: 'human' },
  { id: 'p', en: 'Program in the DSL', es: 'Programa en el DSL', x: 250, y: 100, w: 130, kind: 'code' },
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 470, y: 60, w: 150 },
  { id: 'ctx', en: 'Context', es: 'Contexto', x: 470, y: 170, w: 150, kind: 'context' },
]" :links="[
  { from: 'u', to: 'p', en: 'writes', es: 'escribe' },
  { from: 'p', to: 'i' },
  { from: 'i', to: 'ctx', both: true },
]" :groups="[
  { id: 'app', en: 'Application', es: 'Aplicación', nodes: ['i', 'ctx'] },
]" />
</div>

---

# <T en="Interpreters and DSLs" es="Intérpretes y DSLs" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Flexibility
    - Adapt application behavior to user needs
  - Usability
    - End users can write their own programs
  - Adaptability
    - Easy to adapt to unforeseen situations

</En>
<Es>

- Ventajas
  - Flexibilidad
    - Modificar comportamiento según necesidades del usuario
  - Usabilidad
    - Los usuarios finales pueden escribir sus programas
    - Mayor satisfacción del usuario
  - Adaptabilidad
    - Facilidad para adaptarse a nuevas situaciones

</Es>

</div>
<div>

<En>

- Challenges
  - Design of the DSL
  - Complexity of implementation
    - Interpreter
    - Separation of context and interpreter
  - Performance
    - Programs may not be optimal
  - Security
    - Handle wrong programs

</En>
<Es>

- Retos
  - Diseño del DSL
  - Complejidad de implementación
    - Intérprete
    - Separación de contexto e intérprete
  - Rendimiento
    - Los programas pueden no ser óptimos
  - Seguridad
    - Gestionar programas erróneos

</Es>

</div>
</div>



---

# <T en="Interpreters and DSLs" es="Intérpretes y DSLs" />

<En>

- Variants:
  - Embedded DSLs

</En>
<Es>

- Variaciones:
  - DSL empotrados

</Es>

---

# <T en="Embedded DSLs" es="DSLs empotrados (Embedded DSLs)" />

<En>

- Embedded DSLs
- Domain specific languages that are embedded in general purpose host languages
  - Popular approach in some languages like Haskell, Ruby, Scala, etc.
- Advantages:
  - Reuse of host language syntax
  - Access to libraries and IDEs of host language
- Challenges
  - Separation between DSL and host language
  - End users may have too much expressivity

</En>
<Es>

- Lenguajes de dominio específico que están empotrados en lenguajes de alto nivel
- Técnica popular en lenguajes dinámicos como Haskell, Ruby, Scala, etc.
- Ventajas:
  - Se reutiliza la sintaxis del lenguaje *anfitrión*
  - Acceso a librerías y entornos del lenguaje anfitrión
- Retos
  - Separación entre DSL y lenguaje anfitrión
  - Los usuarios finales pueden tener demasiada expresividad

</Es>

<div class="absolute right-12 bottom-6 w-[460px]">
<DragDiagram :width="560" :height="215" :box-width="140" :legend="false" :nodes="[
  { id: 'u', en: 'User', es: 'Usuario', x: 52, y: 100, w: 96, kind: 'human' },
  { id: 'p', en: 'Program in L', es: 'Programa en L', x: 250, y: 100, w: 120, kind: 'code' },
  { id: 'i', en: 'Interpreter of language L', es: 'Intérprete del lenguaje L', x: 465, y: 60, w: 170 },
  { id: 'lib', en: 'DSL libraries', es: 'Bibliotecas del DSL', x: 465, y: 170, w: 170, kind: 'code' },
]" :links="[
  { from: 'u', to: 'p', en: 'writes', es: 'escribe' },
  { from: 'p', to: 'i' },
  { from: 'i', to: 'lib', both: true },
]" :groups="[
  { id: 'app', en: 'Application', es: 'Aplicación', nodes: ['i', 'lib'] },
]" />
</div>

---

# <T en="Mobile code" es="Código móvil" />

<En>

- Code that is transferred from one machine to another
  - System A sends a program to be run by system B
  - System B must contain an interpreter for the language in which the program is written

</En>
<Es>

- Código que se transfiere de una máquina a otra
  - Sistema A transfiere un programa para que se ejecute en el sistema B
  - El sistema B debe contener un intérprete del lenguaje correspondiente

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[640px]">
<DragDiagram :width="680" :height="200" :box-width="120" :nodes="[
  { id: 'a', en: 'System A', es: 'Sistema A', x: 75, y: 110, w: 110, kind: 'server' },
  { id: 'net', en: 'Network', es: 'Red', x: 330, y: 110, w: 110, kind: 'network' },
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 600, y: 110, w: 120 },
]" :links="[
  { from: 'a', to: 'net', en: 'program', es: 'programa' },
  { from: 'net', to: 'i', en: 'program', es: 'programa' },
]" :groups="[
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['i'] },
]" />
</div>

---

# <T en="Mobile code" es="Código móvil" />

<En>

- Elements
  - Interpreter: Runs the code
  - Program: Program that is transferred
  - Network: Transfers the program

</En>
<Es>

- Elementos
  - Intérprete: Ejecuta el código
  - Programa: Código que se transfiere
  - Protocolo de red: Encargado de transferir el código

</Es>

<div class="absolute right-12 bottom-6 w-[540px]">
<DragDiagram :width="680" :height="200" :box-width="120" :legend="false" :nodes="[
  { id: 'a', en: 'System A', es: 'Sistema A', x: 75, y: 110, w: 110, kind: 'server' },
  { id: 'net', en: 'Network', es: 'Red', x: 330, y: 110, w: 110, kind: 'network' },
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 600, y: 110, w: 120 },
]" :links="[
  { from: 'a', to: 'net', en: 'program', es: 'programa' },
  { from: 'net', to: 'i', en: 'program', es: 'programa' },
]" :groups="[
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['i'] },
]" />
</div>

---

# <T en="Mobile code" es="Código móvil" />

<En>

- Constraints
  - The program must be run in the receiver system
  - The network protocol transfers the program

</En>
<Es>

- Restricciones
  - El programa debe poder ejecutarse en el sistema receptor
  - El protocolo de red se encarga de transferir el programa

</Es>

<div class="absolute right-12 bottom-6 w-[540px]">
<DragDiagram :width="680" :height="200" :box-width="120" :legend="false" :nodes="[
  { id: 'a', en: 'System A', es: 'Sistema A', x: 75, y: 110, w: 110, kind: 'server' },
  { id: 'net', en: 'Network', es: 'Red', x: 330, y: 110, w: 110, kind: 'network' },
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 600, y: 110, w: 120 },
]" :links="[
  { from: 'a', to: 'net', en: 'program', es: 'programa' },
  { from: 'net', to: 'i', en: 'program', es: 'programa' },
]" :groups="[
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['i'] },
]" />
</div>

---

# <T en="Mobile code" es="Código móvil" />

<En>

- Advantages
  - Flexibility and adaptability to new environments
  - Parallelism
- Challenges
  - Complexity of implementation
  - Security

</En>
<Es>

- Ventajas
  - Flexibilidad y adaptación a diferentes entornos
  - Paralelismo
- Retos
  - Complejidad de la implementación
  - Seguridad

</Es>

<div class="absolute right-12 bottom-6 w-[540px]">
<DragDiagram :width="680" :height="200" :box-width="120" :legend="false" :nodes="[
  { id: 'a', en: 'System A', es: 'Sistema A', x: 75, y: 110, w: 110, kind: 'server' },
  { id: 'net', en: 'Network', es: 'Red', x: 330, y: 110, w: 110, kind: 'network' },
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 600, y: 110, w: 120 },
]" :links="[
  { from: 'a', to: 'net', en: 'program', es: 'programa' },
  { from: 'net', to: 'i', en: 'program', es: 'programa' },
]" :groups="[
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['i'] },
]" />
</div>

---

# <T en="Mobile code" es="Código móvil" />

<En>

- Variants
  - Code on demand
  - Remote evaluation
  - Mobile Agents

</En>
<Es>

- Variantes
  - Código bajo demanda
  - Evaluación remota
  - Agentes móviles

</Es>

---

# <T en="Code on demand" es="Código bajo demanda" />

<En>

- Code is downloaded and run by the client
- Combination between mobile code and client-server
- Example:
  - ECMAScript

</En>
<Es>

- Código es descargado y ejecutado cuando el cliente lo solicita
- Combinación de código móvil y cliente-servidor
- Ejemplo:
  - ECMAScript

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[640px]">
<DragDiagram :width="680" :height="200" :box-width="120" :nodes="[
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 80, y: 110, w: 120 },
  { id: 'net', en: 'Network', es: 'Red', x: 330, y: 110, w: 110, kind: 'network' },
  { id: 's', en: 'Server', es: 'Servidor', x: 590, y: 110, w: 120, kind: 'server' },
]" :links="[
  { from: 'i', to: 'net', en: 'query', es: 'petición', curve: 20 },
  { from: 'net', to: 's', curve: 20 },
  { from: 's', to: 'net', curve: 20 },
  { from: 'net', to: 'i', en: 'program', es: 'programa', curve: 20 },
]" :groups="[
  { id: 'c', en: 'Client', es: 'Cliente', nodes: ['i'] },
]" />
</div>

---

# <T en="Code on demand" es="Código bajo demanda" />

<En>

- Elements
  - Client
  - Server
  - Code that is transferred from server to client
- Constraints
  - Code resides or is generated by the server
  - It is transferred to the client when it asks for it
  - It is run by the client
    - Client must have an interpreter for the corresponding language

</En>
<Es>

- Elementos
  - Cliente
  - Servidor
  - Código que se transmite del servidor al cliente
- Restricciones
  - El código reside o se genera en el servidor
  - Se transmite al cliente cuando el cliente lo solicita
  - Se ejecuta en el cliente
    - El cliente debe tener un intérprete del lenguaje correspondiente

</Es>

---

# <T en="Code on demand" es="Código bajo demanda" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Improves user experience
  - Extensibility: Application can add new functionalities that were not foreseen
    - No need to install or download a whole application
    - Always *Beta*
  - Adaptability to client environment

</En>
<Es>

- Ventajas
  - Mejora experiencia de usuario
  - Extensibilidad: La aplicación puede añadir nuevas funcionalidades no previstas
    - No es necesario descargar o instalar la aplicación
    - Concepto de *Beta permanente*
  - Adaptación a entorno del cliente

</Es>

</div>
<div>

<En>

- Challenges
  - Security
  - Coherence
    - It can be difficult to have the same behavior in different types of clients
    - The client can decide not to run the program
    - Reminder: responsive design

</En>
<Es>

- Retos
  - Seguridad
  - Coherencia
    - Puede ser difícil tener el mismo comportamiento en diferentes tipos de clientes
    - El cliente puede decidir no ejecutar el programa
    - Recordatorio: diseño adaptable (*responsive*)

</Es>

</div>
</div>



---

# <T en="Code on demand" es="Código bajo demanda" />

<En>

- Applications:
  - RIA (Rich Internet Applications)
    - HTML5 standardizes a lot of APIs
    - Improves coherence between clients
- Variants
  - AJAX
    - Initially: *Asynchronous* *Javascript* *and XML*
    - The program that is running at the client side sends asynchronous requests to the server without stopping its running

</En>
<Es>

- Aplicaciones:
  - RIA (Rich Internet Applications)
    - HTML5 estandariza gran cantidad de APIs
    - Mejora coherencia entre clientes
- Variaciones
  - AJAX
    - Originalmente: *Asynchronous* *Javascript* *and XML*
    - El programa que se ejecuta en el cliente envía peticiones asíncronas de información al servidor sin detener su ejecución

</Es>

---

# <T en="Remote evaluation" es="Evaluación remota" />

<En>

- System A sends program to system B to be run and obtain its results

</En>
<Es>

- El sistema A envía código al sistema B para que lo ejecute y le devuelva los resultados

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[640px]">
<DragDiagram :width="680" :height="200" :box-width="120" :nodes="[
  { id: 'a', en: 'System A', es: 'Sistema A', x: 75, y: 110, w: 110, kind: 'server' },
  { id: 'net', en: 'Network', es: 'Red', x: 330, y: 110, w: 110, kind: 'network' },
  { id: 'i', en: 'Interpreter', es: 'Intérprete', x: 600, y: 110, w: 120 },
]" :links="[
  { from: 'a', to: 'net', en: 'query + program', es: 'petición + programa', curve: 20 },
  { from: 'net', to: 'i', curve: 20 },
  { from: 'i', to: 'net', curve: 20 },
  { from: 'net', to: 'a', en: 'answer (result)', es: 'respuesta (resultado)', curve: 20 },
]" :groups="[
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['i'] },
]" />
</div>

---

# <T en="Remote evaluation" es="Evaluación remota" />

<En>

- Elements
  - Sender: Does the query including the program
  - Receiver: Runs the program and returns the results
- Constraints
  - Receiver runs the program
    - It must contain some interpreter of the program language or the program could be in machine code
  - Network protocol transfers program and results

</En>
<Es>

- Elementos
  - Sistema emisor: Realiza una petición adjuntando un programa
  - Sistema receptor: Ejecuta el programa y devuelve una respuesta con los resultados
- Restricciones
  - Sistema receptor ejecuta el programa
    - Debe tener intérprete del lenguaje correspondiente
  - Protocolo de red transfiere el programa y las respuestas

</Es>

---

# <T en="Remote evaluation" es="Evaluación remota" />

<En>

- Advantages
  - Exploits capabilities of third parties
    - Computational capabilities, memory, resources, etc.
- Challenges
  - Security
    - Untrusted code
    - Virus = variant of this style
  - Configuration

</En>
<Es>

- Ventajas
  - Aprovechar capacidades de terceras partes
    - Capacidades computacionales, de memoria, etc.
- Retos
  - Seguridad
    - Código no confiable
    - Virus = variante de este estilo
  - Configuración

</Es>

---

# <T en="Remote evaluation" es="Evaluación remota" />

<En>

- Example:
  - Volunteer computation
    - SETI@HOME
    - It was the basis for the BOINC system
        - Berkeley Open Infrastructure for Network Computing
    - Other projects: Folding@HOME, Predictor@Home, AQUA@HOME, etc.

</En>
<Es>

- Ejemplo:
  - Computación voluntaria
    - SETI@HOME
    - Sirvió de base para sistema BOINC
        - Berkeley Open Infrastructure for Network Computing
    - Otros proyectos: Folding@HOME, Predictor@Home, AQUA@HOME, etc.

</Es>

---

# <T en="Mobile agents" es="Agentes móviles" />

<En>

- Code and data can move from one machine to another to be run
  - The process takes its state from machine to machine
  - Code can move autonomously

</En>
<Es>

- Código y datos pueden moverse de una máquina a otra para su ejecución
  - Un proceso lleva su estado de una máquina a otra
  - El código puede moverse de forma autónoma

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="600" :height="215" :box-width="130" :nodes="[
  { id: 'pa', en: 'Program', es: 'Programa', x: 95, y: 95, kind: 'code' },
  { id: 'ia', en: 'Interpreter', es: 'Intérprete', x: 95, y: 180 },
  { id: 'pb', en: 'Program', es: 'Programa', x: 505, y: 95, kind: 'code' },
  { id: 'ib', en: 'Interpreter', es: 'Intérprete', x: 505, y: 180 },
]" :links="[
  { from: 'ia', to: 'pa', en: 'runs', es: 'ejecuta' },
  { from: 'ib', to: 'pb', en: 'runs', es: 'ejecuta' },
  { from: 'pa', to: 'pb', en: 'moves with its state', es: 'se mueve con su estado', dashed: true },
]" :groups="[
  { id: 'a', en: 'System A', es: 'Sistema A', nodes: ['pa', 'ia'] },
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['pb', 'ib'] },
]" />
</div>

---

# <T en="Mobile agents" es="Agentes móviles" />

<En>

- Elements
  - Mobile agent: Program that travels and is run from one machine or another autonomously
  - System: Execution environment where the mobile agents are run
  - Network protocol: transfers state between agents

</En>
<Es>

- Elementos
  - Agente móvil: Programa que se ejecuta de un sistema a otro de forma autónoma
  - Sistema: Entorno de ejecución en que se ejecuta el agente móvil
  - Protocolo de red: transfiere el estado del agente

</Es>

<div class="absolute right-12 bottom-6 w-[480px]">
<DragDiagram :width="600" :height="215" :box-width="130" :legend="false" :nodes="[
  { id: 'pa', en: 'Program', es: 'Programa', x: 95, y: 95, kind: 'code' },
  { id: 'ia', en: 'Interpreter', es: 'Intérprete', x: 95, y: 180 },
  { id: 'pb', en: 'Program', es: 'Programa', x: 505, y: 95, kind: 'code' },
  { id: 'ib', en: 'Interpreter', es: 'Intérprete', x: 505, y: 180 },
]" :links="[
  { from: 'ia', to: 'pa', en: 'runs', es: 'ejecuta' },
  { from: 'ib', to: 'pb', en: 'runs', es: 'ejecuta' },
  { from: 'pa', to: 'pb', en: 'moves with its state', es: 'se mueve con su estado', dashed: true },
]" :groups="[
  { id: 'a', en: 'System A', es: 'Sistema A', nodes: ['pa', 'ia'] },
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['pb', 'ib'] },
]" />
</div>

---

# <T en="Mobile agents" es="Agentes móviles" />

<En>

- Constraints
  - Systems host and run mobile agents
  - Mobile agents can decide to change its running from one system to another
    - They can communicate with other agents

</En>
<Es>

- Restricciones
  - Los sistemas alojan y ejecutan los agentes móviles
  - Los agentes móviles pueden decidir cambiar su ejecución de un sistema a otro
    - Pueden comunicarse con otros agentes

</Es>

<div class="absolute right-12 bottom-6 w-[480px]">
<DragDiagram :width="600" :height="215" :box-width="130" :legend="false" :nodes="[
  { id: 'pa', en: 'Program', es: 'Programa', x: 95, y: 95, kind: 'code' },
  { id: 'ia', en: 'Interpreter', es: 'Intérprete', x: 95, y: 180 },
  { id: 'pb', en: 'Program', es: 'Programa', x: 505, y: 95, kind: 'code' },
  { id: 'ib', en: 'Interpreter', es: 'Intérprete', x: 505, y: 180 },
]" :links="[
  { from: 'ia', to: 'pa', en: 'runs', es: 'ejecuta' },
  { from: 'ib', to: 'pb', en: 'runs', es: 'ejecuta' },
  { from: 'pa', to: 'pb', en: 'moves with its state', es: 'se mueve con su estado', dashed: true },
]" :groups="[
  { id: 'a', en: 'System A', es: 'Sistema A', nodes: ['pa', 'ia'] },
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['pb', 'ib'] },
]" />
</div>

---

# <T en="Mobile agents" es="Agentes móviles" />

<En>

<div style="width: 51%">

- Advantages
  - It can reduce network traffic
    - Code blocks that are run are transmitted
  - Implicit parallelism
  - Fault tolerance to network failures
  - Agents can be conceptually simple
    - Agent = independent unit of execution
    - It is possible to create mobile agent systems
    - Emergent behaviour
  - Adaptability to environtment changes
    - Reactive and learning systems

</div>

</En>
<Es>

<div style="width: 46%">

- Ventajas
  - Reducción de tráfico en la red
    - Se transmiten bloques de código que se ejecutan
  - Paralelismo implícito
  - Tolerancia a fallos de red
  - Conceptualmente sencillos
    - Agente = unidad independiente de ejecución
    - Posibilidad de sistemas de agentes móviles
  - Adaptación a cambios en el entorno
    - Sistemas reactivos y de aprendizaje

</div>

</Es>



---

# <T en="Mobile agents" es="Agentes móviles" />

<En>

- Challenges
  - Complexity of configuration
  - Security
    - Malicious or incorrect code

</En>
<Es>

- Retos
  - Complejidad de configuración
  - Seguridad
    - Código malicioso o incorrecto

</Es>

<div class="absolute right-12 bottom-6 w-[480px]">
<DragDiagram :width="600" :height="215" :box-width="130" :legend="false" :nodes="[
  { id: 'pa', en: 'Program', es: 'Programa', x: 95, y: 95, kind: 'code' },
  { id: 'ia', en: 'Interpreter', es: 'Intérprete', x: 95, y: 180 },
  { id: 'pb', en: 'Program', es: 'Programa', x: 505, y: 95, kind: 'code' },
  { id: 'ib', en: 'Interpreter', es: 'Intérprete', x: 505, y: 180 },
]" :links="[
  { from: 'ia', to: 'pa', en: 'runs', es: 'ejecuta' },
  { from: 'ib', to: 'pb', en: 'runs', es: 'ejecuta' },
  { from: 'pa', to: 'pb', en: 'moves with its state', es: 'se mueve con su estado', dashed: true },
]" :groups="[
  { id: 'a', en: 'System A', es: 'Sistema A', nodes: ['pa', 'ia'] },
  { id: 'b', en: 'System B', es: 'Sistema B', nodes: ['pb', 'ib'] },
]" />
</div>

---

# <T en="Mobile agents" es="Agentes móviles" />

<En>

- Applications
  - Information retrieval
    - Web crawlers
  - Peer-to-peer systems
  - Telecommunications
  - Remote control and monitoring
- Systems:
  - JADE (Java Agent DEvelopment framework)
  - IBM Aglets

</En>
<Es>

- Aplicaciones
  - Recuperación de información
    - Web crawlers
  - Sistemas peer-to-peer
  - Telecomunicaciones
  - Control remoto y monitorización
- Sistemas:
  - JADE (Java Agent DEvelopment framework)
  - Aglets de IBM

</Es>

---
layout: section
---

# <T en="End of presentation" es="Fin" />
