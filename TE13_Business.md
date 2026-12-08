---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 13 · Business / Entorno empresarial
info: Software Architecture – Software architecture and enterprises (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 13
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Software architecture and enterprises" es="Arquitectura del software y entorno empresarial" />

---
layout: section
---

# <T en="The architect in the enterprise" es="El arquitecto en la empresa" />

---

# <T en="Role of software architect" es="Rol arquitecto de software" />

<div class="grid grid-cols-3 gap-4 mt-6">
<div class="rounded-lg border-2 border-violet-300 bg-violet-50 p-3">
<div class="font-bold text-violet-900"><T en="Architectural drivers" es="Factores arquitectónicos" /></div>
<div class="text-sm mt-1"><T en="Understand the goals. Capture, refine and challenge the requirements and constraints" es="Entender los objetivos. Capturar, refinar y cuestionar los requisitos y las restricciones" /></div>
</div>
<div class="rounded-lg border-2 border-violet-300 bg-violet-50 p-3">
<div class="font-bold text-violet-900"><T en="Design the software" es="Diseñar el software" /></div>
<div class="text-sm mt-1"><T en="Create the technical strategy, vision and roadmap" es="Crear la estrategia técnica, la visión y la hoja de ruta" /></div>
</div>
<div class="rounded-lg border-2 border-violet-300 bg-violet-50 p-3">
<div class="font-bold text-violet-900"><T en="Technical risks" es="Riesgos técnicos" /></div>
<div class="text-sm mt-1"><T en="Identify, mitigate and own the technical risks, so that the architecture works" es="Identificar, mitigar y asumir los riesgos técnicos, para que la arquitectura funcione" /></div>
</div>
<div class="rounded-lg border-2 border-violet-300 bg-violet-50 p-3">
<div class="font-bold text-violet-900"><T en="Architecture evolution" es="Evolución de la arquitectura" /></div>
<div class="text-sm mt-1"><T en="Continuous technical leadership and ownership of the architecture during the software delivery" es="Liderazgo técnico continuo y responsabilidad sobre la arquitectura durante la entrega del software" /></div>
</div>
<div class="rounded-lg border-2 border-violet-300 bg-violet-50 p-3">
<div class="font-bold text-violet-900"><T en="Coding" es="Programación" /></div>
<div class="text-sm mt-1"><T en="Take part in the hands-on elements of the software delivery" es="Participar en los elementos prácticos de la entrega del software" /></div>
</div>
<div class="rounded-lg border-2 border-violet-300 bg-violet-50 p-3">
<div class="font-bold text-violet-900"><T en="Quality assurance" es="Aseguramiento de la calidad" /></div>
<div class="text-sm mt-1"><T en="Introduce standards, guidelines and principles, and make sure that people follow them" es="Introducir estándares, guías y principios, y asegurar que se cumplen" /></div>
</div>
</div>

<div class="absolute left-14 bottom-3 text-xs opacity-70"><T en="Source: Software architecture for developers, Simon Brown" es="Fuente: Software architecture for developers, Simon Brown" /></div>

---

# <T en="Role of software architect (review)" es="Rol arquitecto software (repaso)" />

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
  - Asegurar cumplimiento decisiones existentes
  - Experiencia diversa
  - Conocimiento del dominio de negocio
  - Poseer habilidades interpersonales
  - Comprender y navegar en política empresarial

</Es>

<img src="/images/role-of-software-architect-review.png" class="absolute mix-blend-multiply" style="left: 79.8%; top: 5.6%; width: 6.7%" />
<En><img src="/images/role-of-software-architect-review-2-en.png" class="absolute mix-blend-multiply" style="left: 51.4%; top: 74.7%; width: 48.4%" /></En>
<Es><img src="/images/role-of-software-architect-review-2-es.png" class="absolute mix-blend-multiply" style="left: 36.1%; top: 79.2%; width: 50.0%" /></Es>

---

# <T en="Understand and navigate politics" es="Comprender y navegar política empresarial" />

<En>

- Understand the political climate of the organization and be able to navigate the politics
  - Architectural decisions affect stakeholders
    - Product owners, project managers, business stakeholders, developers...
  - Almost every decision an architect makes will be challenged
- Negotiation skills are required
  - Present and defend the architecture
- The software architect's elevator
  - Communication with the different layers

</En>
<Es>

- Comprender el clima politico de la empresa y ser capaz de navegar la política empresarial
  - Decisiones arquitectónicas afectan a *stakeholders*
    - Dueños de producto, gestores de proyecto, personas de negocio, desarrolladores, etc.
  - Casi cualquier decisión tomada por un arquitecto va a ser discutida y puesta en duda
- Habilidades de negociación son necesarias
  - Presentar y defender la arquitectura
- Ascensor del arquitecto del software
  - Comunicación con diferentes capas

</Es>

<img src="/images/understand-and-navigate-politics.jpg" class="absolute mix-blend-multiply" style="left: 72.3%; top: 69.7%; width: 13.2%" />

---

# <T en="Some types of companies" es="Algunos tipos de empresas" />

<En>

<div class="text-sm">

- Product-based companies in software
  - Develop some software product
  - The software can itself consist of a service like Google
  - The whole company is software driven
- Product-based companies in other domains
  - Domains like steel, textile design, logistics...
  - IT department inside those companies
  - Trade-off: internal IT, in-house, outsourced, offshore
- Consulting or service-based companies
  - Provide IT services to other companies
  - From Small/local companies to International companies
- Startups and entrepreneurs
  - Small companies developing some product or idea
  - Usually funded by angel investors or venture capitalists
    - Risk in an uncertain and volatile environment

</div>

</En>
<Es>

<div class="text-sm">

- Empresas basadas en producto software
  - Desarrollan algún producto software
  - El software puede consistir en sí mismo en un servicio, como Google
  - La compañía entera está enfocada al software
- Compañías basadas en producto en otros dominios
  - Dominios como acero, diseño textil, logística...
  - Departamento IT dentro de dichas compañías
  - Compromiso: Departamento IT interno, *outsourcing*, *offshore*
- Compañías basadas en servicio o consultorías
  - Proporcionan servicios IT a otras compañías
  - Desde compañías locales/pequeñas a internacionales
- *Startups* y empresarios
  - Compañías pequeñas desarrollando un producto o idea
  - Normalmente financiadas por inversores ángel, fondos capital-riesgo
    - Riesgo en entornos inciertos y volátiles

</div>

</Es>

<img src="/images/understand-and-navigate-politics.jpg" class="absolute mix-blend-multiply" style="left: 81.6%; top: 69.5%; width: 13.2%" />

---

# <T en="Other architects..." es="Otros arquitectos..." />

<En>

- Enterprise architect
  - Support organization’s business strategy with IT solutions and information
- Solutions architect
  - Focuses on the ongoing projects and works in designing IT solutions based on requirements from the organization business
- Business architect
  - Focuses on the organizational business needs and understands in details how the organization works
- Software architect
  - Focuses on the ongoing project similarly to solution architects. They have a deeper knowledge in technology
- Others: Data architect, application architect, technology architect,...

</En>
<Es>

- Arquitecto empresarial
  - Da soporte a la estrategia de negocio y soluciones de tecnologías de la información
- Arquitecto de soluciones
  - Se enfoca en los proyectos que se están desarrollando y trabaja en el diseño de soluciones IT basadas en requisitos de negocio
- Arquitecto de negocio
  - Se enfoca en las necesidades de negocio de la organización y detalla cómo funciona la organización
- Arquitecto Software
  - Se enfoca en los proyectos que se desarrollan con un conocimiento más en profundidad de la tecnología
- Otros: arquitecto de datos, arquitecto de aplicación, arquitecto de tecnología,...

</Es>

<En><img src="/images/other-architects-en.png" class="absolute mix-blend-multiply" style="left: 77.8%; top: 93.1%; width: 21.9%" /></En>
<Es><img src="/images/other-architects-es.png" class="absolute mix-blend-multiply" style="left: 78.9%; top: 7.4%; width: 6.7%" /></Es>

---
layout: section
---

# <T en="Enterprise architecture" es="Arquitectura empresarial" />

---

# <T en="Enterprise architecture" es="Técnicas de arquitectura empresarial" />

<En>

- Enterprise architecture
  - Structure and behaviors of a business
  - Business roles and processes
  - It comprises IT and organization design
- Some approaches
  - Zachman framework: Model driven
  - TOGAF: Initiative driven
  - UAF: Unified Architecture Framework
  - SysML: Systems Modeling Language

</En>
<Es>

- Arquitectura empresarial
  - Estructura y comportamientos de un negocio
  - Roles y procesos de negocios
  - Comprende IT y diseño de la organización
- Algunas técnicas
  - Zachman framework
  - TOGAF
  - UAF
  - SysML

</Es>

<En><img src="/images/enterprise-architecture-en.jpg" class="absolute mix-blend-multiply" style="left: 61.7%; top: 56.2%; width: 35.4%" /></En>
<Es><img src="/images/enterprise-architecture-es.jpg" class="absolute mix-blend-multiply" style="left: 60.8%; top: 60.2%; width: 35.4%" /></Es>

---

# <T en="Zachman framework" es="Basada en modelo" />

<En>

- Model driven approach (created by J. Zachman, 1987)
  - Classification scheme for enterprise descriptions

</En>
<Es>

- Zachman framework (J. Zachman, 1987)
  - Esquema de clasificación de descripciones

</Es>

<img src="/images/zachman-framework.png" class="absolute mix-blend-multiply" style="left: 15.2%; top: 30.1%; width: 72.9%" />

---

# <T en="TOGAF (The Open Group Architecture Framework)" es="Basada en iniciativas" />

<En>

- Initiative driven approach
  - Framework and methodology
  - First published in 1995, Dpt. Defense USA
  - 4 architecture domains
    - Business architecture
    - Data architecture
    - Applications architecture
    - Technical architecture

</En>
<Es>

<div style="width: 59%">

- TOGAF (The Open Group Architecture Framework)
  - Marco y metodología para arquitecturas empresariales
    - Iniciado en 1995, Dpt. Defensa USA

</div>

</Es>

<En><img src="/images/togaf-the-open-group-architecture-framework-en.jpg" class="absolute mix-blend-multiply" style="left: 56.0%; top: 18.7%; width: 33.8%" /></En>
<Es><img src="/images/togaf-the-open-group-architecture-framework-es.jpg" class="absolute mix-blend-multiply" style="left: 56.5%; top: 23.8%; width: 31.0%" /></Es>

---

# UAF: Unified Architecture Framework

<En>

- Developed by Object Management Group (OMG):
- Based on UML and SysML
- Unifies defense and commercial systems
- Graphical notation and tools
- Can model systems of systems
  - UML describes a software system
  - UAF describes how software fits in global enterprise

</En>
<Es>

- Desarrollado por el Object Management Group (OMG):
- Basado en UML y SysML
- Unifica sistemas comerciales y de defensa
- Herramientas y notación gráfica
- Puede modelar sistemas de sistemas
  - UML describe un Sistema software
  - UAF describe cómo sistema encaja en empresa global

</Es>

<En><img src="/images/uaf-unified-architecture-framework-en.jpg" class="absolute mix-blend-multiply" style="left: 70.4%; top: 37.5%; width: 27.6%" /></En>
<Es><img src="/images/uaf-unified-architecture-framework-es.jpg" class="absolute mix-blend-multiply" style="left: 73.0%; top: 47.5%; width: 24.9%" /></Es>

---

# SysML

<En>

- Developed by Object Management Group
- Similar to UML but can be used for hardware, data, people, facilities,…
- Goal: Model based Systems Engineering
  - Single source of truth
- Adds two diagrams:
  - Requirements diagram: traceability
  - Parametric diagram: constraints and equations

</En>
<Es>

- Desarrollado por Object Management Group
- Similar a UML pero se puede usar para hardware, datos, personas, infraestructura, …
- Objetivo: Ingeniería de sistemas basada en modelos
  - Fuente única de verdad
- Añade 2 diagramas:
  - Diagrama de requisitos: trazabilidad
  - Diagrama paramétrico: restricciones y ecuaciones

</Es>

<En><img src="/images/sysml-en.png" class="absolute mix-blend-multiply" style="left: 64.9%; top: 7.7%; width: 31.9%" /></En>
<Es><img src="/images/sysml-es.png" class="absolute mix-blend-multiply" style="left: 76.1%; top: 5.5%; width: 22.6%" /></Es>
<img src="/images/sysml-2.png" class="absolute mix-blend-multiply" style="left: 73.2%; top: 55.1%; width: 22.6%" />

---

# Soft skills

<En>

- Leadership and negotiation
- Some negotiation tips
  - - Know when to fight for something and know when to 'let it go'
  - - Demonstration defeats discussion
  - - Leverage the divide and conquer rule to avoid absolutes or '*all-or-nothing*' situations
  - - Focus the conversation on business value
  - - Involve developers in your architecture decisions
  - - Turn the negotiation into terms of qualified cost and value
- [https://www.youtube.com/watch?v=nNwTNRb9HQQ&t=201s](https://www.youtube.com/watch?v=nNwTNRb9HQQ&t=201s)

</En>
<Es>

- Liderazgo y negociación
- Algunos consejos sobre negociación
  - - Aprender cuándo luchar por algo y cuando dejarlo pasar
  - - Una demostración suele vencer a una discusión
  - - Apoyarse en la regla divide y vencerás para evitar situaciones de absolutos o todo o nada
  - - Enfocar la conversación en valores de negocio
  - - Implicar a los desarrolladores en decisiones de arquitectura
  - - Mover la discusión a términos de coste y valor calificados
- [https://www.youtube.com/watch?v=nNwTNRb9HQQ&t=201s](https://www.youtube.com/watch?v=nNwTNRb9HQQ&t=201s)

</Es>

<En><img src="/images/soft-skills-en.jpg" class="absolute mix-blend-multiply" style="left: 70.1%; top: 5.5%; width: 28.4%" /></En>
<Es><img src="/images/soft-skills-es.jpg" class="absolute mix-blend-multiply" style="left: 70.1%; top: 5.5%; width: 28.6%" /></Es>

---
layout: section
---

# <T en="Software architecture trends" es="Tendencias en arquitectura del software" />

---

# <T en="Software architecture and trends" es="Arquitectura del software y tendencias Ciclo de sobre-expectación" />

<En>

- Hype cycle_ Proposed by Gartner, first published in 1995

</En>
<Es>

- Propuesto por Gartner, 1995

</Es>

<En><img src="/images/software-architecture-and-trends-en.jpg" class="absolute mix-blend-multiply" style="left: 20.5%; top: 30.3%; width: 57.8%" /></En>
<Es><img src="/images/software-architecture-and-trends-es.png" class="absolute mix-blend-multiply" style="left: 21.4%; top: 30.9%; width: 58.0%" /></Es>

---

# <T en="Software architecture and trends" es="Arquitectura del software y tendencias" />

<En>

- Tip: devote time to keep up to date
  - Recommendation 20 minutes every day to learn something new
- Review some places:
- - InfoQ: [https://www.infoq.com/articles/architecture-trends-2023/](https://www.infoq.com/articles/architecture-trends-2023/)
- - ThoughtWorks: technology radar: [https://www.thoughtworks.com/radar](https://www.thoughtworks.com/radar)
- - Dzone refcardz: [https://dzone.com/refcardz](https://dzone.com/refcardz)
- - Software engineering radio: [https://www.se-radio.net/](https://www.se-radio.net/)
- - ...

</En>
<Es>

- Regla de los 20 minutos
  - Dedicar todos los días 20 minutos a aprender algo nuevo
- Revisar algunos lugares:
- - InfoQ: [https://www.infoq.com/articles/architecture-trends-2023/](https://www.infoq.com/articles/architecture-trends-2023/)
- - ThoughtWorks technology radar: [https://www.thoughtworks.com/radar](https://www.thoughtworks.com/radar)
- - Dzone refcardz: [https://dzone.com/refcardz](https://dzone.com/refcardz)
- - Software engineering radio: [https://www.se-radio.net/](https://www.se-radio.net/)
- - ...

</Es>

---

# InfoQ Software architecture trends

<En><img src="/images/infoq-software-architecture-trends-en.jpg" class="absolute mix-blend-multiply" style="left: 20.4%; top: 16.1%; width: 50.2%" /></En>
<En><img src="/images/infoq-software-architecture-trends-2-en.png" class="absolute mix-blend-multiply" style="left: 76.3%; top: 53.0%; width: 5.1%" /></En>
<En><img src="/images/infoq-software-architecture-trends-3-en.jpg" class="absolute mix-blend-multiply" style="left: 20.1%; top: 62.0%; width: 49.7%" /></En>
<En><img src="/images/infoq-software-architecture-trends-4-en.png" class="absolute mix-blend-multiply" style="left: 76.4%; top: 89.8%; width: 5.1%" /></En>
<Es><img src="/images/infoq-software-architecture-trends-es.jpg" class="absolute mix-blend-multiply" style="left: 20.4%; top: 16.1%; width: 54.1%" /></Es>

---
layout: section
---

# <T en="Enterprise software" es="Software empresarial" />

<div class="text-sm opacity-80">

<En>

IT Software taxonomy

</En>
<Es>

Taxonomía de software empresarial

</Es>

</div>

---

# <T en="Enterprise Software" es="Software empresarial" />

<En>

- IT software taxonomy
  - System Classification:
    - CRM, ERP, SCM, ECM, PLM, EAI...

</En>
<Es>

- Clasificación de software
  - CRM, ERP, SCM, ECM, PLM, EAI...

</Es>

<img src="/images/enterprise-software.jpg" class="absolute mix-blend-multiply" style="left: 41.1%; top: 47.4%; width: 41.2%" />

---

# <T en="Enterprise information systems" es="Sistemas información empresarial" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200 },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170 },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170 },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool', focus: true },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170 },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170 },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130 },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170 },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true },
  { from: 'erp', to: 'ecm', both: true },
  { from: 'erp', to: 'scm', both: true },
  { from: 'erp', to: 'bpm', both: true },
  { from: 'erp', to: 'wms', both: true },
  { from: 'erp', to: 'b2b', both: true },
  { from: 'erp', to: 'plm', both: true },
]" :groups="[
  { id: 'co', en: 'Company', es: 'Empresa', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---
level: 2
---

# ERP

<En>

- ERP (Enterprise Resource Planning)
  - Appeared at the end 90s
    - 2000 year increased its adoption
  - Enterprise Technological Structure
    - Central data base
    - Real time access
  - Centralized management of production, logistics, inventory, accounting, billing...

</En>
<Es>

- ERP (Enterprise Resource Planning)
  - En español: Sistemas Integrados de gestión
  - Aparecieron en años 90
    - Año 2000 propició su adopción
  - Esqueleto tecnológico de la empresa
    - Base de datos centralizada
    - Acceso en tiempo real
  - Gestión de producción, logística, inventario, envíos, facturas, contabilidad, etc.

</Es>

---

# ERP

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Performance and quality
    - Reuse established business best practices
  - Process continuity
  - Information uniformity
  - Concept of unique and single data
  - Continuous technological update
  - Decision-making support

</En>
<Es>

- Ventajas
  - Calidad y eficiencia
    - Utilización de *mejores prácticas*
  - Continuidad en los procesos
  - Uniformidad de la información
  - Concepto de dato único
  - Actualización tecnológica continua
  - Soporte a decisiones

</Es>

</div>
<div>

<En>

- Challenges
  - Complexity: customization, deployment, training, etc.
  - It involves people
  - Adapt the existing processes
  - People overestimate the benefits of the software
  - Too much dependency on specific software
    - High costs to change to other software
  - Adaptation of the existing processes to the provided processes

</En>
<Es>

- Retos
  - Complejidad: personalización, despliegue, formación, etc.
  - Implica a personas
  - Adaptar los procesos existentes
  - Se sobreestiman los beneficios del software
  - Demasiada dependencia de un software específico
    - Costes altos para cambiar a otro software
  - Adaptación de los procesos existentes a los procesos proporcionados

</Es>

</div>
</div>



---

# ERP

<En>

- Applications
  - SAP R/3
    - 3 layers client/server architecture
    - Based on a domain-specific language: ABAP
      - ABAP: Advanced Business Application Programming
    - SAP = bigggest european software company
  - Other systems:
    - Comercial:
      - Oracle Fusion, Microsoft Dynamics NAV, SAGE, ...
    - Open source:
      - OpenERP, webERP, ...

</En>
<Es>

- Sistemas existentes
  - SAP R/3
    - Arquitectura cliente/servidor 3 capas
    - Basado en lenguaje específico ABAP
      - ABAP: Advanced Business Application Programming
    - SAP = mayor fabricante europeo de software
  - Otros:
    - Comerciales:
      - Oracle Fusion, Microsoft Dynamics NAV, SAGE, ...
    - Código abierto:
      - OpenERP, webERP, ...

</Es>

<img src="/images/erp-2.png" class="absolute mix-blend-multiply" style="left: 29.4%; top: 95.5%; width: 55.7%" />

---

# <T en="Enterprise information systems" es="Sistemas información empresarial" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :legend="false" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200, focus: true },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170 },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170 },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool' },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170 },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170 },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130 },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170 },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true },
  { from: 'erp', to: 'ecm', both: true },
  { from: 'erp', to: 'scm', both: true },
  { from: 'erp', to: 'bpm', both: true },
  { from: 'erp', to: 'wms', both: true },
  { from: 'erp', to: 'b2b', both: true },
  { from: 'erp', to: 'plm', both: true },
]" :groups="[
  { id: 'co', en: 'Company', es: 'Empresa', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---
level: 2
---

# CRM - Customer Relationship Management

<En>

- CRM - Customer Relationship Management
  - Manage relationships between Company and clients
  - Client lifecycle
    - Acquisition - Improve - Retain
  - Manages interactions with current and future clients
  - Involves:
    - Sales
    - *Marketing*
    - Client service
      - *Call-centers*
      - Technical support

</En>
<Es>

  - Gestionan la relación entre el negocio y los clientes
  - Ciclo de vida del cliente
    - Adquisición - Mejorar - Retener
  - Software que gestiona las interacciones de una compañía con los clientes actuales y futuros
  - Incluye:
    - Ventas
    - *Marketing*
    - Servicio al cliente
      - *Call**-centers*
      - Soporte técnico

</Es>

<img src="/images/crm-customer-relationship-management.png" class="absolute mix-blend-multiply" style="left: 78.6%; top: 74.7%; width: 18.1%" />

---

# CRM - Customer Relationship Management

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Helps identify best clients
  - Adapt products to client needs
    - Anticipate needs
  - Keeps track of client's contacts

</En>
<Es>

- Ventajas
  - Identificar a los *mejores* clientes
  - Adaptar productos a necesidades de clientes
    - Anticipar necesidades
  - Seguir la pista a los contactos de los clientes

</Es>

</div>
<div>

<En>

- Challenges
  - Client satisfaction
  - Reduction of labor costs
    - Geographical and temporal diversity
  - Management of profiles and privacy
  - Social client and user communities
    - Combination with social networks
    - Product reviews (Amazon, Booking, ...)

</En>
<Es>

- Retos
  - Satisfacción del cliente
  - Reducción de costes de personal
    - Diversidad geográfica y temporal
  - Gestión de perfiles y privacidad
  - Cliente social y comunidades de usuarios
    - Combinación con redes sociales
    - Opiniones sobre productos (Amazon, Booking, ...)

</Es>

</div>
</div>



---

# CRM - Customer Relationship Management

<En>

<div style="width: 68%">

- Applications
  - Lots of CRM are integrated with ERP systems
    - SAP, Oracle, Microsoft CRM
  - Others:
    - Salesforce.com
    - webCRM
    - ...

</div>

</En>
<Es>

- Sistemas existentes
  - Muchos CRM aparecen integrados en sistemas ERP
    - SAP, Oracle, Microsoft CRM
  - Otros:
    - Salesforce.com
    - webCRM
    - ...

</Es>

<img src="/images/crm-customer-relationship-management-3.png" class="absolute mix-blend-multiply" style="left: 16.2%; top: 74.7%; width: 71.6%" />

---

# <T en="Enterprise information systems" es="Sistemas información empresarial" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :legend="false" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200 },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170 },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170, focus: true },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool' },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170 },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170 },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130 },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170 },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true },
  { from: 'erp', to: 'ecm', both: true },
  { from: 'erp', to: 'scm', both: true },
  { from: 'erp', to: 'bpm', both: true },
  { from: 'erp', to: 'wms', both: true },
  { from: 'erp', to: 'b2b', both: true },
  { from: 'erp', to: 'plm', both: true },
]" :groups="[
  { id: 'co', en: 'Company', es: 'Empresa', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---
level: 2
---

# SCM - Supply Chain Management

<En>

- SCM - Supply Chain Management
  - Processing client requirements
  - Purchase orders management
  - Inventory management
  - Goods reception and storage
  - Supplies and stocks management

</En>
<Es>

- SCM - Supply Chain Management
- Gestión cadena de suministro
  - Procesamiento requisitos del cliente
  - Procesado de órdenes de compra
  - Gestión de inventario
  - Recepción de mercancías y almacenes
  - Gestión suministros

</Es>

<img src="/images/scm-supply-chain-management.png" class="absolute mix-blend-multiply" style="left: 67.7%; top: 65.3%; width: 16.6%" />

---

# SCM - Supply Chain Management

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Forecast future demands
  - Inventory control
  - Improve business relationships
  - Feedback and state of each element in supply chain

</En>
<Es>

- Ventajas
  - Previsión de demanda
  - Control de inventario
  - Mejorar relaciones de negocios
  - Realimentación y estado de cada elemento de la cadena de suministro

</Es>

</div>
<div>

<En>

- Challenges
  - Planning
    - Lack of knowledge
  - Inaccurate forecasts of demand
  - Lack of collaboration

</En>
<Es>

- Retos
  - Planificación
    - Falta de conocimiento
  - Previsiones de demanda poco precisas
  - Falta de colaboración

</Es>

</div>
</div>



---

# <T en="Enterprise information systems" es="Sistemas información empresarial" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :legend="false" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200 },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170 },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170 },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool' },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170 },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170, focus: true },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130 },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170 },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true },
  { from: 'erp', to: 'ecm', both: true },
  { from: 'erp', to: 'scm', both: true },
  { from: 'erp', to: 'bpm', both: true },
  { from: 'erp', to: 'wms', both: true },
  { from: 'erp', to: 'b2b', both: true },
  { from: 'erp', to: 'plm', both: true },
]" :groups="[
  { id: 'co', en: 'Company', es: 'Empresa', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---
level: 2
---

# <T en="WMS - Warehouse Management Software" es="WMS - Warehause Management Software" />

<En>

- Warehouse Management Software
  - Product control in warehouses
  - Technology for identifying products
    - Picking, barcode scanners, RFID, etc.
  - Automated warehouses
    - Stacker cranes, *miniloads*
  - Examples:
    - Mecalux EasyWMS

</En>
<Es>

- Warehause Management Software
  - Control de productos en almacenes
  - Tecnología de identificación y captura
    - Picking, Escáners de códigos de barras, RFID, etc.
  - Almacenes automatizados
    - Trans-elevadores, transportadores,etc.
  - Ejemplos:
    - Mecalux EasyWMS

</Es>

<img src="/images/wms-warehouse-management-software.jpg" class="absolute mix-blend-multiply" style="left: 58.4%; top: 56.6%; width: 27.7%" />

---

# <T en="Emterprise information systems" es="Sistemas información empresarial" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :legend="false" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200 },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170, focus: true },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170 },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool' },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170 },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170 },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130 },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170 },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true },
  { from: 'erp', to: 'ecm', both: true },
  { from: 'erp', to: 'scm', both: true },
  { from: 'erp', to: 'bpm', both: true },
  { from: 'erp', to: 'wms', both: true },
  { from: 'erp', to: 'b2b', both: true },
  { from: 'erp', to: 'plm', both: true },
]" :groups="[
  { id: 'co', en: 'Company', es: 'Empresa', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---
level: 2
---

# ECM - Enterprise Content Management

<En>

- Goal: Paperless office
- Became popular in 2006

</En>
<Es>

- Gestores de contenidos empresariales
- Objetivo: *Oficina sin papeles*
- Popularidad a partir de 2006

</Es>

---

# ECM - Enterprise Content Management

<En>

- Components
  - Capture and recognition
    - Scan and obtain documents
    - Character recognition: OCR, HCR, etc.
  - Management:
    - Document indexing
  - Storage
    - Document management
  - Maintenance
    - Security copies, archive, etc.
  - Sending
    - Transformation and publishing

</En>
<Es>

- Componentes
  - Captura y reconocimiento:
    - Escanear y recopilar documentos
    - Reconocimiento de caracteres: OCR, HCR, etc.
  - Gestión:
    - Indexación de documentos
  - Almacenamiento
    - Gestión documentos y Web
  - Mantenimiento
    - Copias de seguridad, archivado, etc.
  - Envío
    - Transformación y publicación

</Es>

---

# ECM - Enterprise Content Management

<En>

- Systems
  - Microsoft Sharepoint
  - Oracle Content Management
  - EMC Documentum
- Open source
  - Alfresco
  - LogicaDOC
  - Plone
  - ...

</En>
<Es>

- Sistemas
  - Microsoft Sharepoint
  - Oracle Content Management
  - EMC Documentum
- Código abierto
  - Alfresco
  - LogicaDOC
  - Plone
  - ...

</Es>

---

# ECM - Enterprise Content Management

<En>

- Knowledge Management
  - Combines unstructured information sources
- Groupware
    - Software for collaborative working groups
      - Example: Lotus Notes
    - Enterprise Wikis
      - Example: Confluence
- Document manager
  - Examples: LogicalDOC, Ricoh

</En>
<Es>

- Knowledge Management
  - Combina de fuentes de información no estructurada
- Groupware
    - Software de trabajo en grupo
      - Ejemplo: Lotus Notes
    - Wikis empresariales
      - Ejemplo: Confluence
- Gestores documentales
  - Ejemplos: LogicalDOC, Ricoh

</Es>

---

# <T en="Enterprise information systems" es="Sistemas información empresarial" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :legend="false" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200 },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170 },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170 },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool' },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170, focus: true },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170 },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130 },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170 },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true },
  { from: 'erp', to: 'ecm', both: true },
  { from: 'erp', to: 'scm', both: true },
  { from: 'erp', to: 'bpm', both: true },
  { from: 'erp', to: 'wms', both: true },
  { from: 'erp', to: 'b2b', both: true },
  { from: 'erp', to: 'plm', both: true },
]" :groups="[
  { id: 'co', en: 'Company', es: 'Empresa', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---
level: 2
---

# BPM - Business Process Management

<En>

- Business process:
  - Set of procedures or activities with a business goal
- *Workflow*:
  - Business workflow automation
- BPM:
  - Business process lifecycle management though workflows

</En>
<Es>

- Gestión de procesos de negocios
  - Proceso de negocios: Conjunto de procedimientos o actividades con un objetivo de negocio
  - *Workflow* (flujo de trabajo): Automatización de un proceso de negocios
  - BPM: Gestión del ciclo de vida de los procesos de negocio mediante flujos de trabajo

</Es>

---

# BPM - Business Process Management

<En>

- Decision support systems
- BI: Business Intelligence
  - Report creation
  - Data mining
  - Predictions and decision support

</En>
<Es>

- Sistemas de soporte a decisiones
- BI: Business Intelligence
  - Creación de informes
  - Minería de datos
  - Predicciones y soporte a decisiones

</Es>

---

# BPM - Business Process Management

<En>

- OLAP (Online Analytical Processing) tools
  - Multidimensional analysis (OLAP Cube)
  - Enables to do operations
    - Sums, averages, etc. over groups of data
  - Solutions:
    - Microsoft, Oracle Business Objects,...

</En>
<Es>

- Herramientas OLAP
  - Online Analytical Processing
  - Análisis multidimensional (OLAP Cube)
  - Permite realizar operaciones
    - Sumas, medias, etc. sobre grupos de datos
  - Soluciones:
    - Microsoft, Oracle Business Objects,...

</Es>

---

# BPM - Business Process Management

<En>

- Operational intelligence
  - Real-time monitoring
  - Balanced scorecard
    - Graphical visualizations of different metrics
  - Complex event processing

</En>
<Es>

- Inteligencia Operacional
  - Monitorización en tiempo real
  - Cuadros de mando
    - Visualizaciones gráficas de métricas
  - Procesamiento de eventos complejos
    - Complex event processing

</Es>

---

# <T en="BPM - Business Process Management" es="Business Process Management notations" />

<En>

- Notations
  - BPEL (*Business Process Execution Language*)
    - Defined by OASIS
    - Defines relationships between web services (orchestration)
    - Integration with WS-* standards
    - More oriented to developers
  - BPMN (*Business Process Model and Notation)*
    - Visual notation defined by OMG
    - Represents business processes
    - More oriented to business people

</En>
<Es>

- BPEL: Business Process Execution Language
  - Definido en OASIS y basado en XML
  - Define relaciones entre servicios web (orquestación)
  - Integración con estándares WS-*
  - Orientado a desarrolladores
- BPMN: Business Process Modeling and Notation
  - Notación visual definido por OMG
  - Representa procesos de negocios
  - Orientado a personal de negocio

</Es>

---

# <T en="BPMN example" es="Ejemplo BPMN" />

<En>

- BPMN elements
  - Events (start/intermediate/end)
  - Activities
  - Gateways
  - Connections
  - Swim lanes

</En>
<Es>

- Elementos BPMN
  - Carriles (*swim* *lanes*)
  - Eventos (inicio/intermedio/fin)
  - Actividades
  - Gateways
  - Conexiones

</Es>

<img src="/images/bpmn-example.jpg" class="absolute mix-blend-multiply" style="left: 46.2%; top: 18.0%; width: 52.6%" />

---

# <T en="Enterprise information systems" es="Sistemas información empresarial" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :legend="false" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200 },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170 },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170 },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool' },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170 },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170 },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130 },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170, focus: true },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true },
  { from: 'erp', to: 'ecm', both: true },
  { from: 'erp', to: 'scm', both: true },
  { from: 'erp', to: 'bpm', both: true },
  { from: 'erp', to: 'wms', both: true },
  { from: 'erp', to: 'b2b', both: true },
  { from: 'erp', to: 'plm', both: true },
]" :groups="[
  { id: 'co', en: 'Company', es: 'Empresa', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---
level: 2
---

# PLM - Product Lifecycle Management

<En>

- Integral product lifecycle management
- Phases
  - Conceive
  - Design
    - CAD tools (Computer Aided Design)
  - Realize
    - CAE (Computer Aided Engineering)
  - Service
    - Repair and maintenance

</En>
<Es>

- Gestión integral ciclo vida de productos
  - Fases
    - Concebir
    - Diseñar
    - Fabricar
    - Servir
- Soluciones :
  - Siemens TeamCenter
  - SAP PLM
  - Sopheon
  - ...

</Es>

<En><img src="/images/plm-product-lifecycle-management-en.png" class="absolute mix-blend-multiply" style="left: 55.2%; top: 47.3%; width: 31.9%" /></En>

---

# <T en="PLM - Product Lifecycle Management" es="PLM - Product Lifecycle Management" />

<En>

- Solutions :
  - Siemens TeamCenter
  - SAP PLM
  - Sopheon
  - ...

</En>
<Es>

- Soluciones:
  - Siemens TeamCenter
  - SAP PLM
  - Sopheon
  - ...

</Es>

<img src="/images/plm-product-lifecycle-management-2.png" class="absolute mix-blend-multiply" style="left: 48.7%; top: 35.5%; width: 37.9%" />
<img src="/images/plm-product-lifecycle-management-3.png" class="absolute mix-blend-multiply" style="left: 64.8%; top: 95.4%; width: 22.2%" />

---

# <T en="Enterprise Information Systems" es="Sistemas información empresarial" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :legend="false" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200 },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170 },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170 },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool' },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170 },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170 },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130, focus: true },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170 },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true },
  { from: 'erp', to: 'ecm', both: true },
  { from: 'erp', to: 'scm', both: true },
  { from: 'erp', to: 'bpm', both: true },
  { from: 'erp', to: 'wms', both: true },
  { from: 'erp', to: 'b2b', both: true },
  { from: 'erp', to: 'plm', both: true },
]" :groups="[
  { id: 'co', en: 'Company', es: 'Empresa', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---

# <T en="Relationship with external agents" es="Relaciones con otras empresas" />

<En>

- Some common terms
  - B2B: Business-to-business
  - B2C: Business-to-consumer
  - C2C: Consumer-to-consumer
- Most of e-commerce is B2B
- Information exchange standards:
  - EDI (Electronic Data Interchange)
  - ebXML: XML based technologies for e-commerce

</En>
<Es>

- Algunas siglas en Comercio electrónico
  - B2B: Business-to-business
  - B2C: Business-to-consumer
  - C2C: Consumer-to-contumer
- La mayoría del comercio electrónico es B2B
- Estándares de intercambio:
  - EDI (Electronic Data Interchange)
  - ebXML: Tecnologías de intercambio de comercio electrónico basadas en XML

</Es>

---
level: 2
toc: { en: "Integration (EAI)", es: "Integración (EAI)" }
---

# <T en="Enterprise Application Integration" es="Integración de aplicaciones empresariales" />

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="402" :box-width="150" :legend="false" :nodes="[
  { id: 'crm', en: 'CRM: customer relationship management', es: 'CRM: gestión de relaciones con clientes', x: 430, y: 95, w: 200 },
  { id: 'ecm', en: 'ECM: enterprise content management', es: 'ECM: gestión de contenidos empresariales', x: 215, y: 140, w: 170 },
  { id: 'scm', en: 'SCM: supply chain management', es: 'SCM: gestión de la cadena de suministro', x: 645, y: 140, w: 170 },
  { id: 'erp', en: 'ERP: enterprise resource planning', es: 'ERP: planificación de recursos empresariales', x: 430, y: 180, w: 200, kind: 'tool' },
  { id: 'bpm', en: 'BPM: business process management', es: 'BPM: gestión de procesos de negocio', x: 215, y: 225, w: 170 },
  { id: 'wms', en: 'WMS: warehouse management system', es: 'WMS: sistema de gestión de almacenes', x: 645, y: 225, w: 170 },
  { id: 'b2b', en: 'B2B: ebXML', es: 'B2B: ebXML', x: 335, y: 295, w: 130 },
  { id: 'plm', en: 'PLM: product lifecycle management', es: 'PLM: gestión del ciclo de vida del producto', x: 525, y: 295, w: 170 },
  { id: 'cli', en: 'Clients', es: 'Clientes', x: 430, y: 25, w: 110, kind: 'human' },
  { id: 'emp', en: 'Employees', es: 'Empleados', x: 60, y: 140, w: 110, kind: 'human' },
  { id: 'man', en: 'Management', es: 'Dirección', x: 60, y: 225, w: 110, kind: 'human' },
  { id: 'pro', en: 'Providers', es: 'Proveedores', x: 800, y: 140, w: 110, kind: 'human' },
  { id: 'wh', en: 'Warehouse', es: 'Almacén', x: 800, y: 225, w: 110, kind: 'data' },
  { id: 'oc', en: 'Other companies', es: 'Otras empresas', x: 290, y: 365, w: 110, kind: 'human' },
  { id: 'pr', en: 'Products', es: 'Productos', x: 570, y: 365, w: 110, kind: 'data' },
]" :links="[
  { from: 'cli', to: 'crm', arrow: false },
  { from: 'emp', to: 'ecm', arrow: false },
  { from: 'man', to: 'bpm', arrow: false },
  { from: 'pro', to: 'scm', arrow: false },
  { from: 'wh', to: 'wms', arrow: false },
  { from: 'oc', to: 'b2b', arrow: false },
  { from: 'pr', to: 'plm', arrow: false },
  { from: 'erp', to: 'crm', both: true, connector: true },
  { from: 'erp', to: 'ecm', both: true, connector: true },
  { from: 'erp', to: 'scm', both: true, connector: true },
  { from: 'erp', to: 'bpm', both: true, connector: true },
  { from: 'erp', to: 'wms', both: true, connector: true },
  { from: 'erp', to: 'b2b', both: true, connector: true },
  { from: 'erp', to: 'plm', both: true, connector: true },
]" :groups="[
  { id: 'co', en: 'Company: integrated with EAI', es: 'Empresa: integrada con EAI', nodes: ['crm', 'ecm', 'scm', 'erp', 'bpm', 'wms', 'b2b', 'plm'] },
]" />
</div>

---

# EAI

<En>

- EAI: Enterprise Application Integration
- Glue between different systems
- See:
  - Integration patterns (previous lesson)

</En>
<Es>

- EAI: *Enterprise* *Application* *Integration*
- Software de integración empresarial
- Pegamento entre los diferentes sistemas

</Es>

---
layout: section
---

# <T en="Software product lines" es="Líneas de producto software" />

---

# <T en="Software product lines" es="Líneas de producto software" />

<En>

- Product line: products that share a set of functionalities to satisfy some given market segment
  - Goal:
    - Reduce development effort
    - Improve productivity
    - Evolve from a single product to a product line
    - Strategic reuse

</En>
<Es>

- Línea de producto: productos que comparten un conjunto de funcionalidades para satisfacer un determinado segmento de mercado
  - Objetivo:
    - Reducir esfuerzo de desarrollo
    - Mejorar productividad
    - Evolucionar de producto simple a línea de producto
    - Reutilización estratégica

</Es>

<img src="/images/software-product-lines.jpg" class="absolute mix-blend-multiply" style="left: 30.3%; top: 70.6%; width: 38.0%" />

---

# <T en="Software product lines" es="Líneas de producto software" />

<En>

- Requirements
  - Identify generic solutions to common problems
  - Component based development
  - Generic Platforms
    - Software reuse
    - Generic architecture from which individual product architectures can be derived
  - Automatic system generation

</En>
<Es>

- Requisitos
  - Identificar soluciones genéricas a problemas comunes
  - Desarrollo basado en componentes
  - Plataformas genéricas
    - Reutilización de software (*frameworks*)
    - Arquitectura genérica a partir de la cual se derivan arquitecturas individuales
  - Generación automática de sistemas

</Es>

<En><img src="/images/software-product-lines-2-en.jpg" class="absolute mix-blend-multiply" style="left: 48.0%; top: 70.6%; width: 37.9%" /></En>
<Es><img src="/images/software-product-lines.jpg" class="absolute mix-blend-multiply" style="left: 30.3%; top: 70.6%; width: 38.0%" /></Es>

---
layout: section
---

# <T en="Software and enterprise services" es="Software y servicios empresariales" />

---

# <T en="Towards services" es="De productos a servicios" />

<En>

- Trend towards services
- As a service family
  - Software as a service (SaaS)
  - Platform as a service (PaaS)
  - Infrastructure as a Service (IaaS)
- Microservices
- Service ecosystems

</En>
<Es>

- Tendencia hacia la creación de servicios
- Familia "As a service"
  - Software as a service (SaaS)
  - Platform as a service (PaaS)
  - Infrastructure as a Service (IaaS)
- Microservicios
- Ecosistemas de servicios

</Es>

---

# <T en="Service level terminology" es="Terminología servicios" />

<En>

- Sercice Level Indicators (SLI)
  - Quantitative measure of some aspect of the level of service that is provided
  - Examples: error rate, system throughput, availability
- Service Level Objective (SLO)
  - A target value or range of values for a service level that is measured by an SLI
  - Example: average search request latency should be less than 100 milliseconds
- Service Level Agreement (SLA)
  - An explicit or implicit contract with your users that includes consequences of meeting (or missing) the SLOs they contain.

</En>
<Es>

- Indicador a nivel de servicio (SLI)
  - Medida cuantitativa de algún aspect del servicio que se proporciona
  - Ejemplo: tasa de errores, throughput, disponibilidad
- Objetivo a nivel de servicio (SLO)
  - Valor objetivo o rango de valores para un indicador a nivel de servicio (SLI) que se va a medir
  - Ejemplo: latencia media de peticiones de búsqueda debería ser menor que 100 milisegundos
- Acuerdo a nivel de servicio (SLA)
  - Contrato explícito o implícito con los usuarios que incluye consecuencias si se cumplen (o no) los SLOs

</Es>

<img src="/images/service-level-terminology.png" class="absolute mix-blend-multiply" style="left: 23.9%; top: 96.2%; width: 64.8%" />

---

# <T en="Service governance" es="Gobierno de servicios" />

<En>

- Release management and deployment
  - Reliability and security
  - API management
  - Dependencies
  - Monitoring
- Production support
  - Incidence response
  - On-call rotations
- Cost model
- Client onboarding
  - Documentation
  - Disaster recovery

</En>
<Es>

- Gestión de publicaciones y despliegues
  - Fiabilidad y seguridad
  - Gestión de APIs
  - Dependencias
  - Monitorización
- Soporte a producción
  - Respuesta a incidencias
  - Rotaciones de guardia
- Modelo de costes
- Incorporación de clientes
  - Documentación
  - Recuperación de desastres

</Es>

<En><img src="/images/service-governance-en.png" class="absolute mix-blend-multiply" style="left: 64.9%; top: 78.0%; width: 31.8%" /></En>
<Es><img src="/images/service-governance-es.png" class="absolute mix-blend-multiply" style="left: 53.1%; top: 75.7%; width: 31.8%" /></Es>

---
level: 2
---

# <T en="Software evolution" es="Evolución del Software" />

<En>

- Software evolution
  - Timely updating the software
- Reasons
  - Changes in requisites with time
  - New functionalities or features
  - Changes in environment
  - Errors and bugs
  - Security risks

</En>
<Es>

- Evolución del Software
  - Actualización a lo largo del tiempo del software
- Razones
  - Cambios en los requisitos con el tiempo
  - Nuevas funcionalidades o características
  - Cambios en entorno
  - Errores y bugs
  - Riesgos de seguridad

</Es>

<En><img src="/images/software-evolution-en.jpg" class="absolute mix-blend-multiply" style="left: 46.6%; top: 48.8%; width: 51.7%" /></En>
<Es><img src="/images/software-evolution-es.jpg" class="absolute mix-blend-multiply" style="left: 52.8%; top: 49.8%; width: 47.3%" /></Es>

---

# <T en="Lehman's laws of software evolution" es="Leyes de Lehman - evolución software" />

<En>

- Proposed in 1974 by Manny Lehman
- *Continuing Change*
  - A system must be continually adapted, or it becomes progressively less satisfactory
- *Increasing Complexity*
  - As a system evolves, its complexity increases unless work is done to maintain or reduce it
- Other laws from Lehman's:
  - Continuous growth
  - Conservation of familiarity
  - . . .

</En>
<Es>

- Propuestas en 1974 por Manny Lehnman
- *Cambio continuo*
  - Un sistema debe ser continuamente adaptado o cada vez se hace menos satisfactorio
- *Complejidad creciente*
  - A medida que un sistema evoluciona, su complejidad aumenta salvo que se trabaje para mantenerla o reducirla
- Otras leyes de Lehman:
  - Crecimiento continuo
  - Conservación de familiaridad
  - . . .

</Es>

<En><img src="/images/lehman-s-laws-of-software-evolution-en.jpg" class="absolute mix-blend-multiply" style="left: 84.9%; top: 5.5%; width: 13.0%" /></En>
<Es><img src="/images/lehman-s-laws-of-software-evolution-es.jpg" class="absolute mix-blend-multiply" style="left: 89.5%; top: 8.0%; width: 10.0%" /></Es>
<En><img src="/images/lehman-s-laws-of-software-evolution-2-en.jpg" class="absolute mix-blend-multiply" style="left: 46.0%; top: 56.3%; width: 50.4%" /></En>
<Es><img src="/images/lehman-s-laws-of-software-evolution-2-es.jpg" class="absolute mix-blend-multiply" style="left: 52.7%; top: 71.1%; width: 33.4%" /></Es>

---

# <T en="Sofware refactoring" es="Refactorización de Software" />

<En>

- Restructuring existing software without changing its external behaviour
  - Keep functionality
  - Improve quality attributes
- Goals
  - Avoid code smells
  - Pay technical debt

</En>
<Es>

- Reestructurar el software existente sin cambiar su comportamiento externo
  - Mantener la funcionalidad
  - Mejorar atributos de calidad
- Objetivos
  - Evitar olores de código
  - Pagar/devolver deuda técnica

</Es>

<En><img src="/images/software-refactoring-en.jpg" class="absolute mix-blend-multiply" style="left: 66.7%; top: 55.6%; width: 29.2%" /></En>
<Es><img src="/images/software-refactoring-es.jpg" class="absolute mix-blend-multiply" style="left: 61.9%; top: 62.8%; width: 23.4%" /></Es>

---

# <T en="Legacy projects" es="Proyectos &quot;Legacy&quot; o heredados" />

<En>

- Projects that are difficult to maintain or extend
- Valuable software that you are afraid to change
- Some reasons
  - Unfamiliarity
    - Developed by someone else/some time ago
  - No tests
  - No documentation/outdated documentation
  - Reliance on external resources
  - Short deadlines
- More info:
  - [https://understandlegacycode.com/](https://understandlegacycode.com/)

</En>
<Es>

- Proyectos que son difíciles de mantener o extender
- Software valioso que tienes miedo a cambiar
- Algunas razones
  - Poca familiaridad
    - Desarrollado por otra persona/hace tiempo
  - Sin tests
  - Sin documentación/documentación no actualizada
  - Depende de recursos externos
  - Poco tiempo para cambios
- Más información:
  - [https://understandlegacycode.com/](https://understandlegacycode.com/)

</Es>

<img src="/images/legacy-projects.jpg" class="absolute mix-blend-multiply" style="left: 69.5%; top: 68.2%; width: 16.5%" />

---

# <T en="Behavioral code analysis" es="Análisis de comportamiento de código" />

<En>

- Identify system hotspots
  - Complex components that change frequently
  - Good candidates for refactoring

</En>
<Es>

- Identicar puntos calientes (hotspots)
  - Componentes complejos que cambian frecuentemente
  - Buenos candidatos para refactorizar

</Es>

<En><img src="/images/behavioral-code-analysis-en.png" class="absolute mix-blend-multiply" style="left: 42.9%; top: 50.5%; width: 54.1%" /></En>
<Es><img src="/images/behavioral-code-analysis-es.png" class="absolute mix-blend-multiply" style="left: 27.0%; top: 55.5%; width: 55.6%" /></Es>

---

# <T en="Behavioral code analysis" es="Análisis comportamiento de código" />

<En>

- CodeScene tool: [https://codescene.io/](https://codescene.io/)
  - Includes several tools for behavioral code analysis

</En>
<Es>

- Herramienta CodeScene: [https://codescene.io/](https://codescene.io/)
  - Incluye varias herramientas para análisis

</Es>

<En><img src="/images/behavioral-code-analysis-2-en.jpg" class="absolute mix-blend-multiply" style="left: 15.6%; top: 34.8%; width: 83.4%" /></En>
<Es><img src="/images/behavioral-code-analysis-2-es.jpg" class="absolute mix-blend-multiply" style="left: 15.5%; top: 33.8%; width: 84.2%" /></Es>

---

# <T en="Evolutionary architectures" es="Arquitecturas evolutivas" />

<En>

- Main quality attribute: evolvability
  - Incremental, guided change as a first principle
- Adoption of fitness function

</En>
<Es>

- Soporte a cambio guiado e incremental como primer principio
- Principal atributo de calidad: evolución/*evolvability*
- Adoptar funciones de encaje

</Es>

<En><img src="/images/evolutionary-architectures-en.jpg" class="absolute mix-blend-multiply" style="left: 66.4%; top: 37.6%; width: 30.5%" /></En>
<Es><img src="/images/evolutionary-architectures-es.jpg" class="absolute mix-blend-multiply" style="left: 68.5%; top: 43.5%; width: 28.4%" /></Es>

---
layout: section
hideInToc: true
---

# <T en="End of presentation" es="Fin" />
