---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 04 · Software architect role / Rol del arquitecto
info: Software Architecture – Software architect role and stakeholders (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 4
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Software Architect role and Stakeholders" es="Rol de arquitecto de software y stakeholders" />

---
layout: section
---

# <T en="Role of software architect" es="Rol del arquitecto de software" />

<img src="/images/person-blue.png" class="h-28 mx-auto mt-6">

---

# <T en="Role of software architect" es="Rol del arquitecto" />

<En>

- Expectations of an architect
  - Make architectural decisions
  - Continually analyse the architecture
  - Keep current with existing trends
  - Ensure compliance with existing decisions
  - Diverse exposure and experience
  - Have business domain knowledge
  - Possess interpersonal skills
  - Understand and navigate politics

</En>
<Es>

- Expectativas sobre un arquitecto
  - Tomar decisiones arquitectónicas
  - Analizar continuamente la arquitectura
  - Estar al día de las tendencias actuales
  - Asegurar el cumplimiento de decisiones existentes
  - Experiencia diversa
  - Conocimiento del dominio de negocio
  - Poseer habilidades interpersonales
  - Comprender y navegar en la política empresarial

</Es>

<div class="absolute right-12 bottom-12 flex items-end gap-2">
  <div class="px-3 py-1 text-white text-sm bg-indigo-800 shadow" style="transform: rotate(-8deg)">
    <T en="Software architect is a role, not a rank" es="Arquitecto de software es un rol, no un rango" />
  </div>
  <img src="/images/sheriff-star.png" class="h-20">
</div>

---
level: 2
toc: { en: "Expectations", es: "Expectativas" }
---

# <T en="Make architectural decisions" es="Tomar decisiones arquitectónicas" />

<En>

- Define architecture decisions and design principles
- Architect should guide technology decisions
- Keep decision records
- Analyse pros and cons

</En>
<Es>

- Definir decisiones de arquitectura y principios de diseño
- Guiar las decisiones tecnológicas
- Mantener registros de decisiones
- Analizar puntos a favor y en contra

</Es>

<img src="/images/question.png" class="absolute right-16 bottom-12 h-28">

---

# <T en="Continually analyse the architecture" es="Analizar continuamente la arquitectura" />

<En>

- Continually analyse the architecture and technology
- Being responsible for technical success of project
- Be aware of structural decay
- Strive for consistency
  - Organize the code into packages, folders, modules, ...
  - Define boundaries, guidelines, principles,...
  - Include testing and release environments into projects

</En>
<Es>

- Revisar continuamente la tecnología y la arquitectura
- Ser responsable del éxito técnico del proyecto
- Estar al tanto del posible deterioro estructural
- Perseguir la consistencia
  - Organizar el código en paquetes, directorios, módulos,...
  - Definir límites, principios, guías,...
  - Incluir entornos de prueba y entrega en los proyectos

</Es>

<img src="/images/magnifier.png" class="absolute right-16 bottom-12 h-28">

---

# <T en="Ensure compliance with existing decisions" es="Asegurar el cumplimiento de decisiones" />

<En>

- Architects usually impose some constraints
- Example:
  - Database access from User Interface constraint
  - Developers could bypass it

</En>
<Es>

- Los arquitectos normalmente imponen restricciones
- Ejemplo:
  - Restricción de acceso a base de datos desde la interfaz de usuario
  - Los desarrolladores se las podrían saltar

</Es>

<div class="layers">
  <div class="box"><T en="User interface" es="Interfaz de usuario" /></div>
  <div class="arrow">⟷</div>
  <div class="box"><T en="Business logic" es="Lógica de negocio" /></div>
  <div class="arrow">⟷</div>
  <div class="box db"><T en="Database" es="Base de datos" /></div>
  <div class="bypass"><span class="text-red-600 font-bold">✕</span> <T en="direct call" es="invocación directa" /></div>
</div>

<style>
.layers {
  position: relative; display: flex; align-items: center; justify-content: flex-end; gap: 0.4rem;
  margin: 2.5rem 2rem 0 0; font-family: Georgia, serif; font-size: 0.9rem; padding-bottom: 2.2rem;
}
.layers .box { border: 1.5px solid #333; padding: 0.3rem 0.6rem; background: #eef; }
.layers .db { border-radius: 50% / 22%; background: white; padding: 0.6rem 0.8rem; }
.layers .arrow { color: #3f3c8f; font-size: 1.3rem; }
.layers .bypass {
  position: absolute; bottom: 0; right: 3rem; width: 26rem; height: 2.4rem;
  border: 1.5px solid #3f3c8f; border-top: none; text-align: center; padding-top: 0.8rem;
}
</style>

---

# <T en="Keep current with existing trends" es="Estar al día de las tendencias" />

<En>

- Be aware of latest technology and industry trends
  - Decisions made by architect = long lasting and costly
  - Good architects know what they know and what they don't know

</En>
<Es>

- Conocer las últimas tendencias tecnológicas e industriales
  - Las decisiones de un arquitecto pueden tener larga duración y ser muy costosas
  - Conocer lo que sabes y lo que sabes que no sabes

</Es>

<div class="pyramid">
  <div class="tri" />
  <div class="lbl" style="top: 0.6rem"><T en="Things we know" es="Cosas que sabemos" /></div>
  <div class="lbl" style="top: 3.4rem; left: 15.5rem"><T en="Things we know we don't know" es="Cosas que sabemos que no sabemos" /></div>
  <div class="lbl" style="top: 7.6rem; left: 18rem"><T en="Things we don't know we don't know" es="Cosas que no sabemos que no sabemos" /><br><span class="text-red-600"><T en="Danger!" es="¡Peligro!" /></span></div>
</div>

<style>
.pyramid { position: relative; height: 11rem; margin: 1.5rem 0 0 14rem; font-family: Georgia, serif; font-size: 0.8rem; }
.pyramid .tri {
  width: 13rem; height: 11rem;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: linear-gradient(180deg, #13a35a 0 22%, #1f6fb5 22% 52%, #a30b0b 52% 100%);
}
.pyramid .lbl { position: absolute; left: 13rem; }
</style>

---

# <T en="Diverse exposure and experience" es="Experiencia diversa" />

<En>

- Have exposure to multiple and diverse technologies, frameworks, platforms, environments,...
- It doesn't mean being an expert in each of them
- ...but at least be familiar with varying technologies
- Technical breadth better than technical depth

</En>
<Es>

- Estar expuesto a múltiples y diversas tecnologías, marcos, plataformas, entornos, etc.
- No quiere decir ser un experto en todas ellas
- ...pero al menos estar familiarizado con varias tecnologías
- Amplitud técnica mejor que profundidad técnica

</Es>

<div class="absolute right-16 bottom-10 w-56 h-40">
  <img src="/images/certificate.png" class="absolute h-24 left-0 top-0">
  <img src="/images/certificate.png" class="absolute h-24 left-8 top-4">
  <img src="/images/certificate.png" class="absolute h-24 left-16 top-8">
  <img src="/images/certificate.png" class="absolute h-24 left-24 top-12">
</div>

---

# <T en="Business domain knowledge" es="Conocimiento del dominio de negocio" />

<En>

- Architect expected to have certain level of business domain knowledge
- Understand business problem, goals and requirements
- Effectively communicate with executives and business users using the domain language

</En>
<Es>

- Se espera que el arquitecto tenga un cierto conocimiento del dominio de negocio
- Comprender el problema de negocio, los objetivos y los requisitos
- Comunicarse de forma efectiva con ejecutivos y usuarios de negocio utilizando el lenguaje del dominio

</Es>

<img src="/images/chart.png" class="absolute right-16 bottom-12 h-28">

---

# <T en="Possess interpersonal skills" es="Habilidades interpersonales" />

<En>

- Software architect = leader
- Teamwork and leadership skills
- Technical leadership
  - Be inclusive and collaborate
    - Help developers understand *the big picture*
  - Get hands-on
    - Be engaged in the delivery
    - Low-level understanding
    - Coding as part of the role
    - Code reviews and mentorship

</En>
<Es>

- Arquitecto del software = líder
- Habilidades de trabajo en equipo y liderazgo
- Liderazgo técnico
  - Ser inclusivo y colaborador
    - Ayudar a los desarrolladores a comprender la estructura general (*the big picture*)
  - Participar en el desarrollo
    - Formar parte de la entrega
    - Comprensión de bajo nivel
    - Codificación como parte del rol
    - Revisiones de código y tutorización

</Es>

<img src="/images/conversation.png" class="absolute right-16 top-20 h-28">
<img src="/images/weinberg.jpg" class="absolute right-16 bottom-16 h-20">
<div class="absolute right-12 bottom-6 px-2 bg-indigo-800 text-white italic text-sm" style="font-family: Georgia, serif">
<T en="&quot;no matter what they tell you, it's always a people problem&quot;, G. Weinberg" es="&quot;no importa lo que te digan, siempre es un problema de personas&quot;, G. Weinberg" />
</div>

---

# <T en="Understand and navigate politics" es="Comprender y navegar la política" />

<En>

- Understand the political climate of the enterprise and be able to navigate the politics
  - Architectural decisions affect stakeholders
    - Product owners, project managers, business stakeholders, developers...
  - Almost every decision an architect makes will be challenged
- Negotiation skills are required
  - Present and defend the architecture
- The software architect's elevator
  - Communication with the different layers

</En>
<Es>

- Comprender el clima político de la empresa y ser capaz de navegar la política empresarial
  - Las decisiones arquitectónicas afectan a los stakeholders
    - Dueños de producto, gestores de proyecto, personas de negocio, desarrolladores, etc.
  - Casi cualquier decisión tomada por un arquitecto va a ser discutida y puesta en duda
- Las habilidades de negociación son necesarias
  - Presentar y defender la arquitectura
- Ascensor del arquitecto del software
  - Comunicación con las diferentes capas

</Es>

<img src="/images/building.png" class="absolute right-16 bottom-12 h-24">

---

# <T en="Main concerns of software architects" es="3 preocupaciones fundamentales" />

<En>

- Determine trade-offs and decisions
  - Why to do something
- Prioritize quality attributes
  - How to do something and why
- Contain entropy
  - Define standards, conventions, toolsets for teams

</En>
<Es>

- Determinar soluciones de compromiso (*trade-offs*) y decisiones
  - Por qué hacer algo
- Priorizar atributos de calidad
  - Cómo hacer algo
- Contener la entropía
  - Definir estándares, convenciones, herramientas a utilizar

</Es>

<img src="/images/person-blue.png" class="absolute right-24 bottom-12 h-28">

---
layout: section
---

# <T en="Working in teams" es="Trabajo en equipo" />

---

# <T en="Working in teams" es="Trabajo en equipo" />

<div class="grid grid-cols-[3fr_2fr] gap-4 items-center">
<div>

<En>

- Software engineering is a team endeavour
  - Social interactions
  - Architect personalities
  - Team topologies
  - Team size
- Some tips:
  - Hiding & the genius myth
  - The Bus Factor
  - 3 pillars of social interaction

</En>
<Es>

- La ingeniería del software es una labor de equipo
  - Interacciones sociales
  - Personalidades del arquitecto
  - Topologías de equipos
  - Tamaño de los equipos
- Algunos consejos:
  - Ocultarse y el mito del genio
  - El factor Bus
  - 3 pilares de las interacciones sociales

</Es>

</div>
<div>
  <img src="/images/team-work.jpg" class="w-full shadow">
  <p class="text-xs text-right"><T en="Source" es="Fuente" />: ChatGPT</p>
</div>
</div>

---

# <T en="Hiding & the genius myth" es="Ocultarse y el mito del genio" />

<En>

- Insecurity
  - People are afraid of others judging their work in progress
  - Attempts to hide code
- The genius myth:
  - Tendency to ascribe success of team to a person
  - Examples: Bill Gates, Linus Torvalds, etc.
- Hiding considered harmful
  - Working alone increases risk

</En>
<Es>

- Inseguridad
  - Las personas tienen miedo de que otros juzguen su trabajo en curso
  - Intentos de esconder el código
- Mito del genio:
  - Tendencia a atribuir el éxito de un equipo a una persona
  - Ejemplos: Bill Gates, Linus Torvalds, etc.
- Ocultarse se considera perjudicial
  - El trabajo en solitario incrementa el riesgo

</Es>

<img src="/images/hiding.jpg" class="absolute right-12 bottom-10 h-36 shadow">

---

# <T en="The Bus factor*" es="El factor Bus*" />

<div class="grid grid-cols-[3fr_2fr] gap-4 items-center">
<div>

<En>

- Number of people that need to get hit by a bus before your project is completely doomed
  - Unpredictable life events can happen
- Teamwork is mandatory to reduce risk
  - Ensure to have at least 2 people
  - Good documentation

</En>
<Es>

- Nº de personas que tienen que ser atropelladas por un autobús para que el proyecto fracase del todo
  - Pueden ocurrir sucesos impredecibles
- El trabajo en equipo es obligatorio para reducir el riesgo
  - Asegurar al menos 2 personas
  - Buena documentación

</Es>

</div>
<img src="/images/bus.jpg" class="h-48 mx-auto">
</div>

<p class="text-xs text-right mt-6">* <T en="Term coined at Google (Software Engineering at Google, 2020)" es="Término acuñado en Google (Software Engineering at Google, 2020)" /></p>

---

# <T en="3 pillars of social interaction" es="3 pilares de la interacción social" />

<div class="pillars">
  <div class="tri"><img src="/images/conversation.png"></div>
  <div class="name humility"><T en="Humility" es="Humildad" /></div>
  <div class="name trust"><T en="Trust" es="Confianza" /></div>
  <div class="name respect"><T en="Respect" es="Respeto" /></div>
  <div class="box b-humility">
    <En>You are not the center of the universe (nor is your code!)<br>You're neither omniscient nor infallible<br>You're open to self-improvement</En>
    <Es>Tú no eres el centro del universo (tampoco tu código)<br>No eres omnisciente ni infalible<br>Estás abierto a la mejora continua</Es>
  </div>
  <div class="box b-trust">
    <En>You believe others are competent<br>You believe others will do the right thing<br>You're OK with letting them drive when appropriate</En>
    <Es>Crees que los otros son competentes<br>Crees que los otros harán lo adecuado<br>Te parece bien dejarles al mando cuando se requiera</Es>
  </div>
  <div class="box b-respect">
    <En>You genuinely care about others you work with<br>You treat them kindly<br>You appreciate their abilities and accomplishments</En>
    <Es>Te preocupas de aquellos con los que trabajas<br>Los tratas amablemente<br>Aprecias sus capacidades y logros</Es>
  </div>
</div>

<p class="text-xs text-right absolute right-8 bottom-6"><i>Software engineering at Google</i>, T. Winters et al, 2020</p>

<style>
.pillars { position: relative; height: 21rem; font-family: Georgia, serif; }
.pillars .tri {
  position: absolute; left: 50%; top: 0.5rem; transform: translateX(-50%);
  width: 15rem; height: 13rem; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 2.5rem;
  clip-path: polygon(50% 0, 100% 100%, 0 100%); background: linear-gradient(180deg, #ffffff, #b9d3ee);
}
.pillars .tri img { height: 5rem; }
.pillars .name { position: absolute; font-size: 0.85rem; }
.pillars .humility { left: calc(50% - 5.5rem); top: 0.6rem; transform: translateX(-100%); }
.pillars .trust { left: calc(50% - 7.5rem); top: 13.6rem; transform: translateX(-100%); }
.pillars .respect { left: calc(50% + 7.5rem); top: 13.6rem; }
.pillars .box {
  position: absolute; font-family: Arial, sans-serif; font-size: 0.65rem; line-height: 1.3;
  border: 1px solid #555; padding: 0.3rem 0.5rem; background: linear-gradient(180deg, #fff, #ddd);
  box-shadow: 2px 2px 4px rgba(0,0,0,.3); width: 17rem;
}
.pillars .b-humility { left: calc(50% + 1rem); top: 0; }
.pillars .b-trust { left: 0.5rem; top: 15.5rem; }
.pillars .b-respect { right: 0.5rem; top: 15.5rem; }
</style>

---

# <T en="Dunning-Kruger effect" es="Efecto Dunning-Kruger" />

<div class="grid grid-cols-[2fr_3fr] gap-4 items-start">
<div>

<En>

- People with limited knowledge overestimate their abilities
- Consequences:
  - Poor decision-making
- Confidence ≠ Competence

</En>
<Es>

- Gente con poco conocimiento sobreestima su capacidad
- Consecuencias:
  - Toma de decisiones pobre
- Confianza ≠ Competencia

</Es>

</div>
<div>
  <En><img src="/images/dunning-kruger-en.png" class="w-full"></En>
  <Es><img src="/images/dunning-kruger-es.png" class="w-full"></Es>
</div>
</div>

<p class="text-xs mt-2"><a href="https://en.wikipedia.org/wiki/Dunning%E2%80%93Kruger_effect">https://en.wikipedia.org/wiki/Dunning–Kruger_effect</a></p>

---

# <T en="Architect personalities" es="Personalidades del arquitecto" />

<T en="Effective architect = trade-off between control freak and armchair architect" es="Arquitecto efectivo = compromiso entre friki de control y arquitecto de sillón" />

<div class="grid grid-cols-[1fr_1fr_1fr] gap-4 items-center mt-6 text-center" style="font-family: Georgia, serif">
<div>
  <img src="/images/control-freak.jpg" class="h-36 mx-auto">
  <div class="mt-2"><T en="Control freak" es="Friki de control" /></div>
  <div class="text-xs">
    <En>Participate in all decisions<br>Decisions too fine-grained and low level<br>Participate in code development (bottleneck)</En>
    <Es>Participa en todas las decisiones<br>Decisiones de detalle y bajo nivel<br>Participa en el desarrollo de código (cuello de botella)</Es>
  </div>
</div>
<div class="relative h-3 bg-indigo-800 mx-2">
  <div class="absolute left-1/2 -top-3 w-3 h-9 bg-gray-200 border border-gray-700 -translate-x-1/2" />
  <div class="absolute left-1/2 -top-8 -translate-x-1/2 text-indigo-800 text-xl">⟵ ⟶</div>
</div>
<div>
  <img src="/images/armchair.png" class="h-36 mx-auto">
  <div class="mt-2"><T en="Armchair architect" es="Arquitecto de sillón" /></div>
  <div class="text-xs">
    <En>Disconnected from development teams<br>Never around (jump from project to project)<br>Only participate in initial diagrams</En>
    <Es>Desconectado de los desarrolladores<br>Nunca está (salta de proyecto en proyecto)<br>Solo participa en los diagramas iniciales</Es>
  </div>
</div>
</div>

---
level: 2
---

# <T en="Team topologies" es="Topologías de equipos" />

<En>

- Team topologies affect the systems
  - Communication structures
  - Team dynamics
  - Team size

</En>
<Es>

- Las topologías de los equipos afectan a los sistemas
  - Estructuras de comunicación
  - Dinámica de equipos
  - Tamaño de los equipos

</Es>

<div class="absolute right-12 bottom-16 w-96 p-3 border border-gray-700 shadow-lg text-right italic" style="font-family: Georgia, serif; background: linear-gradient(135deg, #fff, #e5e5e5)">
<T en="&quot;Team assignments are the first draft of the architecture&quot;" es="&quot;La asignación de equipos es el primer borrador de la arquitectura&quot;" /><br>
<span class="not-italic">M. Nygaard</span>
</div>

---

# <T en="Traditional team topology" es="Topología tradicional de equipos" />

<En>

- Traditional work allocation:
  - Existing teams are required for every new project
  - Example: 4 teams: front-end, back-end, DBA and Ops

</En>
<Es>

- Disposición de trabajo tradicional:
  - Los equipos existentes son asignados a cada nuevo proyecto
  - Ejemplo: 4 equipos: front-end, back-end, DBA y Operaciones

</Es>

<div class="topo">
  <div class="lbl">Front-end dev</div>
  <div class="row"><div v-for="i in 4" :key="i" class="t fe" /></div>
  <div class="lbl">Backend dev</div>
  <div class="row"><div v-for="i in 4" :key="i" class="t be" /></div>
  <div />
  <svg viewBox="0 0 280 40" class="lines"><g stroke="#3f3c8f" stroke-width="1.5"><line x1="25" y1="0" x2="140" y2="38" /><line x1="95" y1="0" x2="140" y2="38" /><line x1="165" y1="0" x2="140" y2="38" /><line x1="245" y1="0" x2="140" y2="38" /></g></svg>
  <div />
  <div class="row center"><div class="t db">DBA</div></div>
  <div />
  <div class="row center"><div class="t db">Ops</div></div>
</div>

<style>
.topo { display: grid; grid-template-columns: 7rem 18rem; gap: 0.4rem 0.8rem; align-items: center; margin: 1rem 3rem 0 auto; width: max-content; font-family: Georgia, serif; font-size: 0.8rem; }
.topo .lbl { text-align: right; }
.topo .row { display: flex; justify-content: space-between; }
.topo .row.center { justify-content: center; }
.topo .t { width: 3.2rem; height: 2rem; border-radius: 0.4rem; border: 1px solid #7a9; }
.topo .fe { background: #dff1f5; }
.topo .be { background: #fde3d6; }
.topo .db { background: #f1e3f5; width: auto; height: auto; padding: 0.2rem 0.7rem; }
.topo .lines { width: 18rem; height: 2.5rem; }
</style>

---

# <T en="Conway's law" es="Ley de Conway" />

<div class="grid grid-cols-[3fr_1fr] gap-6 items-end">
<div>

<En>

> *Organizations which design systems ... are constrained to produce designs which are copies of the communication structures of these organizations* [M. Conway, 1967]

- Corollary:
  - *The best structure for a system is influenced by the social structure of the organization*
- Example:
  - If there are 3 teams (design, programming, database), the system will naturally have 3 modules

</En>
<Es>

> *Las organizaciones que diseñan sistemas... están abocadas a producir diseños que son copias de las estructuras de comunicación de estas organizaciones* [M. Conway, 1967]

- Corolario:
  - *La mejor estructura de un sistema está influenciada por la estructura social de la organización*
- Ejemplo:
  - Si hay 3 equipos (diseño, programación, bases de datos), el sistema tendrá de forma natural 3 módulos

</Es>

</div>
<img src="/images/conway.jpg" class="h-48 mx-auto">
</div>

<p class="text-xs text-right"><T en="Source" es="Fuente" />: <a href="https://meekrosoft.wordpress.com/2013/06/25/conways-second-law/">https://meekrosoft.wordpress.com/2013/06/25/conways-second-law/</a></p>

---

# <T en="Inverse Conway Maneuver" es="Maniobra inversa de Conway" />

<En>

- Evolve teams and organizational structure to promote the desired architecture
  - Create teams after the modular decomposition
  - Example with microservices

</En>
<Es>

- Evolucionar los equipos y la estructura organizativa para promover la arquitectura deseada
  - Crear equipos después de la descomposición modular
  - Ejemplo con microservicios

</Es>

<div class="flex justify-center gap-6 mt-4 text-xs text-center" style="font-family: Georgia, serif">
  <div v-for="t in ['A', 'B', 'C', 'D']" :key="t" class="w-24">
    <div class="mb-1"><T en="Team" es="Equipo" /> {{ t }}</div>
    <div class="ms-box bg-sky-100">App dev</div>
    <div>↓</div>
    <div class="ms-box bg-red-100">API dev</div>
    <div>↓</div>
    <div class="ms-box bg-purple-100">DB dev</div>
    <div class="mt-1"><T en="Microservice" es="Microservicio" /> {{ t }}</div>
  </div>
</div>

<p class="text-right mt-4" style="font-family: Georgia, serif"><T en="Amazon's principle" es="Principio de Amazon" />: <i><T en="You build it, you run it" es="Tú lo construyes, tú lo ejecutas" /></i></p>

<style>
.ms-box { border: 1px solid #6b8; border-radius: 0.3rem; padding: 0.2rem; }
</style>

---

# <T en="Team size" es="Tamaño de equipo" />

<En>

- Efficient team size can influence project success
- Some warnings to be aware of:
  - Process loss
  - Pluralistic ignorance
  - Diffusion of responsibility

</En>
<Es>

- El tamaño eficiente de un equipo influye en el éxito del proyecto
- Algunos avisos a tener en cuenta:
  - Pérdida por proceso
  - Ignorancia colectiva
  - Difusión de responsabilidad

</Es>

<img src="/images/bezos.jpg" class="absolute right-16 bottom-20 h-28">
<div class="absolute right-8 bottom-8 px-2 border border-gray-700 bg-gray-100 text-sm" style="font-family: Georgia, serif">
<T en="2-pizza rule: &quot;if you can't feed a team with two pizzas, it's too large&quot;, J. Bezos" es="Regla de 2 pizzas: &quot;si no puedes dar de comer a tu equipo con 2 pizzas, es demasiado grande&quot;, J. Bezos" />
</div>

---
level: 2
toc: { en: "Team dynamics", es: "Dinámicas de grupo" }
---

# <T en="Process loss" es="Pérdida por proceso" />

<En>

- Difference between group potential and actual productivity
  - Some reasons: communication overhead, meetings,...

</En>
<Es>

- Diferencia entre el potencial del grupo y la productividad real
  - Razones: sobrecarga de comunicación, reuniones,...

</Es>

<div class="ploss">
  <div class="people">
    <div><img src="/images/person-purple.png"> →</div>
    <div><img src="/images/person-2.png"> →</div>
    <div><img src="/images/person-3.png"> →</div>
  </div>
  <div class="pot"><T en="Group potential" es="Potencial del grupo" /></div>
  <div class="outs">
    <div class="actual">→ <span><T en="Actual productivity" es="Productividad real" /></span></div>
    <div class="loss">↘ <span><T en="Process loss" es="Pérdida por proceso" /></span></div>
  </div>
</div>

<img src="/images/brooks.jpg" class="absolute right-16 bottom-16 h-24">
<div class="absolute right-8 bottom-6 w-96 px-2 border border-gray-700 bg-gray-100 text-xs" style="font-family: Georgia, serif">
<T en="Brooks's law: Adding manpower to a late software project makes it later" es="Ley de Brooks: añadir más personas a un proyecto que va retrasado hace que se retrase todavía más" />
</div>

<style>
.ploss { display: flex; align-items: center; gap: 0.6rem; margin: 1.5rem 0 0 3rem; font-family: Georgia, serif; font-size: 0.8rem; }
.ploss .people img { height: 2.6rem; display: inline; }
.ploss .people > div { color: #3f3c8f; font-size: 1.2rem; }
.ploss .pot { border: 1.5px solid #333; padding: 2.5rem 0.5rem; width: 5.5rem; text-align: center; background: linear-gradient(90deg, #fff, #ddd); }
.ploss .outs { display: flex; flex-direction: column; gap: 1.5rem; color: #3f3c8f; font-size: 1.3rem; }
.ploss .outs span { color: black; font-size: 0.8rem; border: 1.5px solid #333; padding: 0.3rem; background: #f4f4f4; }
.ploss .loss span { border-radius: 50%; padding: 0.6rem 0.8rem; }
</style>

---

# <T en="Diffusion of responsibility" es="Difusión de responsabilidad" />

<En>

- Bigger team size negatively impacts communication
- Some signs:
  - Confusion about who is responsible for what
  - Things getting dropped

</En>
<Es>

- Un tamaño de equipo grande impacta negativamente en la comunicación
- Algunas señales:
  - Confusión sobre quién es responsable de qué
  - Cosas que quedan abandonadas

</Es>

<img src="/images/diffusion.jpg" class="absolute right-12 bottom-10 h-44 border-2 border-black">

---

# <T en="Pluralistic ignorance" es="Ignorancia colectiva" />

<En>

- When everybody publicly agrees to something, but privately rejects it because they think they are missing something obvious
  - Some architect decisions are not confronted

</En>
<Es>

- Cuando todo el mundo está públicamente de acuerdo en algo y privadamente lo rechaza porque cree que hay algo obvio que no entiende
  - Decisiones arquitectónicas no cuestionadas

</Es>

<div class="absolute right-12 bottom-8 text-xs text-right">
  <img src="/images/emperor.jpg" class="h-40 ml-auto">
  <T en="Emperor's new clothes fable" es="Fábula del nuevo traje del Emperador" /><br>
  <a href="http://fablesfairytalesandsocialjustice.weebly.com/the-emperors-new-clothes.html">fablesfairytalesandsocialjustice.weebly.com</a>
</div>

---

# <T en="Groupthink" es="Pensamiento de grupo (groupthink)" />

<En>

- Desire for group harmony results in irrational decision-making
  - Each member adapts their opinion to what they perceive as the group consensus
  - The team takes a wrong decision
    - They give more priority to team harmony than to critical analysis
- Some causes
  - Group isolation
  - High cohesion in the group
  - Strong leaders
- Prevention techniques
  - Include one member as devil's advocate
  - 10th man rule

</En>
<Es>

- El deseo de armonía de grupo lleva a decisiones irracionales
  - Cada miembro adapta su opinión a lo que cree que es el consenso del grupo
  - El grupo decide una acción incorrecta
    - Se da mayor prioridad a la armonía del grupo que al análisis crítico
- Algunas causas
  - Aislamiento del grupo
  - Alta cohesión
  - Liderazgo fuerte
- Técnicas de prevención
  - Incluir un abogado del diablo
  - Regla del décimo hombre

<p class="text-xs"><a href="https://es.wikipedia.org/wiki/Pensamiento_de_grupo">https://es.wikipedia.org/wiki/Pensamiento_de_grupo</a></p>

</Es>

<img src="/images/groupthink.jpg" class="absolute right-12 bottom-14 h-40 shadow">

---

# <T en="Varied skills vs unified skills" es="Habilidades variadas" />

<En>

- Teams with varied skills outperform unified skills
- Leverage each member's skills
- T shaped members
  - Horizontal bar: cross-knowledge of different disciplines
  - Vertical bar: Deep expertise in one area

</En>
<Es>

- Equipos con habilidades variadas superan a equipos uniformes
- Apoyarse en las habilidades de cada miembro
- Conocimiento en forma de T
  - Barra horizontal: conocimiento cruzado de diferentes disciplinas
  - Barra vertical: experiencia profunda en un área concreta

</Es>

<img src="/images/diverse-skills.jpg" class="absolute right-12 bottom-10 h-48">

---

# <T en="Leveraging checklists" es="Apoyarse en listas de control" />

<En>

- Checklists = effective means to ensure some tasks are covered or addressed
  - Error-prone tasks/steps that are frequently missed
  - Make development teams more effective

</En>
<Es>

- Listas de control (*checklists*) = método efectivo para asegurar que algunas tareas son realizadas o cubiertas
  - Tareas propensas a error o que se olvidan frecuentemente
  - Hacer equipos más efectivos

</Es>

<img src="/images/checklist.jpg" class="absolute right-16 bottom-24 h-36">
<div class="absolute left-12 right-12 bottom-6 px-2 border border-gray-700 bg-gray-100 text-sm" style="font-family: Georgia, serif">
<T en="Hawthorne effect" es="Efecto Hawthorne" />: <i><T en="If people know they are being observed their behaviour changes and will generally do the right thing" es="Si la gente sabe que está siendo observada, cambia su comportamiento para hacer las cosas adecuadas" /></i>
</div>

---
layout: section
---

# <T en="Stakeholders" es="Stakeholders (personas interesadas)" />

<div class="flex justify-center -space-x-6 mt-6">
  <img src="/images/person-purple.png" class="h-20">
  <img src="/images/person-blue.png" class="h-20">
  <img src="/images/person-orange.png" class="h-20">
  <img src="/images/person-2.png" class="h-20">
</div>

---

# Stakeholders

<En>

- All parties that participate in the development or are affected by the system
  - Can be person, a role or organization
- Typically have different concerns
  - Sometimes contradictory
- It's necessary to
  - Understand nature, source and priority of concerns
  - Identify and actively engage with them
  - Solicit their needs and expectations

</En>
<Es>

- Todas las partes que participan en el desarrollo o son afectadas por el sistema
  - Puede ser una persona, rol u organización
- Normalmente tienen preocupaciones diferentes
  - Algunas veces contradictorias
- Es necesario
  - Comprender la naturaleza, fuente y prioridad de sus preocupaciones
  - Identificarlos y comprometerse activamente con ellos
  - Solicitar sus necesidades y expectativas

</Es>

<div class="absolute right-16 top-24 flex -space-x-5">
  <img src="/images/person-purple.png" class="h-16">
  <img src="/images/person-blue.png" class="h-16">
  <img src="/images/person-orange.png" class="h-16">
  <img src="/images/person-2.png" class="h-16">
</div>
<div class="absolute right-10 bottom-6 w-96 px-2 py-1 border border-gray-700 text-sm" style="background: #fdd9c8">
<T en="Stakeholders (explicitly or implicitly) drive the whole shape and direction of the architecture to serve their needs" es="Los stakeholders dirigen (explícita o implícitamente) la forma y dirección de la arquitectura para que sirva a sus necesidades" />
</div>

---

# <T en="Identifying stakeholders" es="Identificando stakeholders" />

<div class="grid grid-cols-[3fr_2fr] gap-4 items-center">
<div>

<En>

- All individuals, roles, organizations that:
  - Should know the architecture
  - Have to be convinced of the architecture
  - Have to work with the architecture or with code
  - Need the architecture documentation for their work
  - Have to come up with decisions about the system or its development

</En>
<Es>

- Todos los individuos, roles u organizaciones que:
  - Deberían conocer la arquitectura
  - Tienen que ser convencidos de la arquitectura
  - Tienen que trabajar con la arquitectura o el código
  - Necesitan la documentación de la arquitectura para realizar su trabajo
  - Tienen que tomar decisiones sobre el sistema o su desarrollo

</Es>

</div>
<div>
  <En><img src="/images/stakeholders-poster-en.jpg" class="h-72 mx-auto"></En>
  <Es><img src="/images/stakeholders-poster-es.jpg" class="h-72 mx-auto"></Es>
</div>
</div>

---

# <T en="Identifying stakeholders" es="Identificando stakeholders" />

<div class="grid grid-cols-2 gap-8 text-xl mt-4">
<div>

<En>

- Internal
  - Analyst
  - Designer
  - Business manager
  - Developer
  - Product owner
  - Auditor
  - UX designer
  - Project manager
  - . . .

</En>
<Es>

- Internos
  - Analista
  - Diseñador
  - Personas de negocio
  - Desarrollador
  - Product owner
  - Auditor
  - Diseñador de UX
  - Jefe de proyecto
  - . . .

</Es>

</div>
<div>

<En>

- External
  - Customer
  - End users
  - Auditor
  - Public authority
  - Suppliers
  - External service providers
  - . . .

</En>
<Es>

- Externos
  - Cliente
  - Usuarios finales
  - Auditor
  - Autoridades públicas
  - Suministradores
  - Proveedores de servicios externos
  - . . .

</Es>

</div>
</div>

---

# <T en="Stakeholders' expectations" es="Expectativas de los stakeholders" />

<En>

- Expectations help to:
  - Identify specific needs
    - Goal: achieve greater satisfaction of target audience
  - Avoid unnecessary work
  - Avoid documenting irrelevant things

</En>
<Es>

- Las expectativas ayudan a:
  - Identificar necesidades específicas
    - Objetivo: alcanzar mayor satisfacción de la audiencia
  - Evitar trabajo innecesario
  - Evitar documentar cosas irrelevantes

</Es>

<T en="Typical format" es="Formato típico" />:

<div class="w-2/3 mx-auto">

| <T en="Role/name" es="Rol/nombre" /> | <T en="Contact" es="Contacto" /> | <T en="Expectations" es="Expectativas" /> |
|---|---|---|
| | | |
| | | |

</div>

---

# <T en="Stakeholder Map" es="Mapa de stakeholders" />

<En>

- Show people/roles involved or affected by a system
  - Include relationships/interactions
  - Example for a procurement automation system (*)

</En>
<Es>

- Mostrar personas/roles involucrados o afectados por el sistema
  - Incluir relaciones e interacciones
  - Ejemplo: sistema de automatización de licitaciones (*)

</Es>

<!-- Diagram written once: node positions and arrows are shared, only labels are translated -->
<div class="smap">
  <svg viewBox="0 0 620 270">
    <defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#3f3c8f" /></marker></defs>
    <g stroke="#3f3c8f" stroke-width="1.2" fill="none" marker-end="url(#ah)">
      <line x1="70" y1="85" x2="160" y2="40" />
      <line x1="80" y1="105" x2="185" y2="130" />
      <line x1="215" y1="30" x2="320" y2="30" />
      <line x1="195" y1="55" x2="200" y2="110" />
      <line x1="225" y1="125" x2="320" y2="50" />
      <line x1="215" y1="160" x2="250" y2="215" />
      <line x1="380" y1="30" x2="470" y2="105" />
      <line x1="345" y1="60" x2="345" y2="200" />
      <line x1="470" y1="135" x2="500" y2="200" />
      <line x1="80" y1="120" x2="245" y2="225" />
      <line x1="245" y1="235" x2="75" y2="225" />
    </g>
  </svg>
  <!-- edge labels -->
  <span style="left: 95px; top: 42px"><T en="votes" es="votan" /></span>
  <span style="left: 118px; top: 102px"><T en="votes" es="votan" /></span>
  <span style="left: 245px; top: 12px"><T en="policies" es="regula" /></span>
  <span style="left: 150px; top: 78px"><T en="policies" es="regula" /></span>
  <span style="left: 255px; top: 80px"><T en="procurement needs" es="necesidades" /></span>
  <span style="left: 240px; top: 175px"><T en="policies" es="regula" /></span>
  <span style="left: 425px; top: 45px"><T en="Contracts, RFPs" es="contratos, licitaciones" /></span>
  <span style="left: 350px; top: 130px"><T en="RFPs" es="licitaciones" /></span>
  <span style="left: 495px; top: 160px"><T en="Consults" es="consulta" /></span>
  <span style="left: 140px; top: 168px"><T en="requests services" es="piden servicios" /></span>
  <span style="left: 150px; top: 222px"><T en="pays" es="paga" /></span>
  <!-- nodes -->
  <div class="node" style="left: 20px; top: 70px"><img src="/images/person-purple.png"><T en="Citizens" es="Ciudadanos" /></div>
  <div class="node" style="left: 160px; top: 0px"><img src="/images/city-council.png"><T en="City council" es="Ayuntamiento" /></div>
  <div class="node" style="left: 320px; top: 0px"><img src="/images/building.png"><T en="Office of management" es="Oficina de gestión" /></div>
  <div class="node" style="left: 470px; top: 90px"><img src="/images/person-4.png"><T en="Local businesses" es="Negocios locales" /></div>
  <div class="node" style="left: 175px; top: 105px"><img src="/images/person-blue.png"><T en="Mayor" es="Alcalde" /></div>
  <div class="node" style="left: 20px; top: 195px"><img src="/images/developer.png"><T en="Developers" es="Desarrolladores" /></div>
  <div class="node" style="left: 225px; top: 200px"><img src="/images/developer-2.png"><T en="City departments" es="Departamentos de la ciudad" /></div>
  <div class="node" style="left: 320px; top: 200px"><img src="/images/architect.png"><T en="Official Gazette" es="Boletín oficial" /></div>
  <div class="node" style="left: 475px; top: 200px"><img src="/images/person-orange-3.png"><T en="Contract lawyer" es="Abogado de contratos" /></div>
</div>

<p class="text-xs text-right absolute right-8 bottom-4">(*) <T en="Source" es="Fuente" />: <i>Design it!</i>, M. Keeling</p>

<style>
.smap { position: relative; width: 620px; height: 270px; margin: 0 auto; font-family: Georgia, serif; font-size: 0.6rem; }
.smap svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.smap span { position: absolute; background: white; padding: 0 2px; }
.smap .node { position: absolute; width: 90px; text-align: center; line-height: 1.1; }
.smap .node img { height: 42px; margin: 0 auto; }
</style>

---

# <T en="Business goal statements" es="Declaración de objetivos de negocio" />

<En>

- Human-centered business goals
  - Usually between 3-5
- Structure
  - Subject/stakeholder
  - Outcome: express the need as a measurable
    - How will the world change if system is successful?
  - Context
    - Some insight about the goal

</En>
<Es>

- Objetivos de negocio centrados en personas
  - Normalmente entre 3 y 5
- Estructura
  - Persona/stakeholder
  - Resultado: expresa la necesidad como algo medible
    - ¿Cómo cambiaría el mundo si el sistema tiene éxito?
  - Contexto
    - Alguna aclaración sobre el objetivo

</Es>

<div class="text-sm">

<En>

| Subject | Outcome | Context |
|---|---|---|
| Mayor of the city | Reduce costs 30% | Avoid making budget cuts to essential services |
| Office of management | Review historical procurement data for the last 10 years | Historic data can help predict future contracts |

</En>
<Es>

| Persona/stakeholder | Resultado | Contexto |
|---|---|---|
| Alcalde de la ciudad | Reducir costes 30% | Evitar recortes de los presupuestos para servicios esenciales |
| Oficina de gestión | Revisar datos de licitaciones históricos de los últimos 30 años | Los datos históricos pueden ayudar a predecir contratos futuros |

</Es>

</div>

---
layout: section
hideInToc: true
---

# <T en="End" es="Fin" />
