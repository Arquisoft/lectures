---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 03 · Documentation / Documentación
info: Software Architecture – Communicating software architecture (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 3
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Communicating Software Architecture" es="Comunicando la Arquitectura del Software" />

---

# <T en="Contents" es="Contenidos" />

<En>

- Communicating software architecture
  - Goal of documentation
  - Documentation stakeholders
  - Views
  - Documentation and agile projects
  - Guidelines
- Documentation approaches
  - Kruchten 4+1 views
  - Views and beyond
  - C4 model
  - Arc42

</En>
<Es>

- Comunicando la arquitectura del software
  - Objetivo de la documentación
  - Personas interesadas
  - Vistas
  - Documentación y proyectos ágiles
  - Directrices
- Enfoques de documentación
  - Vistas 4+1 de Kruchten
  - Vistas y más
  - Modelo C4
  - Arc42

</Es>

---
layout: section
---

# <T en="Communicating software architecture" es="Comunicando la arquitectura del software" />

---

# <T en="Architecture is more than code" es="Arquitectura es más que código" />

<En>

- The code doesn't tell the whole story
- Questions the code doesn't answer
  - How the software fits into existing system landscape?
  - Why were the technologies chosen?
  - What's the overall structure of the system?
  - Where are the components deployed at runtime?
  - How do the components communicate?
  - How and where to add new functionality?
  - What common patterns and principles are used?
  - How the interfaces with other systems work?
  - How security/scalability/… has been achieved?
  - . . .

</En>
<Es>

- El código no cuenta la historia completa
- Preguntas que el código no responde
  - ¿Cómo encaja el software en el entorno existente?
  - ¿Por qué se han elegido ciertas tecnologías?
  - ¿Cuál es la estructura general del sistema?
  - ¿Dónde están desplegados los componentes que se ejecutan?
  - ¿Cómo se comunican los componentes?
  - ¿Cómo y dónde se puede añadir nueva funcionalidad?
  - ¿Qué patrones comunes o principios se utilizan?
  - ¿Cómo funcionan las interfaces con otros sistemas?
  - ¿Cómo se alcanza la seguridad/escalabilidad/…?
  - . . .

</Es>

---

# <T en="Goal of documentation" es="Objetivo de la documentación" />

<En>

- Main goal: communicate the structure
  - Understand the *big picture*
- Create a **shared vision**: team and stakeholders
  - Common vocabulary
- **Describe** what the software is and how is being built
  - Focus for **technical** conversations about new features
  - Provide a **map** to navigate the source code
- **Justify** design decisions
- **Help** new developers that join the team

</En>
<Es>

- Objetivo principal: comunicar la estructura
  - Comprender la visión general del sistema
- Crear una **visión compartida**: equipo y otras personas interesadas
  - Vocabulario común
- **Describir** qué software se está construyendo y cómo
  - Facilitar conversaciones **técnicas** sobre nuevas características
  - Proporcionar un **mapa** para navegar el código fuente
- **Justificar** decisiones de diseño
- **Ayudar** a desarrolladores nuevos que se unen al equipo

</Es>

---

# <T en="Documentation requirements" es="Requisitos de documentación" />

<En>

- Understandable by different stakeholders
  - Technical and non-technical stakeholders
- Reflect the reality
  - Be careful of the model-code gap
- Move fast and adapt to changes
  - Adapt to agile projects
  - Evolutionary architecture

</En>
<Es>

- Comprensible por las diferentes personas interesadas
  - Stakeholders técnicos y no técnicos
- Reflejar la realidad
  - Cuidado con la separación modelo-código (*model-code gap*)
- Adaptarse rápido a los cambios
  - Adaptarse a proyectos ágiles
  - Arquitectura evolutiva

</Es>

---

# <T en="Rules for good documentation" es="Reglas para una buena documentación" />

<En>

- Write documentation from reader's point of view
  - Find who will be the readers and their expectations
- Avoid unnecessary repetition (DRY principle)
- Avoid ambiguity
  - Explain the notation (or use a standard one)
  - For diagrams, use legends
- Use a standard organization or template
  - Add TBD/To do when necessary
  - Organize for ease of reference/links
- Record rationale
- Keep documentation current

</En>
<Es>

- Escribir desde el punto de vista del lector
  - Encontrar quiénes serán los lectores y sus expectativas
- Evitar repeticiones innecesarias (principio DRY)
- Evitar ambigüedad
  - Explicar la notación (o utilizar notaciones estándar)
  - Utilizar leyendas o claves para diagramas
- Utilizar una organización estándar o plantilla
  - Añadir Pendiente (TBD/To do) cuando sea necesario
  - Organizar para referencias/enlaces rápidos
- Registrar las justificaciones de las decisiones
- Mantener la documentación actualizada

</Es>

---

# <T en="Problem vs Solution space" es="Espacio de problema vs solución" />

<En>

- Software architecture = path from problem to solution
  - Understand the problem
  - Design a solution
    - Rationale for the solutions proposed
    - Record different design alternatives

</En>
<Es>

- Arquitectura software = camino del problema a la solución
  - Comprender el problema
  - Diseñar una solución
    - Justificar las soluciones propuestas
    - Registrar diferentes alternativas de diseño

</Es>

<div class="space-diagram">
  <div class="space">
    <div class="title"><T en="Problem Space" es="Espacio de Problema" /></div>
    Stakeholders<br>
    <T en="Context" es="Contexto" /><br>
    <T en="Quality goals" es="Objetivos de calidad" /><br>
    <T en="Constraints" es="Restricciones" /><br>
    <T en="Principles" es="Principios" /><br>…
  </div>
  <div class="arrow" />
  <div class="space">
    <div class="title"><T en="Solution Space" es="Espacio de Solución" /></div>
    <T en="Building blocks" es="Bloques de construcción" /><br>
    <T en="Interfaces" es="Interfaces" /><br>
    <T en="Components" es="Componentes" /><br>
    <T en="Patterns/styles" es="Patrones/estilos" /><br>
    <T en="Tactics" es="Tácticas" /><br>…
  </div>
</div>

<style>
.space-diagram {
  display: flex; align-items: center; justify-content: flex-end; gap: 1rem;
  margin-top: 1rem; font-family: Georgia, serif;
}
.space-diagram .space {
  width: 13rem; background: #5c5a9c; color: white; border-radius: 1rem;
  padding: 0.6rem 1rem; font-size: 0.75rem; line-height: 1.35;
}
.space-diagram .title { text-align: center; font-size: 0.95rem; margin-bottom: 0.3rem; }
.space-diagram .arrow {
  width: 3rem; height: 1.6rem; background: #5c5a9c;
  clip-path: polygon(0 25%, 55% 25%, 55% 0, 100% 50%, 55% 100%, 55% 75%, 0 75%);
}
</style>

---
level: 2
---

# <T en="Views & viewpoints" es="Vistas y puntos de vista" />

<En>

- Software architecture is a complex entity
  - It cannot be described in a single dimension
  - It requires several views for different stakeholders
- View = A representation of a system with regards to some concerns
  - Different views support different goals and uses
- Viewpoint = A collection of patterns, templates and conventions for constructing a view
  - Examples: structure, behaviour, deployment

<div class="sticky-note text-sm" style="right: 3rem; bottom: 3rem; transform: rotate(-5deg)">
A view is what you see<br>
A viewpoint is where you are looking from
</div>

</En>
<Es>

- Arquitectura del software = entidad compleja
  - No puede describirse con una única dimensión
  - Requiere varias vistas para diferentes stakeholders
- Vista = Representación de un sistema respecto a algunas preocupaciones
  - Diferentes vistas sirven para diferentes objetivos
- Punto de vista = Colección de patrones, plantillas y convenciones para construir una vista
  - Ejemplos: estructura, comportamiento, despliegue

<div class="sticky-note text-sm" style="right: 3rem; bottom: 3rem; transform: rotate(-5deg)">
Una vista es lo que ves<br>
Un punto de vista es desde dónde estás mirando
</div>

</Es>

---

# <T en="Documenting views" es="Documentando las vistas" />

<En>

- Introduction
  - Textual description of the view
- Diagram(s)
  - Add descriptive title including structures depicted
  - Create a legend to explain meaning of symbols
    - Don't forget to explain the lines/arrows
- List of elements and responsibilities
  - Give descriptive names
  - Define your terms (include a glossary)
- Rationale

</En>
<Es>

- Introducción
  - Descripción textual de la vista
- Diagrama(s)
  - Añadir título descriptivo incluyendo estructuras representadas
  - Crear una leyenda explicando el significado de los símbolos
    - No olvidarse de explicar líneas/flechas
- Lista de elementos y responsabilidades
  - Dar nombres descriptivos
  - Definir términos (incluir un glosario)
- Justificación de decisiones

</Es>

---

# <T en="Documenting views" es="Documentando las vistas" />

<En>

- Strive for consistency and simplicity
- Keep elements consistent
  - Colours, shapes, arrows,…
    - If you use a colour scheme, follow it consistently
  - Check names across views,…
    - Record possible inconsistencies
- Avoid too many details
  - Remember Miller's law
    - Average person can keep 7 (± 2) elements in memory

</En>
<Es>

- Tratar de conseguir consistencia y simplicidad
- Mantener los elementos consistentes
  - Colores, formas, flechas,…
    - Si se utiliza un esquema de color, seguirlo consistentemente
  - Chequear nombres entre vistas
    - Registrar posibles inconsistencias
- Evitar demasiados detalles
  - Recordar la ley de Miller
    - Una persona media puede memorizar 7 (± 2) elementos

</Es>

---
layout: section
---

# <T en="Diagrams and tools" es="Diagramas y herramientas" />

---

# <T en="Tools for diagrams" es="Herramientas para los diagramas" />

<div class="text-xl mt-6">

- <T en="Sketches" es="Bocetos" />
- <T en="Drawing tools for diagrams" es="Herramientas de dibujo" />
- <T en="Text-based diagramming tools" es="Herramientas de diagramas basadas en texto" />
- <T en="Modeling tools" es="Herramientas de modelado" />
- <T en="Reverse-engineering the model" es="Creación del modelo mediante ingeniería inversa" />
- <T en="Architecture description languages" es="Lenguajes de descripción de arquitecturas" />

</div>

---
level: 2
toc: { en: "Sketches and drawings", es: "Bocetos y dibujos" }
---

# <T en="Sketches" es="Bocetos" />

<En>

- Most people start with a sketch on paper or whiteboard
  - Great way to collaborate and exchange ideas
  - Usually intended for short lifespan
- But sooner or later, they must be recorded
  - Simple approach: Photos
  - And later conversion to diagrams or models

</En>
<Es>

- Es habitual comenzar con un boceto en papel o pizarra
  - Forma muy buena de colaborar e intercambiar ideas
  - Normalmente tiene una vida breve
- Pero antes o después, deben registrarse
  - Técnica sencilla: fotos
  - ...y posterior conversión a diagramas o modelos

</Es>

<div class="flex gap-6 justify-center mt-2">
  <img src="/images/sketch-1.jpg" class="h-36 shadow-lg">
  <img src="/images/sketch-2.jpg" class="h-36 shadow-lg">
</div>
<p class="text-xs text-center mt-1"><T en="Source" es="Fuente" />: <a href="https://c4model.com/">https://c4model.com/</a></p>

---

# <T en="Drawing tools for diagrams" es="Herramientas de dibujo de diagramas" />

<En>

- Desktop
  - Microsoft Visio, Omnigraffle, SimpleDiagrams, …
- Web-based:
  - draw.io, gliffy, LucidChart,…
- Drawing tools of general-purpose tools:
  - Word, **Powerpoint**, Keynote,…

</En>
<Es>

- Escritorio
  - Microsoft Visio, Omnigraffle, SimpleDiagrams, …
- Basadas en web:
  - draw.io, gliffy, LucidChart,…
- Herramientas de dibujo de propósito general:
  - Word, **Powerpoint**, Keynote,…

</Es>

<div class="w-2/3 ml-auto">

<DragDiagram :width="620" :height="70" :box-width="120" :nodes="[
  { id: 'u', en: 'User', es: 'Usuario', x: 65, y: 35, kind: 'human' },
  { id: 'f', en: 'Front end', es: 'Front end', x: 225, y: 35, kind: 'device' },
  { id: 'b', en: 'Back end', es: 'Back end', x: 395, y: 35, kind: 'server' },
  { id: 'd', en: 'Database', es: 'Base de datos', x: 555, y: 35, kind: 'data' },
]" :links="[
  { from: 'u', to: 'f' }, { from: 'f', to: 'b', both: true }, { from: 'b', to: 'd', both: true },
]" />

