---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 08 · Construction / Construcción
info: Software Architecture – Software taxonomies; construction & maintenance (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 8
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Software taxonomies" es="Taxonomías del software" />

<div class="text-xl opacity-80"><T en="Patterns, styles, tactics,..." es="Patrones, estilos y tácticas" /></div>

---

# <T en="Software taxonomies" es="Taxonomías del software" />

<En>

- Building & Maintenance
  - Configuration management
- Modularity
  - Decomposition at building time
- Runtime
  - Components and connectors
- Integration
- Allocation
  - Packaging, distribution, deployment
- Business and enterprise environment

</En>
<Es>

- Construcción y mantenimiento
  - Gestión de configuraciones
- Modularidad
  - Descomposición en tiempo de desarrollo
- Tiempo de ejecución
  - Componentes y conectores
- Integración
- Disposición
  - Empaquetamiento, distribución, despliegue
- Entorno de negocio y empresa

</Es>

---
layout: section
---

# <T en="Software construction & maintenance" es="Construcción y mantenimiento software" />

---

# <T en="Software construction & maintenance" es="Construcción y mantenimiento software" />

- <T en="Configuration management" es="Gestión de configuraciones" />

<img src="/images/construction.jpg" class="absolute right-16 top-20 h-96 shadow" />

---

# <T en="Software: from product to service" es="Software: de producto a servicio" />

<div class="grid grid-cols-2 gap-8 text-sm">
<div>

<En>

- Software as a Product (SaaP)
  - Software deliverable
    - Commercial model: software is sold to clients
    - Software distributed or downloaded
  - Example: Microsoft Office

</En>
<Es>

- Software as a Product (SaaP)
  - Software entregable
    - Modelo comercial: software vendido a clientes
    - Distribuido o descargado
  - Ejemplo: Microsoft Office

</Es>

</div>
<div>

<En>

- Software as a Service (SaaS)
  - Software deployed
    - Commercial model: clients subscribe to it
    - Software usually available at some URL
  - Example: Google docs

</En>
<Es>

- Software as a Service (SaaS)
  - Software desplegado
    - Modelo comercial: los clientes se suscriben
    - Normalmente disponible en alguna URL
  - Ejemplo: Google docs

</Es>

</div>
</div>

<img src="/images/saap-saas.jpg" class="absolute left-1/2 -translate-x-1/2 bottom-6 h-48" />

---

# <T en="Software configuration management" es="Gestión de configuraciones software" />

<div class="text-sm">

<En>

- Managing the evolution of software
  - Manages all aspects of software construction
  - Especially, how software evolves and changes
- Aspects:
  - Identifying baselines and configuration items
    - Baseline: A work product subject to management
      - It contains configuration items: documents, code files, etc...
  - Configuration control & auditing
    - Version control systems
  - Building management and automation
  - Teamwork
  - Defect and issues tracking

</En>
<Es>

- Gestión de la evolución del software
  - Gestionar aspectos de construcción de software
  - Evolución y cambio del software
- Aspectos:
  - Identificar líneas base (baseline) e ítems de configuración
    - Línea base = producto sujeto a gestión
      - Contiene ítems de configuración: documentos, ficheros de código, etc...
  - Control y auditoría de configuraciones
    - Sistemas control de versiones
  - Gestión y automatización de la construcción
  - Herramientas trabajo en equipo y colaboración
  - Seguimiento de incidencias, propuestas de cambios, etc.

</Es>

</div>

---
level: 2
toc: { en: "Development models", es: "Modelos de desarrollo" }
---

# <T en="Software construction" es="Construcción de software" />

<En>

- Overview of methodologies
  - Traditional, iterative, agile
- Construction tools
  - Languages, tools, etc.

</En>
<Es>

- Repaso a metodologías
  - Tradicionales, iterativas, ágiles,...
- Herramientas de construcción
  - Lenguajes, herramientas de construcción, etc.

</Es>

---

# Incremental piecemeal

<En>

- Development by need
- Codification without following the architecture
- Throw-away software
- Budget constraints

</En>
<Es>

- Crecimiento según necesidad
- Codificar sin considerar la arquitectura
- Software de usar y tirar
- Limitaciones presupuestarias

</Es>

<img src="/images/piecemeal.jpg" class="absolute right-12 bottom-10 h-56" />

---

# <T en="Waterfall" es="Cascada" />

<En>

- Software Development Life Cycle (SDLC)
- Waterfall model identified as antipattern in 1970s

</En>
<Es>

- Propuesto en años 70

</Es>

<div class="waterfall">
  <div v-for="(s, i) in [
    ['Requirements', 'Análisis de requisitos'],
    ['Design', 'Diseño de software y sistema'],
    ['Implementation', 'Implementación y pruebas unitarias'],
    ['Verification', 'Pruebas integración y sistema'],
    ['Maintenance', 'Despliegue y mantenimiento'],
  ]" :key="i" :style="{ marginLeft: i * 5 + 'rem' }"><T :en="s[0]" :es="s[1]" /></div>
</div>

