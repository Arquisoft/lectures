---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 05 · Quality attributes / Atributos de calidad
info: Software Architecture – Quality attributes (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 5
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Quality attributes" es="Atributos de calidad" />

---
layout: section
---

# <T en="Quality attributes" es="Atributos de calidad" />

<div class="text-left inline-block text-base">

<En>

- Also known as:
  - Architecture characteristics
  - Non-functional requirements

</En>
<Es>

- También conocidos como:
  - Características de la arquitectura
  - Requisitos no funcionales

</Es>

</div>

---

# <T en="Types of requirements" es="Tipos de requisitos" />

<En>

- Requirements can be categorized as:
  - **Functional requirements**: state what the system must do, how it must behave or react to run-time stimuli
  - **Quality attribute requirements**. Annotate (qualify) functional requirements
    - Examples: Availability, modifiability, usability, security,...
    - Also called: non-functional requirements
  - **Constraints**. A design decision that has already been made

</En>
<Es>

- Los requisitos pueden clasificarse en:
  - **Requisitos funcionales**: indican lo que debe hacer el sistema, cómo debe comportarse o reaccionar a un estímulo en tiempo de ejecución
  - **Requisitos de atributos de calidad**. Anotan (cualifican) requisitos funcionales
    - Ejemplos: disponibilidad, modificabilidad, usabilidad, seguridad,...
    - También llamados: requisitos no funcionales
  - **Restricciones**. Decisiones de diseño que ya han sido tomadas

</Es>

---

# <T en="Functional requirements" es="Requisitos funcionales" />

<En>

- Functionality = ability of the system to do the work for which it was intended
- Functionality has a strange relationship to architecture:
  - It does not determine architecture
    - If functionality were the only requirement, the system could exist as a single monolithic module with no internal structure at all
- Functionality and quality attributes are orthogonal

</En>
<Es>

- Funcionalidad = capacidad del sistema para realizar el trabajo que se pretende que haga
- La funcionalidad tiene una relación extraña con la arquitectura:
  - No determina la arquitectura
    - Si el único requisito fuese la funcionalidad, el sistema podría existir como un único módulo monolítico sin ninguna estructura interna
- La funcionalidad y los atributos de calidad son ortogonales

</Es>

<div class="axes">
  <div class="y"><T en="Quality" es="Calidad" /></div>
  <div class="x"><T en="Functionality" es="Funcionalidad" /></div>
</div>

<style>
.axes {
  position: absolute; right: 5rem; bottom: 3rem; width: 9rem; height: 7rem;
  border-left: 2px solid #222; border-bottom: 2px solid #222; font-family: Georgia, serif; font-size: 0.85rem;
}
.axes::before, .axes::after { content: ''; position: absolute; border: 0.35rem solid transparent; }
.axes::before { left: -0.45rem; top: -0.6rem; border-bottom-color: #222; }
.axes::after { right: -0.6rem; bottom: -0.45rem; border-left-color: #222; }
.axes .y { position: absolute; left: -1.6rem; top: 0; transform: rotate(-90deg) translateX(-100%); transform-origin: left top; }
.axes .x { position: absolute; right: 0; bottom: -1.5rem; }
</style>

---

# <T en="Quality attributes (QA)" es="Atributos de calidad (AC)" />

<En>

- Quality attributes annotate (qualify) the functionality
  - If a functional requirement is *"when the user presses the green button an options dialog appears"*
    - A performance QA could describe how quickly
    - An availability QA could describe how often this option could fail, or how quickly it will be repaired
    - A usability QA could describe how easy is to learn this function
- Quality attributes influence the architecture

</En>
<Es>

- Los atributos de calidad cualifican la funcionalidad
  - Si un requisito funcional fuese *"cuando el usuario pulse el botón verde, aparece un diálogo con opciones"* entonces:
    - Un AC de rendimiento describiría la velocidad a la que debe aparecer
    - Un AC de disponibilidad describiría cuándo podría fallar esta opción o con qué frecuencia sería reparada
    - Un AC de usabilidad describiría cómo de fácil es aprender esta función
- Los atributos de calidad sí determinan la arquitectura

</Es>

---

# <T en="What is Quality?" es="¿Qué es la calidad?" />

<En>

- Degree to which a system satisfies the stated and implied needs of its stakeholders, providing value
  - Degree (not Boolean)
  - Quality = Fitness for purpose (*stakeholders* needs)
  - Conform to requirements (stated and implied)
  - Providing value

</En>
<Es>

- Grado en que un sistema satisface las necesidades declaradas o implícitas de las personas interesadas, proporcionando valor
  - Grado (no booleano)
  - Calidad = Encaje en un propósito (necesidades de *stakeholders*)
  - Satisfacer requisitos (declarados o implícitos)
  - Proporcionar valor

</Es>

<div class="mt-8">

- <T en="Several definitions of quality" es="Algunas definiciones de calidad" />
  - <https://en.wikipedia.org/wiki/Software_quality>

</div>

---

# <T en="Quality attributes and trade-offs" es="Atributos de calidad y soluciones de compromiso" />

<En>

- QAs are all good
- ...but value depends on the project & stakeholder
  - *"Best quality"...for what?, for whom?*
- QAs are not independent
  - Some qualities can conflict
  - What matters most?
    - Example: A very secure system can be less usable
- There is always a price
  - What is your budget?

</En>
<Es>

- Todos los ACs son buenos
- ...pero el valor depende del proyecto y del stakeholder
  - *"Mejor calidad"... ¿para qué?, ¿para quién?*
- Los ACs no son independientes
  - Algunos ACs pueden entrar en conflicto
  - ¿Qué es lo más importante?
    - Ejemplo: un sistema muy seguro puede ser menos usable
- Siempre hay un precio
  - ¿Cuál es tu presupuesto?

</Es>

<div class="absolute right-12 bottom-10 flex items-center gap-2">
  <img src="/images/finger-point.jpg" class="h-10">
  <T en="There is no single perfect system or architecture!" es="¡No hay un sistema o arquitectura perfecto!" />
</div>

---
level: 2
---

# <T en="Specifying quality attributes" es="Especificando atributos de calidad" />

<En>

- 2 considerations:
  - QAs by themselves are not enough
    - They are non-operational
      - Example: It is meaningless to say that a system shall be modifiable or maintainable
  - The vocabulary describing QAs varies widely
    - It is necessary to describe each attribute separately
- QA scenarios: A common form to specify QA requirements

</En>
<Es>

- 2 consideraciones:
  - Los ACs por sí mismos no son suficientes
    - No son operacionales
      - Ejemplo: no aporta mucho decir que un sistema debe ser modificable, o tener alta disponibilidad
  - El vocabulario para describir ACs es muy variado
    - Es necesario describir cada atributo por separado
- Escenarios de calidad: forma común de especificar requisitos de AC

</Es>

---

# <T en="Quality attribute scenario" es="Escenario de calidad" />

<En>

- Describe a stimulus of the system and a measurable response to the stimulus
  - Stimulus = event triggered by a person or system
  - The stimulus generates a response
- Must be testable
  - Response must be externally visible and measurable

</En>
<Es>

- Describe un estímulo del sistema y una respuesta medible a dicho estímulo
  - Estímulo = evento iniciado por una persona o sistema
  - El estímulo genera una respuesta
- Debe ser medible
  - La respuesta debe ser visible externamente y medible

</Es>

<QaScenario class="mt-8" />

---

# <T en="Components of QA scenario" es="Componentes de un escenario de calidad" />

<En>

- **Source**: Person or system that initiates the stimulus
- **Stimulus**: Events that requires the system to respond
- **Artifact**: Part of the system or the whole system
- **Response**: Externally visible action
- **Response measure**: Success criteria for the scenario
  - Should be specific and measurable
- **Environment**: Operational circumstances
  - Should be always defined (even if it is "normal")

</En>
<Es>

- **Fuente**: Persona o sistema que inicia el estímulo
- **Estímulo**: Evento que requiere que responda el sistema
- **Artefacto**: Parte del sistema o el sistema completo
- **Respuesta**: Acción visible externamente
- **Medida de respuesta**: Criterio de éxito para el escenario
  - Debe ser específico y medible
- **Entorno**: Circunstancias operativas
  - Siempre debe ser definido (incluso si es "normal")

</Es>

<QaScenario class="mt-4" />

---

# <T en="QA scenario, example 1" es="Escenario de calidad, ejemplo 1" />

<p class="italic text-sm" style="font-family: Georgia, serif">
<b><T en="Performance" es="Rendimiento" /></b>: <T en="If there are 20 concurrent clients, the response time should be less than 1 sec. under normal operation" es="Si hay 20 clientes simultáneamente, el tiempo de respuesta debería ser menor que 1 segundo en circunstancias normales" />
</p>

<QaScenario>
  <template #source><T en="Clients" es="Clientes" /></template>
  <template #stimulus><T en="20 concurrent clients" es="20 clientes simultáneos" /></template>
  <template #artifact><T en="User interface" es="Interfaz de usuario" /></template>
  <template #environment><T en="Normal operation" es="Operación normal" /></template>
  <template #response><T en="Response time" es="Tiempo de respuesta" /></template>
  <template #measure>&lt; 1 <T en="sec" es="segundo" /></template>
</QaScenario>

<div class="text-xs mt-4 w-4/5 mx-auto">

| <T en="Source of stimulus" es="Fuente del estímulo" /> | <T en="Stimulus" es="Estímulo" /> | <T en="Artifact" es="Artefacto" /> | <T en="Environment" es="Entorno" /> | <T en="Response" es="Respuesta" /> | <T en="Response measure" es="Medida de la respuesta" /> |
|---|---|---|---|---|---|
| <T en="Clients" es="Clientes" /> | <T en="20 concurrent clients" es="20 clientes simultáneos" /> | <T en="User interface" es="Interfaz de usuario" /> | <T en="Normal operation" es="Operación normal" /> | <T en="Response time" es="Tiempo de respuesta" /> | < 1 <T en="sec" es="seg" /> |
| . . . | . . . | . . . | . . . | . . . | . . . |

</div>

---

# <T en="QA scenario structure for availability" es="Escenario de calidad para disponibilidad" />

<QaScenario compact class="mt-4">
  <template #source>
    <En>Internal/external:<br>people, hardware, software, physical infrastructure, physical environment</En>
    <Es>Interna/externa:<br>personal, hardware, software, infraestructura física, entorno físico</Es>
  </template>
  <template #stimulus>
    <En>Fault:<br>omission, crash, incorrect timing, incorrect response</En>
    <Es>Fallo:<br>omisión, caída, tiempo incorrecto, respuesta incorrecta</Es>
  </template>
  <template #artifact>
    <En>Processors, communication channels, persistent storage, processes</En>
    <Es>Procesadores, canales de comunicación, almacén persistente, procesos</Es>
  </template>
  <template #environment>
    <En>Normal operation, startup, shutdown, repair mode, degraded operation, overloaded operation</En>
    <Es>Operación normal, arranque, cierre, modo reparación, modo degradado, modo sobrecargado</Es>
  </template>
  <template #response>
    <En>Prevent fault from becoming failure<br>Detect fault<br>Recover from fault<br>Log fault<br>Disable event source<br>Be unavailable<br>Degraded mode</En>
    <Es>Prevenir que el fallo se convierta en error<br>Detectar fallo<br>Recuperarse del fallo<br>Añadir fallo al log<br>Deshabilitar fuente de eventos<br>Modo no disponible<br>Modo degradado</Es>
  </template>
  <template #measure>
    <En>Time or time interval system must be available<br>Time in degraded mode<br>Time to detect fault<br>Repair time<br>Proportion of faults system handles</En>
    <Es>Tiempo o intervalo en que debe estar disponible<br>Tiempo en modo degradado<br>Tiempo para detectar el fallo<br>Tiempo de reparación<br>Proporción de fallos tratados</Es>
  </template>
</QaScenario>

---

# <T en="Types of quality attribute scenarios" es="Tipos de escenarios de calidad" />

<En>

- Usage scenarios
  - The system is used (any use case or system function is executed)
    - Describe how the system behaves in these cases
      - Runtime, performance, memory consumption, throughput,...
- Change (or modification) scenarios
  - Any component within the system, its environment or its operational infrastructure changes
- Failure scenarios:
  - Some part of the system, infrastructure or neighbours fail

</En>
<Es>

- Escenarios de uso
  - El sistema es utilizado (cualquier caso de uso o función del sistema que se ejecuta)
    - Describe cómo se comporta el sistema en dichos casos
      - Tiempo de ejecución, velocidad de respuesta, consumo de memoria, *throughput*,...
- Escenarios de cambio (o modificación)
  - Cambio en cualquier componente dentro del sistema, en su entorno o en la infraestructura operacional
- Escenarios de fallo:
  - Alguna parte del sistema, infraestructura o entorno falla

</Es>

---

# <T en="Prioritizing quality attribute scenarios" es="Priorizando escenarios de calidad" />

<En>

- Scenarios should be prioritized
  - 2 values (Low/Medium/High)
    - How important it is for success (ranked by customer)
    - How difficult it is to achieve (ranked by architect)

</En>
<Es>

- Los escenarios deben ser priorizados
  - 2 valores (Low/Medium/High)
    - Cómo es de importante para el éxito (cliente)
    - Cómo de difícil es de alcanzar (arquitecto)

</Es>

<div class="text-xs w-5/6 mx-auto">

<En>

| Ref | Quality Attribute | Scenario | Priority |
|---|---|---|---|
| 1 | Availability | When the database does not respond, the system should log the fault and respond with stale data during 3 seconds | High, High |
| 2 | Availability | A user searches for elements of type X and receives a list of Xs 99% of the time on average over the course of the year | High, Medium |
| 3 | Scalability | New servers can be added during the planned maintenance window (less than 7 hours) | Low, Low |
| 4 | Performance | A user sees search results within 5 seconds when the system is at an average load of 2 searches per second | High, High |
| 5 | Reliability | Updates to external elements of type X should be reflected on the application within 24 hours of the change | Low, Medium |
| | . . . | . . . | . . . |

</En>
<Es>

| Ref | AC | Escenario | Prioridad |
|---|---|---|---|
| 1 | Disponibilidad | Cuando la base de datos no responda, el sistema debería registrar el fallo en el log y responder con datos anteriores durante 3 seg. | High, High |
| 2 | Disponibilidad | Un usuario que busca elementos de tipo X recibe una lista de Xs el 99% del tiempo como media a lo largo del año | High, Medium |
| 3 | Escalabilidad | Nuevos servidores pueden ser añadidos durante la ventana de mantenimiento (en menos de 7 horas) | Low, Low |
| 4 | Rendimiento | Un usuario puede ver los resultados de búsqueda en menos de 5 segundos cuando el sistema tiene una carga de 2 búsquedas por seg. | High, High |
| 5 | Fiabilidad | Las actualizaciones a elementos externos de tipo X deberían reflejarse en la aplicación dentro de 24 horas del cambio | Low, Medium |
| | . . . | . . . | . . . |

</Es>

</div>

---
level: 2
---

# <T en="Identifying quality attributes" es="Identificando atributos de calidad" />

<En>

- Finding Quality Attributes
  - Most of the time, Quality Attributes are not explicit
    - They're only verbally said alongside functional requirements
    - Usually implicit or said without much thought
  - Software architect must do educated guesses
- Quality Attribute Workshops
  - Meetings where stakeholders specify Quality Attributes
- Formal checklists
  - ISO25010
  - Wikipedia: <https://en.wikipedia.org/wiki/List_of_system_quality_attributes>

</En>
<Es>

- ¿Cómo encontrar los atributos de calidad?
  - La mayoría de las veces no están explícitos
    - Pueden ser mencionados de pasada en los requisitos funcionales
    - Normalmente implícitos o mencionados sin mucha consideración
  - El arquitecto del software debe tratar de identificarlos
- Talleres de atributos de calidad
  - Reuniones con stakeholders para identificar y priorizar los atributos y escenarios de calidad
- Listas formales
  - ISO25010
  - Wikipedia: <https://en.wikipedia.org/wiki/List_of_system_quality_attributes>

</Es>

---

# <T en="Typical quality attributes" es="Atributos de calidad habituales" />

<div class="text-lg ml-12 columns-2 w-2/3">

- <T en="Availability" es="Disponibilidad" />
- <T en="Modifiability" es="Modificabilidad" />
- <T en="Performance" es="Rendimiento" />
- <T en="Security" es="Seguridad" />
- <T en="Testability" es="Testabilidad" />
- <T en="Maintainability" es="Mantenibilidad" />
- <T en="Usability" es="Usabilidad" />
- <T en="Scalability" es="Escalabilidad" />
- <T en="Interoperability" es="Interoperabilidad" />
- <T en="Portability" es="Portabilidad" />
- <T en="Changeability" es="Cambiabilidad" />
- . . .

</div>

---

# ISO-25010 Software Quality Model

<En>

- Systems and software Quality Requirements and Evaluation (SQuaRE)
- 2 parts:
  - Quality in-use
  - Product quality

</En>
<Es>

- Systems and software Quality Requirements and Evaluation (SQuaRE)
- 2 partes:
  - Calidad en uso (*quality in-use*)
  - Calidad del producto (*product quality*)

</Es>

<Iso25010Tree />

<p class="text-xs text-center mt-2"><a href="https://arquisoft.github.io/Iso25010QualityAttributes.html">https://arquisoft.github.io/Iso25010QualityAttributes.html</a></p>

---

# <T en="Quality attribute tree" es="Árbol de atributos de calidad" />

<En>

- Mindmap representations can be useful to visualize QA scenarios
  - They let you select and expand attributes on demand

</En>
<Es>

- Las representaciones *mindmap* pueden ser útiles para visualizar escenarios de calidad
  - Permiten seleccionar y ampliar atributos bajo demanda

</Es>

<DragDiagram :width="980" :height="352" :box-width="150" :legend="false" :nodes="[
  { id: 'root', en: 'Sample quality attributes', es: 'Ejemplo de atributos de calidad', x: 90, y: 176, w: 160 },
  { id: 'perf', en: 'Performance', es: 'Rendimiento', x: 290, y: 22 },
  { id: 'sec', en: 'Security', es: 'Seguridad', x: 290, y: 66 },
  { id: 'rel', en: 'Reliability', es: 'Fiabilidad', x: 290, y: 110 },
  { id: 'ava', en: 'Availability', es: 'Disponibilidad', x: 290, y: 154 },
  { id: 'sca', en: 'Scalability', es: 'Escalabilidad', x: 290, y: 198 },
  { id: 'usa', en: 'Usability', es: 'Usabilidad', x: 290, y: 242 },
  { id: 'int', en: 'Interoperability', es: 'Interoperabilidad', x: 290, y: 286 },
  { id: 'con', en: 'Configurability', es: 'Configurabilidad', x: 290, y: 330 },
  { id: 'lat', en: 'Latency', es: 'Latencia', x: 495, y: 22 },
  { id: 'ac', en: 'Access control', es: 'Control de acceso', x: 495, y: 66 },
  { id: 'ds', en: 'Data security', es: 'Seguridad de los datos', x: 495, y: 110 },
  { id: 's1', en: 'Stimulus: 20 users access the system at the same time. Response: the system handles the requests and responds in an acceptable time. Response measure: less than 1 second.', es: 'Estímulo: 20 usuarios acceden al sistema a la vez. Respuesta: el sistema gestiona las peticiones y responde en un tiempo aceptable. Medida de respuesta: menos de 1 segundo.', x: 805, y: 62, w: 330 },
]" :links="[
  { from: 'root', to: 'perf', arrow: false, tree: true }, { from: 'root', to: 'sec', arrow: false, tree: true }, { from: 'root', to: 'rel', arrow: false, tree: true },
  { from: 'root', to: 'ava', arrow: false, tree: true }, { from: 'root', to: 'sca', arrow: false, tree: true }, { from: 'root', to: 'usa', arrow: false, tree: true },
  { from: 'root', to: 'int', arrow: false, tree: true }, { from: 'root', to: 'con', arrow: false, tree: true },
  { from: 'perf', to: 'lat', arrow: false, tree: true }, { from: 'sec', to: 'ac', arrow: false, tree: true }, { from: 'sec', to: 'ds', arrow: false, tree: true },
  { from: 'lat', to: 's1', arrow: false, tree: true },
]" />

---
level: 2
---

# <T en="Measuring quality attributes" es="Midiendo atributos de calidad" />

<div class="grid grid-cols-[3fr_1fr] gap-4 items-start">
<div>

<En>

- QA scenarios require response measures
- Common problems:
  - Many QA have vague meanings
    - Example: deployability, scalability
  - Wildly varying definitions
    - No universal definitions
  - Too composite
    - Usually, a QA is composed of several features

</En>
<Es>

- Los escenarios de AC requieren medir respuestas
- Problemas habituales:
  - Muchos AC tienen significados vagos
    - Ejemplo: desplegabilidad, escalabilidad
  - Definiciones muy diversas
    - No hay definiciones aceptadas universalmente
  - Demasiado compuestos
    - Normalmente, un AC está compuesto de varias características

</Es>

</div>
<div>
  <En><img src="/images/measuring-en.jpg" class="w-full"></En>
  <Es><img src="/images/measuring-es.jpg" class="w-full"></Es>
</div>
</div>

---

# <T en="Software metrics" es="Métricas de software" />

<En>

- Goal: Objective measures which can be automatically computed
- Numerous metrics for different aspects
- More information:
  - <https://en.wikipedia.org/wiki/Software_metric>

</En>
<Es>

- Objetivo: medir de forma objetiva aspectos de la calidad
- Numerosas métricas para diferentes aspectos
- Más información:
  - <https://en.wikipedia.org/wiki/Software_metric>

</Es>

<img src="/images/measure-ruler.jpg" class="absolute right-12 bottom-10 h-44">

---

# <T en="Operational measures" es="Medidas operacionales" />

<En>

- Lots of metrics
  - Absolute values
    - Examples: Number of users, number of errors
  - Statistical values and models
    - Example

</En>
<Es>

- Numerosas métricas
  - Valores absolutos
    - Ejemplos: número de usuarios, número de errores
  - Valores estadísticos y modelos
    - Ejemplo

</Es>

<En>

$$
\textit{availability} = \frac{\textit{MTBF}}{\textit{MTBF} + \textit{MTTR}}
\qquad
\begin{aligned}
\textit{MTBF} &= \text{mean time between failures (uptime)} \\
\textit{MTTR} &= \text{mean time to recover (downtime)}
\end{aligned}
$$

</En>
<Es>

$$
\textit{disponibilidad} = \frac{\textit{MTBF}}{\textit{MTBF} + \textit{MTTR}}
\qquad
\begin{aligned}
\textit{MTBF} &= \text{tiempo medio entre fallos (en servicio)} \\
\textit{MTTR} &= \text{tiempo medio de recuperación (caída)}
\end{aligned}
$$

</Es>

<div class="text-sm w-2/3 mx-auto">

| <T en="Availability" es="Disponibilidad" /> | <T en="Downtime/90 days" es="Caída/90 días" /> | <T en="Downtime/year" es="Caída/año" /> |
|---|---|---|
| 99,0% | 21 <T en="hours" es="horas" />, 36 min | 3 <T en="days" es="días" />, 15.6 <T en="hours" es="horas" /> |
| 99,99% | 12 min, 58 <T en="secs" es="seg" /> | 52 min, 34 <T en="secs" es="seg" /> |
| 99,9999% | 8 <T en="secs" es="seg" /> | 32 <T en="secs" es="seg" /> |

</div>

---

# <T en="Structural measures" es="Medidas estructurales" />

<div class="grid grid-cols-[5fr_4fr] gap-4">
<div>

<En>

- Measure the structure of the modules
- Examples:
  - Cyclomatic complexity (CC) from McCabe, 1976
    - Goal: Objective measure of complexity of code
    - It is obtained from the program control flow graph

</En>
<Es>

- Medir la estructura de los módulos
- Ejemplos:
  - Complejidad ciclomática (CC) de McCabe, 1976
    - Objetivo: medida objetiva de la complejidad del código
    - Se obtiene a partir del grafo de flujo de control del programa

</Es>

<En>

$$
CC = E - N + 2 \quad \text{where} \quad
\begin{aligned} E &= \text{number of edges} \\ N &= \text{number of nodes} \end{aligned}
$$

</En>
<Es>

$$
CC = E - N + 2 \quad \text{donde} \quad
\begin{aligned} E &= \text{número de aristas} \\ N &= \text{número de nodos} \end{aligned}
$$

</Es>

<div>

```java
public static void main(String[] args) {
  int max = 10;
  int next = 0;
  while (next < max) {
    next++;
    if (next % 2 == 0)
      System.out.println("Even " + next);
    else
      System.out.println("Odd " + next);
  }
}
```

</div>

<div class="-mt-6 text-sm">

$$
CC = 10 - 9 + 2 = 3
$$

</div>

</div>
<div>

<DragDiagram :width="400" :height="400" :box-width="150" :nodes="[
  { id: 'a', en: 'int max = 10', es: 'int max = 10', x: 160, y: 22, kind: 'code' },
  { id: 'b', en: 'int next = 0', es: 'int next = 0', x: 160, y: 72, kind: 'code' },
  { id: 'w', en: 'while (next < max)', es: 'while (next < max)', x: 160, y: 130, w: 190, kind: 'decision' },
  { id: 'x', en: 'end', es: 'fin', x: 350, y: 130, w: 80, kind: 'start' },
  { id: 'n', en: 'next++', es: 'next++', x: 160, y: 188, kind: 'code' },
  { id: 'i', en: 'if (next % 2 == 0)', es: 'if (next % 2 == 0)', x: 160, y: 246, w: 190, kind: 'decision' },
  { id: 'e', en: 'println(Even…)', es: 'println(Even…)', x: 160, y: 310, kind: 'code' },
  { id: 'o', en: 'println(Odd…)', es: 'println(Odd…)', x: 325, y: 310, w: 140, kind: 'code' },
  { id: 'j', en: 'join', es: 'unión', x: 160, y: 376, w: 80, kind: 'start' },
]" :links="[
  { from: 'a', to: 'b' }, { from: 'b', to: 'w' }, { from: 'w', to: 'n', en: 'true', es: 'cierto' }, { from: 'w', to: 'x', en: 'false', es: 'falso' },
  { from: 'n', to: 'i' }, { from: 'i', to: 'e', en: 'true', es: 'cierto' }, { from: 'i', to: 'o', en: 'false', es: 'falso' },
  { from: 'e', to: 'j' }, { from: 'o', to: 'j' }, { from: 'j', to: 'w', curve: -230 },
]" />

</div>
</div>

---

# <T en="Process measures" es="Medidas de procesos" />

<En>

- Measure process aspects like agility, testability, maintainability, etc.
- Examples:
  - Testability: Code-coverage during testing
    - Percentage of lines of code that have been run during the test phase
  - Deployability:
    - % of successful to failed deploys
    - How long deployment takes
    - Issues/bugs in deployment
  - ...

</En>
<Es>

- Medir aspectos del proceso como agilidad, testabilidad, mantenibilidad, etc.
- Ejemplos:
  - Testabilidad: cobertura de código mediante pruebas
    - Porcentaje de líneas de código que han sido ejecutadas durante las pruebas
  - Desplegabilidad:
    - % de despliegues con éxito/fallidos
    - Tiempo de despliegue
    - Incidencias/errores en despliegue
  - ...

</Es>

---

# <T en="4 key metrics or DORA metrics" es="4 métricas clave (métricas DORA)" />

<div class="grid grid-cols-[3fr_1fr] gap-4 items-end">
<div>

<En>

- Origin: State of DevOps report by DORA (DevOps Research and Assessment team)
- Measure high delivery performance
  1. Change failure rate
     - Percentage of changes to production that result in degraded service
  2. Lead time to change
     - Time from code committed to code successfully running in production
  3. Deployment frequency
     - How often does an organization deploy code to production
  4. Mean time to restore (MTTR)
     - How long does it take to restore service after an incident

</En>
<Es>

- Origen: informe *State of DevOps* de DORA (equipo DevOps Research and Assessment)
- Miden el rendimiento de la entrega de software
  1. Tasa de fallos tras cambios
     - Porcentaje de cambios en producción que resultan en fallos
  2. *Lead time to change* (tiempo de espera para cambios)
     - Tiempo desde que se hace commit hasta que el código está en producción
  3. Frecuencia de despliegue
     - Frecuencia con la que se despliega código en producción
  4. Tiempo medio de restauración (MTTR)
     - Cuánto tiempo se tarda en restaurar un servicio tras un incidente

</Es>

</div>
<img src="/images/dora-metrics.jpg" class="w-full">
</div>

<p class="text-xs mt-2"><a href="https://www.devops-research.com/quickcheck.html">https://www.devops-research.com/quickcheck.html</a></p>

---
level: 2
---

# <T en="Governing quality attributes" es="Gestionando atributos de calidad" />

<En>

- Evolutionary architectures
  - Fitness functions: objective integrity assessment of some combination of quality attributes
  - Measure quality attribute values and evolve the architecture

</En>
<Es>

- Arquitecturas evolutivas
  - Funciones de encaje (*fitness functions*): valoración objetiva de la integridad de alguna combinación de atributos de calidad
  - Medir valores de atributos de calidad y evolucionar la arquitectura

</Es>

<img src="/images/evolving-architecture.jpg" class="absolute right-16 bottom-10 h-52">

---
layout: section
hideInToc: true
---

# <T en="End" es="Fin" />