</div>

---

# <T en="Sketches → Diagrams" es="Bocetos → Diagramas" />

<T en="Example: X/Twitter architecture" es="Ejemplo: tras la adquisición de Twitter por Elon Musk" />

<div class="grid grid-cols-2 gap-4 mt-3 text-xs">
<div>
  <img src="/images/twitter-whiteboard.jpg" class="h-56 mx-auto">
  <T en="Original post by Elon Musk" es="Post original de Elon Musk" />:<br>
  <a href="https://x.com/elonmusk/status/1593899029531803649">https://x.com/elonmusk/status/1593899029531803649</a>
</div>
<div>
  <img src="/images/twitter-bytebytego.jpg" class="h-56 mx-auto">
  <T en="ByteByteGo diagram" es="Diagrama de ByteByteGo" />:<br>
  <a href="https://x.com/alexxubyte/status/1594008281340530688">https://x.com/alexxubyte/status/1594008281340530688</a>
</div>
</div>

---
level: 2
toc: { en: "Diagrams as text and models", es: "Diagramas como texto y modelos" }
---

# <T en="Text-based diagramming tools" es="Herramientas de diagramas basadas en texto" />

<En>

- Usually based on UML
  - WebSequenceDiagrams, yUML, nomnoml
  - **PlantUML**: <http://plantuml.com/>

