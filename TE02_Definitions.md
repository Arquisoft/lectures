---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 02 · Basic definitions / Definiciones
info: Software Architecture – Basic definitions (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 2
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Basic definitions" es="Definiciones" />

---

# <T en="Contents" es="Esquema" />

<En>

- Definitions about Software Architecture
  - About software architecture
  - Stakeholders
  - Quality attributes
  - Constraints

</En>
<Es>

- Definiciones de arquitectura software
  - ¿Qué es arquitectura del software?
  - Stakeholders
  - Atributos de calidad
  - Restricciones

</Es>

---
layout: section
---

# <T en="Software architecture" es="Arquitectura del software" />

---

# <T en="What is architecture?" es="¿Qué es la arquitectura?" />

<En>

- Etymologically, from Greek:
- Architecture = ἀρχιτέκτων
  - ἀρχι- "chief"
  - τέκτων "creator"
- Architecture = Process and the product of planning, designing, and constructing buildings or **other structures**.

</En>
<Es>

- Etimológicamente, viene del griego:
- Arquitectura = ἀρχιτέκτων
  - ἀρχι- "jefe"
  - τέκτων "creador"
- Arquitectura = Proceso y producto de planificar, diseñar y construir edificios u **otras estructuras**.

</Es>

---
layout: image-right
image: /images/parthenon.jpg
backgroundSize: contain
---

# <T en='Vitruvius, "De architectura"' es='Vitruvio, "De architectura"' />

<En>

- Written between 30 to 15 BC
- 3 pillars of good buildings
  - *Utilitas* (usefulness):
    - Be useful and function well for the people using it
  - *Firmitas* (durability):
    - Stand up robustly and remain in good condition
  - *Venustas* (elegance/beauty):
    - It should delight people
- Can be applied to software systems

</En>
<Es>

- Escrito entre 30 y 15 antes de Cristo
- 3 pilares de una buena arquitectura
  - *Utilitas* (utilidad):
    - Ser útil y funcionar bien para las personas que lo van a usar
  - *Firmitas* (durabilidad):
    - Mantenerse de forma robusta y en buena condición
  - *Venustas* (elegancia):
    - Ser agradable a las personas
- Lo mismo puede aplicarse a los sistemas de software

</Es>

---
level: 2
toc: { en: "Definitions", es: "Definiciones" }
---

# <T en="What is software architecture? (1)" es="¿Qué es arquitectura del software? (1)" />

<En>

- Architecture <span class="text-xs">[ISO/IEC/IEEE 42010:2011, 3.2]</span>
  - Fundamental concepts or properties of a system in its environment embodied in its elements, relationships, and in the principles of its design and evolution
- Architecture description
  - Explicit work product expressing an architecture of a system, usually via models, text and graphics
- Architecting:
  - Process of creating an architecture

</En>
<Es>

- Arquitectura <span class="text-xs">[ISO/IEC/IEEE 42010:2011, 3.2]</span>
  - Conceptos fundamentales o propiedades de un sistema en su entorno representados por sus elementos, relaciones y los principios de su diseño y evolución
- Descripción de arquitectura
  - Producto de trabajo explícito que expresa una arquitectura de un sistema, normalmente a través de modelos, texto o gráficos
- Diseñar una arquitectura (*architecting*):
  - Proceso de crear una arquitectura

</Es>

---

# <T en="What is software architecture? (2)" es="¿Qué es arquitectura del software? (2)" />

<En>

- Fundamental structures of a system...
- ...which comprise:
  - software elements
  - relations among them
  - properties of both.

</En>
<Es>

- Estructuras fundamentales de un sistema...
- ...que comprenden:
  - elementos de software
  - relaciones entre ellos
  - propiedades de ambos.

</Es>

---
level: 2
---

# <T en="Architecture vs Design" es="Arquitectura vs diseño" />

<En>

- The distinction is not always clear-cut
- Architecture focuses more on:
  - High level structure of a software system
  - Significant design decisions of a system that...
    - ...if you have to change them ⇒ High cost

</En>
<Es>

- La distinción no siempre es clara
- La arquitectura se enfoca más en:
  - Estructura de alto nivel de un sistema de software
  - Decisiones de diseño principales del sistema que...
    - ...si hay que cambiarlas ⇒ Coste elevado

</Es>

<blockquote class="mt-10 text-center text-lg">
<T en='"All architecture is design but not all design is architecture"' es='"Toda arquitectura conlleva diseño pero no todo el diseño es arquitectura"' />
<div class="text-right mt-2">G. Booch</div>
</blockquote>

---

# <T en="Buildings architecture vs software architecture" es="Arquitectura de edificios vs del software" />

<div class="text-xl mt-6">

<En>

- Some similarities
  - Complex systems
  - Developed by teams/organizations
  - Used by people
  - Both employ styles, patterns, tactics...
  - And are affected by trends

</En>
<Es>

- Algunas similitudes
  - Sistemas complejos
  - Desarrollados por equipos/organizaciones
  - Utilizados por personas
  - Ambos emplean estilos, patrones, tácticas...
  - Y están afectados por tendencias

</Es>

</div>

---

# <T en="Buildings architecture vs software architecture" es="Arquitectura de edificios vs del software" />

<T en="Some differences" es="Algunas diferencias" />

<div class="grid grid-cols-2 gap-0 mt-4 text-sm">
<div class="pr-6 border-r-2 border-indigo-800">

**<T en="Buildings architecture" es="Arquitectura de edificios" />**

<En>

- More stable environment
- Physical product/service
- Physical limits, difficult to change
- Long tradition and history
  - Great examples to show

</En>
<Es>

- Entornos y contexto más estables
- Servicio/producto físico
- Límites físicos, difícil de cambiar
- Gran tradición e historia
  - Sirve para inspiración

</Es>

<img src="/images/building-plans.jpg" class="h-28 mx-auto mt-3 border shadow">

</div>
<div class="pl-6">

**<T en="Software architecture" es="Arquitectura del software" />**

<En>

- Environment changes very fast
- Virtual product/service
- No physical limits, easier to change
- Relatively new discipline
  - and we can learn a lot from others

</En>
<Es>

- Múltiples cambios en el contexto
- Servicio/producto virtual
- No suele haber límites físicos, más fácil de cambiar
- Disciplina relativamente nueva
  - Podemos aprender mucho de otras

</Es>

<img src="/images/deployment-diagram.png" class="h-28 mx-auto mt-3 border shadow">

</div>
</div>

---
level: 2
toc: { en: "Related disciplines", es: "Disciplinas relacionadas" }
---

# <T en="Other similar disciplines" es="Otras disciplinas similares" />

<div class="grid grid-cols-[1fr_2fr] gap-4">
<div>

- <T en="Civil engineering" es="Ingeniería civil" />
- <T en="Mechanical engineering" es="Ingeniería mecánica" />
- <T en="Aeronautics" es="Aeronáutica" />
- ...

</div>
<div class="relative h-80">
  <img src="/images/bridge.jpg" class="absolute top-0 right-0 h-44">
  <img src="/images/car.jpg" class="absolute bottom-0 left-0 h-32">
  <img src="/images/airplane.jpg" class="absolute bottom-2 right-8 h-36 border-2 border-black shadow-lg">
</div>
</div>

---

# <T en="Other architectures" es="Otras arquitecturas" />

<En>

- Business architecture
- Enterprise architecture
- Systems architecture
- Information architecture
- Data architecture
- . . .
- Common things about all: **Structure and vision**

</En>
<Es>

- Arquitectura de negocios
- Arquitectura empresarial
- Arquitectura de sistemas
- Arquitectura de la información
- Arquitectura de datos
- . . .
- Cosas comunes a todas: **Estructura y visión**

</Es>

---
layout: section
---

# <T en="Benefits and challenges" es="Beneficios y retos" />

---

# <T en="Benefits of software architecture" es="Beneficios de la arquitectura del software" />

<En>

- Provide a clear **vision and roadmap** for the team
- Technical **leadership** and better **coordination**
- Answer questions relating to **significant decisions**
  - Quality attributes, constraints and other cross-cutting concerns.
- **Identifying and mitigating risk**.
- **Consistency** of approach and standards
  - Leading to a well structured codebase.
- **Firm foundations** for the product being built.
- A structure to **communicate** the solution
  - At different levels of abstraction to different audiences.

</En>
<Es>

- Proporcionar **visión y mapa** a seguir por el equipo
- **Liderazgo** y **coordinación** técnica
- Responder cuestiones sobre **decisiones significativas**
  - Atributos de calidad, restricciones y otras preocupaciones transversales.
- Marco para **identificar y mitigar riesgos**.
- Gestión **consistente** de estándares y código
  - Código fuente bien estructurado.
- **Fundamentos firmes** del producto a desarrollar.
- Estructura para **comunicar** la solución
  - Diferentes niveles de abstracción y audiencias.

</Es>

---

# <T en="Challenges of software architecture" es="Retos de la arquitectura del software" />

<En>

- Architects at the ivory tower
  - Lack of communication
- Centralization of all decisions
  - Bottleneck
- Taking too many decisions
  - Deferring decisions may be better than reversing them
- Big design up front
  - Too much unneeded diagrams and docs
  - Delays caused by architecting process

</En>
<Es>

- Arquitectos en la torre de marfil
  - Falta de comunicación
- Centralización de todas las decisiones
  - Arquitecto = cuello de botella
- Tomar demasiadas decisiones
  - Retrasar ciertas decisiones puede ser mejor que deshacerlas
- *Big Design Up-Front*
  - Demasiados diagramas y documentos innecesarios
  - Retardos debidos al proceso de arquitectura

</Es>

---

# <T en="Agile software architecture" es="Arquitectura de software ágil" />

<En>

- Architecture that can react to its environment
  - Adapting to ever changing requirements
  - Also known as evolutionary architectures
  - Good architecture enables agility
  - Better understanding of trade-offs and decisions
- Common anti-pattern:
  - Adopting agile software development techniques that create non-agile software architectures
  - Caused by too much focus on delivering functionality

</En>
<Es>

- Arquitectura que puede reaccionar a cambios en su entorno
  - Adaptación a requisitos que cambian continuamente
  - También conocidas como arquitecturas evolutivas
  - Una buena arquitectura permite agilidad
  - Mejor comprensión de decisiones y soluciones de compromiso
- Anti-patrón común:
  - Adoptar técnicas de desarrollo de software ágil que crean arquitecturas que no son ágiles
  - Causado por demasiado enfoque en la funcionalidad

</Es>

---

# <T en="Laws of software architecture (*)" es="Leyes de la arquitectura del software (*)" />

<div class="grid grid-cols-[3fr_1fr] gap-4 items-center">
<div>

<En>

- 1<sup>st</sup> law:
  - Everything in software architecture is a **trade-off**

<div class="border border-gray-500 shadow-md p-2 my-3 ml-6 text-sm">

**Corollary 1**: If an architect thinks they have found something that is not a trade-off, more likely they just haven't identified the trade-off yet

**Corollary 2**: All meaningful decisions have downsides

</div>

- 2<sup>nd</sup> law:
  - **Why** is more important than **how**
    - Question everything
    - Document architecture decisions

</En>
<Es>

- 1<sup>a</sup> ley:
  - Todo en arquitectura del software es una **solución de compromiso**

<div class="border border-gray-500 shadow-md p-2 my-3 ml-6 text-sm">

**Corolario 1**: Si un arquitecto piensa que ha encontrado algo que no es una solución de compromiso, lo más seguro es que no ha identificado la solución de compromiso todavía

**Corolario 2**: Todas las decisiones significativas tienen desventajas

</div>

- 2<sup>a</sup> ley:
  - El **porqué** es más importante que el **cómo**
    - Cuestionar todo
    - Documentar las decisiones tomadas

</Es>

</div>
<img src="/images/scales.jpg" class="w-full">
</div>

<p class="text-xs text-right mt-2">(*) <i>Fundamentals of Software Architecture</i>, M. Richards, N. Ford</p>

---
layout: section
---

# <T en="Architecture design" es="Diseño de la arquitectura" />

---

# <T en="Architecture design" es="Proceso de diseñar una arquitectura" />

<!-- Diagram written once: only its labels change with the language -->
<div class="arch-design">
  <div class="domain problem">
    <div class="domain-title"><T en="Problem domain" es="Dominio del problema" /></div>
    <div class="driver"><T en="Design objectives" es="Objetivos de diseño" /></div>
    <div class="driver"><T en="Functional requirements" es="Requisitos funcionales" /></div>
    <div class="driver"><T en="Quality attributes" es="Atributos de calidad" /></div>
    <div class="driver"><T en="Constraints" es="Restricciones" /></div>
    <div class="driver"><T en="Concerns" es="Preocupaciones (concerns)" /></div>
    <div class="caption"><T en="Architecture drivers (inputs)" es="Entradas" /></div>
  </div>
  <div class="activity">
    <img src="/images/architect.png" class="h-20 mx-auto">
    <div class="caption"><T en="Architect" es="Arquitecto" /></div>
    <div class="arrow"><T en="Design activity" es="Actividad de diseño" /></div>
  </div>
  <div class="domain solution">
    <div class="domain-title"><T en="Solution domain" es="Dominio de la solución" /></div>
    <div class="stack">
      <img src="/images/bpmn-diagram.png">
      <img src="/images/component-diagram.png">
      <img src="/images/deployment-diagram.png">
    </div>
    <div class="caption"><T en="Design of the architecture (output)" es="Diseño de la arquitectura (salida)" /></div>
  </div>
</div>

<style>
.arch-design {
  display: grid;
  grid-template-columns: 1.1fr 1fr 1.6fr;
  align-items: center;
  gap: 1rem;
  font-family: Georgia, serif;
}
.arch-design .domain-title { text-align: center; margin-bottom: 0.5rem; }
.arch-design .driver {
  background: #31849b; color: white; font-size: 0.8rem;
  padding: 0.25rem 0.5rem; margin: 0.35rem 0; width: 12rem;
  border: 1px solid #1f5563; box-shadow: 2px 2px 3px rgba(0,0,0,.3);
}
.arch-design .caption { font-size: 0.75rem; text-align: center; margin-top: 0.3rem; }
.arch-design .problem .caption { text-align: left; }
.arch-design .arrow {
  margin-top: 0.6rem; background: #3f3c8f; color: white; font-size: 0.8rem;
  padding: 0.3rem 1.6rem 0.3rem 0.6rem; text-align: center;
  clip-path: polygon(0 0, calc(100% - 1.2rem) 0, 100% 50%, calc(100% - 1.2rem) 100%, 0 100%);
}
.arch-design .stack { position: relative; height: 15rem; }
.arch-design .stack img {
  position: absolute; width: 62%; background: white; padding: 0.3rem;
  border: 1px solid #999; box-shadow: 3px 3px 6px rgba(0,0,0,.3);
}
.arch-design .stack img:nth-child(1) { top: 0; right: 0; }
.arch-design .stack img:nth-child(2) { top: 3.5rem; right: 12%; }
.arch-design .stack img:nth-child(3) { top: 7rem; right: 24%; }
</style>

---
level: 2
---

# <T en="Architecture drivers" es="Motivaciones del proceso de arquitectura" />

<div class="text-xl mt-6 ml-12">

<En>

- Inputs of the software architecture process
  - Design objectives
  - Functional requirements
  - Quality attributes
  - Constraints
  - Concerns

</En>
<Es>

- Entradas del proceso de arquitectura del software
  - Objetivos de diseño
  - Requisitos funcionales
  - Atributos de calidad
  - Restricciones
  - Preocupaciones

</Es>

</div>

---

# <T en="Design objectives" es="Objetivos de diseño" />

<En>

- What are the business goals?
- ***Why*** you are designing that software?
- Some examples:
  - **Pre-sales proposal**: rapid design of an initial solution in order to produce an estimate
  - **Custom system** with established time and costs which may not evolve much once released
  - **New increment** or release of a continuously evolving system

</En>
<Es>

- ¿Cuáles son los objetivos de negocio?
- Aclarar ***por qué*** se diseña un sistema
- Ejemplos:
  - **Propuesta pre-venta**: diseño rápido de una solución inicial para obtener una estimación
  - **Sistema a medida** con un tiempo y coste establecido que no puede variar mucho una vez entregado
  - **Incremento nuevo** o versión de un sistema que está continuamente evolucionando

</Es>

---

# <T en="Functional requirements" es="Requisitos funcionales" />

<En>

- Functionality that supports the business goals
  - List of requirements as use cases or user stories

</En>
<Es>

- Funcionalidad que debe soportar los objetivos de negocio
  - Lista de requisitos como casos de uso o historias de usuario

</Es>

<div class="grid grid-cols-2 gap-10 mt-6 text-center" style="font-family: Georgia, serif">
<div>
  <T en="Use cases" es="Casos de uso" />
  <img src="/images/use-cases.jpg" class="h-44 mx-auto mt-2 border shadow">
</div>
<div>
  <T en="User stories" es="Historias de usuario" />
  <img src="/images/user-story.jpg" class="h-44 mx-auto mt-2">
</div>
</div>

---

# <T en="Quality attributes" es="Atributos de calidad" />

<En>

- Measurable features of interest to users/developers
  - Also known as non-functional requirements
  - Performance, availability, modifiability, testability,…
    - Also known as *-ilities*
  - Can be specified with scenarios
    - Stimulus-response technique
      - *"If an internal failure occurs during normal operation, the system resumes operation in less than 30 seconds, and no data is lost"*

</En>
<Es>

- Características medibles de interés para usuarios o desarrolladores
  - También conocidos como requisitos no funcionales
  - Rendimiento, disponibilidad, modificabilidad, testabilidad,…
    - También conocidos como *-idades* (*-ilities* en inglés)
  - Pueden especificarse mediante escenarios
    - Técnica estímulo-respuesta
      - *"Si ocurre un fallo interno durante la operación normal, el sistema reanuda su funcionamiento en menos de 30 segundos y no se pierden datos"*

</Es>

<div class="mt-6 ml-6">

- <T en="ISO 25010: list of some non-functional requirements" es="ISO 25010: lista de algunos requisitos no funcionales" />
- <T en="List" es="Lista" />: <https://en.wikipedia.org/wiki/List_of_system_quality_attributes>

</div>

---

# <T en="Quality attributes" es="Atributos de calidad" />

<En>

- Quality attributes determine most architectural design decisions
  - If the only concern is functionality, a monolithic system would suffice
  - However, it is quite common to see:
    - Redundancy structures to increase **reliability**
    - Concurrency to increase **performance**
    - Layers for **modifiability**
    - …
- Quality attributes must be prioritized
  - By the client to consider system's success
  - By the architect to consider technical risk

</En>
<Es>

- Los atributos de calidad determinan la mayoría de las decisiones de diseño en arquitectura
  - Si la única preocupación fuese la funcionalidad, un sistema monolítico sería suficiente
  - Sin embargo, es habitual ver:
    - Estructuras redundantes para aumentar la **fiabilidad**
    - Estructuras concurrentes para aumentar el **rendimiento**
    - Capas para la **modificabilidad**
    - …
- Los atributos de calidad deben priorizarse
  - Por el cliente de acuerdo al éxito esperado del sistema
  - Por el arquitecto de acuerdo al riesgo técnico

</Es>

---

# <T en="Constraints" es="Restricciones" />

<En>

- Pre-specified design decisions
  - Very little software has total freedom
  - May be technical or organizational
  - May originate from the customer but also from the development organization
  - Usually limit the alternatives that can be considered for particular design decisions
  - Examples:
    - Frameworks, programming languages, DBMS,…
  - They can act as "friends"
    - Identifying them can avoid pointless disagreements

</En>
<Es>

- Decisiones de diseño que vienen impuestas
  - Muy poco software tiene libertad total
  - Pueden ser técnicas u organizativas
  - Pueden surgir del cliente o también de la organización de desarrollo
  - Limitan las alternativas a considerar para decisiones de diseño particulares
  - Ejemplos:
    - Marcos de aplicaciones (*frameworks*), lenguajes de programación, SGBD,…
  - Normalmente son "amigos" del arquitecto
    - Identificarlas puede evitar discusiones inútiles

</Es>

---

# <T en="Concerns" es="Preocupaciones" />

<En>

- Design decisions that should be made
  - Even if they are not stated explicitly
- Examples:
  - Input validation
  - Exception management and logging
  - Data migration and backup
  - Code styles…
  - …

</En>
<Es>

- Decisiones de diseño que deben tomarse
  - Aunque no estén enunciadas explícitamente en los objetivos o requisitos
- Ejemplos:
  - Validar campos de entrada
  - Gestión de excepciones y *logging*
  - Migración de datos y *backup*
  - Organización y estilo del código fuente…
  - …

</Es>

---
level: 2
toc: { en: "Design approaches", es: "Enfoques de diseño" }
---

# <T en="Creativity vs Method" es="Creatividad vs método" />

<div class="cvm">
  <div class="box">
    <b><T en="Creativity" es="Creatividad" /></b>
    <En>Fun<br>Risk<br>Can offer new solutions<br>Can be unnecessary</En>
    <Es>Divertido<br>Arriesgado<br>Puede ofrecer soluciones nuevas<br>Puede ser innecesario</Es>
  </div>
  <div />
  <div class="box">
    <b><T en="Method" es="Método" /></b>
    <En>Efficient in familiar domains<br>Predictable result<br>Not always the best solution<br>Proven quality techniques</En>
    <Es>Eficiente en terrenos familiares<br>Resultado predecible<br>No siempre es lo mejor<br>Técnicas de calidad contrastada</Es>
  </div>
  <div class="axis" />
  <img src="/images/creative-building.jpg" class="photo">
  <div class="text-center text-xs">
    <img src="/images/architect.png" class="h-20 mx-auto">
    <T en="Architect" es="Arquitecto" />
  </div>
  <img src="/images/traditional-houses.jpg" class="photo">
</div>

<style>
.cvm {
  display: grid;
  grid-template-columns: 1fr 8rem 1fr;
  gap: 0.6rem 1rem;
  align-items: center;
  font-family: Georgia, serif;
  margin-top: 1rem;
}
.cvm .box {
  font-size: 0.8rem; line-height: 1.35; padding: 0.4rem 0.7rem;
  border: 1px solid #555; box-shadow: 3px 3px 6px rgba(0,0,0,.3);
  background: linear-gradient(180deg, #fff 0%, #ddd 100%);
}
.cvm .box b { display: block; text-align: center; font-weight: 400; }
.cvm .axis {
  grid-column: 1 / 4; height: 0.5rem; background: #3f3c8f; position: relative; margin: 0 2rem;
}
.cvm .axis::before, .cvm .axis::after {
  content: ''; position: absolute; top: -0.5rem; border: 0.75rem solid transparent;
}
.cvm .axis::before { left: -1.4rem; border-right-color: #3f3c8f; }
.cvm .axis::after { right: -1.4rem; border-left-color: #3f3c8f; }
.cvm .photo { height: 9rem; width: 100%; object-fit: cover; }
</style>

---

# <T en="Types of systems" es="Tipos de sistemas" />

<div class="grid grid-cols-[3fr_1fr] gap-x-6 gap-y-3 items-center">
<div>

<En>

- Greenfield systems in novel domains
  - E.g. Google, WhatsApp,…
  - Less well-known domains, more innovative

</En>
<Es>

- Sistemas *greenfield* en dominios nuevos
  - Ejemplo: Google, WhatsApp,…
  - Dominios innovadores poco conocidos

</Es>

</div>
<img src="/images/house-novel.jpg" class="h-28">
<div>

<En>

- Greenfield systems in mature domains
  - E.g. *"traditional"* enterprise applications, standard mobile apps
  - Well known domain, less innovative

</En>
<Es>

- Sistemas *greenfield* en dominios maduros
  - Ejemplo: aplicaciones empresariales tradicionales, aplicaciones móviles,…
  - Dominios conocidos, menos innovadores

</Es>

</div>
<img src="/images/house-mature.jpg" class="h-28">
<div>

<En>

- Brownfield domains
  - Changes to existing system

</En>
<Es>

- Dominios *brownfield*
  - Cambios a sistemas existentes

<p class="text-xs mt-2"><i>Greenfield</i>: terreno no urbanizado · <i>Brownfield</i>: antigua zona industrial</p>

</Es>

</div>
<img src="/images/house-brownfield.jpg" class="h-28">
</div>

---
layout: section
---

# <T en="The software architect" es="El arquitecto del software" />

---

# <T en="Software architect" es="Arquitecto del software" />

<En>

- Discipline evolves
- Architect must be aware of
  - New development techniques
  - Styles and patterns
  - Best tool = experience (*no silver bullet*)
    - Self experience
    - Experience from community

</En>
<Es>

- La disciplina evoluciona
- El arquitecto debe conocer:
  - Avances en técnicas de construcción
  - Estilos y patrones
  - Mejor herramienta = experiencia (*no silver bullet*)
    - Experiencia propia
    - Experiencia de la comunidad

</Es>

<div class="flex justify-around items-end mt-4">
  <img src="/images/ruins.png" class="h-24">
  <div class="text-center text-xs"><img src="/images/architect.png" class="h-20 mx-auto"><T en="Architect" es="Arquitecto" /></div>
  <img src="/images/city.png" class="h-28">
</div>

---

# <T en="Role of software architect" es="Papel del arquitecto de software" />

<!-- Diagram written once: only its labels change with the language -->
<div class="role">
  <div class="actor" style="grid-area: stake">
    <div class="flex justify-center -space-x-4">
      <img src="/images/person-1.png"><img src="/images/person-2.png"><img src="/images/person-3.png"><img src="/images/person-4.png">
    </div>
    <T en="Stakeholders" es="Stakeholders" />
  </div>
  <div class="arrow-r" style="grid-area: a1" />
  <div class="doc" style="grid-area: inputs">
    <T en="Objectives" es="Objetivos" /><br>
    <T en="Functional requirements" es="Requisitos funcionales" /><br>
    <T en="Quality attributes" es="Atributos de calidad" /><br>
    <T en="Constraints" es="Restricciones" /><br>
    <T en="Concerns" es="Preocupaciones" />
  </div>
  <div class="arrow-r" style="grid-area: a2" />
  <div class="actor" style="grid-area: arch">
    <img src="/images/architect.png" class="h-20 mx-auto">
    <T en="Software Architect" es="Arquitecto de software" />
  </div>
  <div class="arrow-r" style="grid-area: a3" />
  <div class="doc" style="grid-area: out"><T en="Architecture" es="Arquitectura" /></div>

  <div class="actor" style="grid-area: comm">
    <img src="/images/person-graduate.png" class="h-16 mx-auto">
    <span class="box"><T en="Community Experience" es="Experiencia de la comunidad" /></span>
  </div>
  <div class="arrow-r" style="grid-area: a4" />
  <div class="doc" style="grid-area: know">
    <T en="Principles" es="Principios" /><br>
    <T en="Patterns" es="Patrones" /><br>
    <T en="Styles" es="Estilos" /><br>
    <T en="Anti-patterns" es="Anti-patrones" /><br>
    <T en="Tactics" es="Tácticas" />
  </div>
  <div class="arrow-r diag" style="grid-area: a5" />
  <div class="actor" style="grid-area: tech">
    <div class="arrow-u" />
    <span class="box"><T en="Technology" es="Tecnología" /></span>
  </div>
</div>

<style>
.role {
  display: grid;
  grid-template-columns: 9rem 2rem 12rem 2rem 9rem 2rem 8rem;
  grid-template-areas:
    "stake a1 inputs a2 arch a3 out"
    "comm  a4 know   a5 tech .  .";
  gap: 1.2rem 0.4rem;
  align-items: center;
  justify-content: center;
  font-family: Georgia, serif;
  font-size: 0.75rem;
  margin-top: 0.5rem;
}
.role .actor { text-align: center; }
.role .actor img { height: 4rem; }
.role .doc {
  background: #e8e8e8; border: 1px solid #888; padding: 0.5rem 0.7rem;
  box-shadow: 4px 4px 0 #c8c8c8, 8px 8px 0 #b0b0b0; line-height: 1.4;
}
.role .box { display: inline-block; margin-top: 0.3rem; padding: 0.2rem 0.5rem; background: #dfe6ee; border: 1px solid #6a7f99; }
.role .arrow-r {
  height: 0.9rem; background: #4f81bd;
  clip-path: polygon(0 30%, 60% 30%, 60% 0, 100% 50%, 60% 100%, 60% 70%, 0 70%);
}
.role .arrow-r.diag { transform: rotate(-35deg) translateY(-1.2rem); }
.role .arrow-u {
  width: 1rem; height: 1.6rem; margin: 0 auto 0.2rem; background: #4f81bd;
  clip-path: polygon(30% 100%, 30% 40%, 0 40%, 50% 0, 100% 40%, 70% 40%, 70% 100%);
}
</style>

---
layout: section
hideInToc: true
---

# <T en="End of presentation" es="Fin" />
