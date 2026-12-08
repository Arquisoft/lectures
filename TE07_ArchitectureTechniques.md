---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 07 · Architecture techniques / Técnicas arquitectura del software
info: Software Architecture – Architecture techniques (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 7
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Architecture techniques" es="Técnicas arquitectura del software" />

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

<div class="absolute bottom-10 left-16 right-16 flex items-end justify-between">
  <img src="/images/ruins-architecturetechniques.png" class="h-24" />
  <div class="text-center text-xs"><img src="/images/architect-architecturetechniques.png" class="h-20 mx-auto" /><T en="Architect" es="Arquitecto" /></div>
  <img src="/images/city-architecturetechniques.png" class="h-32" />
</div>

---

# <T en="Role of software architect" es="Papel del arquitecto de software" />

<div class="role">
  <div class="stk">
    <div class="people"><img src="/images/stakeholder1.png" /><img src="/images/stakeholder2.png" /><img src="/images/stakeholder3.png" /><img src="/images/stakeholder4.png" /></div>
    Stakeholders
  </div>
  <div class="arr a1">➡</div>
  <div class="doc d1">
    <T en="Objectives" es="Objetivos" /><br>
    <T en="Functional requirements" es="Requisitos funcionales" /><br>
    <T en="Quality attributes" es="Atributos de calidad" /><br>
    <T en="Constraints" es="Restricciones" /><br>
    <T en="Concerns" es="Preocupaciones" />
  </div>
  <div class="comm">
    <img src="/images/community.png" />
    <div class="box"><T en="Community Experience" es="Experiencia de la comunidad" /></div>
  </div>
  <div class="arr a2">➡</div>
  <div class="doc d2">
    <T en="Tactics" es="Tácticas" /><br><T en="Styles" es="Estilos" /><br><T en="Patterns" es="Patrones" /><br><T en="Anti-patterns" es="Anti-patrones" /><br>. . .
  </div>
  <div class="arch">
    <img src="/images/architect-architecturetechniques.png" />
    <T en="Software Architect" es="Arquitecto de Software" />
  </div>
  <div class="arr a3">➘</div>
  <div class="arr a4">➚</div>
  <div class="arr a5">➡</div>
  <div class="arr a6">⬆</div>
  <div class="tech box"><T en="Technology" es="Tecnología" /></div>
  <div class="doc result"><T en="Architecture" es="Arquitectura" /></div>
</div>

<style>
.role { position: relative; height: 22rem; font-size: 0.65rem; zoom: 1.3; margin-left: -6rem; }
.role img { display: inline-block; }
.role .stk { position: absolute; left: 8rem; top: 0.5rem; text-align: center; }
.role .people img { height: 2.6rem; margin-right: -0.9rem; }
.role .comm { position: absolute; left: 7.5rem; top: 9rem; text-align: center; }
.role .comm img { height: 2.6rem; margin-left: -4rem; }
.role .box { border: 1px solid #555; background: linear-gradient(#e8e8e8, #bbb); padding: 0.25rem 0.5rem; border-radius: 0.2rem; text-align: center; }
.role .doc { position: absolute; background: #d0d0d0; padding: 0.4rem 0.5rem; box-shadow: 4px 4px 0 #bbb, 8px 8px 0 #aaa; }
.role .d1 { left: 17rem; top: 0.3rem; width: 7rem; }
.role .d2 { left: 17rem; top: 9.5rem; width: 6rem; }
.role .arch { position: absolute; left: 27rem; top: 4.5rem; text-align: center; width: 6rem; }
.role .arch img { height: 3.2rem; display: block; margin: 0 auto; }
.role .tech { position: absolute; left: 26.5rem; top: 12rem; }
.role .result { left: 35rem; top: 4.8rem; width: 6rem; text-align: center; padding: 1rem 0.5rem; }
.role .arr { position: absolute; color: #4a90d9; font-size: 1.4rem; }
.role .a1 { left: 15rem; top: 1.2rem; }
.role .a2 { left: 15rem; top: 10.2rem; }
.role .a3 { left: 25.2rem; top: 3rem; }
.role .a4 { left: 25.2rem; top: 8.5rem; }
.role .a5 { left: 33rem; top: 5.2rem; }
.role .a6 { left: 29.2rem; top: 10rem; }
</style>

---
layout: section
---

# <T en="Tactics" es="Tácticas" />

---

# <T en="Tactics" es="Tácticas" />

<En>

- Design techniques to achieve a response to some quality attributes
- Tactics focus on a single Quality Attribute response
  - They may compromise other quality attributes
- Tactics are intended to control responses to stimuli

</En>
<Es>

- Técnicas de diseño para alcanzar una respuesta a algunos atributos de calidad
- Las tácticas se enfocan en la respuesta a un atributo de calidad
  - Pueden chocar con otros atributos de calidad
- Las tácticas intentan controlar respuestas a estímulos

</Es>

<div class="tac-flow">
  <div class="lbl"><T en="Stimulus" es="Estímulo" /></div>
  <div class="arrow" />
  <div class="box"><T en="Tactics to control response" es="Táctica para controlar respuesta" /></div>
  <div class="arrow" />
  <div class="lbl"><T en="Response" es="Respuesta" /></div>
</div>

<style>
.tac-flow { display: flex; align-items: center; justify-content: center; margin-top: 2rem; font-family: Georgia, serif; font-size: 0.8rem; }
.tac-flow .box { border: 1.5px solid #333; border-radius: 0.8rem; padding: 0.4rem 1rem; width: 8rem; text-align: center; }
.tac-flow .arrow { width: 7rem; height: 0.9rem; background: #4f4c9f; clip-path: polygon(0 35%, 88% 35%, 88% 0, 100% 50%, 88% 100%, 88% 65%, 0 65%); }
.tac-flow .lbl { margin: 0 0.4rem; }
</style>

---

# <T en="Tactics depend on QA" es="Tácticas dependen del atributo de calidad" />

<div class="tac-qa">
  <template v-for="([qa, stim, resp], i) in [
    [['Availability','Disponibilidad'], ['Fault','Fallo'], ['Fault masked or repair made','Fallo enmascarado o reparación realizada']],
    [['Modifiability','Modificabilidad'], ['Changes arrive','Llegan cambios'], ['Changes made, tested and deployed within time and budget','Cambios realizados, testeados y desplegados en tiempo y presupuesto']],
    [['Performance','Rendimiento'], ['Events arrive','Llegan eventos'], ['Response generated within time constraints','Respuesta generada dentro de las restricciones temporales']],
    [['Security','Seguridad'], ['Attack','Ataque'], ['System detects, resists, or recovers from attack','El sistema detecta, resiste o se recupera del ataque']],
    [['Testability','Testabilidad'], ['Completion of an increment','Se finaliza un incremento'], ['Faults detected','Fallos detectados']],
    [['Usability','Usabilidad'], ['User request','Petición del usuario'], ['User given appropriate feedback and assistance','El usuario recibe feedback y asistencia apropiados']],
  ]" :key="i">
    <div class="stim"><div class="arrow" /><T :en="stim[0]" :es="stim[1]" /></div>
    <div class="box"><T :en="qa[0]" :es="qa[1]" /></div>
    <div class="resp"><div class="arrow" /><T :en="resp[0]" :es="resp[1]" /></div>
  </template>
</div>

<style>
.tac-qa { zoom: 1.3; margin-top: -0.5rem; display: grid; grid-template-columns: 8rem 7rem 11rem; gap: 0.35rem 0; margin-left: 5rem; font-family: Georgia, serif; font-size: 0.65rem; align-items: start; }
.tac-qa .box { border: 1.5px solid #333; border-radius: 0.3rem; text-align: center; padding: 0.2rem; margin-top: 0.2rem; }
.tac-qa .stim, .tac-qa .resp { text-align: center; line-height: 1.15; }
.tac-qa .arrow { height: 0.7rem; background: #4f4c9f; clip-path: polygon(0 35%, 88% 35%, 88% 0, 100% 50%, 88% 100%, 88% 65%, 0 65%); margin: 0.25rem 0 0.1rem; }
.tac-qa .stim .arrow { width: 70%; margin-left: 30%; }
.tac-qa .resp .arrow { width: 70%; }
</style>

---

# <T en="Where can we find tactics?" es="¿Dónde podemos encontrar tácticas?" />

<En>

- Architect's own experience
- Documented experience from community
  - Books, conferences, blogs,...
- Tactics evolve with time and trends
  - Book "Software architecture in practice" has a list of tactics for quality attributes

</En>
<Es>

- Propia experiencia del arquitecto
- Experiencia documentada de la comunidad
  - Libros, conferencias, blogs,...
- Las tácticas evolucionan con tiempo y tendencias
  - El libro "Software architecture in practice" contiene una lista de varias tácticas

</Es>

<div class="absolute left-24 bottom-10 flex items-end gap-2">
  <img src="/images/sa-in-practice.jpg" class="h-32" />
  <div class="text-xs font-mono">
    <a href="http://www.ece.ubc.ca/~matei/EECE417/BASS/ch05lev1sec1.html">http://www.ece.ubc.ca/~matei/EECE417/BASS/ch05lev1sec1.html</a><br>
    <a href="https://www.cs.unb.ca/~wdu/cs6075w10/sa2.htm">https://www.cs.unb.ca/~wdu/cs6075w10/sa2.htm</a>
  </div>
</div>

---
layout: section
---

# <T en="Styles and patterns" es="Estilos y patrones" />

---

# <T en="Architectural Styles" es="Estilos arquitectónicos" />

<En>

- Define the general shape of a system
  - They contain:
    - Elements: Components that carry out functionality
    - Constraints: define how to integrate elements
    - List of attributes:
      - Consequences of the style: Assessment of pros/cons

</En>
<Es>

- Definen la forma general del sistema
  - Contienen:
    - Elementos: componentes que contienen funcionalidad
    - Relaciones: relaciones entre los elementos
    - Restricciones: limitan la integración entre elementos
    - Lista de atributos: consecuencias
      - Valoración de ventajas/desventajas del estilo

</Es>

<img src="/images/notre-dame.png" class="absolute right-16 bottom-10 h-40" />

---

# <T en="Are there pure styles?" es="¿Existen estilos puros?" />

<En>

- Pure styles = idealization
- In practice, pure styles rarely appear
- Usually, systems deviate from pure styles...
- ...or combine several architectural styles
- It is important to understand pure styles in order to:
  - Understand pros and cons of a style
  - Assess the consequences of a deviation from the style

</En>
<Es>

- Estilos puros = idealización
- En la práctica, estilos puros se dan pocas veces
- Normalmente, los sistemas se desvían de estilos puros...
- ...o combinan varios estilos arquitectónicos
- Es importante comprender los estilos puros para:
  - Comprender ventajas/desventajas de estilos
  - Valorar las consecuencias de desviarse del estilo

</Es>

<img src="/images/skyscrapers.png" class="absolute right-8 bottom-2 h-24" />

---

# <T en="Architectural pattern" es="Patrón arquitectónico" />

<div class="pr-52">

<En>

- Reusable and general solution to some recurring problem that appears in a given context
  - Important parameter: **problem**
- 3 types:
  - Structural: Build time
    - Example: Layers
  - Runtime (behaviour)
    - Example: Pipes & filters
  - Deployment
    - Example: Load balancer

</En>
<Es>

- Solución general y reutilizable a algún problema recurrente que aparece en un contexto
  - Parámetro importante: **problema**
- 3 tipos:
  - Estructurales: tiempo de construcción
    - Ejemplo: Capas (Layers)
  - Comportamiento: tiempo de ejecución
    - Ejemplo: Pipes & filters
  - Tiempo de despliegue
    - Ejemplo: balanceo de carga

</Es>

</div>

<img src="/images/stairs.png" class="absolute right-24 top-24 h-32" />
<img src="/images/balcony.png" class="absolute right-20 bottom-10 h-28" />

---

# <T en="Pattern vs Style" es="Patrón vs Estilo" />

<En>

- Pattern = solution to a problem
  - Style = generic
    - Does not have to be associated with a problem
- Style defines general architecture of an application
  - Usually, an application has one style
    - ...but it can have several patterns
  - Patterns can appear at different scales
    - High level (architectural patterns)
    - Design (design patterns)
    - Implementation (idioms)
    - . . .

</En>
<Es>

- Patrón = solución a un problema
  - Estilo = genérico
    - No tiene que estar asociado a un problema
- Estilo define la arquitectura general de una aplicación
  - Normalmente, una aplicación tiene un estilo
    - ...pero puede tener varios patrones
  - Los patrones aparecen en escalas diferentes
    - Alto nivel (patrones arquitectónicos)
    - Diseño (patrones de diseño)
    - Implementación (idiomas)
    - . . .

</Es>

---

# <T en="Pattern vs Style" es="Patrón vs Estilo" />

<En>

- Styles, in general, are independent of each other
- A pattern can be related with other patterns
  - A pattern composed of several patterns
  - Interactions between patterns

</En>
<Es>

- Los estilos, en general, son independientes entre sí
- Un patrón puede relacionarse con otros patrones
  - Un patrón puede estar compuesto de varios patrones
  - Pueden crearse interacciones entre patrones

</Es>

---

# <T en="Pattern languages and catalogs" es="Lenguajes y catálogos de patrones" />

<En>

- Pattern catalog
  - A set of patterns about a subject
    - It does not have to be exhaustive
- Pattern language
  - A full pattern catalog about some subject
    - Goal: document all the possibilities
    - They usually include relationships between patterns
      - Graphical map

</En>
<Es>

- Catálogo de patrones
  - Un conjunto de patrones sobre un asunto
    - No tiene por qué ser exhaustivo
- Lenguaje de patrones
  - Un catálogo de patrones completo sobre un tema
    - Objetivo: documentar todas las posibilidades
    - Normalmente incluyen relaciones entre patrones
      - Mapa gráfico

</Es>

---

<div class="flex items-end gap-4 h-full -mt-4">
  <img src="/images/pattern-language.png" class="h-[30rem]" />
  <div class="text-xs pb-10">
    <T en="Example of pattern language" es="Ejemplo de lenguaje de patrones" /><br>
    <T en="Source:" es="Fuente:" /> "SOA with REST" book
  </div>
</div>

---
layout: section
---

# <T en="Build or reuse" es="Construir o reutilizar" />

---

# <T en="Build vs reuse" es="Construir vs reutilizar" />

<En>

- In some domains, reusing existing architectures may be more efficient
  - Reference architectures
  - Externally developed components

</En>
<Es>

- En algunos dominios, reutilizar arquitecturas existentes puede ser más eficiente
  - Arquitecturas de referencia
  - Componentes desarrollados externamente

</Es>

<div class="tri">
  <svg viewBox="0 0 300 220">
    <defs>
      <linearGradient id="trig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" /><stop offset="1" stop-color="#e2b6e2" /></linearGradient>
      <marker id="tria" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#4f4c9f" /></marker>
    </defs>
    <polygon points="150,20 40,200 260,200" fill="url(#trig)" stroke="#555" stroke-width="1.5" />
    <line x1="150" y1="95" x2="150" y2="30" stroke="#4f4c9f" stroke-width="2" marker-end="url(#tria)" />
    <line x1="150" y1="130" x2="55" y2="190" stroke="#4f4c9f" stroke-width="2" marker-end="url(#tria)" />
    <line x1="150" y1="130" x2="245" y2="190" stroke="#4f4c9f" stroke-width="2" marker-end="url(#tria)" />
  </svg>
  <div class="q"><T en="Quality/scope" es="Calidad/ámbito" /></div>
  <div class="c"><T en="Effort/ Cost" es="Esfuerzo/ Coste" /></div>
  <div class="t"><T en="Time" es="Tiempo" /></div>
  <div class="p"><T en="Product" es="Producto" /></div>
</div>

<style>
.tri { position: absolute; right: 8rem; bottom: 2rem; width: 300px; font-family: Georgia, serif; font-size: 0.75rem; }
.tri div { position: absolute; }
.tri .q { left: 110px; top: -4px; }
.tri .c { left: -40px; bottom: 0; width: 3.5rem; }
.tri .t { right: -30px; bottom: 6px; }
.tri .p { left: 124px; top: 78px; }
</style>

---

# <T en="Reference architectures" es="Arquitecturas de referencia" />

<div class="grid grid-cols-[1.4fr_1fr] gap-4">
<div>

<En>

- Blueprints that provide the overall structure for particular types of applications
  - They contain several patterns
  - Can be the de-facto standard in some domains

</En>
<Es>

- Planos que proporcionan una estructura general para ciertos tipos de aplicaciones
  - Pueden contener varios patrones
  - Pueden ser un estándar de-facto en algunos dominios

</Es>

</div>
<div class="-mt-14">
  <img src="/images/reference-architecture.png" class="h-[23rem]" />
  <div class="text-[0.6rem]"><T en="Source:" es="Fuente:" /> Microsoft Application Architecture Guide, 2nd Ed.</div>
</div>
</div>

---

# <T en="Domain Specific Software architecture" es="Arquitecturas de software de dominios específicos" />

<En>

- Combination of:
  - Reference architecture for an application domain
  - A library of components for that architecture
  - A method of choosing and configuring components to work within an instance of the reference architecture
- Specialized for a specific domain
- Examples:
  - ADAGE, MetaH

</En>
<Es>

- Combinación de:
  - Arquitectura de referencia para un dominio
  - Librería de componentes para dicha arquitectura
  - Método para elegir y configurar componentes para trabajar dentro de una instancia de dicha arquitectura de referencia
- Especializados para un dominio concreto
- Ejemplos:
  - ADAGE, MetaH

</Es>

<img src="/images/dssa.png" class="absolute right-12 bottom-10 h-32" />

---

# <T en="Externally developed components" es="Componentes desarrollados externamente" />

<div class="text-sm">

<En>

- Technology stacks or families
  - MEAN <span class="text-[0.6rem]">(Mongo, Express, Angular, Node)</span>, LAMP <span class="text-[0.6rem]">(Linux, Apache, MySQL, PHP)</span>,...
- Products
  - COTS: Commercial Off The Shelf
  - FOSS: Free Open Source Software
    - Be careful with licenses
- Application frameworks
  - Partial implementation of a specific area of an application
  - Very popular for UIs
- Platforms
  - Complete infrastructure to build & run applications
    - Example: JEE, Google Cloud

</En>
<Es>

- Pilas tecnológicas o familias
  - MEAN <span class="text-[0.6rem]">(Mongo, Express, Angular, Node)</span>, LAMP <span class="text-[0.6rem]">(Linux, Apache, MySQL, PHP)</span>,...
- Productos
  - COTS: Commercial Off The Shelf
  - FOSS: Free Open Source Software
    - ¡Cuidado con las licencias!
- Marcos de aplicación
  - Componentes de software reutilizables
- Plataformas
  - Proporcionan infraestructura completa para construir y ejecutar aplicaciones
    - Ejemplo: JEE, Google Cloud

</Es>

</div>

---
layout: section
hideInToc: true
---

# <T en="End" es="Fin" />