</En>
<Es>

- Normalmente basadas en UML
  - WebSequenceDiagrams, yUML, nomnoml
  - **PlantUML**: <http://plantuml.com/>

</Es>

<div class="grid grid-cols-2 gap-6 items-center">

```text
@startuml
Agent -> Agent : init
Agent -> Manager : sendEmail()
Agent <-- Manager : reply X
Agent -> Manager : blabla( X )
User -> Manager : check( X )
User <-- Manager : ok
@enduml
```

<img src="/images/plantuml-sequence.png" class="h-52 mx-auto">

</div>

<p class="text-xs mt-2">PlantUML Online: <a href="https://www.planttext.com/">https://www.planttext.com/</a> · <T en="These slides use Mermaid, a similar text-based tool" es="Estas transparencias usan Mermaid, una herramienta similar basada en texto" /></p>

---

# <T en="Modeling tools" es="Herramientas de modelado" />

<En>

- Allow to create a model of the software system
- Visual representations are generated from model
- Alternatives:
  - Sparx Enterprise Architect, **Visual Paradigm**, Archi, StarUML, ArgoUML, Modelio,…
- Usually support different notations
  - UML, SysML, BPMN, ArchiMate
- Useful for up-front design
- Good for refactoring & renaming components…

</En>
<Es>

- Permiten crear un modelo del sistema software
- Se generan representaciones visuales del modelo
- Numerosas alternativas:
  - Enterprise Architect, **Visual Paradigm**, Archi, StarUML, ArgoUML, Modelio,…
- Habitualmente permiten notaciones diferentes
  - UML, SysML, BPMN, ArchiMate
- Útiles para diseño inicial *up-front*
- Buenas para modificar y renombrar componentes…

</Es>

---

# <T en="Reverse-engineering the model" es="Modelo mediante ingeniería inversa" />

<En>

