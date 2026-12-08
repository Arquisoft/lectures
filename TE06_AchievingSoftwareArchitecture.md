---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 06 · Achieving software architecture / Alcanzando la arquitectura del software
info: Software Architecture – Achieving software architecture (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 6
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Achieving software architecture" es="Alcanzando la arquitectura del software" />

---

# <T en="Achieving software architecture" es="Alcanzando arquitectura del software" />

<En>

- Methodologies
  - ADD
  - Risk driven architecture
- Making decisions
- Architectural issues
  - Risks, unknowns, problems, gaps, drift
- Architecture evaluation

</En>
<Es>

- Metodologías
  - ADD
  - Basado en riesgos
- Toma de decisiones
- Incidencias arquitectónicas
  - Riesgos, desconocidos, problemas, etc.
- Evaluación de arquitecturas

</Es>

---

# <T en="How much architecture?" es="¿Cuánta arquitectura?" />

<T en="Sweet spot between too much architecture and too much rework" es="Punto óptimo entre demasiada arquitectura y demasiada reconstrucción" />

<div class="grid grid-cols-[1fr_1.2fr] gap-4 items-center mt-4">
<div>

<En>

$$
\textit{Total project time} = \begin{cases} \textit{Development time} \; + \\ \textit{Architecture time} \; + \\ \textit{Rework time} \end{cases}
$$

</En>
<Es>

$$
\textit{Tiempo total proyecto} = \begin{cases} \textit{Tiempo desarrollo} \; + \\ \textit{Tiempo arquitectura} \; + \\ \textit{Tiempo reconstrucción} \end{cases}
$$

</Es>

</div>
<div class="sweet">
<svg viewBox="0 0 420 260">
  <g class="axis">
    <line x1="60" y1="20" x2="60" y2="220" />
    <line x1="60" y1="220" x2="400" y2="220" />
    <text v-for="i in 10" :key="'y'+i" x="54" :y="224 - i * 20" text-anchor="end">{{ i * 10 }}</text>
    <text v-for="i in 5" :key="'x'+i" :x="60 + i * 65" y="236" text-anchor="middle">{{ i * 10 }}</text>
  </g>
  <path d="M70 70 Q 160 200 400 205" class="rework" />
  <path d="M70 215 L 400 75" class="arch" />
  <path d="M70 60 Q 190 150 400 60" class="total" />
  <circle cx="214" cy="105" r="5" fill="#1e7a1e" />
</svg>
<div class="lbl-sweet"><T en="Sweet spot" es="Punto óptimo" /></div>
<div class="lbl-arch"><T en="Architecting" es="Realizando arquitectura" /></div>
<div class="lbl-rework"><T en="Rework" es="Reconstrucción" /></div>
<div class="lbl-y"><T en="% time added to overall schedule" es="% tiempo añadido al plan inicial" /></div>
<div class="lbl-x"><T en="% time for architecture and risk reduction" es="% tiempo para arquitectura y reducción de riesgo" /></div>
</div>
</div>

<style>
.sweet { position: relative; font-family: Georgia, serif; }
.sweet svg { width: 100%; }
.sweet .axis line { stroke: #333; stroke-width: 1.2; }
.sweet .axis text { font-size: 9px; fill: #333; }
.sweet path { fill: none; stroke-width: 2.5; }
.sweet .total { stroke: #1e7a1e; }
.sweet .arch { stroke: #2a6fb5; stroke-dasharray: 8 5; }
.sweet .rework { stroke: #b0552b; stroke-dasharray: 3 4 8 4; }
.sweet div { position: absolute; font-size: 0.7rem; }
.lbl-sweet { left: 44%; top: 18%; color: #1e7a1e; }
.lbl-arch { right: 0; top: 22%; color: #2a6fb5; }
.lbl-rework { right: 2%; top: 68%; color: #b0552b; }
.lbl-y { left: 0; top: -1.2rem; color: #333; }
.lbl-x { left: 20%; bottom: -1.3rem; color: #333; }
</style>

---
layout: section
---

# <T en="Attribute driven design" es="ADD - Attribute Driven Design" />

---

# <T en="ADD: Attribute-Driven Design" es="ADD: Attribute-driven design" />

<En>

- Defines a software architecture based on QAs
- Recursive decomposition process
  - At each stage, chose tactics and patterns to satisfy a set of QA scenarios
- Input
  - QA requirements
  - Constraints
  - Architectural significant functional requirements
- Output
  - First levels of module decomposition
  - Various views of the system as appropriate
  - Set of elements with assigned functionalities and the interactions among the elements

</En>
<Es>

- Define una arquitectura del software basada en atributos de calidad
- Proceso de descomposición recursivo
  - En cada etapa, se eligen patrones y tácticas para satisfacer un conjunto de atributos de calidad
- Entrada
  - Atributos de calidad
  - Restricciones
  - Req. funcionales significativos para la arquitectura
- Salida
  - Primeros niveles de descomposición modular
  - Varias vistas del sistema según se consideren apropiadas
  - Conjunto de elementos con funcionalidad asignada e interacciones entre los elementos

</Es>

---

# ADD 3.0

<div class="add3">
  <div class="drivers">
    <div><T en="Design purpose" es="Objetivo diseño" /></div>
    <div><T en="Primary functional requirements" es="Req. funcionales significativos" /></div>
    <div><T en="Quality attribute scenarios" es="Escenarios atributos calidad" /></div>
    <div><T en="Constraints" es="Restricciones" /></div>
    <div><T en="Architectural principles/concerns" es="Principios/preocupaciones arquitectónicas" /></div>
  </div>
  <div class="flow">
    <div class="side side-a"><T en="From previous round of iterations or from existing system (brownfield development)" es="Desde la ronda de iteraciones anterior o de sistema existente (desarrollos brownfield)" /></div>
    <div class="side side-b"><T en="Iterate if necessary" es="Iterar si es necesario" /></div>
    <div class="steps">
      <div><T en="1. Review inputs" es="1. Revisión de elementos de entrada" /></div>
      <div><T en="2. Establish iteration goal by selecting drivers" es="2. Establecer objetivo de iteración seleccionando los elementos clave" /></div>
      <div><T en="3. Choose 1 or more elements of the system to refine" es="3. Elegir 1 o más elementos del sistema a refinar" /></div>
      <div><T en="4. Choose 1 or more design concepts that satisfy the selected drivers" es="4. Elegir 1 o más conceptos de diseño que satisfagan los elementos" /></div>
      <div><T en="5. Instantiate architectural elements, allocate responsibilities and define interfaces" es="5. Instanciar elementos arquitectónicos, asignar responsabilidades y definir interfaces" /></div>
      <div><T en="6. Sketch views and record design decisions" es="6. Dibujar vistas y registrar decisiones de diseño" /></div>
      <div><T en="7. Perform analysis of current design and review iteration goal and achievement of design purpose" es="7. Analizar el diseño actual, revisar el objetivo de la iteración y el alcance del propósito del diseño" /></div>
    </div>
  </div>
  <div class="output"><T en="(Refined) Software architecture design" es="Diseño de arquitectura del software (mejorado)" /></div>
  <div class="legend">
    <b><T en="Legend" es="Clave" /></b>
    <div><span class="k drv" /><T en="Driver" es="Elemento de entrada" /></div>
    <div><span class="k out" /><T en="Architecture design" es="Diseño de arquitectura" /></div>
    <div><span class="k step" /><T en="Step" es="Paso del método" /></div>
  </div>
</div>

<style>
.add3 { position: relative; font-size: 0.62rem; font-family: Arial, sans-serif; margin-top: -2.2rem; }
.add3 .drivers { display: flex; gap: 0.4rem; justify-content: center; margin-left: 3rem; }
.add3 .drivers div { background: #4f4c9f; color: white; width: 6.2rem; padding: 0.3rem; text-align: center; clip-path: polygon(0 0, 100% 0, 100% 82%, 50% 100%, 0 82%); padding-bottom: 0.6rem; }
.add3 .flow { position: relative; margin: 0.6rem auto 0; width: 30rem; padding-left: 4rem; }
.add3 .steps { display: flex; flex-direction: column; gap: 0.45rem; }
.add3 .steps div { border: 1.5px solid #333; background: linear-gradient(#fff, #e4e4e4); padding: 0.15rem 0.4rem; box-shadow: 2px 2px 3px rgba(0,0,0,.3); }
.add3 .side { position: absolute; writing-mode: vertical-rl; transform: rotate(180deg); font-size: 0.52rem; text-align: center; color: #333; }
.add3 .side-a { left: 0; top: 0; height: 100%; border-right: 1.5px dashed #333; padding-left: 0.3rem; width: 2rem; }
.add3 .side-b { left: 2.4rem; top: 15%; height: 85%; border-right: 1.5px solid #333; padding-left: 0.2rem; }
.add3 .output { margin: 0.7rem auto 0; width: 9rem; text-align: center; background: #fde5dc; border: 1px solid #c88; padding: 0.4rem; box-shadow: 2px 2px 3px rgba(0,0,0,.3); }
.add3 .legend { position: absolute; right: 0; top: 0; border: 1px solid #333; padding: 0.3rem 0.5rem; font-size: 0.55rem; }
.add3 .k { display: inline-block; width: 0.8rem; height: 0.55rem; margin-right: 0.3rem; vertical-align: middle; }
.add3 .k.drv { background: #4f4c9f; }
.add3 .k.out { background: #fde5dc; border: 1px solid #c88; }
.add3 .k.step { border: 1px solid #333; background: #eee; }
</style>

---

# <T en="Risk based approach" es="Enfoque basado en riesgos" />

<div class="grid grid-cols-[1.3fr_1fr] gap-6 items-center">
<div>

<En>

- Goal = Just enough software architecture
  - Avoid Big design up front
  - Integrate software architecture and agile methods

</En>
<Es>

- Objetivo = sólo la arquitectura del software necesaria
  - Evitar un gran diseño inicial (Big design up front)
  - Integrar arquitectura del software y métodos ágiles

</Es>

</div>
<div class="risk-loop">
  <div class="iter"><T en="Iterate if necessary" es="Iterar si es necesario" /></div>
  <div class="steps">
    <div><T en="1. Identify and prioritize risks" es="1. Identificar y priorizar riesgos" /></div>
    <div><T en="2. Select and apply techniques" es="2. Seleccionar y aplicar técnicas" /></div>
    <div><T en="3. Evaluate risk reduction" es="3. Evaluar reducción de riesgos" /></div>
  </div>
</div>
</div>

<div class="absolute bottom-10 left-14 text-xs">
<T en="More info:" es="Más información:" /> <a href="https://www.methodsandtools.com/archive/agilesoftwarearchitecture.php">https://www.methodsandtools.com/archive/agilesoftwarearchitecture.php</a>
</div>

<style>
.risk-loop { display: flex; font-size: 0.75rem; }
.risk-loop .iter { writing-mode: vertical-rl; transform: rotate(180deg); font-size: 0.6rem; border-right: 1.5px solid #333; padding-left: 0.3rem; margin-right: 0.5rem; text-align: center; }
.risk-loop .steps { display: flex; flex-direction: column; gap: 0.7rem; }
.risk-loop .steps div { border: 1.5px solid #333; background: linear-gradient(#fff, #ddd); padding: 0.25rem 0.6rem; box-shadow: 2px 2px 3px rgba(0,0,0,.3); }
</style>

---
level: 2
---

# <T en="Architectural decisions" es="Decisiones arquitectónicas" />

<En>

- Significant decisions from the point of view of software architecture
- Usually, decisions that affect
  - Quality attributes
  - Structure
  - Dependencies
  - Interfaces
  - Construction techniques

</En>
<Es>

- Decisiones significativas desde el punto de vista de arquitectura del software
- Normalmente, decisiones que afectan a:
  - Atributos de calidad
  - Estructura
  - Dependencias
  - Interfaces
  - Técnicas de construcción

</Es>

---

# <T en="Architecture decisions" es="Anti-patrones decisiones" /> <b><T en="anti-patterns (I)" es="arquitectónicas (I)" /></b>

<En>

- Analysis paralysis
  - Decisions not taken
    - Fear of taking decisions
- Some strategies:
  - Evaluate decisions with team (and expect changes)
  - It can be good to wait until last responsible moment, but no longer

</En>
<Es>

- Parálisis por análisis
  - No tomar decisiones
    - Miedo a tomar decisiones equivocadas
- Algunas estrategias:
  - Evaluar decisiones con equipo (y esperar cambios)
  - Puede ser bueno esperar hasta último momento responsable (pero no más)

</Es>

<img src="/images/analysis-paralysis.jpg" class="absolute right-12 bottom-10 h-44" />

---

# <T en="Architecture decisions" es="Anti-patrones decisiones" /> <b><T en="anti-patterns (II)" es="arquitectónicas (II)" /></b>

<En>

- Trapped in time (groundhog day)
  - People don't know why a decision has taken
    - It keeps getting discussed over and over again
  - Advise: Always add proper justification
- Email-based decisions
  - People lose, forget or don't even know a decision
  - Advise: Architecture Decision Records

</En>
<Es>

- Atrapado en el tiempo
  - La gente no sabe el motivo de una decisión
    - Consecuencia: se discute una y otra vez
  - Consejo: siempre incluir justificación
- Decisiones basadas en e-mail
  - La gente pierde, olvida o ni siquiera sabe de una decisión
  - Consejo: registro de decisiones arquitectónicas

</Es>

<img src="/images/groundhog-day.jpg" class="absolute right-12 bottom-10 h-40" />

---

# <T en="Record design decisions" es="Registro decisiones arquitectónicas" />

<div class="text-sm">

<En>

- Every design decision is *good enough* but seldom optimal
  - It is necessary to record justification and risks affected
  - Things to record:
    - What evidence was provided to justify the decision?
    - Who did that?
    - What are the trade-offs/consequences?
    - What are the main assumptions?

</En>
<Es>

- Toda decisión de diseño es *suficientemente buena* pero pocas veces óptima
  - Es necesario registrar la justificación y los riesgos
  - Cosas a registrar:
    - ¿Cuál es la evidencia que justifica la decisión?
    - ¿Quién toma la decisión?
    - ¿Por qué se han tomado ciertos atajos? ¿Por qué se realizaron ciertos compromisos?
    - ¿Qué suposiciones se han realizado?

</Es>

</div>

<div class="dec-table">

| <T en="Driver" es="Clave" /> | <T en="Design decisions and location" es="Decisión de diseño" /> | <T en="Rationale and assumptions" es="Justificación y suposiciones" /> |
| --- | --- | --- |
| <T en="QA-1" es="DA-1" /> | <T en="Introduce concurrency (tactic) in the" es="Introducir concurrencia (táctica) en" /> `TimeServerConnector` <T en="and" es="y" /> `FaultDetectionService` | <T en="Concurrency should be introduced to be able to receive and process several events simultaneously" es="La concurrencia debería ser introducida para ser capaz de recibir y procesar varios eventos simultáneamente" /> |
| <T en="QA-2" es="DA-2" /> | <T en="Use of a messaging pattern through the introduction of a message queue in the communications layer" es="Utilizar un patrón de mensajería mediante una cola de mensajes en la capa de comunicaciones" /> | <T en="Although the use of a message queue may seem to go against the performance imposed by the scenario, it will be helpful to support QA-3" es="Aunque el uso de una cola de mensajes puede ir en contra del rendimiento impuesto por el escenario, será útil para dar soporte al escenario QA-3" /> |
| . . . | . . . | . . . |

</div>

<style>
.dec-table { margin: 0.3rem 0 0 auto; width: 70%; font-size: 0.55rem; }
.dec-table table { border-collapse: collapse; }
.dec-table th { background: #4f4c9f; color: white; padding: 0.15rem 0.3rem; }
.dec-table td { background: #e3e3ef; padding: 0.15rem 0.3rem; border-bottom: 2px solid white; vertical-align: top; }
.dec-table code { font-size: 0.5rem; }
</style>

---

# <T en="Architectural decision records" es="Registros decisiones arquitectónicas" />

<div class="grid grid-cols-[1.5fr_1fr] gap-4">
<div class="text-sm">

<En>

- Templates: <https://adr.github.io/>
- Basic structure:
  - Title
    - Short descriptive title
  - Status
    - Proposed, accepted, superseded
  - Context
    - What is forcing to make the decision
    - Include alternatives
  - Decision
    - Decision and corresponding justification
  - Consequences
    - Expected impact of the decision

</En>
<Es>

- Plantillas: <https://adr.github.io/>
- Estructura básica:
  - Título
    - Breve título descriptivo
  - Estado
    - Propuesto, aceptado, reemplazado
  - Contexto
    - Qué es lo que fuerza a tomar la decisión
    - Incluir alternativas
  - Decisión
    - Decisión y justificación correspondiente
  - Consecuencias
    - Impacto esperado de la decisión

</Es>

</div>
<div>
  <div class="sticky-note text-sm" style="right: 4rem; top: 5rem; width: 13rem; transform: rotate(-6deg)"><T en="Records should be immutable: If a change appears, create a new record that supersedes a previous one" es="Los registros deberían ser inmutables: si aparece un cambio, crear un nuevo registro que reemplaza el anterior" /></div>
  <div class="sticky-note text-sm" style="right: 4rem; top: 13rem; width: 13rem; transform: rotate(-4deg)"><T en="For drafts, it may be useful to use RFCs (Request for comments)" es="Para borradores, puede ser útil utilizar RFCs (Request for comments)" /></div>
</div>
</div>

---
layout: section
---

# <T en="Architectural issues" es="Incidencias arquitectónicas" />

---

# <T en="Architectural issues" es="Incidencias arquitectónicas" />

<div class="pl-40">

<En>

- Risks
- Unknowns
- Problems
- Technical debt
- Gaps in understanding
- Erosion
- Contextual drift

</En>
<Es>

- Riesgos
- Desconocidos
- Problemas
- Deuda técnica
- Diferencias de comprensión
- Erosión/Ir a la deriva
- Evolución del contexto

</Es>

</div>

---
level: 2
toc: { en: "Risks", es: "Riesgos" }
---

# <T en="Risks" es="Riesgos" />

<div class="pr-60">

<En>

- Risk = something bad that might happen but hasn't happened yet
- Risks should be identified and recorded
  - Risks can appear as part of QA scenarios
- Risks can be mitigated or accepted
  - If possible, identify mitigation tasks

</En>
<Es>

- Riesgo = algo malo que podría ocurrir pero que todavía no ha ocurrido
- Los riesgos deberían ser identificados y registrados
  - Los riesgos pueden aparecer como parte de escenarios de atributos de calidad
- Los riesgos pueden ser mitigados o aceptados
  - Si es posible, identificar tareas de mitigación

</Es>

</div>

<div class="pr-64 mt-4">

<En>

$$
\text{Risk} = \text{perceived probability of failure} \times \text{perceived impact}
$$

</En>
<Es>

$$
\text{Riesgo} = \text{probabilidad percibida de fallo} \times \text{impacto percibido}
$$

</Es>

</div>

<img src="/images/risks.jpg" class="absolute right-12 top-24 h-44" />

---

# <T en="Risk assessment table" es="Tabla valoración riesgo" />

<En>

- Assess risks in two dimensions:
  - Impact/severity of risk
  - Probability of risk occurring
- Risk matrix 3x3:
  - Simplify values as: low (1), medium (2), high (3)

</En>
<Es>

- Valorar riesgos en 2 dimensiones:
  - Impacto del riesgo
  - Probabilidad de ocurrencia del riesgo
- Matriz riesgo 3x3
  - Simplificar valores: bajo (1), medio (2), alto (3)

</Es>

<div class="risk-tables">
<div>
<div class="cap-top"><T en="Probability" es="Probabilidad" /></div>
<div class="flex items-center">
<div class="cap-side"><T en="Impact" es="Impacto" /></div>

|  | <T en="Low (1)" es="Bajo (1)" /> | <T en="Medium (2)" es="Medio (2)" /> | <T en="High (3)" es="Alto (3)" /> |
| --- | --- | --- | --- |
| <T en="Low (1)" es="Bajo (1)" /> | 1 | 2 | 3 |
| <T en="Medium (2)" es="Medio (2)" /> | 2 | 4 | 6 |
| <T en="High (3)" es="Alto (3)" /> | 3 | 6 | 9 |

</div>
<div class="cap"><T en="3x3 Risk matrix" es="Matriz riesgo 3x3" /></div>
</div>
<div class="assess">

| <T en="Risk criteria / Area" es="Criterio riesgo / Área" /> | <T en="Customer registration" es="Registro cliente" /> | <T en="Order Fulfillment" es="Realización petición" /> |
| --- | --- | --- |
| <T en="Scalability" es="Escalabilidad" /> | 2 | 1 |
| <T en="Availability" es="Disponibilidad" /> | 3 | 2 |
| <T en="Performance" es="Rendimiento" /> | 4 | 3 |
| <T en="Security" es="Seguridad" /> | 6 | 1 |
| <T en="Data integrity" es="Integridad datos" /> | 9 | 1 |

<div class="cap"><T en="Example of risk assessment table" es="Tabla de valoración de riesgo" /></div>
</div>
</div>

<div class="absolute left-14 bottom-14 border border-black px-2 text-xs font-serif">
<T en="Risk storming: recommended exercise to collaboratively evaluate risks" es="Risk storming: ejercicio recomendado para evaluar riesgos colaborativamente" />
</div>

<style>
.risk-tables { position: absolute; right: 2.5rem; top: 4.5rem; display: flex; flex-direction: column; gap: 0.6rem; align-items: flex-end; font-size: 0.68rem; font-family: Georgia, serif; }
.risk-tables table { border-collapse: collapse; margin: 0; }
.risk-tables td, .risk-tables th { padding: 0.05rem 0.35rem; text-align: center; }
.risk-tables .cap, .risk-tables .cap-top { text-align: center; font-size: 0.6rem; }
.risk-tables tr { border: none; }
.risk-tables .cap-side { writing-mode: vertical-rl; transform: rotate(180deg); margin-right: 0.2rem; }
.risk-tables .assess th { background: #4f4c9f; color: white; }
.risk-tables .assess td { background: #dcdcec; border-bottom: 2px solid white; }
</style>

---

# <T en="Unknowns" es="Desconocidos (unknowns)" />

<div class="pr-56">

<En>

- Sometimes we don't have enough information to know if an architecture satisfies the requirements
  - Under-specified requirements
  - Implicit assumptions
  - Changing requirements
  - ...

<br>

- Architecture evaluations can help turn unknown unknowns into known unknowns

</En>
<Es>

- Algunas veces no tenemos suficiente información sobre cómo una arquitectura puede satisfacer los requisitos
  - Requisitos poco especificados
  - Presuposiciones implícitas
  - Requisitos cambiantes
  - ...

<br>

- Las evaluaciones arquitectónicas pueden ayudar a convertir los desconocidos en riesgos

</Es>

</div>

<img src="/images/unknowns.jpg" class="absolute right-12 top-24 h-44" />

---

# <T en="Problems" es="Problemas" />

<En>

- Problems are bad things that have already passed
  - They arise when one makes design decisions that just doesn't work out the desired way
  - They can also arise because the context changed
    - A decision that was a good idea but no longer makes sense
- Problems can be fixed or accepted
  - Problems that are not fixed can lead to technical debt

</En>
<Es>

- Problemas = cosas malas que ya han pasado
  - Tomar decisiones que no funcionan como se espera
  - Cambios en el contexto
    - Una decisión que era buena puede dejar de serlo
- Los problemas pueden arreglarse o ser aceptados
  - Los problemas que no se arreglan pueden generar una deuda técnica (technical debt)

</Es>

<img src="/images/problems.jpg" class="absolute right-12 bottom-10 h-44" />

---
level: 2
---

# <T en="Technical debt" es="Deuda técnica" />

<En>

- Debt accrued when wrong or non-optimal design decisions are taken
  - Sometimes those decisions are taken knowing that they are wrong
  - If one pays the instalments the debt is repaid and doesn't create further problems
  - Otherwise, a penalty in the form of interest is applicable
    - If bill not paid for long time ⇒ total debt is so large that must declare bankruptcy
  - In software terms, it could mean the product is abandoned

</En>
<Es>

- Deuda adquirida cuando consciente o inconscientemente se toman decisiones de diseño equivocadas
  - Si se pagan los plazos la deuda es devuelta y no se crean más problemas
  - En caso contrario, se incurre en una penalización (interés)
    - Si no se puede pagar durante mucho tiempo ⇒ puede ser tan grande que se declara bancarrota
  - En términos software, significaría producto abandonado

</Es>

<img src="/images/technical-debt.jpg" class="absolute right-12 bottom-10 h-36" />

---

# <T en="Types of technical debt" es="Tipos de deuda técnica" />

<En>

- Code debt:
  - Bad or inconsistent coding style
- Design debt:
  - Design smells
- Test debt:
  - Lack of tests, inadequate test coverage,...
- Documentation debt:
  - Outdated documentation
  - No documentation for important concerns

</En>
<Es>

- Deuda de código:
  - Estilo de código malo o inconsistente
- Deuda de diseño:
  - Malos olores de diseño
- Deuda de prueba:
  - Falta de pruebas, poca cobertura,...
- Deuda de documentación:
  - Aspectos importantes sin documentación
  - Documentación no actualizada,...

</Es>

<img src="/images/technical-debt.jpg" class="absolute right-12 top-28 h-44" />

---

# <T en="Gaps in understanding" es="Diferencias de comprensión" />

<En>

- Gaps arise when what stakeholders think about an architecture doesn't match the design
  - In rapidly evolving architectures gaps can arise quickly and without warning
- Gaps can be addressed through education
  - Presenting the architecture
  - Asking questions to stakeholders

</En>
<Es>

- Aparecen cuando lo que piensan los stakeholders sobre la arquitectura no encaja con el diseño
  - Las arquitecturas evolucionan rápidamente y las diferencias aparecen rápidamente y sin previo aviso
- Las diferencias pueden afrontarse con formación
  - Presentando la arquitectura a los stakeholders
  - Realizando preguntas a los stakeholders

</Es>

<img src="/images/gaps.jpg" class="absolute right-12 bottom-10 h-44" />

---
level: 2
---

# <T en="Architectural erosion (drift)" es="Deterioro arquitectónico" />

<div class="pr-12">

<En>

- Gap between designed and as-built architecture
  - The implemented system almost never turns out the way the architect imagined it
  - Without vigilance, architecture drifts from planned design a little bit every day until implemented system bears little resemblance to the plan
- Architecturally evident code can mitigate drift

</En>
<Es>

- Diferencia entre la arquitectura diseñada y la arquitectura del sistema construido
  - El sistema implementado casi nunca se parece al sistema que el arquitecto se imagina
  - Sin vigilancia, la arquitectura va derivando
    - Se aleja del diseño planificado hasta apenas parecerse
- Código arquitectónicamente evidente puede mitigar esta diferencia

</Es>

</div>

<img src="/images/erosion.jpg" class="absolute right-12 bottom-10 h-40" />

---

# <T en="Contextual drift" es="Evolución del contexto" />

<En>

- It happens any time business or context drivers change after a design decision has been taken
  - It is necessary to continually revisit requirements
  - Concept of evolutionary architecture

</En>
<Es>

- Ocurre cuando aspectos clave del contexto cambian después de haber tomado una decisión de diseño
  - Es necesario revisar continuamente los requisitos
  - Arquitecturas evolutivas

</Es>

<div class="drift">
  <div class="drv"><T en="Business/context drivers" es="Aspectos negocio/contexto" /></div><div class="arr">→</div><div class="dec"><T en="Decision" es="Decisión" /></div>
  <div class="drv"><T en="New business/context drivers" es="Nuevos aspectos negocio/contexto" /></div><div class="arr">→</div><div class="dec"><T en="Is the decision still valid?" es="¿Sigue siendo válida la decisión?" /></div>
</div>

<img src="/images/contextual-drift.jpg" class="absolute right-12 bottom-10 h-44" />

<style>
.drift { display: grid; grid-template-columns: 9rem 2rem 8rem; gap: 0.7rem 0; align-items: center; margin: 2rem 0 0 6rem; font-family: Georgia, serif; font-size: 0.7rem; text-align: center; }
.drift .drv { background: #4f4c9f; color: white; border-radius: 0.4rem; padding: 0.4rem; }
.drift .dec { border: 1px solid #666; background: linear-gradient(#fff, #ddd); border-radius: 0.4rem; padding: 0.4rem; box-shadow: 2px 2px 3px rgba(0,0,0,.3); }
.drift .arr { color: #4f4c9f; font-size: 1.3rem; }
</style>

---
layout: section
---

# <T en="Architecture evaluation methods" es="Evaluación de arquitecturas" />

---

# <T en="Architecture evaluation" es="Evaluación de la arquitectura" />

<En>

- ATAM (Architecture Trade-off Analysis Method)
  - Architecture evaluation method
- Simplified version of ATAM:
  - \- Present business drivers
  - \- Present architecture
  - \- Identify architecture approaches
  - \- Generate quality attribute utility tree
  - \- Analyse architectural approaches
  - \- Present results

</En>
<Es>

- ATAM (Architecture Trade-off Analysis Method)
  - Método para evaluar arquitecturas del software
- Versión simplificada:
  - \- Presentar aspectos clave de negocio
  - \- Presentar arquitectura
  - \- Identificar enfoques de la arquitectura
  - \- Generar árbol de utilidad de atributos de calidad
  - \- Analizar enfoques arquitectónicos
  - \- Presentar resultados

</Es>

<img src="/images/evaluation.jpg" class="absolute right-12 bottom-10 h-48" />

---

# Cost Benefit Analysis Method (CBAM)

<div class="text-sm">

<En>

1. Choose scenarios and architectural strategies
2. Assess quality attribute benefits
3. Quantify the benefits of each strategy
4. Quantify the costs and schedule implications
5. Calculate the desirability of each option

$$
\textit{VFC (Value For Cost)} = \frac{\textit{Benefit}}{\textit{Cost}}
$$

6. Make architectural design decisions

</En>
<Es>

1. Elegir escenarios y estrategias arquitectónicas
2. Valorar beneficios para atributos de calidad
3. Cuantificar beneficios de estrategias arquitectónicas
4. Cuantificar costes e implicaciones de las estrategias
5. Calcular la deseabilidad de cada opción

$$
\textit{VFC (Valor para coste)} = \frac{\textit{Beneficio}}{\textit{Coste}}
$$

6. Tomar decisiones de diseño arquitectónico

</Es>

</div>

<div class="cbam">
  <div class="b goals"><T en="Business Goals" es="Objetivos negocio" /></div>
  <div class="b decs"><T en="Architecture decisions" es="Decisiones arquitectura" /></div>
  <div class="b qa"><span><T en="Performance" es="Rendimiento" /></span><span><T en="Security" es="Seguridad" /></span><span><T en="Modifiability" es="Modificabilidad" /></span><span>. . .</span></div>
  <div class="b cost"><T en="Cost" es="Coste" /></div>
  <div class="b ben"><T en="Benefit" es="Beneficio" /></div>
  <svg viewBox="0 0 400 120" class="lines"><path d="M78 40 H92 M168 40 H186 M130 55 V88 M290 40 H322" /></svg>
</div>

<style>
.cbam { position: absolute; right: 3rem; bottom: 2.5rem; width: 400px; height: 120px; font-family: Georgia, serif; font-size: 0.55rem; text-align: center; }
.cbam .lines { position: absolute; inset: 0; width: 100%; height: 100%; }
.cbam .lines path { stroke: #4f4c9f; stroke-width: 1.3; fill: none; }
.cbam .b { position: absolute; border: 1px solid #333; background: white; padding: 0.15rem 0.2rem; }
.cbam .goals { left: 0; top: 28px; width: 78px; }
.cbam .decs { left: 92px; top: 28px; width: 76px; }
.cbam .cost { left: 105px; top: 88px; width: 50px; border-radius: 0.3rem; background: linear-gradient(#fff,#ddd); }
.cbam .qa { left: 186px; top: 0; width: 104px; display: flex; flex-direction: column; gap: 2px; border: none; }
.cbam .qa span { border: 1px solid #4a9; border-radius: 0.3rem; padding: 0.1rem; }
.cbam .ben { left: 322px; top: 30px; width: 60px; border-radius: 0.3rem; background: linear-gradient(#fff,#ddd); }
</style>

---
layout: section
hideInToc: true
---

# <T en="The end" es="Fin" />

---
layout: section
---

# <T en="Other slides" es="Otras transparencias" />

---

# <T en="4 principles of design thinking" es="4 principios del pensamiento de diseño" />

<div class="pl-20">

<En>

- Design for humans
  - All design is human in nature
- Design for change
  - Delay some decisions until last responsible moment
- All design is redesign
  - Explore patterns, styles and past designs
- Make the architecture tangible
  - Communicate the architecture

</En>
<Es>

- Diseñar para humanos
  - Todo diseño es de naturaleza humana
- Diseñar para el cambio
  - Retrasar algunas decisiones hasta el último momento responsable
- Todo diseño es rediseño
  - Explorar patrones, estilos y diseños anteriores
- Hacer tangible la arquitectura
  - Comunicar la arquitectura

</Es>

</div>