<style>
.waterfall { margin: 1.5rem 0 0 4rem; display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.7rem; }
.waterfall div { width: 9rem; text-align: center; border: 1px solid #555; border-radius: 0.3rem; padding: 0.35rem; background: linear-gradient(#fff, #ddd); box-shadow: 2px 2px 3px rgba(0,0,0,.3); position: relative; }
.waterfall div:not(:last-child)::after { content: '↘'; position: absolute; right: -1.4rem; top: 0.6rem; font-size: 1rem; color: #333; }
</style>

---

# <T en="V Model" es="Modelo en V" />

<div class="vmodel">
  <div class="axis-y"><T en="Detail level" es="Nivel de detalle" /></div>
  <div class="low"><T en="Low" es="Bajo" /></div>
  <div class="high"><T en="High" es="Alto" /></div>
  <div class="time"><T en="Time" es="Tiempo" /></div>
  <div v-for="(r, i) in [
    [['Requirements', 'Requisitos'], ['Acceptance Testing', 'Pruebas Aceptación']],
    [['Analysis', 'Análisis'], ['System Testing', 'Pruebas Sistema']],
    [['Design', 'Diseño'], ['Integration Testing', 'Pruebas Integración']],
    [['Object Design', 'Diseño Objetos'], ['Unit Testing', 'Pruebas Unitarias']],
  ]" :key="i" class="row" :style="{ top: 2 + i * 3.2 + 'rem', left: 4 + i * 3.5 + 'rem', right: 4 + i * 3.5 + 'rem' }">
    <div class="box"><T :en="r[0][0]" :es="r[0][1]" /></div>
    <div class="dash" />
    <div class="box"><T :en="r[1][0]" :es="r[1][1]" /></div>
  </div>
  <div class="box impl"><T en="Implementation" es="Implementación" /></div>
  <div class="side left"><T en="Project Definition" es="Definición proyecto" /> ↘</div>
  <div class="side right">↗ <T en="Project Test and Integration" es="Prueba e integración proyecto" /></div>
</div>

<style>
.vmodel { position: relative; height: 22rem; margin: 0 4rem; border-left: 1.5px solid #333; border-bottom: 1.5px solid #333; font-family: Georgia, serif; font-size: 0.7rem; }
.vmodel .axis-y { position: absolute; left: -4rem; top: -0.5rem; width: 3.5rem; text-align: right; }
.vmodel .low { position: absolute; left: -2rem; top: 1.5rem; }
.vmodel .high { position: absolute; left: -2rem; bottom: 0.5rem; }
.vmodel .time { position: absolute; right: 0; bottom: -1.4rem; }
.vmodel .row { position: absolute; display: flex; align-items: center; }
.vmodel .dash { flex: 1; border-top: 1.5px dashed #888; margin: 0 0.3rem; }
.vmodel .box { border: 1px solid #555; background: linear-gradient(#fff, #ddd); padding: 0.25rem 0.5rem; border-radius: 0.3rem; box-shadow: 2px 2px 3px rgba(0,0,0,.3); width: 7rem; text-align: center; }
.vmodel .impl { position: absolute; left: 50%; transform: translateX(-50%); top: 15rem; }
.vmodel .side { position: absolute; top: 9rem; width: 6rem; font-size: 0.65rem; }
.vmodel .side.left { left: 1rem; }
.vmodel .side.right { right: 1rem; text-align: right; }
</style>

---

# Big Design Up Front

<En>

- Anti-pattern of traditional models
  - Too much documentation that nobody reads
  - Documentation different from developed system
- Architecture degradation
- Software implemented but unused

</En>
<Es>

- Antipatrón de modelos tradicionales
  - Demasiada documentación que nadie lee
  - Documentación diferente al sistema desarrollado
- Arquitectura degradada
- Sistemas que no son usados

</Es>

<img src="/images/books.png" class="absolute right-16 top-24 h-52" />

---

# <T en="Iterative Models" es="Modelos iterativos" />

<En>

- Based on Prototypes
- Risk assessment after each iteration

</En>
<Es>

- Basado en prototipos
- Evaluación de riesgos tras cada iteración

</Es>

<div class="iter-cycle">
  <div class="init"><T en="Initial Planning" es="Planificación inicial" /> →</div>
  <div class="ring">
    <span class="s1"><T en="Planning" es="Planificación" /></span>
    <span class="s2"><T en="Requirements" es="Requisitos" /></span>
    <span class="s3"><T en="Analysis & Design" es="Análisis y diseño" /></span>
    <span class="s4"><T en="Implementation" es="Implementación" /></span>
    <span class="s5"><T en="Testing" es="Pruebas" /></span>
    <span class="s6"><T en="Evaluation" es="Evaluación" /></span>
  </div>
  <div class="deploy">→ <T en="Deployment" es="Despliegue" /></div>
</div>

<style>
.iter-cycle { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; font-family: Georgia, serif; font-size: 0.75rem; }
.iter-cycle .init { color: #1e7a1e; }
.iter-cycle .deploy { color: #b22; margin-top: 7rem; margin-left: 3rem; }
.iter-cycle .init { margin-top: 2rem; margin-right: 2rem; }
.iter-cycle .ring { position: relative; width: 11rem; height: 11rem; border: 0.5rem solid #555; border-radius: 50%; border-right-color: #888; border-left-color: #888; }
.iter-cycle .ring span { position: absolute; white-space: nowrap; background: white; padding: 0 0.2rem; }
.s1 { left: -3rem; top: 3rem; } .s2 { left: 2.5rem; top: -1.4rem; } .s3 { right: -4.5rem; top: 1rem; }
.s4 { right: -5.5rem; top: 5rem; } .s5 { right: 0.5rem; bottom: -1.4rem; } .s6 { left: -2.5rem; bottom: 1.5rem; }
</style>

---

# RUP (Rational Unified Process)

<En>

- One of the most widely used iterative models
- Iterative process

</En>
<Es>

- Uno de los modelos iterativos más utilizados
- Proceso iterativo

</Es>

<img src="/images/rup-es.gif" class="mx-auto h-72" />

<div class="text-xs text-right"><T en="Source" es="Fuente" />: Wikipedia. <a href="http://es.wikipedia.org/wiki/Archivo:Rup_espanol.gif">http://es.wikipedia.org/wiki/Archivo:Rup_espanol.gif</a></div>

---
layout: section
---

# <T en="Agile methodologies" es="Métodos ágiles" />

<T en="Overview" es="Introducción" />

---

# <T en="Agile methodologies" es="Métodos ágiles" />

<div class="text-sm">

<En>

- Lots of variants
  - RAD (www.dsdm.org, 95)
  - SCRUM (Sutherland & Schwaber, 95)
  - XP - eXtreme Programming (Beck, 99)
  - Feature driven development (DeLuca, 99)
  - Adaptive software development (Highsmith, 00)
  - Lean Development (Poppendieck, 03)
  - Crystal Clear (Cockburn, 04)
  - Agile Unified Process (Ambler, 05)
  - . . .

</En>
<Es>

- Numerosas variantes
  - RAD (www.dsdm.org, 95)
  - SCRUM (Sutherland & Schwaber, 95)
  - XP - eXtreme Programming (Beck, 99)
  - Feature driven development (DeLuca, 99)
  - Adaptive software development (Highsmith, 00)
  - Lean Development (Poppendieck, 03)
  - Crystal Clear (Cockburn, 04)
  - Agile Unified Process (Ambler, 05)
  - . . .

</Es>

</div>

---

# <T en="Agile methods" es="Métodos ágiles" />

<T en="Agile Manifesto" es="Manifiesto ágil" /> (<a href="https://www.agilemanifesto.org">www.agilemanifesto.org</a>)

<div class="manifesto">
  <template v-for="(r, i) in [
    [['Individuals and interactions', 'Individuos e interacciones'], ['Processes and Tools', 'Herramientas y procesos']],
    [['Working Software', 'Software que funcione'], ['Comprehensive Documentation', 'Documentación']],
    [['Customer Collaboration', 'Colaboración con cliente'], ['Contract Negotiation', 'Negociación de contrato']],
    [['Responding to change', 'Responder al cambio'], ['Following a Plan', 'Seguimiento de un plan']],
  ]" :key="i">
    <div class="l"><T :en="r[0][0]" :es="r[0][1]" /></div>
    <div class="o"><T en="over" es="sobre" /></div>
    <div class="r"><T :en="r[1][0]" :es="r[1][1]" /></div>
  </template>
</div>

<style>
.manifesto { display: grid; grid-template-columns: 10rem 4rem 10rem; gap: 1rem 0; justify-content: center; align-items: center; margin-top: 1.5rem; font-family: Georgia, serif; font-size: 0.85rem; text-align: center; }
.manifesto .l { border: 1.5px solid #333; padding: 0.3rem; box-shadow: 2px 2px 3px rgba(0,0,0,.3); }
.manifesto .r { border: 1.5px solid #d06040; padding: 0.3rem; background: linear-gradient(#fff, #fcd9cc); }
.manifesto .o { font-size: 0.7rem; }
</style>

---

# <T en="Agile methods" es="Métodos ágiles" />

<En>

- Feedback
  - Changes of code are OK during development
- Minimize risk
  - Software in short intervals
  - Iterations of days
  - Each iteration takes all the development cycle

</En>
<Es>

- Realimentación
  - Ajustes constantes en el código
- Minimizar riesgo
  - Software en intervalos cortos
  - Iteraciones de horas o días
  - Cada iteración pasa todo el ciclo de desarrollo

</Es>

---
level: 2
---

# <T en="Some agile principles (XP)" es="Métodos ágiles: algunas prácticas (XP)" />

<En>

1. Adapt to change
2. Testing
3. Pair programming
4. Refactoring
5. Simple design
6. Collective code ownership
7. Continuous integration
8. On-site customer
9. Small releases
10. Sustainable pace
11. Coding standards

</En>
<Es>

1. Planificaciones cortas
2. Pruebas
3. Programación en parejas (revisiones de código)
4. Refactorización
5. Diseño simple
6. Propiedad de código compartida
7. Integración continua
8. Cliente en lugar de desarrollo
9. Entregas pequeñas
10. Horarios normales
11. Estándares de codificación

</Es>

---

# <T en="Adopt change" es="1. Planificaciones cortas" />

<div class="pr-64">

<En>

- After each iteration, update plans
- Requirements through user stories
  - Short descriptions (size of a card)
    - Goals ordered by using according to priority
    - Risk and resources estimated by developers
  - User stories = acceptance testing
- Welcome changing requirements

</En>
<Es>

- Después de cada iteración, volver a planificar
- Requisitos mediante historias de usuario
  - Descripciones breves (tamaño tarjeta)
    - Objetivos priorizados por clientes
    - Riesgo y recursos estimados por desarrolladores
  - Historias de usuario = pruebas aceptación
- Preparación para el cambio

</Es>

</div>

<svg viewBox="0 0 200 80" class="absolute right-12 top-24 w-56">
  <path d="M10 22 H180" stroke="#333" stroke-width="1.5" marker-end="url(#pl)" />
  <path d="M10 48 C 30 60, 40 35, 55 55 S 80 35, 95 55 S 120 30, 140 50 S 165 40, 180 48" fill="none" stroke="#333" stroke-width="1.5" marker-end="url(#pl)" />
  <defs><marker id="pl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" /></marker></defs>
</svg>
<div class="absolute right-48 top-20 text-xs font-serif"><T en="Original plan" es="Plan original" /></div>
<div class="absolute right-48 top-31 text-xs font-serif"><T en="Current plan" es="Plan actual" /></div>

---
level: 2
toc: { en: "TDD and testing", es: "TDD y pruebas" }
---

# <T en="TDD - Test driven development" es="2. Utilización de pruebas" />

<En>

- Write a test before coding
- Initially, code will fail
- Goal: pass the test
- Result:
  - Automated set of tests
  - Easier refactoring

</En>
<Es>

- Escribir pruebas incluso antes del código
- Inicialmente el código va a fallar
- Objetivo: pasar las pruebas
- Resultado:
  - Batería de pruebas automáticas (test-suite)
  - Facilita la refactorización

</Es>

<img src="/images/tdd.png" class="absolute right-24 top-24 h-32" />

---

# <T en="Different types of testing" es="Métodos ágiles: tipos de pruebas" />

<En>

- Unit testing
  - Check each unit separately
- Integration testing
  - Smoke testing
- Acceptance testing
  - Check with user stories
- Performance/capacity testing:
  - Load testing
- Regression testing
  - Check that new changes don't introduce new bugs, or *regressions*

</En>
<Es>

- Pruebas unitarias
  - Probar cada unidad separadamente
- Pruebas de integración
  - Smoke testing
- Pruebas de aceptación
  - Pruebas con historias de usuario
- Pruebas de capacidad/rendimiento
  - Pruebas de carga
- Pruebas de regresión
  - Chequear que los cambios nuevos no introducen nuevos errores, o *regresiones*

</Es>

---

# <T en="Types of testing" es="Métodos ágiles – Tipos de pruebas" />

<En>

- Project vs programming
- Business vs technology
- Manual vs automatic

</En>
<Es>

- Desarrollo vs proyecto
- Negocio vs tecnología
- Automáticas vs manuales

</Es>

<div class="quadrants">
  <div class="top"><T en="Business facing" es="Dirigidas al negocio" /></div>
  <div class="bottom"><T en="Technology facing" es="Dirigidas a tecnología" /></div>
  <div class="left"><T en="Support programming" es="Soporte al desarrollo" /></div>
  <div class="right"><T en="Critique project" es="Crítica al proyecto" /></div>
  <div class="q q1"><b><T en="Automated" es="Automáticas" /></b><T en="Functional Acceptance Testing" es="Pruebas de aceptación funcionales" /></div>
  <div class="q q2"><b><T en="Manual" es="Manuales" /></b><T en="Showcases" es="Demostraciones" /><br><T en="Usability testing" es="Pruebas usabilidad" /><br><T en="Exploratory testing" es="Pruebas exploración" /></div>
  <div class="q q3"><T en="Unit testing" es="Pruebas unitarias" /><br><T en="Integration testing" es="Pruebas integración" /><br><T en="System testing" es="Pruebas sistema" /><b><T en="Automated" es="Automáticas" /></b></div>
  <div class="q q4"><T en="Nonfunctional Acceptance testing (capacity, security,…)" es="Pruebas aceptación no funcional (capacidad, seguridad,…)" /><b><T en="Manual/ Automated" es="Manuales/ Automáticas" /></b></div>
</div>

<img src="/images/tdd.png" class="absolute left-20 bottom-14 h-20" />
<div class="absolute left-14 bottom-6 text-[0.55rem] font-serif"><T en="Source" es="Fuente" />: Continuous delivery, J. Humble, D. Farley, 2010</div>

<style>
.quadrants { position: absolute; right: 4rem; top: 5.5rem; width: 22rem; height: 17rem; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; border: 1.5px solid #333; font-family: Georgia, serif; font-size: 0.7rem; }
.quadrants .q { border: 1px solid #333; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 0.3rem; background: linear-gradient(#fff, #ddd); gap: 0.2rem; }
.quadrants .q b { background: #4f4c9f; color: white; font-size: 0.6rem; padding: 0 0.4rem; }
.quadrants .top, .quadrants .bottom, .quadrants .left, .quadrants .right { position: absolute; font-size: 0.7rem; }
.quadrants .top { top: -1.3rem; left: 0; right: 0; text-align: center; }
.quadrants .bottom { bottom: -1.3rem; left: 0; right: 0; text-align: center; }
.quadrants .left { left: -1.4rem; top: 0; bottom: 0; writing-mode: vertical-rl; transform: rotate(180deg); text-align: center; }
.quadrants .right { right: -1.4rem; top: 0; bottom: 0; writing-mode: vertical-rl; text-align: center; }
</style>

---

# <T en="Acceptance testing" es="Métodos ágiles - Pruebas" />

<div class="grid grid-cols-[1fr_1.1fr] gap-4">
<div>

<En>

- Behavior-driven development (BDD)
  - Tests come from user stories
  - They can be written collaboratively with the client
    - Tools: Cucumber, JBehave, Specs2,...
  - Tests act as contracts
  - Can also be used to measure progress

</En>
<Es>

- Behaviour-driven development (BDD)
  - Pruebas a partir de historias de usuario
  - Deben escribirse junto con cliente
    - Herramientas: Cucumber, JBehave, Specs2,...
  - Sirven como contrato
  - Historias permiten medir progreso

</Es>

</div>
<div class="text-xs">

<En>

```gherkin
Feature: Find courses
  Improve course management
  Students should be able to search courses

  Scenario: Search by subject
    Given there are 240 courses without "Biology" subject
    And there are 2 courses A001, B205 with subject "Biology"
    When I search subject "Biology"
    Then I obtain the courses:
      | Code |
      | A001 |
      | B205 |
```

</En>
<Es>

```gherkin
Feature: Buscar cursos
  Para mejorar el uso de los cursos
  Los estudiantes deberían ser capaces de buscar cursos

  Scenario: Búsqueda por asunto
    Given hay 240 cursos que no tienen el asunto "Biología"
    And hay 2 cursos A001, B205 que tienen el asunto "Biología"
    When Yo busco el asunto "Biología"
    Then Yo debería ver los cursos:
      | Código |
      | A001   |
      | B205   |
```

</Es>

</div>
</div>

---

# <T en="Testing: FIRST Principles" es="Métodos ágiles - Pruebas: principios FIRST" />

<En>

- F - Fast
  - Execution of (subsets of) tests must be quick
- I - Independent:
  - No tests depend on others
- R - Repeatable:
  - If tests are run N times, the result is the same
- S - Self-checking
  - Test can automatically detect if passed
- T - Timely
  - Tests are written at the same time (or before) code

</En>
<Es>

- F - Fast
  - La ejecución de pruebas debe ser rápida
- I - Independent:
  - Los casos de prueba son independientes entre sí
- R - Repeatable:
  - Tras ejecutarlos N veces, el resultado debe ser el mismo
- S - Self-checking
  - Se puede comprobar si se cumplen automáticamente, sin intervención humana
- T - Timely
  - Pruebas escritas al mismo tiempo (o antes) que el código

</Es>

---

# <T en="Test doubles" es="Métodos ágiles - Dobles de pruebas" />

<div class="pr-48 text-sm">

<En>

- *Dummy* objects:
  - Objects that are passed but not used
- *Fake* objects: Contain a partial implementation.
  - *Stubs:* contain specific answers to some requests
  - *Spies: stubs* that record information for debugging
  - *Mocks:* mimic the behavior of the real object
    - Mocks may contain assertions about the order/number of times methods are called
- Fixtures: Tools that support tests
  - Testing databases, some files, etc.

</En>
<Es>

- Objetos *Dummy*:
  - Se pasan pero no se utilizan
- Objetos falsos (*fake*):
  - Tienen implementación parcial
  - *Stubs*: respuestas precocinadas a ciertas preguntas
  - *Espías*: stubs que pueden registrar cierta información para depuración
  - *Mocks*: simulan comportamiento de otros objetos
    - Programados con ciertas expectativas sobre qué tipo de llamadas deben recibir
- Fixtures. Elementos fijos de soporte a las pruebas
  - Ej. Bases de datos con ciertas entradas, determinados ficheros, etc.

</Es>

</div>

<img src="/images/test-doubles.jpg" class="absolute right-12 top-20 h-40" />

---

# <T en="Environments" es="Entornos" />

<div class="envs">
  <div class="env dev">
    <div class="ttl"><T en="Development environment" es="Entorno de desarrollo" /></div>
    <div class="ppl"><img src="/images/person1.png" /><img src="/images/stakeholder1.png" /><img src="/images/person1.png" /></div>
    <div class="srv"><img src="/images/server.png" /><T en="Version Control" es="Control de versiones" /></div>
  </div>
  <div class="env test">
    <div class="ttl"><T en="Testing Environments" es="Entorno de pruebas" /></div>
    <div class="ppl"><img src="/images/stakeholder1.png" /><img src="/images/stakeholder1.png" /></div>
    <div class="srv two"><span><img src="/images/server.png" /><T en="Testing Server" es="Servidor pruebas" /></span><span><img src="/images/server.png" /><T en="Integration Server" es="Servidor integración" /></span></div>
  </div>
  <div class="env prod">
    <div class="ttl"><T en="Production Environment" es="Entorno de producción" /></div>
    <img src="/images/server-farm.gif" class="farm" />
    <div class="srv"><T en="Production Server" es="Servidor producción" /><br><T en="Server farm" es="Granja servidores" /></div>
  </div>
</div>

<div class="text-sm text-right mr-12 mt-4"><T en="A staging environment is also usually employed" es="Entorno de ensayo (staging) también se utiliza en ocasiones" /></div>

<style>
.envs { display: flex; gap: 0.6rem; margin-left: 3rem; font-family: Georgia, serif; font-size: 0.65rem; text-align: center; }
.env { width: 10rem; height: 16rem; border: 1.5px solid #333; padding: 0.3rem; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
.env.dev { background: linear-gradient(#fff, #fbe1cf); border-color: #c06030; }
.env.test { background: white; }
.env.prod { background: linear-gradient(#fff, #dbe8f6); border-color: #6a8fbf; }
.env .ppl img { height: 2.6rem; display: inline-block; }
.env .srv img { height: 3rem; display: block; margin: 0 auto; }
.env .srv.two { display: flex; gap: 0.5rem; }
.env .farm { height: 5rem; }
</style>

---
level: 2
toc: { en: "Other XP practices", es: "Otras prácticas XP" }
---

# <T en="Pair programming & Code reviews" es="3. Programación en parejas" />

<En>

- 2 software engineers work together
  - *Driver* manages keyboard and creates implementation
  - *Observer* identifies failures and gives ideas
- Roles are exchanged after some time
- Pull requests:
  - Before merging changes, code must be reviewed by other team members

</En>
<Es>

- 2 ingenieros software trabajan juntos en un ordenador
  - El *conductor* maneja el teclado y crea implementación
  - El *observador* identifica fallos y da ideas
- Los roles se intercambian cada cierto tiempo
- Pull requests:
  - Antes de aceptar cambios, el código es revisado por otros miembros del equipo

</Es>

<div class="absolute right-16 top-6 flex"><img src="/images/person1.png" class="h-20" /><img src="/images/stakeholder1.png" class="h-20 -ml-6" /></div>

---

# <T en="Simplicity" es="4. Diseño simple" />

<En>

- Favor Simple design
  - Reaction to Big Design Up Front
  - Obtain the simpler design that works
- Automated documentation
  - JavaDoc and similar tools

</En>
<Es>

- Diseño simple
  - Reacción a Big Design Up Front
  - Diseño más simple que funcione
- Documentación automatizada
  - JavaDoc y similares

</Es>

<img src="/images/scissors.png" class="absolute right-24 top-20 h-36" />

---

# <T en="Refactoring" es="5. Refactorización" />

<En>

- Improve design without changing functionality
  - Simplify code (eliminate redundant code)
  - Search new opportunities for abstraction
- Regression testing
  - Based on the test-suite

</En>
<Es>

- Mejorar diseño sin cambiar la funcionalidad
  - Simplificar código (eliminar código duplicado)
  - Buscar activamente oportunidades de abstracción
- Pruebas de regresión
  - Se basa en la batería de pruebas

</Es>

<img src="/images/ok.png" class="absolute right-16 top-20 h-28" />

---

# <T en="Collective ownership of code" es="6. Propiedad colectiva del código" />

<En>

- Code belongs to the project, not to some engineer
- Engineers must be able to browse and modify any part of the code
  - Even if they didn't write it
  - Avoid code fragments that only one person can modify

</En>
<Es>

- El código pertenece al proyecto, no a un ingeniero particular
- A medida que los ingenieros desarrollan, deben poder navegar y modificar cualquier clase
  - Aunque no la hayan escrito ellos
  - Evitar fragmentos de una única persona

</Es>

<img src="/images/keys.jpg" class="absolute right-24 bottom-16 h-36" />

---

# <T en="Continuous Integration" es="7. Integración continua" />

<div class="pr-64">

<En>

- Frequently integrating one's new or changed code with existing code repository
  - Running all unit and integration tests
  - Merge all developer working copies
- Goals
  - Help Test Driven Development
  - Maintain all programmers code up to date
  - Avoid integration hell

</En>
<Es>

- Cada pareja escribe sus propios casos de prueba y trabaja para satisfacerlos
  - Pasar 100% de casos de prueba
  - Integrar
  - El proceso debe realizarse 1 ó 2 veces al día
- Objetivo: evitar *integration hell*

</Es>

</div>

<img src="/images/continuous-integration.png" class="absolute right-10 top-28 w-64" />

---

# <T en="Continuous Integration" es="Integración continua" />

<En>

- Best practices:
  - Maintain code repository
  - Automate the build
  - Make the build self testing
  - Everyone commits to the baseline
  - Every commit should be built
  - Keep the build fast
  - Test in a clone of the production environment
  - Make it easy to get the latest deliverables
  - Everyone can see the results of the latest build
  - Automate deployment

</En>
<Es>

- Mejores prácticas:
  - Mantener repositorio de código
  - Automatizar la construcción
  - Hacer que la construcción pueda probarse
  - Todo el mundo realiza commits a línea base
  - Todo commit se somete a construcción
  - Mantener la construcción rápida
  - Probar en una réplica del entorno de producción
  - Facilitar la obtención de los últimos entregables
  - Todo el mundo puede ver los resultados de la última construcción
  - Automatizar despliegue

</Es>

---

# <T en="Continuous integration" es="Integración continua" />

<En>

- Continuous integration tools
  - Github Actions, Travis, Hudson, Jenkins, Bamboo, …

</En>
<Es>

- Herramientas
  - Hudson, Jenkins, Travis, Bamboo, Github Actions

</Es>

<div class="ci-diag">
  <div class="team"><img src="/images/person1.png" /><img src="/images/person1.png" /><br><T en="Development Team" es="Equipo de desarrollo" /></div>
  <div class="arr a1">⟵ checkout/commit ⟶</div>
  <div class="repo"><img src="/images/server2.png" /><br><T en="Central Code repository" es="Repositorio central de código" /></div>
  <div class="ci"><img src="/images/ci-web.png" /><br><T en="Continuous Integration" es="Integración continua" /> · <T en="Web Interface" es="Interfaz web" /></div>
  <div class="rep"><img src="/images/reports.png" /><br><T en="Reports" es="Informes" /></div>
  <div class="arr a2">↻</div>
</div>

<style>
.ci-diag { position: absolute; right: 3rem; bottom: 2rem; width: 34rem; height: 15rem; font-family: Georgia, serif; font-size: 0.65rem; text-align: center; }
.ci-diag img { display: inline-block; height: 3.2rem; }
.ci-diag .team { position: absolute; left: 0; bottom: 1rem; }
.ci-diag .repo { position: absolute; right: 0; bottom: 0.5rem; width: 7rem; }
.ci-diag .ci { position: absolute; right: 2rem; top: 0; }
.ci-diag .ci img { height: 4.5rem; border: 1px solid #aaa; }
.ci-diag .rep { position: absolute; left: 8rem; top: 0.5rem; }
.ci-diag .arr { position: absolute; color: #4f4c9f; }
.ci-diag .a1 { left: 8rem; bottom: 2.5rem; font-size: 0.75rem; }
.ci-diag .a2 { left: 14rem; top: 2rem; font-size: 2.5rem; }
</style>

---

# <T en="On-place customer" es="Cliente en lugar de desarrollo" />

<En>

- Customer available to clarify user stories and help taking critical business decisions
- Advantages
  - Developers don't do guesses
  - Developers don't have to wait for decisions
  - Improves communication

</En>
<Es>

- Cliente disponible para clarificar historias de usuarios y tomar decisiones críticas de negocio
- Ventajas
  - Desarrolladores no realizan suposiciones
  - Desarrolladores no tienen que esperar para decisiones
  - Mejora la comunicación

</Es>

<img src="/images/talking.png" class="absolute right-20 bottom-20 h-36" />

---

# <T en="Continuous delivery" es="Entrega continua - continuous delivery" />

<En>

- Small releases
  - Small enough while offering value to the user
  - Obtain feedback soon from client
- Delivery models
  - Try to release something every night/week...
  - Continuous and automated delivery

</En>
<Es>

- Pequeñas releases
  - Tan pequeñas como sea posible ofreciendo valor al usuario
  - Obtener realimentación temprana del cliente
- Modelos de entrega
  - Entregar algo cada cierto tiempo (noche/semana/...)
  - Entrega continua y automatizada
  - Delivery pipeline

</Es>

<img src="/images/delivery.png" class="absolute right-20 top-20 h-36" />

---

# <T en="Sustainable pace" es="10. Horarios normales" />

<En>

- Avoid extra-work loads
  - 40h/week = 40h/week
- Tired programmers write bad code
  - It will slow the development at long time

</En>
<Es>

- 40h/semana = 40h/semana
  - Evitar horas extra
- Programadores cansados escriben código pobre
  - A largo plazo ralentiza el desarrollo

</Es>

<img src="/images/clock.png" class="absolute right-24 top-20 h-32" />

---

# <T en="Clean code & code conventions" es="11. Código limpio" />

<div class="pr-64">

<En>

- Facilitate code refactoring by other people
- Use good practices
  - Code styles and guidelines
  - Avoid *code smells*
- *Software craftmanship manifest*
- *Clean Code (Robert C. Martin)*

</En>
<Es>

- Facilitar modificación de código por otras personas
- Utilizar buenas prácticas
  - Estilos y normas de codificación
  - Evitar *code smells*
- Manifiesto *software craftmanship*
- Libros (Robert C. Martin)
  - *Clean Code*
  - *Clean architecture*

</Es>

<div class="text-xs mt-6"><a href="https://manifesto.softwarecraftsmanship.org/">https://manifesto.softwarecraftsmanship.org/</a></div>

</div>

<img src="/images/clean-code.png" class="absolute right-12 top-20 h-52" />
<div class="absolute right-12 top-74 text-[0.55rem]"><T en="Source" es="Fuente" />: Clean Code. Robert Martin</div>

---
level: 2
---

# <T en="Some agile methods" es="Métodos ágiles" />

<En>

- Scrum
  - Project/people management
  - Divide work in sprints
    - 15' daily meetings
    - Product Backlog
- Kanban
  - *Lean model*
    - Just in Time Development
    - Limit workloads

</En>
<Es>

- Scrum
  - Gestión de proyectos/personas
  - División de trabajo en sprints
    - Reunión diaria de 15'
    - Backlog del producto
- Kanban
  - Modelo *lean* (esbelto)
    - Desarrollo Just in Time
    - Limitar cargas de trabajo

</Es>

<img src="/images/scrum.jpg" class="absolute right-24 top-24 h-44 shadow" />

---
layout: section
---

# <T en="Configuration management" es="Gestión de configuraciones" />

---

# <T en="Configuration Management" es="Gestión de configuraciones" />

<En>

- Different software versions
  - New or different functionalities
  - Issues and bugs management
  - New execution environments
- Configuration management
  - Manage software evolution
  - System changes = team activities
  - Imply cost and effort

</En>
<Es>

- Diferentes versiones de software
  - Funcionalidades nuevas o diferentes
  - Corrección de bugs
  - Nuevos entornos de ejecución
- Gestión de configuraciones: gestión de la evolución del software
  - Cambios del sistema = actividades en equipo
  - Costes y esfuerzo necesarios

</Es>

---

# <T en="Version control" es="Control de versiones" />

<En>

- Systems that manage different code versions
  - Be able to access all the system versions
    - Easy to rollback
    - Differences between versions
  - Collaborative development
  - Branch management
  - Metadata
    - Author of a version, update date, who to blame, etc.

</En>
<Es>

- Sistemas que gestionan las diferentes versiones del software
  - Acceso a todas las versiones del sistema
    - Facilidad para volver atrás
    - Diferencias entre versiones
  - Código colaborativo
  - Facilidad para gestión de ramificaciones
  - Metadatos
    - Autor de la versión, fecha actualización, etc.

</Es>

---

# Baseline

<En>

- Baseline: Software which is the object of configuration management

</En>
<Es>

- Baselines (línea de referencia): Software que es sometido a gestión de configuraciones.

</Es>

<DragDiagram :width="820" :height="190" :box-width="150" :nodes="[
  { id: 'v10', en: 'Version 1.0 Windows', es: 'Versión 1.0 Windows', x: 85, y: 105, kind: 'code' },
  { id: 'v20', en: 'Version 2.0 Windows', es: 'Versión 2.0 Windows', x: 330, y: 40, kind: 'code' },
  { id: 'v15l', en: 'Version 1.5 Linux', es: 'Versión 1.5 Linux', x: 330, y: 105, kind: 'code' },
  { id: 'v15s', en: 'Version 1.5 Sun', es: 'Versión 1.5 Sun', x: 330, y: 165, kind: 'code' },
  { id: 'v25d', en: 'Version 2.5 Linux desktop', es: 'Versión 2.5 Linux escritorio', x: 600, y: 75, kind: 'code' },
  { id: 'v25s', en: 'Version 2.5 Linux server', es: 'Versión 2.5 Linux servidor', x: 600, y: 140, kind: 'code' },
]" :links="[
  { from: 'v10', to: 'v20' }, { from: 'v10', to: 'v15l' }, { from: 'v10', to: 'v15s' },
  { from: 'v15l', to: 'v25d' }, { from: 'v15l', to: 'v25s' },
]" />

---
level: 2
---

# <T en="Releases and versions" es="Releases y versiones" />

<div class="pr-48">

<En>

- Version: instance of a system which has a different functionality to other instances
- Release (deliverable): instance of a system which is distributed to external people outside to development team.
  - It can be seen as a final product at some point

</En>
<Es>

- Versión: instancia de un sistema funcionalmente distinta de otras instancias
- Release (entregable): instancia de un sistema que es distribuida a usuarios externos al equipo de desarrollo.
  - Puede ser considerado un producto final

</Es>

</div>

<img src="/images/package.png" class="absolute right-20 bottom-20 h-40" />

---

# <T en="Version naming - some conventions" es="Nombres habituales de versiones" />

<En>

- Pre-alpha
  - Before testing
- Alpha
  - During testing
- Beta (or prototype)
  - Testing made by some users
    - Beta-tester: user that does the testing
- Release-candidate
  - Beta version that could become final product

</En>
<Es>

- Pre-alfa
  - Antes de las pruebas
- Alfa
  - En pruebas
- Beta (o prototipo)
  - Pruebas por usuarios
    - Beta-tester: usuario que hace pruebas
- Release-candidate
  - Versión beta que podría ser producto final

</Es>

---

# <T en="Other schema namings" es="Otros esquemas de nombres" />

<div class="text-sm">

<En>

- Using some attributes
  - Date, creator, language, client, state,...
- Recognizable Names
  - Ganimede, Galileo, Helios, Indigo, Juno,...
  - Precise Pangolin, Quantal Quetzal,...
- Semantic Versioning (<http://semver.org>)
  - MAJOR.MINOR.PATCH (2.3.5)
    - MAJOR: changes incompatible with previous versions
    - MINOR: new functionality compatible with previous versions
    - PATCH: Bugfix compatible with previous versions
  - Version 0 (unstable)
  - Pre-releases (names added at the end): 2.3.5-alpha

</En>
<Es>

- Utilizar algunos atributos
  - Fecha, creador, lenguaje, cliente, estado,...
- Nombres reconocibles
  - Ganimede, Galileo, Helios, Indigo, Juno,...
  - Precise Pangolin, Quantal Quetzal,...
- Versionado semántico (<http://semver.org>)
  - MAJOR.MINOR.PATCH (2.3.5)
    - MAJOR: cambios incompatibles con versión anterior
    - MINOR: nueva funcionalidad compatible con versión anterior
    - PATCH: reparación de bugs compatible con versión anterior
  - Versión 0 (inestable)
  - Pre-release: 2.3.5-alpha

</Es>

</div>

---

# <T en="Publishing releases" es="Publicación de entregables" />

<En>

- A *release* implies functionality changes
- Planning
  - Publishing a release has costs
  - Usually, current users don't want new releases
  - External factors:
    - Marketing, clients, hardware, ...
  - Agile model: frequent *releases*
    - Continuous integration minimizes risk

</En>
<Es>

- Una *release* supone cambios de funcionalidad
- Planificación
  - Publicar una release no es barato
  - Los usuarios no suelen querer nuevas releases
  - Factores externos:
    - Marketing, clientes, hardware, ...
  - Modelo ágil: *releases* muy frecuentes
    - Utilizando integración continua se minimiza el riesgo

</Es>

---

# <T en="Publishing Releases" es="Publicación de entregables" />

<En>

- A release is more than just software
  - Configuration files
  - Some needed data files
  - Installation programs
  - Documentation
  - Publicity and packaging

</En>
<Es>

- Una release no es sólo software
  - Ficheros de configuración
  - Ficheros de datos necesarios
  - Programas de instalación
  - Documentación
  - Publicidad y empaquetamiento

</Es>

---

# Continuous delivery

<En>

- Continuous delivery
  - Frequent releases to obtain feedback as soon as possible
    - TDD & continuous integration
    - Deployment pipeline
  - Advantages:
    - Embrace change
    - Minimize integration risks

</En>
<Es>

- Continuous delivery/entrega continua
  - Entregas rápidas para obtener feedback lo antes posible
    - Utilización de TDD e integración continua
    - Deployment pipeline (canal de despliegue)
  - Ventajas:
    - Afrontar el cambio
    - Minimizar riesgos de integración

</Es>

<img src="/images/enso.jpg" class="absolute right-28 top-20 h-28" />

<div class="absolute right-12 top-56 border border-black bg-gray-100 px-3 py-1 text-sm font-serif shadow">
<b><T en="Wabi-sabi philosophy" es="Filosofía Wabi-sabi" /></b><br>
<T en="Accept imperfection" es="Aceptar la imperfección" /><br>
<T en="Software that is not finished: Good enough" es="Software suficientemente bueno (good enough)" />
</div>

---
level: 2
---

# DevOps

<En>

- Merge *dev*elopment and *op*eration*s*
- Cultural change where the same team participates in:
  - Code: Development and code review, continuous integration
  - Build: Version control, building and integration
  - Test
  - Package: Artifact management
  - Release: version automation
  - Configuration and management
  - Monitorization: performance, user experience

</En>
<Es>

- Unir *Dev*elopment y *Op*eration*s*
- Cambio cultural en el que el mismo equipo afronta las fases:
  - Codificar (code): desarrollo y revisión de código, integración continua
  - Construir (build): control de versiones, construcción
  - Probar (test)
  - Empaquetar: gestión de artefactos
  - Release: automatización de versiones
  - Configurar y gestionar
  - Monitorizar: rendimiento, experiencia del usuario

</Es>

---
layout: section
---

# <T en="Construction tools" es="Herramientas de construcción" />

---

# <T en="Construction languages" es="Lenguajes de construcción" />

<En>

- Configuration languages
  - Resource definitions (JSON, XML, Turtle)
    - Examples: .travis.yml, package.json, pom.xml
- Scripting languages
  - Shell/batch scripts
- Programming languages
  - Examples: Java, Javascript,...
- Visual languages
  - Examples: scratch, blender, ...
- Formal
  - Examples: B-trees, Z language, OCL, ...

</En>
<Es>

- Lenguajes de configuración
  - Definiciones de recursos (JSON, XML, Turtle)
    - Ejemplos: .travis.yml, package.json, pom.xml
- Lenguajes de scripting
  - Scripts shell/batch
- Lenguajes de programación
  - Ejemplos: Java, Javascript,...
- Lenguajes visuales
  - Ejemplos: scratch, blender, ...
- Formales
  - Ejemplos: B-trees, Z language, OCL, ...

</Es>

---

# <T en="Coding aspects" es="Aspectos de codificación" />

<div class="pr-72 text-sm">

<En>

- Naming conventions
  - Important for other programmers, maintainers...
- Classes, types, variables, named constants, ...
- Error handling
- Source code organization
  - Packages, folders, ...
  - Dependencies
    - Libraries imported
- Code documentation
  - Javadocs, jsdoc...

</En>
<Es>

- Convenciones de nombres
  - Importantes para otros programadores, mantenimiento...
- Clases, tipos, variables, constantes con nombre...
- Gestión de errores
- Organización código fuente
  - Paquetes, directorios...
  - Dependencias
    - Librerías importadas
- Documentación del código
  - Javadocs, jsdoc...

</Es>

</div>

<div class="coding-diag">
  <div class="p"><img src="/images/stakeholder1.png" /><T en="Programmer" es="Programador" /></div>
  <div class="prog"><T en="Program" es="Programa" /></div>
  <div class="c">🖥<br><T en="Computer" es="Ordenador" /></div>
  <div class="o"><img src="/images/stakeholder4.png" /><T en="Other programmers & maintainers" es="Otros programadores y personas de mantenimiento" /></div>
</div>

<style>
.coding-diag { position: absolute; right: 3rem; top: 5rem; width: 16rem; height: 11rem; border: 1.5px solid #333; font-family: Georgia, serif; font-size: 0.6rem; text-align: center; }
.coding-diag img { height: 2.5rem; display: block; margin: 0 auto; }
.coding-diag > div { position: absolute; }
.coding-diag .p { left: 0.3rem; top: 0.5rem; width: 4.5rem; }
.coding-diag .prog { left: 6rem; top: 0.8rem; border: 1px solid #555; background: #eee; padding: 0.4rem; box-shadow: 3px 3px 0 #ccc; }
.coding-diag .c { right: 0.5rem; top: 0.5rem; font-size: 0.6rem; }
.coding-diag .o { left: 5rem; bottom: 0.3rem; width: 7rem; }
</style>

---

# <T en="Testing" es="Pruebas" />

<En>

- Unit testing
- Integration testing
- Load testing
- Regression testing
- . . .
- Best practice:
  - Separate testing code and dependencies from production code

</En>
<Es>

- Pruebas unitarias
- Integración
- Capacidad
- Regresión
- . . .
- Recomendación:
  - Separar código de pruebas y dependencias de código de producción

</Es>

---

# <T en="Construction for reuse" es="Construcción para reutilización" />

<En>

- Parameterization
  - Add parameters
    - Common error: magical numbers in code
  - Configuration/resource files
- Conditional compilation
- Encapsulation
  - Separate interface from implementation
    - Common error: internal parts public in libraries
- Packaging
  - Common error: manual tasks for packaging
- Documentation
  - API documentation

</En>
<Es>

- Parametrización
  - Añadir parámetros
    - Bad smell: números mágicos en código
  - Ficheros y recursos de configuración
  - Variables de entorno
- Compilación condicional
- Encapsulación
  - Separar interfaz de implementación
    - Bad smell: partes internas públicas en librerías
- Empaquetamiento
  - Antipatrón: tareas manuales en empaquetamiento
- Documentación
  - Importante: documentación API

</Es>

---

# <T en="Construction reusing" es="Construir reutilizando" />

<En>

- Selection of reusable units
  - Externally developed components (COTS, FOSS)
- Handling dependencies
  - &lt;See later&gt;
- Handling updates
  - What happens when other libraries are updated?
- Legal issues
  - Can I really use that library?
    - For commercial software? Be careful with GNU libraries
    - Is the library well maintained?

</En>
<Es>

- Seleccionar unidades reutilizables
  - Componentes externos (COTS, FOSS)
- Gestión de dependencias
  - &lt;ver más adelante&gt;
- Gestión de actualizaciones
  - ¿Qué ocurre cuando otras librerías se actualizan?
- Temas legales
  - ¿Realmente puedo utilizar esa librería?
    - ¿Para productos comerciales? Cuidado con librerías GNU
    - ¿Está la librería bien mantenida?

</Es>

---

# <T en="Construction tools" es="Herramientas de construcción" />

<En>

- Text editors
  - vi, emacs, Visual Studio Code, Sublime,....
- Integrated Development Environments (IDEs)
  - Examples: IntelliJ, Eclipse
- Graphical User Interface (GUI) builders
  - Android Studio UI Editor, QtEditor,...
- Quality assurance (QA) tools
  - Test, analysis, ...&lt;See next slide&gt;

</En>
<Es>

- Editores de texto
  - vi, emacs, Visual Studio Code, Sublime,....
- Integrated Development Environments (IDEs)
  - Ejemplos: IntelliJ, Eclipse
- Constructores de Graphical User Interface (GUI)
  - Android Studio UI Editor, QtEditor,...
- Herramientas para asegurar la calidad (QA)
  - Test, analysis, ...&lt;Ver siguiente transparencia&gt;

</Es>

---

# <T en="Software Quality Assurance" es="Herramientas para asegurar calidad" />

<En>

- Tests
  - xUnit, test frameworks (mocha)
  - Assertion languages (chai)
  - Test coverage tools
- Assertions
  - Pre-conditions asserted on methods
- Inspections & code reviews
  - Pull requests with code reviews
- Code Analysis tools
  - &lt;See next slide&gt;

</En>
<Es>

- Pruebas
  - xUnit, marcos de pruebas (mocha)
  - Lenguajes de aserciones (chai)
  - Herramientas de cobertura
- Aserciones
  - Pre-condiciones en métodos
- Inspecciones y revisiones de código
  - Pull requests con revisiones de código
- Herramientas de análisis de código
  - &lt;Ver siguiente&gt;

</Es>

---

# <T en="Code analysis tools" es="Herramientas de análisis de código" />

<div class="text-sm">

<En>

- Static vs dynamic code analysis
  - Without running the code (or at runtime)
  - Examples: PMD, SonarCube,... (Codacy)
- Debuggers
  - Interactive vs static, Tracers & logging
- Profilers
  - Information about resource usage
    - Memory, CPU, method calls, etc.
- Test coverage tools
  - Report which lines of code have been run during tests
- Program slicing
  - Program fragment (slice) that has been run
    - Examples: CodeSurfer, Indus-kaveri,...

</En>
<Es>

- Análisis estático vs dinámico
  - Sin ejecutar código/tras ejecutar código
  - Ejemplos: PMD, SonarCube,... (Codacy)
- Depuradores
  - Interactivos vs estáticos, logging
- Profilers
  - Información sobre uso de recursos
    - Memoria, CPU, llamadas a métodos, etc.
- Herramientas cobertura de código
  - Informan qué líneas de código se han ejecutado en pruebas
- Herramientas de Program slicing
  - Fragmento de programa (slice) que se ha ejecutado
    - Ejemplos: CodeSurfer, Indus-kaveri,...

</Es>

</div>

---
layout: section
---

# <T en="Version Control Systems" es="Sistemas de control de versiones" />

---

# <T en="Version control" es="Control de versiones" />

<div class="pr-56 mt-8">

<En>

- Definitions
  - Repository: where changes are stored
  - Baseline: Initial version
  - Delta: changes from one version to other
  - Trunk (master): Main branch in a system
  - Branch: deviation from main branch
  - Tag: Marks a line of versions

</En>
<Es>

- Definiciones
  - Almacén (repositorio): lugar en el que se almacenan los cambios.
  - Baseline: producto inicial en control de versiones
  - Delta: cambios de una versión respecto a la anterior
  - Trunk: tronco o rama principal de un producto. Rama master en Git
  - Branch (rama): desviación de la rama principal
  - Tag: etiqueta de una línea de versiones

</Es>

</div>

<VcsGraph class="absolute right-12 top-4 h-[25rem]" />

---

# <T en="Version control" es="Control de versiones" />

<div class="pr-56 mt-8">

<En>

- Definitions
  - Checkout: Working local copy from a given branch
  - Commit: Introduce current changes in the version control system.
  - *Merge*: Combine two sets of changes
  - Branching styles: by feature, by team, by version

</En>
<Es>

- Definiciones
  - Check-out: copia local de trabajo de una determinada rama o revisión.
  - Commit: comprometer los cambios locales en el sistema de control de versiones.
  - *Merge* (fusión): combinación de dos conjuntos de cambios en uno.
  - Estilos de ramificación: por característica, por equipo, por versión

</Es>

</div>

<VcsGraph class="absolute right-12 top-4 h-[25rem]" />

---

# <T en="Version control" es="Control de versiones" />

<En>

- 2 types
  - Centralized
    - Centralized repository for all the code
    - Centralized administration
    - CVS, Subversion, ...
  - Distributed
    - Each user has its own repository
    - Git, Mercurial

</En>
<Es>

- 2 tipos
  - Centralizados
    - Repositorio centralizado de todo el código
    - Administración centralizada
    - CVS, Subversion, ...
  - Distribuidos
    - Cada usuario tiene su propio repositorio
    - Git, Mercurial

</Es>

---
level: 2
---

# Git

<En>

- Designed by Linus Torvalds (Linux), 2005
- Goals:
  - Applications with large number of source code files
    - Efficiency
  - Distributed work
    - Each development has its own repository
      - Local copy of all the changes history
      - It is possible to do commits even without internet connection
  - Support for non-lineal development (branching)

</En>
<Es>

- Sistema de control de versiones distribuido
- Diseñado por Linus Torvalds (Linux)
- Objetivos:
  - Aplicaciones con gran nº de archivos de código
  - Trabajo distribuido
  - Apoyo a desarrollo no lineal (ramificaciones)

</Es>

<div class="absolute left-48 bottom-10 border border-black px-2 text-xs font-serif"><T en="More information" es="Más información" />:<br><a href="http://rogerdudler.github.com/git-guide/">http://rogerdudler.github.com/git-guide/</a></div>
<img src="/images/git.png" class="absolute right-48 bottom-8 h-14" />

---

# <T en="Local components" es="Componentes locales" />

<En>

- 3 local components:
  - Local working directory
  - Index (stage area). Also called cache
  - Project history: Stores versions or commits
    - HEAD (most recent version)

</En>
<Es>

- 3 componentes locales:
  - Directorio trabajo local
  - Index (stage area). También llamada cache
  - Historial del proyecto: almacena versiones o commits
    - HEAD (versión más reciente)

</Es>

<div class="absolute right-24 bottom-12"><GitAreas /></div>

---

# <T en="Remote repositories" es="Repositorios remotos" />

<En>

- Connect with remote repositories
  - `origin` = initial

</En>
<Es>

- Conectar con repositorios remotos
  - `origin` = inicial

</Es>

<div class="absolute right-10 bottom-12"><GitAreas remote /></div>

---

# <T en="Branches" es="Ramas (branches)" />

<div class="pr-56 mt-8">

<En>

- Git facilitates branch management
  - master = initial branch
- Operations:
  - Create branches (*branch*)
  - Change branch (*checkout*)
  - Combine (*merge*)
  - Tag branches (*tag*)

</En>
<Es>

- Git facilita gestión ramas
  - master/trunk = rama inicial
- Operaciones:
  - Crear ramas (*branch*)
  - Cambiar rama (*checkout*)
  - Combinar (*merge*)
  - Etiquetar ramas (*tag*)

</Es>

</div>

<VcsGraph class="absolute right-12 top-4 h-[25rem]" />

---

# <T en="Branching patterns" es="Patrones de ramificación" />

<div class="grid grid-cols-[1fr_1fr] gap-4 text-sm">
<div>

<En>

- Git-flow
  - Develop branch as mainline
- Github-flow
  - Everything in master is deployable
  - No hotfix branch
  - Promotes pull-requests
- Trunk-based development
  - Everything in trunk (master)
  - Short-lived feature branching

</En>
<Es>

- Git-flow
  - Rama develop como principal
  - Ramas por características y hotfix
- Github-flow
  - Todo en master es desplegable
  - No se necesita rama hotfix
  - Promueve pull-requests
- Trunk-based development
  - Todo en rama principal (master)
  - Ramificación por características de poca duración (días)

</Es>

</div>
<div>

```mermaid {scale: 0.65}
gitGraph
  commit tag: "0.1"
  branch develop
  checkout develop
  commit
  branch feature-1
  commit
  commit
  checkout develop
  branch feature-2
  commit
  checkout main
  branch hotfix-1
  commit
  checkout main
  merge hotfix-1 tag: "0.2"
  checkout develop
  merge feature-1
  merge feature-2
  checkout main
  merge develop tag: "1.0"
```

</div>
</div>

<div class="absolute bottom-8 left-1/2 text-xs"><a href="https://martinfowler.com/articles/branching-patterns.html">https://martinfowler.com/articles/branching-patterns.html</a></div>

---
layout: section
---

# <T en="Dependency management" es="Gestión de dependencias" />

---

# <T en="Dependency management" es="Gestión de dependencias" />

<En>

- Library: Collection of functionalities used by the system that is being developed
  - System depends on that library
    - Library can depend on other libraries
    - Library can evolve
      - Incompatible versions appear
  - Dependency graph

</En>
<Es>

- Librería: colección de funcionalidades utilizadas por el sistema que se desarrolla
  - El sistema depende de dicha librería
    - La librería puede depender de otras librerías
    - La librería puede evolucionar
      - Versiones incompatibles
  - Grafo de dependencias

</Es>

<div class="absolute right-10 bottom-6 w-80 text-[0.55rem]">
  <img src="/images/firefox-deps.png" />
  <T en="Mozilla Firefox dependency graph" es="Grafo de dependencias de Mozilla Firefox" /><br>
  <T en="Source" es="Fuente" />: The purely functional deployment model. E. Dolstra (PhD Thesis, 2006)
</div>

---

# <T en="Dependency graph" es="Grafo de dependencias" />

<En>

- Graph G = (V,E) where
  - V = Vertex (components/packages)
  - E = Edges (u,v) that indicate that u depends on v
- CCD metric <span class="text-xs">(cumulative component dependency)</span>
  - Sum of every component dependency
    - Each component depends on itself

</En>
<Es>

- Grafo G = (V,E) donde
  - V = vértices (componentes/paquetes)
  - E = aristas (u,v) que indican que u depende de v
- Métrica CCD <span class="text-xs">(cumulative component dependency)</span>
  - Suma de dependencias de todos los componentes
    - Cada componente depende de sí mismo

</Es>

<div class="absolute left-24 bottom-16 border border-black px-2 font-mono text-xs"><T en="In the example" es="En el ejemplo" />:<br>CCD=7+3+4+1+1+1+1=18</div>
<DepGraph class="absolute right-24 bottom-8 w-80" />

---

# <T en="Cyclic dependencies problem" es="Principio de dependencias cíclicas" />

<En>

- The dependency graph should not have cycles
  - Adding a cycle can damage CCD

<br>

- Example:

</En>
<Es>

- El grafo de dependencias no debería tener ciclos
  - Añadir un ciclo puede hacer crecer la CCD

<br>

- Ejemplo:

</Es>

<div class="absolute left-24 bottom-20 font-mono text-xs">CCD = 7+7+7+1+7+1+1=31</div>
<DepGraph cycle class="absolute right-24 bottom-8 w-80" />

---

# <T en="Dependency management" es="Gestión de dependencias" />

<En>

- Different models
  - Local installation: libraries are installed for all the system
    - Example: Ruby Gems
  - Embed external libraries in the system (version control)
    - Ensures a correct version
  - External link
    - External repository that contains the libraries
    - Depends on Internet and on library evolution

</En>
<Es>

- Modelos
  - Instalación local: las librerías se instalan para todo el sistema.
    - Ejemplo: Ruby Gems
  - Incluir solamente en proyecto (control de versiones)
    - Garantiza versión adecuada
  - Enlace externo
    - Repositorio con librerías
    - Dependencia de Internet y evolución de la librería

</Es>

---
level: 2
---

# <T en="Build automation" es="Automatización de construcción" />

<div class="pr-64">

<En>

- Tools that automate building and deployment
  - Organize different tasks
    - Compile, package, install, deploy, etc.
    - Dependencies between tasks
  - Must check:
    - Run all prerequisites
    - Run them once

</En>
<Es>

- Herramientas de automatización de la construcción y el despliegue
  - Organizar las diferentes tareas
    - Compilar, empaquetar, instalar, desplegar, etc.
    - Dependencias entre tareas
  - Deben garantizar:
    - Ejecutar todos los prerrequisitos
    - Ejecutarlos una sola vez

</Es>

</div>

<div class="absolute right-12 bottom-6 w-[440px]">

<DragDiagram :width="470" :height="200" :box-width="140" :nodes="[
  { id: 'run', en: 'Run tests', es: 'Ejecutar pruebas', x: 235, y: 32, kind: 'result' },
  { id: 'td', en: 'Prepare test data', es: 'Preparar datos de prueba', x: 75, y: 100 },
  { id: 'tc', en: 'Compile test code', es: 'Compilar código de prueba', x: 235, y: 100 },
  { id: 'sc', en: 'Compile source code', es: 'Compilar código fuente', x: 395, y: 100 },
  { id: 'init', en: 'Initialize', es: 'Inicializar', x: 235, y: 175, kind: 'start' },
]" :links="[
  { from: 'run', to: 'td', en: 'depends on', es: 'depende de' }, { from: 'run', to: 'tc' }, { from: 'run', to: 'sc' },
  { from: 'td', to: 'init' }, { from: 'tc', to: 'init' }, { from: 'sc', to: 'init' },
]" />

</div>

---

# <T en="Build automation" es="Automatización de la construcción" />

<En>

- Automate building tasks
- Some quality attributes:
  - Correctness:
    - Avoid mistakes (minimize *"bad builds"*)
    - Eliminate repetitive and redundant tasks
  - Simplicity: Handle complexity
  - Automation & releasability
    - Have history of builds and releases
    - Continuous integration
  - Cost
    - Save time & money

</En>
<Es>

- Atributos de calidad:
  - Corrección
    - Evitar errores comunes (minimizar *"bad builds"*)
    - Eliminar tareas redundantes o repetitivas
  - Simplicidad: gestionar complejidad
  - Automatización y facilidad de publicación
    - Disponer de histórico de releases y construcciones
    - Integración continua
  - Coste
    - Ahorrar tiempo y dinero

</Es>

<div class="sticky-note text-base font-serif" style="right: 4rem; bottom: 6rem; transform: rotate(-8deg)">
<T en="&quot;Never send a human to do a machine's job&quot;" es="&quot;Nunca envíes a un humano a realizar el trabajo de una máquina&quot;" /><br>G. Hohpe
</div>

---

# <T en="When to build?" es="¿Cuándo construir?" />

<En>

- On-demand
  - A user running a script at the command line
- Scheduled
  - Automatically run at certain hours
  - Continuous integration server
  - Example: nightly builds
- Triggered
  - At every commit to a version control system
  - Continuous integration server linked to version control system

</En>
<Es>

- Bajo demanda
  - Usuario lanza un script en línea de comandos
- Planificada
  - Automáticamente en ciertas horas
  - Ejemplo: nightly builds
- Triggered
  - Cada commit al sistema de control de versiones
  - Servidor de integración continua enlazado con sistema de control de versiones

</Es>

---

# <T en="Build Automation Tools" es="Herramientas" />

- makefile (C, C++)
- Ant (Java)
- Maven (Java)
- SBT (Scala, <T en="JVM languages" es="lenguajes JVM" />)
- Gradle (Groovy, <T en="JVM languages" es="lenguajes JVM" />)
- rake (Ruby)
- npm, grunt, gulp (Javascript)
- cargo (Rust)
- etc.

---

# <T en="Automate building" es="Automatización de construcción" />

<div class="text-xl">

<En>

- `make`: Included in Unix
  - Product oriented
  - Declarative language based on rules
    - When the project is complex, configuration files can be difficult to manage/debug
  - Several versions: BSD, GNU, Microsoft
  - Very popular in C, C++, etc.

</En>
<Es>

- `make`: incluido en Unix
  - Orientado a producto
  - Lenguaje declarativo basado en reglas
    - Cuando el proyecto es complejo, los ficheros de configuración pueden ser difíciles de depurar
  - Varias versiones: BSD, GNU, Microsoft
  - Muy popular en C, C++, etc.

</Es>

</div>

---

# <T en="Automate building" es="Automatización de construcción" />

<div class="text-xl">

<En>

- `ant`: Java Platform
  - Task oriented
  - XML syntax (build.xml)

</En>
<Es>

- `ant`: plataforma Java
  - Orientado a tareas
  - Sintaxis XML (build.xml)

</Es>

</div>

---

# <T en="Automate building" es="Automatización de construcción" />

<div class="text-xl">

<En>

- `maven`: Java Platform
  - Convention over configuration
  - Manage project lifecycle
  - Dependency management
  - XML syntax (pom.xml)

</En>
<Es>

- `maven`: plataforma Java
  - Convención sobre configuración
  - Gestionar ciclo de vida del proyecto
  - Gestión de dependencias
    - Descarga automática y almacenamiento local
  - Sintaxis XML (pom.xml)

</Es>

</div>

---

# <T en="Automate building" es="Automatización de construcción" />

<En>

- Embedded languages
  - Domain specific languages embedded in higher level ones
  - Great versatility
  - Examples:
    - `gradle` (Groovy)
    - `sbt` (Scala)
    - `rake` (Ruby)
    - `Buildr` (Ruby)
    - `gulp` (Javascript)
    - …

</En>
<Es>

- Lenguajes empotrados
  - Lenguajes específicos empotrados en lenguajes interpretados de alto nivel
  - Gran versatilidad
  - Ejemplos:
    - `gradle` (Groovy)
    - `sbt` (Scala)
    - `rake` (Ruby)
    - `Buildr` (Ruby)
    - …

</Es>

---

# <T en="New tools" es="Nuevas herramientas" />

- Pants (Foursquare, twitter)
  - <https://pantsbuild.github.io/>
- Bazel (Google)
  - <http://bazel.io/>
- Buck (Facebook)
  - <https://buckbuild.com/>

---
layout: section
level: 2
---

# Maven

---

# Maven

<En>

- Build automation tool
  - Describes how software is built
  - Describes software dependencies
- Principle: Convention over configuration

</En>
<Es>

- Herramienta de automatización de construcción
  - Describe cómo construir el software
  - Describe dependencias del software
- Principio: Convención sobre configuración

</Es>

<div class="absolute right-48 bottom-10 text-center text-xs font-serif">
  <img src="/images/jason-van-zyl.jpg" class="h-40 mx-auto" />
  Jason van Zyl<br><T en="Creator of Maven" es="Creador Maven" />
</div>

---

# Maven

<En>

- Typical development phases:
  - `clean, compile, build, test, package, install, deploy`
- Module identification
  - 3 coordinates: Group, Artifact, Version
  - Dependencies between modules
- Configuration: XML file (Project Object Model)
  - `pom.xml`

</En>
<Es>

- Fases típicas de construcción:
  - `clean, compile, build, test, package, install, deploy`
- Identificación de módulo
  - 3 coordenadas: Grupo, Artefacto, Versión
  - Dependencias entre módulos
- Configuración: fichero XML (Project Object Model)
  - `pom.xml`

</Es>

<img src="/images/maven.jpg" class="absolute right-12 bottom-10 h-10" />

---

# Maven

<En>

- Artifact repositories
  - Store different types of artifacts
    - JAR, EAR, WAR, ZIP, plugins, etc.
  - Every interaction is made through the repository
    - No relative paths
    - Share modules between development teams

</En>
<Es>

- Almacenes de artefactos
  - Guardan diferentes tipos de artefactos
    - Ficheros JAR, EAR, WAR, ZIP, plugins, etc.
  - Todas las interacciones a través del repositorio
    - Sin caminos relativos
    - Compartir módulos entre equipos de desarrollo

</Es>

<div class="absolute right-20 bottom-10 flex gap-14 text-center text-xs font-serif">
  <div><div class="cyl">Local Artifact Repository</div><code>&lt;<T en="user" es="usuario" />&gt;/.m2/repository</code></div>
  <div><div class="cyl">Remote Artifact Repository</div>Maven Central</div>
</div>

<style>
.cyl { width: 6rem; height: 4.5rem; border: 1px solid #555; border-radius: 50% / 18%; background: linear-gradient(#fff, #ddd); display: flex; align-items: center; justify-content: center; margin: 0 auto 0.2rem; padding: 0 0.5rem; }
</style>

---

# Maven Central

<En>

- Public repository of projects
- Over 1 mill GAV
- ≈ 3000 new projects each month (GA)
- ≈ 30000 new versions each month (GAV)*

</En>
<Es>

- Repositorio público de proyectos
- Más de 1 mill de GAV
- ≈ 3000 proyectos nuevos cada mes (GA)
- ≈ 30000 versiones nuevas al mes (GAV)*

</Es>

<div class="ml-40 mt-4 font-mono text-sm">
  <img src="/images/central-repository.png" class="h-6" />
  <a href="http://search.maven.org/">http://search.maven.org/</a><br><br>
  <span class="font-serif text-base"><T en="Other repositories" es="Otros repositorios" />:</span><br>
  <a href="https://bintray.com/">https://bintray.com/</a>
</div>

<div class="absolute left-28 bottom-6 text-[0.55rem]">* <T en="Source" es="Fuente" />: <a href="http://takari.github.io/javaone2015/still-rocking-it-maven.html">http://takari.github.io/javaone2015/still-rocking-it-maven.html</a></div>

---

# POM - Project Object Model

<En>

- XML syntax
- Describes a project
  - Name and version
  - Artifact type (jar, pom, ...)
  - Source code localizations
  - Dependencies
  - Plugins
  - Profiles
    - Alternative build configurations
- Inheritance structure
- Reference: <https://maven.apache.org/pom.html>

</En>
<Es>

- Sintaxis XML
- Describe un proyecto
  - Nombre y versión
  - Tipo de artefacto (jar, pom, ...)
  - Localización del código fuente
  - Dependencias
  - Plugins
  - Profiles
    - Configuraciones alternativas para la construcción
- Estructura basada en herencia
- Referencia: <https://maven.apache.org/pom.html>

</Es>

---

# POM - Project Object Model

<En>

- Inheritance structure
  - Super POM
    - Maven's default POM
    - All POMs extend the Super POM unless explicitly said
  - parent
    - Declares the parent POM
    - Dependencies and properties are combined

</En>
<Es>

- Estructura basada en herencia
  - Super POM
    - POM por defecto de Maven
    - Todos los POM extienden el Super POM salvo que se indique de forma explícita
  - parent
    - Declara el POM padre
    - Se combinan las dependencias y propiedades

</Es>

---

# Maven

<En>

- Project identification
  - GAV (Group, Artifact, Version)
    - Group: grouping identifier
    - Artifact: Project name
    - Version: Format {Major}.{Minor}.{Maintenance}
      - It is possible to add "-SNAPSHOT" (in development)

</En>
<Es>

- Identificación de proyecto
  - GAV (Grupo, artefacto, versión)
    - Grupo: identificador de agrupamiento
    - Artefacto: nombre del proyecto
    - Versión: formato {Mayor}.{Menor}.{Mantenimiento}
      - Se puede añadir "-SNAPSHOT" (en desarrollo)

</Es>

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
                             http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>es.uniovi.asw</groupId>
  <artifactId>censusesN</artifactId>
  <version>0.0.1</version>
  <name>censusesN</name>
  ...
```

---

# Maven

<En>

- Folder structure
  - Maven uses a conventional structure

</En>
<Es>

- Estructura de directorios
  - Maven utiliza una estructura convencional

</Es>

```
src/main
src/main/java
src/main/webapp
src/main/resources
src/test/
src/test/java
src/test/resources
. . .
```

- <T en="Output directory" es="Directorio de salida" />: `target`

---

# <T en="Maven Build life cycle" es="Maven: ciclo de vida" />

<En>

- 3 built-in lifecycles
  - default
    - Project deployment
  - clean
    - Project cleaning
  - site
    - Project's site documentation
- Each life cycle has some specific phases

</En>
<Es>

- 3 ciclos de vida por defecto
  - clean
    - Borrar código compilado
  - default
    - Compilación, pruebas y despliegue
  - site
    - Documentación del proyecto
- Cada ciclo de vida tiene sus fases

</Es>

---

# <T en="clean" es="Ciclo de vida &quot;clean&quot;" />

<En>

- Clean compiled code and other stuff
- 3 phases
  - `pre-clean`
  - `clean`
  - `post-clean`

</En>
<Es>

- Borrar código compilado
- 3 fases
  - `pre-clean`
  - `clean`
  - `post-clean`

</Es>

---

# <T en="default lifecycle" es="Ciclo de vida &quot;default&quot;" />

<div class="grid grid-cols-2 gap-4">
<div>

<En>

- Compilation, testing and deploying
- Some phases

</En>
<Es>

- Compilación y empaquetado de código
- Algunas fases

</Es>

</div>
<div>

```
validate
initialize
generate-sources
generate-resources
compile
test-compile
test
package
integration-test
verify
install
deploy
```

</div>
</div>

---

# <T en="site lifecycle" es="Ciclo de vida &quot;site&quot;" />

<En>

- Generates Project's site documentation
- Phases

</En>
<Es>

- Generar documentación del proyecto
- Fases

</Es>

```
pre-site
site
post-site
site-deploy
```

---

# Maven

<div class="grid grid-cols-[1fr_1.2fr] gap-4">
<div>

<En>

- Automatic dependency management
  - GAV identification
  - Scopes
    - `compile`
    - `test`
    - `provided`
  - Type
    - jar, pom, war,...

</En>
<Es>

- Gestión automática de dependencias
  - Identificación mediante GAV
  - Ámbito
    - `compile`
    - `test`
    - `provided`
  - Tipo
    - jar, pom, war,...

</Es>

</div>
<div class="mt-24">

```xml
...
<dependency>
  <groupId>commons-cli</groupId>
  <artifactId>commons-cli</artifactId>
  <version>1.3</version>
</dependency>
...
```

</div>
</div>

---

# Maven

<En>

- Automatic dependency management
  - Dependencies are downloaded
  - Stored in a local repository
  - We can create intermediate repositories (proxies)
    - Examples: common artifacts for some company
  - Transitivity
    - A depends on B
    - B depends on C
    - ⇒ If a system depends on A
      - Both B and C are downloaded

</En>
<Es>

- Gestión automática de dependencias
  - Las dependencias son descargadas
  - Alojadas en repositorio local
  - Pueden crearse repositorios intermedios (proxies)
    - Ejemplo: artefactos comunes de una empresa
  - Transitividad
    - A depende de B
    - B depende de C
    - ⇒ Si un sistema depende de A
      - Se descargan B y C

</Es>

---

# <T en="Maven modules: aggregation" es="Maven: múltiples módulos" />

<En>

- Big projects can be decomposed in subprojects
- Each Project creates one artifact
  - Contains its own pom.xml
- Parent Project groups modules

</En>
<Es>

- Proyectos grandes pueden descomponerse
- Cada proyecto crea un artefacto
  - Tiene su propio fichero pom.xml
- El proyecto padre agrupa los módulos

</Es>

```xml
<project>
    ...
    <packaging>pom</packaging>
    <modules>
        <module>extract</module>
        <module>game</module>
    </modules>
</project>
```

---

# Maven Plugins

<En>

- Maven architecture based on plugins
- 2 types of plugins
  - `build`
  - `reporting`

</En>
<Es>

- Maven tiene una arquitectura basada en plugins
- 2 tipos de plugins
  - `build`
    - Se identifican en `<build/>`
  - `reporting`
    - Se identifican en `<reporting/>`

</Es>

<div class="absolute left-16 bottom-14 text-sm"><T en="List of plugins" es="Lista de plugins" />: <a href="https://maven.apache.org/plugins/index.html">https://maven.apache.org/plugins/index.html</a></div>

---

# Maven

<En>

- Other phases and plugins
  - `archetype:generate` - Generates Project archetype
  - `eclipse:eclipse` - Generates eclipse project
  - `site` - Generates Project web site
  - `site:run` - Generates Project web site and starts server
  - `javadoc:javadoc` - Generates documentation
  - `cobertura:cobertura` - Reports code executed during tests
  - `checkstyle:checkstyle` - Check coding style
  - `spring-boot:run` - Run a spring application

</En>
<Es>

- Algunas fases habituales
  - `archetype:generate` - Genera esqueleto de un proyecto
  - `eclipse:eclipse` - Genera proyecto eclipse
  - `site` - Genera sitio web del proyecto
  - `site:run` - Genera sitio web y arranca servidor
  - `javadoc:javadoc` - Generar documentación
  - `cobertura:cobertura` - Informe del código ejecutado en pruebas
  - `checkstyle:checkstyle` - Chequear el estilo de codificación

</Es>

---
layout: section
level: 2
---

# npm

---

# npm

<En>

- Node.js package manager
  - Initially created by Isaac Schlueter
    - Later became Npm inc.
- Default package manager for NodeJs
  - Manages dependencies
  - Allows scripts for common tasks
- Software registry
  - Public or paid packages
- Configuration file: package.json

</En>
<Es>

- Node.js Package Manager
  - Creado inicialmente por Isaac Schlueter
    - Posteriormente, empresa Npm inc.
- Gestor de paquetes por defecto de NodeJs
  - Otro gestor para NodeJs: Yarn
  - Gestiona las dependencias
  - Permite scripts para tareas comunes
- Almacén de software
  - Paquetes públicos o de pago
- Fichero de configuración: package.json

</Es>

---

# <T en="npm configuration: package.json" es="Configuración npm: package.json" />

<div class="grid grid-cols-[1fr_1.2fr] gap-4">
<div>

<En>

- Configuration file: package.json
  - npm init creates a simple skeleton
- Fields:

</En>
<Es>

- Fichero configuración: package.json
  - npm init crea un esqueleto inicial
- Campos:

</Es>

<div class="border border-black px-2 text-xs mt-24 inline-block"><T en="Note: Yeoman provides fully featured scaffolding" es="Nota: Yeoman proporciona esqueletos completos" /></div>

</div>
<div>

<En>

```json
{
  "name":            "...mandatory...",
  "version":         "...mandatory...",
  "description":     "...optional...",
  "keywords":        "...",
  "repository":      {... },
  "author":          "...",
  "license":         "...",
  "bugs":            {...},
  "homepage":        "http://. . .",
  "main":            "index.js",
  "devDependencies": { ... },
  "dependencies":    { ... },
  "scripts":         { "test": " ... " },
  "bin":             {...},
}
```

</En>
<Es>

```json
{
  "name":            "...obligatorio...",
  "version":         "...obligatorio...",
  "description":     "...opcional...",
  "keywords":        "...",
  "repository":      {... },
  "author":          "...",
  "license":         "...",
  "bugs":            {...},
  "homepage":        "http://. . .",
  "main":            "index.js",
  "devDependencies": { ... },
  "dependencies":    { ... },
  "scripts":         { "test": " ... " },
  "bin":             {...},
}
```

</Es>

</div>
</div>

---

# <T en="npm packages" es="Paquetes npm" />

<En>

- Repository: <http://npmjs.org>
- Installing packages:
  - 2 options:
    - Local
      - `npm install <packageName> --save (--save-dev)`
    - Global
      - `npm install -g <packageName>`

</En>
<Es>

- Base de datos: <http://npmjs.org>
- Instalación de paquetes:
  - 2 opciones:
    - Local
      - `npm install <packageName> --save (--save-dev)`
    - Global
      - `npm install -g <packageName>`

</Es>

---

# <T en="npm dependencies" es="Dependencias npm" />

<En>

- Dependency management
  - Local packages are cached at `node_modules` folder
  - Access to modules through: `require('...')`
- Global packages (installed with --global option)
  - Cached at: `~/.npm` folder

<br>

- Scoped packages marked by `@`

</En>
<Es>

- Gestión de dependencias
  - Paquetes locales en caché, directorio: `node_modules`
  - Acceso a módulos mediante: `require('...')`
- Paquetes globales (instalados con opción --global)
  - Cacheados en: `~/.npm`

<br>

- Paquetes con ámbito marcados con `@`

</Es>

---

# <T en="npm commands and scripts" es="Comandos y scripts npm" />

<En>

- Npm contains lots of commands
  - `start` ≈ `node server.js`
  - `test` ≈ `node server.js`
  - `ls` lists installed packages
  - ...
- Custom scripts:
  - `run-script <name>`
- More complex tasks in NodeJs
  - Gulp, Grunt

</En>
<Es>

- Npm contiene numerosos comandos
  - `start` ≈ `node server.js`
  - `test` ≈ `node server.js`
  - `ls`: muestra lista de paquetes instalados
  - ...
- Scripts creados por el usuario:
  - `run-script <name>`
  - Definidos en sección "scripts"
- Para gestionar tareas más complejas
  - gulp, grunt

</Es>

<div class="absolute right-12 bottom-8 text-xs"><a href="https://docs.npmjs.com/cli-documentation/">https://docs.npmjs.com/cli-documentation/</a></div>

---
layout: section
hideInToc: true
---

# <T en="End" es="Fin" />