- Some of the previous modelling tools support this
- Static analysis tools:
  - Structure101, NDepend, Lattix, Sonargraph,…
- Create the model based on existing code
  - Useful to visualize existing codebases
- Problem:
  - Resulting diagrams tend to include too much detail
  - Difficult to see the architecture

</En>
<Es>

- Algunas de las herramientas de modelado anteriores permiten esta opción
- Otras herramientas de análisis estático:
  - Structure101, NDepend, Lattix, Sonargraph,…
- Crear el modelo a partir de código existente
  - Útil para visualizar bases de código existentes
- Problema:
  - Los diagramas resultantes tienden a tener demasiados detalles
  - Difícil recuperar/visualizar la arquitectura

</Es>

---

# <T en="Architecture Description Languages: ADLs" es="Lenguajes de descripción de arquitecturas: ADLs" />

<En>

- Formally define the architecture of a system
  - Create textual descriptions instead of diagrams
    - Formal specification
    - Describes the structure and behaviour
- Mostly in academic environments
  - Not very popular in industrial settings
- Some examples:

</En>
<Es>

- Definen formalmente la arquitectura de un sistema
  - Crear descripciones textuales en lugar de diagramas
    - Especificación formal
    - Describe la estructura y el comportamiento
- Principalmente en entornos académicos
  - No muy populares en entornos industriales
- Ejemplos:

</Es>

<div class="ml-12">

- xArch/xADL (<http://isr.uci.edu/projects/xarchuci/>)
- ACME (<http://www.cs.cmu.edu/~able/>)
- AADL (<http://www.aadl.info/>)

</div>

---
layout: section
---

# <T en="Documentation templates" es="Plantillas de documentación" />

---

# <T en="Software architecture templates" es="Plantillas de documentación de arquitectura" />

<div class="text-xl mt-6">

- <T en="Several possibilities" es="Varias posibilidades" />
  - <T en="Kruchten 4+1 views" es="Vistas 4+1 de Kruchten" />
  - <T en="Views & beyond" es="Vistas y más (Views & beyond)" />
  - <T en="C4 model" es="Modelo C4" />
  - <T en="Arc42 templates" es="Plantillas Arc42" /> ⬅
  - . . .

</div>

---
level: 2
---

# <T en="Kruchten 4+1 views" es="Vistas 4+1 de Kruchten" />

<En>

- Embraced as part of Rational Unified Process
- 5 concurrent views
  1. **Logical** view: functionality of the system
  2. **Development** view: modules, layers,...
  3. **Process** view: execution units, concurrency,…
  4. **Physical** view: infrastructure & deployment topology
  5. (+1) **Scenarios** view: selected use cases or scenarios

</En>
<Es>

- Adoptadas en el Rational Unified Process
- 5 vistas
  1. Vista **lógica**: funcionalidad del sistema
  2. Vista de **desarrollo**: módulos, capas,...
  3. Vista de **proceso**: unidades de ejecución, concurrencia,…
  4. Vista **física**: topología de infraestructura y despliegue
  5. (+1) Vista de **escenarios**: casos de uso o escenarios

</Es>

<div class="kruchten">
  <div class="who tl"><T en="End-user" es="Usuario final" /><br><T en="Functionality" es="Funcionalidad" /></div>
  <div class="view" style="grid-area: lv"><T en="Logical view" es="Vista lógica" /></div>
  <div class="view" style="grid-area: dv"><T en="Development view" es="Vista de desarrollo" /></div>
  <div class="who tr"><T en="Programmers" es="Programadores" /><br><T en="Software management" es="Gestión del software" /></div>
  <div class="scen"><T en="Scenarios" es="Escenarios" /></div>
  <div class="who bl"><T en="Integrators" es="Integradores" /><br><T en="Performance" es="Rendimiento" /><br><T en="Scalability" es="Escalabilidad" /></div>
  <div class="view" style="grid-area: pv"><T en="Process view" es="Vista de proceso" /></div>
  <div class="view" style="grid-area: phv"><T en="Deployment view" es="Vista de despliegue" /></div>
  <div class="who br"><T en="System engineers" es="Ingenieros del sistema" /><br><T en="Topology" es="Topología" /><br><T en="Communications" es="Comunicaciones" /></div>
</div>

<style>
.kruchten {
  position: absolute; right: 2rem; bottom: 2rem;
  display: grid; grid-template-columns: 7.5rem 8.5rem 8.5rem 8.5rem;
  grid-template-areas: "tl lv dv tr" "bl pv phv br";
  gap: 2.2rem 1.6rem; align-items: center;
  font-family: Georgia, serif; font-size: 0.8rem;
}
.kruchten .view {
  border: 1.5px solid #333; background: #f2f2f8; text-align: center; padding: 0.45rem;
  box-shadow: 2px 2px 3px rgba(0,0,0,.3);
}
.kruchten .who { line-height: 1.25; }
.kruchten .tl { grid-area: tl; text-align: right; }
.kruchten .tr { grid-area: tr; }
.kruchten .bl { grid-area: bl; text-align: right; }
.kruchten .br { grid-area: br; }
.kruchten .scen {
  position: absolute; left: calc(7.5rem + 1.6rem + 8.5rem + 0.8rem - 4rem); top: 50%;
  transform: translateY(-50%); width: 8rem; text-align: center;
  background: white; border: 1.5px solid #333; border-radius: 50%; padding: 0.6rem 0;
}
</style>

---
level: 2
---

# <T en="Views and beyond" es="Vistas y más (Views & beyond)" />

<En>

- Select a set of viewpoints
  - According to stakeholder's needs
- Define views according to those viewpoints
- Add a "Beyond views" document
  - Overall architecture
  - Information about how views relate
  - . . .

</En>
<Es>

- Seleccionar un conjunto de puntos de vista
  - De acuerdo a las necesidades de los stakeholders
- Definir vistas de acuerdo a esos puntos de vista
- Añadir un documento "Extra" (*beyond views*)
  - Arquitectura general
  - Información sobre cómo se relacionan las vistas
  - . . .

</Es>

<div class="vb">
  <div class="page" style="--i:0"><T en="View 1" es="Vista 1" /></div>
  <div class="page" style="--i:1"><T en="View 2" es="Vista 2" /> &nbsp;. . .</div>
  <div class="page" style="--i:2"><T en="View N" es="Vista N" /></div>
  <div class="page beyond" style="--i:3"><T en="Documentation Beyond Views" es="Documentación Extra" /></div>
</div>

<style>
.vb { position: absolute; right: 5rem; bottom: 3rem; width: 11rem; height: 12rem; font-family: Georgia, serif; font-size: 0.8rem; }
.vb .page {
  position: absolute; left: calc(var(--i) * 1rem); top: calc(var(--i) * 1.4rem);
  width: 8rem; height: 8rem; background: white; border: 1px solid #333;
  padding: 0.2rem 0.5rem; box-shadow: 2px 2px 3px rgba(0,0,0,.25);
}
.vb .beyond { display: flex; align-items: center; text-align: center; justify-content: center; padding-top: 1.5rem; }
</style>

---
level: 2
---

# C4 model (<https://c4model.com/>)

<En>

- Describe
  - **C**ontext: System or enterprise context diagram
  - **C**ontainer diagram: high level shape
  - **C**omponents diagram: zoom and decompose
  - **C**ode: UML class diagrams, ER diagrams, …
- Documentation guidebook

</En>
<Es>

- Describir
  - **C**ontexto: diagrama de contexto del sistema o empresarial
  - **C**ontenedores: estructura de alto nivel
  - **C**omponentes: zoom y descomponer
  - **C**ódigo: diagramas de clases UML, diagramas ER, …
- Guía de documentación

</Es>

<div class="grid grid-cols-2 gap-x-12 ml-16 text-sm" style="font-family: Georgia, serif">
<div>
<T en="Context" es="Contexto" /><br>
<T en="Functional overview" es="Resumen funcional" /><br>
<T en="Quality attributes" es="Atributos de calidad" /><br>
<T en="Constraints" es="Restricciones" /><br>
<T en="Principles" es="Principios" />
</div>
<div>
<T en="Code" es="Código" /><br>
<T en="Data" es="Datos" /><br>
<T en="Infrastructure architecture" es="Infraestructura de la arquitectura" /><br>
<T en="Deployment" es="Despliegue" /><br>
<T en="Development environment" es="Entorno de desarrollo" /><br>
<T en="Operation and support" es="Operaciones y soporte" /><br>
<T en="Decision log" es="Log de decisiones" />
</div>
</div>

---
level: 2
toc: { en: "Arc42", es: "Arc42" }
---

# Arc42 <https://arc42.org/>

<En>

- Structure to document software systems
- Goal: Clear, simple and effective
- Templates available for several systems

</En>
<Es>

- Estructura para documentar sistemas de software
- Objetivo: claro, simple y efectivo
- Plantillas disponibles en varios sistemas

</Es>

<div class="ml-12">

- **Asciidoc**
- Word (docx)
- Markdown
- LaTeX
- ReStructuredText
- Confluence
- . . .

</div>

---

# <T en="Arc42 overview" es="Resumen Arc42" />

<div class="arc42">
  <div class="label" style="grid-row: 1"><T en="Problem" es="Problema" /></div>
  <div class="group" style="grid-row: 1">
    1.- Introduction and goals<br>2.- Constraints<br>3.- Context &amp; scope
  </div>
  <div class="label" style="grid-row: 2"><T en="Solution" es="Solución" /></div>
  <div class="group" style="grid-row: 2">
    4.- Solution strategy<br>5.- Building block view<br>6.- Runtime view<br>7.- Deployment view<br>
    8.- Crosscutting concepts<br>9.- Architectural decisions<br>10.- Quality requirements<br>11.- Risks and technical debt
  </div>
  <div style="grid-row: 3; grid-column: 2" class="pl-3">12.- Glossary</div>
  <img src="/images/filing-cabinet.png" class="cabinet">
</div>

<p class="text-xs text-right"><T en="Picture source" es="Fuente imagen" />: <a href="https://commons.wikimedia.org/wiki/File:Ficherosclasicoscatalogo.JPG">Wikimedia Commons</a></p>

<style>
.arc42 { display: grid; grid-template-columns: 6rem 15rem 1fr; gap: 0.3rem 1rem; align-items: center; font-size: 0.95rem; }
.arc42 .label { text-align: right; font-size: 0.85rem; }
.arc42 .group { border: 1.5px solid #333; border-radius: 0.8rem; padding: 0.3rem 0.8rem; line-height: 1.45; }
.arc42 .cabinet { grid-column: 3; grid-row: 1 / 4; height: 18rem; margin: 0 auto; }
</style>

---

# 1 - Introduction and goals

<En>

- Short description of:
  - Requirements
  - Main quality goals
  - Stakeholders

</En>
<Es>

- Descripción breve de:
  - Requisitos
  - Principales objetivos de calidad
  - Stakeholders

</Es>

<img src="/images/arc42-intro.png" class="h-36 mx-auto mt-6">
<p class="text-xs text-right"><T en="Picture source" es="Fuente imagen" />: <a href="https://arc42.org/overview/">https://arc42.org/overview/</a></p>

---

# 1 Introduction and goals <br><span class="text-2xl">1.1 Requirements overview</span>

<En>

- Short description of functional requirements
- Use-case tables
- It can link to existing requirements documents
  - Full requirement documents are usually longer
  - Select architecturally significant requirements

</En>
<Es>

- Breve descripción de requisitos funcionales
- Formato: tablas con casos de uso
- Pueden enlazarse a documentos de requisitos ya existentes
  - Los documentos de requisitos suelen ser más largos
  - Elegir requisitos funcionales significativos para la arquitectura

</Es>

---

# 1 Introduction and goals <br><span class="text-2xl">1.2 Main quality goals</span>

<En>

- Enumerate the main quality goals
- Quality goals:
  - Main quality attributes that the system needs to achieve
- Format: A simple table can suffice

</En>
<Es>

- Enumerar los objetivos de calidad principales
- Objetivos de calidad:
  - Principales atributos de calidad que el sistema debe alcanzar
- Formato: una tabla simple puede servir

</Es>

<p class="text-right text-sm mt-16"><T en="Example" es="Ejemplo" />: <a href="https://biking.michael-simons.eu/docs/index.html#_quality_goals">https://biking.michael-simons.eu/docs/index.html#_quality_goals</a></p>

---

# <T en="How to choose quality attributes?" es="¿Cómo elegir atributos de calidad?" />

<En>

- Quality attribute workshops
  - Involve stakeholders to prioritize quality attributes
- It may be helpful to distinguish
  - Runtime quality attributes
    - Performance, security, availability, usability,…
  - Non-runtime quality attributes
    - Modifiability, portability, reusability, testability
  - Business quality attributes
    - Cost, schedule, time-to-market, …

</En>
<Es>

- Talleres de atributos de calidad
  - Involucrar a los stakeholders para dar prioridad a los atributos de calidad
- Puede ser de ayuda distinguir entre:
  - Atributos de calidad en tiempo de ejecución
    - Rendimiento, seguridad, disponibilidad, usabilidad,…
  - Atributos de calidad en tiempo de no-ejecución
    - Modificabilidad, portabilidad, reusabilidad, testabilidad
  - Atributos de calidad orientados al negocio
    - Coste, planificación, *time-to-market*, …

</Es>

---

# <T en="How to choose quality attributes?" es="¿Cómo elegir atributos de calidad?" />

<T en="ISO-25010 Software Quality Model" es="ISO-25010 Modelo de calidad del software" /><br>
<span class="text-sm"><T en="2 parts: Product quality, Quality in-use" es="2 partes: Calidad del producto, Calidad en uso" /></span>

<Iso25010Tree />

---

# 1 Introduction and goals <br><span class="text-2xl">1.3 Stakeholders</span>

<En>

- Stakeholder: person who affects, is affected or can contribute to the system and its architecture
  - Make explicit expectations and motivation
- Format: table or map

</En>
<Es>

- Stakeholder: persona que afecta, es afectada o puede contribuir al sistema y su arquitectura
  - Persona interesada
  - Tratar de identificar y hacer explícitas las expectativas y motivaciones
- Formato: tabla o mapa

</Es>

<div class="mt-6 mx-auto w-2/3">

| Stakeholder | <T en="Description" es="Descripción" /> | <T en="Expectations, motivations" es="Expectativas, motivaciones" /> |
|---|---|---|
| . . . | . . . | . . . |
| | | |

</div>

---

# 2 - Constraints

<En>

- Anything that constrains teams in design and implementation decisions
- Sometimes at organization level
- Decisions already taken
- Format: a table with explanations
  - Can be divided in organizational, technical, etc.

</En>
<Es>

- Cualquier cosa que restringe las decisiones de diseño e implementación
- Algunas veces a nivel de la organización
- Decisiones ya tomadas
- Formato: una tabla con explicaciones
  - Pueden dividirse en organizativas, técnicas, etc.

</Es>

<div class="grid grid-cols-[2fr_1fr] gap-6 items-center mt-4">
<div>

| <T en="Constraint" es="Restricción" /> | <T en="Explanation" es="Explicación" /> |
|---|---|
| . . . | . . . |
| | |

</div>
<img src="/images/arc42-constraints.png" class="h-32 mx-auto">
</div>

---

# 3 - Context and scope

<En>

- Delimits the system from external partners
  - Neighbouring users and systems
- Specifies the external interfaces
- Business and technical perspective

</En>
<Es>

- Delimita el sistema de elementos externos
  - Usuarios y sistemas vecinos
- Especifica las interfaces externas
- Perspectiva de negocio y técnica

</Es>

<img src="/images/arc42-context.png" class="h-32 ml-auto mr-12 mt-8">

---

# 3 Context and scope <br><span class="text-2xl">3.1 Business context</span>

<En>

- Specify all partners involved in the environment
- Format: Diagram or table
  - Diagrams that show the system as a black box
- Optional: Explanation of external interfaces

<div class="sticky-note text-base" style="right: 3rem; bottom: 4rem; transform: rotate(-12deg); background: #fde3e3">
NOTE:<br>The business context is mandatory
</div>

</En>
<Es>

- Especificar los agentes involucrados en el entorno del sistema
- Formato: diagrama o tabla
  - Diagramas que muestran el sistema como caja negra
- Opcional: explicación de las interfaces externas

<div class="sticky-note text-base" style="right: 3rem; bottom: 4rem; transform: rotate(-12deg); background: #fde3e3">
NOTA:<br>El contexto de negocio es obligatorio
</div>

</Es>

---

# 3 Context and scope <br><span class="text-2xl">3.2 Technical context</span>

<En>

- Specify technical interfaces that link the system with the environment
- Format: Diagram or table
  - Usually: UML deployment diagrams

<div class="sticky-note text-base" style="right: 3rem; bottom: 4rem; transform: rotate(-12deg); background: #fde3e3">
NOTE:<br>The technical context diagram is optional<br>The deployment view can be enough
</div>

</En>
<Es>

- Especificar las interfaces técnicas que enlazan el sistema con su entorno
- Formato: diagrama o tabla
  - Normalmente: diagramas de despliegue UML

<div class="sticky-note text-base" style="right: 3rem; bottom: 4rem; transform: rotate(-12deg); background: #fde3e3">
NOTA:<br>El diagrama de contexto técnico es opcional<br>Muchas veces basta con la vista de despliegue
</div>

</Es>

---

# <T en="Business context vs technical context" es="Contexto de negocio vs contexto técnico" />

<img src="/images/business-vs-technical-context.png" class="h-90 mx-auto">

---

# 4 - Solution strategy

<div class="grid grid-cols-[3fr_1fr] gap-4 items-center">
<div>

<En>

- Summary of fundamental decisions and strategies
- Can include:
  - Technology
  - Top-level decomposition
  - Approaches to achieve top quality goals
  - Relevant organizational decisions
- Format: short text description
  - Keep explanations of key decisions short

</En>
<Es>

- Resumen de estrategias y decisiones fundamentales
- Puede incluir:
  - Tecnología
  - Descomposición de alto nivel
  - Enfoques para alcanzar los objetivos de calidad
  - Decisiones organizativas relevantes
- Formato: descripción textual breve
  - Mantener breves las explicaciones de las decisiones

</Es>

</div>
<img src="/images/lightbulb.png" class="h-36 mx-auto">
</div>

---

# 5 - Building block view

<div class="grid grid-cols-[3fr_1fr] gap-4 items-center">
<div>

<En>

- Static decomposition of system
  - Modules of the system
- Hierarchy of white boxes containing black boxes
- Format:
  - Start with overall overview diagram
  - Decompose into other diagrams
    - Usually: UML component diagrams

</En>
<Es>

- Descomposición estática del sistema
  - Módulos del sistema
- Jerarquía de cajas blancas que contienen cajas negras
- Formato:
  - Comenzar con un diagrama general (caja blanca)
  - Descomponer en otros diagramas
    - Normalmente: diagramas de componentes UML

</Es>

</div>
<img src="/images/arc42-building-blocks.png" class="h-60 mx-auto">
</div>

---

# 6 - Runtime view

<div class="grid grid-cols-[3fr_1fr] gap-4 items-center">
<div>

<En>

- Behavior of building blocks as scenarios
  - Important use cases or features
  - Interactions at critical external interfaces
  - Error and exception behavior
- Format:
  - Many notations
    - Natural language (list of steps)
    - UML sequence diagrams
    - Flowcharts
    - BPMN
    - …

</En>
<Es>

- Comportamiento de los bloques de construcción mediante escenarios
  - Casos de uso o características importantes
  - Interacciones con interfaces externas críticas
  - Comportamiento de errores y excepciones
- Formato:
  - Varias notaciones
    - Lenguaje natural (lista de pasos)
    - Diagramas de secuencia UML
    - Diagramas de flujo (*flowcharts*)
    - BPMN
    - …

</Es>

</div>
<img src="/images/arc42-runtime.png" class="w-full">
</div>

---

# 7 - Deployment view

<div class="grid grid-cols-[3fr_1fr] gap-4 items-center">
<div>

<En>

- Technical infrastructure with environments, computers, processors, topologies
- Mapping of (software) building blocks to infrastructure
- Format:
  - Usually: UML deployment diagrams
  - Add mapping tables

</En>
<Es>

- Infraestructura técnica con entornos, ordenadores, procesadores, topologías, etc.
- Asocia bloques de construcción (software) a la infraestructura
- Formato:
  - Normalmente: diagramas de despliegue UML
  - Añadir tablas de asociación

</Es>

</div>
<img src="/images/arc42-deployment.png" class="h-48 mx-auto">
</div>

---

# 8 - Crosscutting concepts

<div class="grid grid-cols-2 gap-4 items-center">
<div>

<En>

- Approaches relevant in multiple parts of system
- Topics like:
  - Domain model
  - Architecture patterns and styles
  - Specific rules

</En>
<Es>

- Enfoques relevantes en múltiples partes del sistema
- Se pueden incluir tópicos como:
  - Modelo de dominio
  - Estilos y patrones
  - Reglas específicas

</Es>

</div>
<img src="/images/arc42-crosscutting.png" class="h-48 mx-auto">
</div>

---

# 9 - Architectural decisions

<En>

- Important, expensive, critical, large scale or risky architecture decisions
- Include rationale for the decisions
- Format:
  - List or table ordered by importance
  - Architecture decision record for important decisions

</En>
<Es>

- Decisiones importantes, de alto coste, críticas, de gran escala o arriesgadas
- Incluir justificación de las decisiones
- Formato:
  - Lista o tabla ordenada por importancia
  - Registro de decisión arquitectónica para decisiones importantes

</Es>

<img src="/images/arc42-decisions.png" class="h-36 ml-auto mr-12">

---

# 10 - Quality requirements

<En>

- Quality requirements as scenarios
  - Quality tree to provide high-level overview
  - The most important quality goals should have been described in section 1 (quality goals)

</En>
<Es>

- Requisitos de calidad como escenarios
  - Árbol de calidad para proporcionar una visión de alto nivel
  - Los objetivos de calidad más importantes deberían haberse descrito en la sección 1 (*quality goals*)

</Es>

<img src="/images/arc42-quality-scenarios.png" class="h-44 ml-auto mr-12 mt-4">

---

# 10 Quality requirements <br><span class="text-2xl">10.1 Quality tree</span>

<En>

- A quality tree with quality scenarios as leafs
  - Include priorities for an overview
  - Sometimes, large number of quality requirements
- Format:
  - A mind map with quality categories as branches
  - Include links to scenarios of the following section

</En>
<Es>

- Un árbol de calidad con escenarios de calidad como hojas
  - Incluir prioridades para una visión general
  - En ocasiones el número de requisitos de calidad puede ser elevado
- Formato:
  - Un *mind map* con categorías de calidad en las ramas
  - Incluir enlaces a escenarios de la siguiente sección

</Es>

---

# 10 Quality requirements <br><span class="text-2xl">10.2 Quality scenarios</span>

<div class="grid grid-cols-[3fr_2fr] gap-4 items-end">
<div>

<En>

- Scenarios describe what should happen when a stimulus arrives at the system
- 2 types:
  - Usage: runtime reaction to a certain stimulus
    - *"The system reacts to a user's request within 1 sec."*
  - Change: modification of the system or its environment
    - *"A new user type must be added"*
- Format: tabular or free form text

</En>
<Es>

- Los escenarios describen qué debería ocurrir cuando llega un estímulo al sistema
- 2 tipos:
  - Uso: reacción en tiempo de ejecución ante cierto estímulo
    - *"El sistema debe reaccionar a la petición X en 1 segundo"*
  - Cambio: modificación del sistema o su entorno
    - *"Un formato nuevo puede añadirse en 4h"*
- Formato: tabla o texto libre

</Es>

</div>
<img src="/images/arc42-quality-scenarios.png" class="w-full">
</div>

---

# 11 - Risks and technical debt

<En>

- Known technical risks or technical debt
  - What potential problems exist?
  - What does the development team feel miserable about?
- Format:
  - List of risks/technical debts
    - Include suggested measures to minimize, mitigate or avoid risks or reduce technical debts

</En>
<Es>

- Riesgos conocidos o deuda técnica
  - ¿Qué problemas potenciales existen?
  - ¿Qué hace que el equipo de desarrollo se sienta mal?
- Formato:
  - Lista de riesgos o deuda técnica
    - Incluir medidas sugeridas para minimizar, mitigar o evitar riesgos, o reducir la deuda técnica

</Es>

<img src="/images/arc42-risks.png" class="h-32 ml-auto mr-16">

---

# 12 - Glossary

<En>

- Important domain and technical terms
  - Terms used by stakeholders when discussing the system
    - Common vocabulary
  - Translation reference in multi-language environments
  - Format: table

</En>
<Es>

- Términos importantes del dominio o técnicos
  - Términos utilizados por los stakeholders cuando discuten sobre el sistema
    - Vocabulario común
  - Traducción de referencia en entornos multi-idioma
  - Formato: tabla

</Es>

<div class="mt-6 mx-auto w-1/2">

| <T en="Term" es="Término" /> | <T en="Definition" es="Definición" /> |
|---|---|
| . . . | . . . |
| | |

</div>

---
layout: section
---

# <T en="Architecture in the code" es="La arquitectura en el código" />

---

# <T en="Architecturally evident coding style" es="Estilo de codificación arquitectónicamente evidente" />

<En>

- Drop hints about architecture in the code
  - Allow readers to infer the design from the code
  - The code should reflect the architecture
- Examples:
  - Components as packages
  - Modules in different repos/folders
- Some tools that check/enforce architectural constraints

</En>
<Es>

- Dejar pistas sobre la arquitectura en el código
  - Facilitar al lector inferir el diseño a partir del código
  - El código debe reflejar la arquitectura
- Ejemplos:
  - Componentes como paquetes
  - Módulos en repositorios o carpetas diferentes
- Herramientas para chequear/controlar restricciones arquitectónicas

</Es>

<div class="ml-12">

- <https://www.lattix.com/>, <https://structurizr.com/>

</div>

---
layout: section
hideInToc: true
---

# <T en="End of presentation" es="Fin" />
