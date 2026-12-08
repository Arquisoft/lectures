---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 09 · Modularity / Modularidad
info: Software Architecture – Modularity (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 9
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Modularity" es="Modularidad" />

---
layout: section
---

# <T en="Modules and modularity" es="Módulos y modularidad" />

---

# <T en="Modularity" es="Modularidad" />

<En>

- Decomposing the project in modules at development time
- Modules can be developed independently

</En>
<Es>

- Descomposición de un proyecto en módulos en tiempo de desarrollo
- Los módulos pueden ser desarrollados de forma independiente

</Es>

<img src="/images/building-modularity.jpg" class="absolute right-20 bottom-10 h-64 shadow" />

---

# <T en="Modularity" es="Estilos de modularidad" />

<En>

- Big Ball of Mud
- Modularity definitions
- Modularity recommendations
  - SOLID, Cohesion, Coupling, Connascence, Robustness, Demeter, Fluid interfaces
- Modularity styles
  - Layers
  - Aspect Oriented decomposition
  - Domain based decomposition

</En>
<Es>

- Big Ball of Mud
- Definiciones de modularidad
- Recomendaciones de modularidad
  - SOLID, cohesividad, acoplamiento, conacimiento, robustez, ley de Demeter, interfaces fluidos
- Estilos de modularidad
  - Capas
  - Orientado a aspectos
  - Basados en dominio

</Es>

---
level: 2
---

# Big Ball of Mud

<En>

- *Big Ball of Mud*
  - Described by Foote & Yoder, 1997
- Elements
  - Lots of entities intertwined
- Constraints
  - None

</En>
<Es>

- *Big Ball of Mud* (Gran bola de lodo)
  - Descrito por Foote & Yoder, 1997 (<http://www.laputan.org/mud/>)
- Elementos
  - Un montón de entidades entrelazadas entre sí
- Restricciones
  - Ninguna

</Es>

<img src="/images/ball-of-mud.jpg" class="absolute right-16 top-24 h-56" />

---

# Big Ball of Mud

<En>

- Quality attributes (?)
  - Time-to-market
    - Quick start
      - It is possible to start without defining an architecture
      - Incremental piecemeal methodology
    - Solve problems on demand
  - Cost
    - Cheap solution for short-term projects

</En>
<Es>

- ¿Atributos de calidad?
  - Time-to-market
    - Arranque rápido
      - Comenzar a desarrollar sin arquitectura
    - Resolver problemas bajo demanda
  - Coste
    - Solución barata a corto plazo
    - Adecuado para algunos problemas
      - "No todos los cobertizos necesitan columnas de mármol"

</Es>

<img src="/images/ball-of-mud.jpg" class="absolute right-16 bottom-10 h-48" />

---

# Big Ball of Mud

<En>

- Problems
  - High Maintenance costs
  - Low flexibility at some given point
    - At the beginning, it can be very flexible
    - After some time, a change can be dramatic
  - Inertia
    - When the system becomes a *Big Ball of Mud* it is very difficult to convert it to another thing
      - A few *prestigious* developers know where to touch
      - *Clean* developers run away from these systems

</En>
<Es>

- Problemas
  - Mantenimiento muy caro
  - Poca flexibilidad a partir de una etapa
    - Al inicio puede ser muy flexible
    - A partir de un punto, un cambio = dramático
  - Inercia
    - Cuando el sistema se convierte en *Big Ball of Mud* es difícil transformarlo en otra cosa
      - Pocos desarrolladores "con prestigio" saben dónde tocar
      - Los desarrolladores "limpios" huyen

</Es>

---

# Big Ball of Mud

<En>

- Some reasons
  - Throwaway code:
    - You need an immediate fix for a small problem, a quick prototype or proof of concept
    - When it is good enough, you ship it
  - Piecemeal growth
  - Cut/Paste reuse
    - Bad code reproduced in lots of places
  - Anti-patterns and technical debt
    - Bad smells
    - Not following clean code/architecture

</En>
<Es>

- Razones
  - Código de usar y tirar
  - Crecimiento improvisado
    - Necesidad de que siga funcionando
  - Reutilización mediante cortar/pegar
    - Código malo se reproduce en muchos sitios
  - Antipatrones y deuda técnica
    - Malos olores (bad smells)
    - Código/arquitectura

</Es>

---
level: 2
toc: { en: "Modules", es: "Módulos" }
---

# <T en="Definitions of modules" es="Definiciones de módulos" />

<En>

- Module
  - Piece of software the offers a set of responsibilities
  - It makes sense at building time (not at runtime)
  - Separates interface from body
- Interface
  - Describes what is a module
  - How to use it ≈ Contract
- Body
  - How it is implemented

</En>
<Es>

- Módulo:
  - Pieza de software que ofrece conjunto de responsabilidades
  - Sentido en tiempo de desarrollo (no ejecución)
  - Separa interfaz del cuerpo
- Interfaz
  - Describe qué es el módulo
  - Cómo utilizarlo ≈ Contrato
- Cuerpo
  - Cómo está implementado

</Es>

<div class="iceberg">
  <div class="water" />
  <div class="ice"><div class="if"><T en="Interface" es="Interfaz" /></div><div class="body"><T en="Body (Implementation)" es="Cuerpo (Implementación)" /></div></div>
  <div class="cap"><T en="Module" es="Módulo" /></div>
</div>

<style>
.iceberg { position: absolute; right: 4rem; top: 9rem; width: 12rem; font-family: Georgia, serif; font-size: 0.75rem; text-align: center; }
.iceberg .ice { position: relative; height: 11rem; background: linear-gradient(#eef0f8 18%, #8d8dbf); border: 1.5px solid #333; border-radius: 45% 40% 50% 45% / 25% 25% 60% 55%; }
.iceberg .water { position: absolute; left: -1.5rem; right: -1.5rem; top: 2rem; border-top: 1.5px solid #6a6aaa; z-index: 1; }
.iceberg .if { padding-top: 0.5rem; }
.iceberg .body { padding-top: 3rem; }
.iceberg .cap { margin-top: 0.3rem; }
</style>

---

# <T en="Modular decomposition" es="Descomposición modular" />

<En>

- Relationship: *is-part-of*
- Constraints
  - No cycles are allowed
  - Usually, a module can only have one parent
- Several representations

</En>
<Es>

- Relación: *es-parte-de*
- Restricciones
  - No puede haber ciclos
  - Normalmente, un módulo solo puede tener un padre
- Varias representaciones

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="900" :height="225" :box-width="96" :legend="false" :nodes="[
  { id: 's', en: 'System', es: 'Sistema', x: 205, y: 30 },
  { id: 'a', en: 'Subsystem A', es: 'Subsistema A', x: 100, y: 110 },
  { id: 'b', en: 'Subsystem B', es: 'Subsistema B', x: 310, y: 110 },
  { id: 'a1', en: 'Subsystem A1', es: 'Subsistema A1', x: 50, y: 190, w: 92 },
  { id: 'a2', en: 'Subsystem A2', es: 'Subsistema A2', x: 150, y: 190, w: 92 },
  { id: 'b1', en: 'Subsystem B1', es: 'Subsistema B1', x: 260, y: 190, w: 92 },
  { id: 'b2', en: 'Subsystem B2', es: 'Subsistema B2', x: 360, y: 190, w: 92 },
  { id: 'na1', en: 'Subsystem A1', es: 'Subsistema A1', x: 580, y: 125, w: 120 },
  { id: 'na2', en: 'Subsystem A2', es: 'Subsistema A2', x: 580, y: 180, w: 120 },
  { id: 'nb1', en: 'Subsystem B1', es: 'Subsistema B1', x: 770, y: 125, w: 120 },
  { id: 'nb2', en: 'Subsystem B2', es: 'Subsistema B2', x: 770, y: 180, w: 120 },
]" :links="[
  { from: 's', to: 'a', arrow: false }, { from: 's', to: 'b', arrow: false },
  { from: 'a', to: 'a1', arrow: false }, { from: 'a', to: 'a2', arrow: false },
  { from: 'b', to: 'b1', arrow: false }, { from: 'b', to: 'b2', arrow: false },
]" :groups="[
  { id: 'ga', en: 'Subsystem A', es: 'Subsistema A', nodes: ['na1', 'na2'] },
  { id: 'gb', en: 'Subsystem B', es: 'Subsistema B', nodes: ['nb1', 'nb2'] },
  { id: 'gs', en: 'System', es: 'Sistema', nodes: ['ga', 'gb'] },
]" />
</div>

---

# <T en="Modularity provides some quality attributes" es="Atributos calidad gracias a modularidad" />

<En>

- Communication
  - Communicate the general aspect of the system
- Maintainability
  - Facilitates changes and extensions
  - Localized functionality
- Simplicity
  - A module only exposes an interface - less complexity
- Reusability
  - Modules can be used in other contexts
  - Product lines
- Independence
  - Modules can be developed by different teams

</En>
<Es>

- Facilidad de comunicación
  - Facilita la comunicación del aspecto general del sistema
- Minimiza complejidad
  - Cada módulo expone sólo interfaz
- Extensibilidad, mantenimiento
  - Facilita cambios y modificaciones
  - Funcionalidad localizada
- Reusabilidad
  - Módulos que pueden usarse en otros contextos
  - Líneas de productos
- Independencia
  - Desarrollo de módulos por diferentes equipos

</Es>

---

# <T en="Modularity challenges" es="Retos modularidad" />

<En>

- Bad decomposition can augment complexity
- Dependency management
  - Third parties modules can affect evolution
- Team organization
  - Modules decomposition affects team organization
- Decision: Develop vs buy
  - COTS/FOSS modules

</En>
<Es>

- Mala descomposición puede aumentar complejidad
- Gestión de dependencias
  - Módulos de terceras partes pueden afectar evolución
- Disposición del equipo
  - Descomposición puede afectar desarrollo y organización del equipo
- Decisión: comprar vs desarrollar
  - Módulos COTS/FOSS

</Es>

---

# <T en="Modularity recommendations" es="Recomendaciones modularidad" />

- <T en="SOLID design principles" es="Principios SOLID" />
- <T en="Cohesion" es="Cohesividad" />
- <T en="Coupling" es="Acoplamiento" />
- <T en="Connascence" es="Conacimiento" />
- <T en="Robustness: Postel's law" es="Robustez: Ley de Postel" />
- <T en="Demeter's Law" es="Ley de Demeter" />
- <T en="Fluid interfaces" es="Interfaces fluidos" />

---
layout: section
---

# <T en="Design principles" es="Principios de diseño" />

---
level: 2
toc: { en: "SOLID", es: "SOLID" }
---

# <T en="SOLID design principles" es="Recomendaciones modularidad" />

<En>

- SOLID principles can be applied to classes and modules
  - <b class="text-red-700">S</b>RP (Single Responsibility Principle)
  - <b class="text-red-700">O</b>CP (Open-Closed Principle)
  - <b class="text-red-700">L</b>SP (Liskov Substitution Principle)
  - <b class="text-red-700">I</b>SP (Interface Segregation Principle)
  - <b class="text-red-700">D</b>IP (Dependency Inversion Principle)

</En>
<Es>

- Principios SOLID
  - Pueden utilizarse para clases/módulos
  - <b class="text-red-700">S</b>RP (Single Responsibility Principle)
  - <b class="text-red-700">O</b>CP (Open-Closed Principle)
  - <b class="text-red-700">L</b>SP (Liskov Substitution Principle)
  - <b class="text-red-700">I</b>SP (Interface Segregation Principle)
  - <b class="text-red-700">D</b>IP (Dependency Inversion Principle)

</Es>

<div class="absolute right-20 bottom-10 text-center text-xs font-serif"><img src="/images/robert-martin.png" class="h-36 mx-auto" />Robert C. Martin</div>

---

# (S)ingle Responsibility

<En>

- A module must have one responsibility
  - Responsibility = A reason to change
  - No more than one reason to change a module
    - Otherwise, responsibilities are mixed and coupling increases

</En>
<Es>

- Un módulo debe tener una única responsabilidad
  - Responsabilidad = motivo para cambiar
  - No debe haber más de un motivo para cambiar un módulo
    - Si no, las responsabilidades se mezclan y acoplan

</Es>

<div class="absolute left-24 right-24 bottom-14 flex items-center justify-between">
  <img src="/images/swiss-knife.jpg" class="h-36" />
  <span class="text-xl font-serif">vs</span>
  <div class="flex items-end gap-3">
    <img src="/images/screwdriver.jpg" class="h-20" />
    <img src="/images/allen-key.jpg" class="h-16" />
    <img src="/images/knife.png" class="h-16" />
    <img src="/images/compass.jpg" class="h-16" />
    <img src="/images/scissors-modularity.png" class="h-16" />
  </div>
</div>

---

# <T en="(O)pen/Closed principle" es="(O)pen/Closed" />

<En>

- Open for extension
  - The module must adapt to new changes
  - Change/adapt the behavior of a module
- Closed for modification
  - Changes can be done without changing the module
  - Without modifying source code, binaries, etc

</En>
<Es>

- Abierto para extender
  - El módulo puede adaptarse a nuevos cambios
  - Cambiar/adaptar comportamiento del módulo
- Cerrado para modificar
  - Los cambios pueden realizarse sin modificar el módulo
  - Cambiar sin modificar código fuente, binarios, etc.

</Es>

<div class="mt-6 border border-black bg-gray-100 px-3 py-1 font-serif shadow">
<T en="It should be easy to change the behaviour of a module without changing the source code of that module" es="Debe ser sencillo cambiar comportamiento de un módulo sin cambiar su código fuente o tener que recompilar" />
</div>

<div class="absolute right-12 bottom-8 text-xs font-mono"><a href="http://blog.8thlight.com/uncle-bob/2013/03/08/AnOpenAndClosedCase.html">http://blog.8thlight.com/uncle-bob/2013/03/08/AnOpenAndClosedCase.html</a></div>

---

# <T en="(L)iskov Substitution" es="Principio sustitución Liskov" />

<div class="pr-40">

<En>

- Subtypes must follow supertypes contract
  - B is a subtype of A when:
    - $\forall x \in A$, if there is a property Q such that Q(x) then $\forall y \in B$, Q(y)

<br>

- *"Derived types must be completely substitutable by their base types"*
- Common mistakes:
  - Inherit and modify behaviour of base class
  - Add functionality to supertypes that subtypes don't follow

</En>
<Es>

- Los subtipos deben seguir el contrato de los supertipos
  - Un tipo B es un subtipo de A cuando:
    - $\forall x \in A$, si hay una propiedad Q tal que Q(x) entonces $\forall y \in B$, Q(y)

<br>

- *"Los tipos derivados deben ser completamente sustituibles por los tipos base"*
- Errores habituales:
  - Heredar y modificar comportamiento clase base
  - Añadir funcionalidad a supertipos que los subtipos no cumplen

</Es>

</div>

<div class="liskov">
  <div>A</div><div class="tri">△</div><div class="line" /><div>B</div>
</div>

<style>
.liskov { position: absolute; right: 5rem; top: 6rem; display: flex; flex-direction: column; align-items: center; font-family: Georgia, serif; }
.liskov > div:not(.tri):not(.line) { border: 1px solid #333; width: 6rem; text-align: center; padding: 0.15rem; }
.liskov .tri { line-height: 0.8; }
.liskov .line { width: 0; height: 1rem; border-left: 1px solid #333; }
</style>

---

# (I)nterface Segregation

<En>

- Clients must not depend on unused methods
  - Better to have small and cohesive interfaces
  - Otherwise ⇒ non desired dependencies
    - If a module depends on non-used functionalities and these functionalities change, it can be affected

</En>
<Es>

- Clientes no deben depender de métodos que no usan
  - Mejor utilizar interfaces pequeños y cohesivos
  - En caso contrario ⇒ dependencias no deseadas
    - Si un módulo depende de funciones que no utiliza y éstas cambian se ve afectado

</Es>

<div class="absolute left-12 bottom-6 w-[640px]">
<DragDiagram :width="700" :height="185" :box-width="130" :nodes="[
  { id: 'ca', en: 'ClientA', es: 'ClienteA', x: 75, y: 40 },
  { id: 'cb', en: 'ClientB', es: 'ClienteB', x: 75, y: 145 },
  { id: 'ia', en: 'InterfaceA: methodA1(), methodA2()', es: 'InterfazA: metodoA1(), metodoA2()', x: 300, y: 40, w: 170, kind: 'interface' },
  { id: 'ib', en: 'InterfaceB: methodB1(), methodB2()', es: 'InterfazB: metodoB1(), metodoB2()', x: 300, y: 145, w: 170, kind: 'interface' },
  { id: 'sv', en: 'Service: methodA1(), methodA2(), methodB1(), methodB2()', es: 'Servicio: metodoA1(), metodoA2(), metodoB1(), metodoB2()', x: 610, y: 92, w: 170 },
]" :links="[
  { from: 'ca', to: 'ia', en: 'uses', es: 'usa', dashed: true },
  { from: 'cb', to: 'ib', en: 'uses', es: 'usa', dashed: true },
  { from: 'sv', to: 'ia', en: 'implements', es: 'implementa' },
  { from: 'sv', to: 'ib', en: 'implements', es: 'implementa' },
]" />
</div>
<img src="/images/cables.png" class="absolute right-16 bottom-8 h-40" />

---

# (D)ependency Inversion

<En>

- Invert conventional dependencies
  - *High-level modules should not depend on low-level modules*
    - *Both should depend on abstractions*
  - *Abstractions should not depend upon details.*
    - *Details should depend upon abstractions*
- Can be accomplished using dependency injection or several patterns like plugin, service locator, etc.

</En>
<Es>

- Módulos alto nivel no dependen de módulos bajo nivel
  - Todos dependen de abstracciones
- Las abstracciones no dependen de los detalles
- Puede obtenerse mediante inyección de dependencias, o con otros patrones como plugin, service locator, etc.

</Es>

<div class="absolute right-12 bottom-8 text-xs font-mono text-right">
<a href="http://www.objectmentor.com/resources/articles/dip.pdf">http://www.objectmentor.com/resources/articles/dip.pdf</a><br>
<a href="http://martinfowler.com/articles/dipInTheWild.html">http://martinfowler.com/articles/dipInTheWild.html</a>
</div>

---

# (D)ependency Inversion

<En>

- Lowers coupling
- Facilitates unit testing
  - Substituting low level modules by test doubles
- Related with:
  - Dependency injection and Inversion of Control
    - Frameworks: Spring, Guice, etc.

</En>
<Es>

- Minimiza acoplamiento
- Facilita creación de pruebas unitarias
  - Sustituir módulos de bajo nivel por dobles de pruebas
- Inyección de dependencias
  - Varios frameworks: Spring, Guice, etc.

</Es>

<img src="/images/dont-call-us.jpg" class="absolute right-20 bottom-10 h-32" />

---
level: 2
---

# <T en="Cohesion" es="Cohesividad" />

<En>

- Cohesion = Degree to which the elements of a module work together
- It is recommended to have high cohesion
  - Each module must solve one functionality
  - Granularity
    - Modules must be released and reused independently
  - It should be possible to test each module separately

</En>
<Es>

- Cohesividad = grado en el que los elementos de un módulo están relacionados
- Se recomienda alta cohesividad
  - Cada módulo debe resolver una funcionalidad
  - Granularidad
    - Módulos que puedan entregarse y reutilizarse de forma independiente
  - Cada módulo debe poder probarse por separado

</Es>

<img src="/images/brick.jpg" class="absolute right-16 bottom-10 h-28" />

---

# <T en="Cohesion metric LCOM" es="Métrica de cohesividad LCOM" />

<En><img src="/images/lcom-en.png" class="mx-auto h-[25rem] -mt-4" /></En>
<Es><img src="/images/lcom-es.png" class="mx-auto h-[25rem] -mt-4" /></Es>

---

# <T en="Cohesion principles" es="Principios de cohesividad" />

- REP - Reuse/Release Equivalence Principle
- CCP - Common Closure Principle
- CRP - Common Reuse Principle

<div class="absolute right-20 bottom-10 text-center text-xs font-serif"><img src="/images/robert-martin.png" class="h-36 mx-auto" />Robert C. Martin</div>

---

# <span class="text-base">REP</span><br><T en="Reuse/Release Equivalence Principle" es="Reuse/Release Equivalence Principle" />

<En>

- The granule of reuse is the granule of release
  - In order to reuse an element in practice, it is necessary to publish it in a release system of some kind
    - Release version management: numbers/names
- All related entities must be released together
  - Group entities for reuse

</En>
<Es>

- Equivalencia entre reutilización/release
  - Solo pueden reutilizarse de forma efectiva los componentes publicados mediante releases
  - Para reutilizar de forma adecuada un elemento es necesario publicarlo en algún sistema de gestión de releases
- Todas las entidades relacionadas deben agruparse para ser publicadas conjuntamente
  - Las entidades se agrupan para ser reutilizadas

</Es>

---

# <span class="text-base">CCP</span><br>Common Closure Principle

<En>

- Gather in a module entities that change for the same reasons and at the same time
  - Entities that change together belong together
    - Goal: limit the dispersion of changes among release modules
      - Changes must affect the smallest number of released modules
  - Entities within a module must be cohesive
    - Group entities for maintenance

</En>
<Es>

- Principio de cierre común
- Juntar en un módulo las entidades que cambian por las mismas razones y al mismo tiempo
  - Las entidades que cambian juntas deben pertenecer al mismo módulo
    - Objetivo: limitar la dispersión de cambios entre releases de módulos
      - Los cambios deben afectar al menor número de módulos publicados
  - Las entidades de un módulo deben ser cohesivas
    - Agrupar entidades para facilitar mantenimiento

</Es>

<div class="absolute right-10 bottom-10 border border-black px-2 text-sm font-serif">
<T en="Note: Similar to SRP (Single Responsibility Principle), but for modules" es="Nota: similar a SRP (Single Responsibility Principle), pero para módulos" />
</div>

---

# <span class="text-base">CRP</span><br>Common Reuse Principle

<En>

- Modules should only depend on entities they need
  - *They shouldn't depend on things they don't need*
  - Otherwise, a consumer may be affected by changes on entities that is not using
- Split entities in modules to avoid unneeded releases

</En>
<Es>

- Principio de reutilización común
- Módulos solo dependen de entidades que necesiten
  - *No deberían depender de cosas que no necesiten*
  - En caso contrario, un consumidor se verá afectado por cambios de entidades que no usa
- Dividir entidades en módulos para evitar releases innecesarias

</Es>

<DragDiagram class="mt-2" :width="900" :height="175" :box-width="110" :legend="false" :nodes="[
  { id: 'c1', en: 'Client', es: 'Cliente', x: 60, y: 94 },
  { id: 'e1', en: 'Entity 1', es: 'Entidad 1', x: 300, y: 69 },
  { id: 'e2', en: 'Entity 2', es: 'Entidad 2', x: 300, y: 124 },
  { id: 'c2', en: 'Client', es: 'Cliente', x: 520, y: 69 },
  { id: 'f1', en: 'Entity 1', es: 'Entidad 1', x: 790, y: 56 },
  { id: 'f2', en: 'Entity 2', es: 'Entidad 2', x: 790, y: 139 },
]" :links="[
  { from: 'c1', to: 'e1', en: 'uses entity 1', es: 'usa entidad 1' },
  { from: 'c2', to: 'f1', en: 'uses entity 1', es: 'usa entidad 1' },
]" :groups="[
  { id: 'ma', en: 'Module A', es: 'Módulo A', nodes: ['e1', 'e2'] },
  { id: 'ma2', en: 'Module A', es: 'Módulo A', nodes: ['f1'] },
  { id: 'mb2', en: 'Module B', es: 'Módulo B', nodes: ['f2'] },
]" />

<div class="absolute left-14 bottom-8 border border-black px-2 text-sm font-serif">
<T en="Note: This principle is related with the ISP (Interface Segregation Principle)" es="Nota: este principio se relaciona con ISP (Interface Segregation Principle)" />
</div>

---

# <T en="Tension diagram between component cohesion" es="Diagrama de tensión cohesividad de componentes" />

<div class="tension">
  <div class="c rep">REP<br><T en="Group for reuse" es="Agrupar para reutilizar" /></div>
  <div class="c ccp">CCP<br><T en="Group for maintenance" es="Agrupar para mantenimiento" /></div>
  <div class="c crp">CRP<br><T en="Split to avoid unneeded releases" es="Dividir para evitar releases innecesarias" /></div>
  <div class="l top"><T en="Too many unneeded releases" es="Demasiadas releases innecesarias" /></div>
  <div class="l left"><T en="Too many components to change" es="Demasiados componentes a cambiar" /></div>
  <div class="l right"><T en="Hard to reuse" es="Difícil de reutilizar" /></div>
  <svg viewBox="0 0 400 260"><path d="M95 55 H305 M80 85 L175 200 M320 85 L225 200" /></svg>
  <div class="legend">REP: Reuse/Release Equivalence Principle<br>CCP: Common Closure Principle<br>CRP: Common Reuse Principle</div>
</div>

<style>
.tension { position: relative; width: 25rem; height: 16rem; margin: 0 auto; font-family: Arial; font-size: 0.65rem; text-align: center; }
.tension svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.tension svg path { stroke: #4f4c9f; stroke-width: 2; fill: none; }
.tension .c { position: absolute; width: 6rem; height: 6rem; border-radius: 50%; background: #4f4c9f; color: white; display: flex; flex-direction: column; justify-content: center; padding: 0.4rem; z-index: 1; }
.tension .rep { left: 0; top: 0; }
.tension .ccp { right: 0; top: 0; }
.tension .crp { left: 50%; transform: translateX(-50%); bottom: 0; }
.tension .l { position: absolute; width: 7rem; }
.tension .l.top { left: 9rem; top: 1.2rem; }
.tension .l.left { left: 1rem; top: 8.5rem; }
.tension .l.right { right: 1rem; top: 8.5rem; }
.tension .legend { position: absolute; right: -16rem; top: 4rem; border: 1px solid #333; padding: 0.2rem; font-size: 0.55rem; text-align: left; }
</style>

---
level: 2
---

# <T en="Coupling" es="Acoplamiento" />

<En>

- Coupling = Degree of interdependence between software modules
  - Low coupling ⇒ Improves modifiability
- Independent deployment of each module
  - Stability against changes in other modules

</En>
<Es>

- Acoplamiento = grado de interdependencia entre módulos de software
  - Menor acoplamiento ⇒ facilita modificabilidad
- Despliegue independiente de cada módulo
  - Estabilidad frente a cambios de otros módulos

</Es>

<div class="absolute right-48 bottom-14 flex items-end gap-6"><img src="/images/wall.png" class="h-28" /><img src="/images/door.jpg" class="h-32" /></div>

---

# <T en="Coupling principles" es="Principios de acoplamiento" />

- ADP - Acyclic dependencies principle
- SDP - Stable dependencies principle
- SAP - Stable abstractions principle

<div class="absolute right-20 top-16 text-center text-xs font-serif"><img src="/images/robert-martin.png" class="h-36 mx-auto" />Robert C. Martin</div>

---

# ADP - Acyclic Dependencies Principle

<En>

- The dependency structure for released modules must be a Directed Acyclic Graph (DAG)
  - Avoid cycles
  - A cycle can make a single change very difficult
    - Lots of modules are affected
    - Problem to work-out the building order

</En>
<Es>

- La estructura de dependencias de módulos debe formar un grafo dirigido acíclico
  - Evitar ciclos
  - Un ciclo puede hacer un pequeño cambio muy difícil
    - Muchos módulos pueden verse afectados
    - Problema para identificar el orden de construcción

</Es>

<div class="mt-6 inline-block border border-black px-2 font-serif text-sm">
<T en="NOTE: Cycles can be avoided using the DIP (Dependency Inversion Principle)" es="NOTA: los ciclos pueden evitarse mediante el DIP (Dependency Inversion Principle)" />
</div>

<div class="absolute right-12 bottom-8 text-xs"><a href="http://wiki.c2.com/?AcyclicDependenciesPrinciple">http://wiki.c2.com/?AcyclicDependenciesPrinciple</a></div>

---

# SDP - Stable Dependencies Principle

<En>

- The dependencies between components in a design should be in the direction of stability
  - A component should only depend upon components that are more stable than it is
- Stability = fewer reasons to change

</En>
<Es>

- Dependencias entre componentes deben ir en dirección de estabilidad
  - De menos estables a más estables
  - Un componente debería depender de componentes más estables que él
- Más estabilidad = menos razones para cambio

</Es>

<div class="grid grid-cols-2 gap-8 mt-2 text-sm text-center">
<div>
<DragDiagram :width="420" :height="140" :box-width="120" :legend="false" :nodes="[
  { id: 'a', en: 'Component A', es: 'Componente A', x: 70, y: 25 },
  { id: 'b', en: 'Component B', es: 'Componente B', x: 210, y: 25 },
  { id: 'c', en: 'Component C', es: 'Componente C', x: 350, y: 25 },
  { id: 'x', en: 'Component X', es: 'Componente X', x: 210, y: 115 },
]" :links="[{ from: 'a', to: 'x' }, { from: 'b', to: 'x' }, { from: 'c', to: 'x' }]" />
<T en="X is stable: 3 components depend on it, and it depends on no component" es="X es estable: 3 componentes dependen de él, y él no depende de ninguno" />
</div>
<div>
<DragDiagram :width="420" :height="140" :box-width="120" :legend="false" :nodes="[
  { id: 'y', en: 'Component Y', es: 'Componente Y', x: 210, y: 25 },
  { id: 'a', en: 'Component A', es: 'Componente A', x: 70, y: 115 },
  { id: 'b', en: 'Component B', es: 'Componente B', x: 210, y: 115 },
  { id: 'c', en: 'Component C', es: 'Componente C', x: 350, y: 115 },
]" :links="[{ from: 'y', to: 'a' }, { from: 'y', to: 'b' }, { from: 'y', to: 'c' }]" />
<T en="Y is unstable: it depends on 3 components, so it has 3 reasons to change" es="Y es inestable: depende de 3 componentes, por eso tiene 3 razones para cambiar" />
</div>
</div>

---

# <T en="Stability metrics" es="Midiendo la estabilidad" />

<div class="grid grid-cols-[5fr_4fr] gap-6">
<div>

<En>

- *Fan-in*: incoming dependencies
- *Fan-out*: outgoing dependencies
- Instability: $I = \dfrac{\mathit{Fan_{out}}}{\mathit{Fan_{in}} + \mathit{Fan_{out}}}$
  - From 0 (stable) to 1 (unstable)
- **SDP: dependencies go from higher instability to lower instability.**

</En>
<Es>

- *Fan-in*: dependencias de entrada
- *Fan-out*: dependencias de salida
- Inestabilidad: $I = \dfrac{\mathit{Fan_{out}}}{\mathit{Fan_{in}} + \mathit{Fan_{out}}}$
  - De 0 (estable) a 1 (inestable)
- **SDP: las dependencias van de más inestabilidad a menos inestabilidad.**

</Es>

<div class="text-sm -mt-2 w-80">

| | *Fan-in* | *Fan-out* | $I$ |
|---|:-:|:-:|:-:|
| Ca | 0 | 2 | 1 |
| Cb | 0 | 1 | 1 |
| Cc | 3 | 1 | 1/4 |
| Cd | 1 | 0 | 0 |

</div>

</div>
<div>
<DragDiagram :width="400" :height="240" :box-width="60" :legend="false" :nodes="[
  { id: 'q', en: 'q', es: 'q', x: 60, y: 55 },
  { id: 'r', en: 'r', es: 'r', x: 140, y: 55 },
  { id: 's', en: 's', es: 's', x: 320, y: 55 },
  { id: 't', en: 't', es: 't', x: 60, y: 200 },
  { id: 'u', en: 'u', es: 'u', x: 140, y: 200 },
  { id: 'v', en: 'v', es: 'v', x: 320, y: 200 },
]" :links="[
  { from: 'q', to: 't' }, { from: 'r', to: 'u' }, { from: 's', to: 'u' }, { from: 'u', to: 'v' },
]" :groups="[
  { id: 'ca', en: 'Ca', es: 'Ca', nodes: ['q', 'r'] },
  { id: 'cb', en: 'Cb', es: 'Cb', nodes: ['s'] },
  { id: 'cc', en: 'Cc', es: 'Cc', nodes: ['t', 'u'] },
  { id: 'cd', en: 'Cd', es: 'Cd', nodes: ['v'] },
]" />

</div>
</div>

<div class="absolute right-12 bottom-6 text-xs"><a href="http://wiki.c2.com/?StableDependenciesPrinciple">http://wiki.c2.com/?StableDependenciesPrinciple</a></div>

---

# SAP - Stable Abstractions Principle

<En>

- A module should be as abstract as it is stable
  - Packages that are maximally stable should be maximally abstract.
  - Instable packages should be concrete

</En>
<Es>

- Un módulo debería ser tan abstracto como estable
  - Los paquetes con máximo de estabilidad deberían tener máximo de abstracción
  - Paquetes poco estables deberían ser concretos

</Es>

<En><img src="/images/sap-en.png" class="mx-auto h-56" /></En>
<Es><img src="/images/sap-es.png" class="mx-auto h-56" /></Es>

---
level: 2
---

# <T en="Connascence" es="Conacimiento (Connascence)" />

<En>

- Things that are born and grow together
- A change in one requires others to be modified to maintain the system correct
  - Indicates problems to change - affects modifiability
  - A vocabulary to talk about coupling
  - Combines coupling and cohesion
- Several types of connascence
  - Static = can be detected with static analysis
  - Dynamic = detected at runtime

</En>
<Es>

- Conacimiento = cosas que nacen y crecen conjuntas
- Un cambio en una requiere que otras sean modificadas para mantener la corrección del sistema
  - Puede indicar la dificultad de cambio
  - Vocabulario para hablar sobre acoplamiento
  - Combina acoplamiento y cohesividad

</Es>

<img src="/images/stork.jpg" class="absolute right-24 bottom-16 h-32" />
<div class="absolute right-12 bottom-8 text-xs"><T en="More info" es="Más información" />: <a href="https://connascence.io/">https://connascence.io/</a></div>

---

# <T en="Static connascence" es="Conacimiento estático" />

<div class="grid grid-cols-[1fr_1fr] gap-4">
<div class="text-sm">

<En>

- Of name
  - Several components must agree on the same name
- Of type
  - Several components must agree on the same type
- Of meaning
  - Several components must agree on a meaning
  - Example: magical constants
- Of position
  - Several components must agree on a position
  - Example: arguments with same type
- Of algorithm
  - Several components must agree on an algorithm
  - Example: Same hash function to encrypt/decrypt

</En>
<Es>

- De nombre
  - Varios componentes deben acordar el mismo nombre
- De tipo
  - Varios componentes deben acordar el mismo tipo
- De significado
  - Varios componentes deben acordar un mismo significado
  - Ejemplo: constantes mágicas
- De posición
  - Varios componentes deben acordar un orden o posición
  - Ejemplo: argumentos con mismo tipo
- De algoritmo
  - Varios componentes deben acordar un mismo algoritmo
  - Ejemplo: misma función hash para encriptar/desencriptar

</Es>

</div>
<div class="text-xs mt-8">

```java
public class Time {
 int _hour; int _min; int _sec;
 public Time(int hour, int min, int sec) {
  _hour = hour ;
  _minute = minute ;
  _second = second ;
 }
 public String display() {
  return _hour + ":" + _min + ":" + _sec ;
 }
}
public class Client {
 val noon = Time(12,0,0);
 . . .
}
```

</div>
</div>

<img src="/images/stork.jpg" class="absolute right-6 top-2 h-16" />

---

# <T en="Dynamic connascence" es="Conacimiento dinámico" />

<div class="grid grid-cols-[1fr_1fr] gap-4">
<div>

<En>

- Of execution
  - The order of execution is important
- Of timing
  - When the timing is important
  - Example: race conditions
- Of values
  - Several values must change together
- Of identity
  - Multiple components must reference the same entity

</En>
<Es>

- De ejecución
  - Varios componentes deben acordar un determinado orden de ejecución
- De tiempo
  - El tiempo en que se ejecuta algo es importante
  - Ejemplo: condiciones de carrera (race conditions)
- De valor
  - Varios valores deben cambiar de forma conjunta
- De identidad
  - Múltiples componentes deben referenciar la misma entidad

</Es>

</div>
<div class="text-xs mt-6">

```java
Email email = new Email();
email.setRecipient("foo@example.comp");
email.setSender("me@mydomain.com");
email.send();
email.setSubject("Hello World");
```

</div>
</div>

<img src="/images/stork.jpg" class="absolute right-6 top-2 h-16" />

---

# <T en="3 properties of connascence" es="3 propiedades de conacimiento" />

<En>

- Degree
  - Number of elements affected by connascence
- Locality
  - Distance between those elements
    - Same function?, same class?, same package? ...
- Strength
  - Easy with which it can refactored

</En>
<Es>

- Grado
  - Nº de elementos afectados por conacimiento
- Localización
  - Distancia entre dichos elementos
    - ¿Misma función?, ¿misma clase?, ¿mismo paquete? ...
- Fuerza
  - Facilidad con la que puede ser refactorizado

</Es>

<img src="/images/stork.jpg" class="absolute right-16 top-16 h-28" />

---

# <T en="Types of connascence" es="Tipos de conacimiento" />

<div class="conn-types">
  <div class="strength"><span>−</span><div class="bar" /><span>+</span><div class="lbl"><T en="Strength" es="Fuerza" /></div></div>
  <table><tbody>
    <tr><td rowspan="5" class="grp"><b><T en="Static" es="Estático" /></b><br><T en="Can be detected with static analysis" es="Puede ser detectado con análisis estático de código (sin ejecución)" /></td><td><T en="Of name" es="De nombre" /></td></tr>
    <tr><td><T en="Of type" es="De tipo" /></td></tr>
    <tr><td><T en="Of meaning" es="De significado" /></td></tr>
    <tr><td><T en="Of position" es="De posición" /></td></tr>
    <tr><td><T en="Of algorithm" es="De algoritmo" /></td></tr>
    <tr><td rowspan="4" class="grp"><b><T en="Dynamic" es="Dinámico" /></b><br><T en="Detected at runtime" es="Se detecta en tiempo de ejecución" /></td><td><T en="Of execution" es="De ejecución" /></td></tr>
    <tr><td><T en="Of timing" es="De tiempo" /></td></tr>
    <tr><td><T en="Of value" es="De valor" /></td></tr>
    <tr><td><T en="Of identity" es="De identidad" /></td></tr>
  </tbody></table>
</div>

<img src="/images/stork.jpg" class="absolute right-16 top-16 h-28" />

<style>
.conn-types { display: flex; align-items: stretch; gap: 1rem; margin-left: 6rem; font-family: Georgia, serif; font-size: 0.75rem; }
.conn-types .strength { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
.conn-types .bar { flex: 1; width: 0.6rem; background: linear-gradient(#2a2, #fd0, #d22); margin: 0.2rem 0; clip-path: polygon(0 0, 100% 0, 100% 92%, 50% 100%, 0 92%); }
.conn-types .lbl { position: absolute; left: -4.5rem; top: 45%; }
.conn-types table { border-collapse: collapse; }
.conn-types td { border: 1px solid #333; padding: 0.1rem 0.5rem; }
.conn-types td.grp { width: 11rem; text-align: center; vertical-align: middle; }
</style>

---

# <T en="Reducing connascence" es="Reducción de conacimiento" />

<En>

- Refactor code according to the 3 axes
  - Minimize locality (reduce separation)
  - Minimize number of elements (degree)
  - Minimize strength

</En>
<Es>

- Refactorizar código de acuerdo a 3 ejes
  - Localización = minimizar distancia entre componentes con conacimiento
  - Minimizar nº elementos con conacimiento
  - Minimizar fuerza

</Es>

<div class="conn-axes">
  <div class="lbl loc"><T en="Locality" es="Localización" /></div>
  <div class="lbl deg"><T en="Degree" es="Grado" /><br><T en="Number of elements" es="Nº de elementos" /></div>
  <div class="lbl str"><T en="Strength" es="Fuerza" /><br><T en="Name, type, ..." es="Nombre, tipo, ..." /></div>
  <div class="box"><T en="Connascence" es="Conacimiento" /></div>
  <svg viewBox="0 0 400 260"><defs><marker id="ca-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#4f4c9f" /></marker></defs>
    <path d="M200 25 V85" marker-end="url(#ca-a)" /><path d="M85 215 L145 180" marker-end="url(#ca-a)" /><path d="M255 175 L310 210" /></svg>
</div>

<style>
.conn-axes { position: absolute; right: 4rem; bottom: 2rem; width: 25rem; height: 16rem; font-family: Georgia, serif; font-size: 0.8rem; }
.conn-axes svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.conn-axes svg path { stroke: #4f4c9f; stroke-width: 1.5; fill: none; }
.conn-axes .box { position: absolute; left: 10rem; top: 6rem; width: 6rem; height: 5rem; background: #4f4c9f; color: white; display: flex; align-items: center; justify-content: center; }
.conn-axes .lbl { position: absolute; }
.conn-axes .loc { left: 10.5rem; top: -0.3rem; }
.conn-axes .deg { left: 0; top: 13.5rem; }
.conn-axes .str { left: 19rem; top: 13.3rem; }
</style>

---
level: 2
toc: { en: "Other recommendations", es: "Otras recomendaciones" }
---

# <T en="Robustness Principle, Postel's law" es="Principio de robustez, ley de Postel" />

<div class="pr-48">

<En>

- Postel's law (1980), defined for TCP/IP
  - Be liberal in what you accept and conservative in what you send
- Improve interoperability
  - Send well formed messages
  - Accept incorrect messages
- Applications to API design
  - Process fields of interest ignoring the rest
  - Allows APIs to evolve later

</En>
<Es>

- Ley de Postel (1980) definida para TCP/IP
  - "Sé liberal en lo que aceptas de otros y conservador en lo que envías"
- Mejorar interoperabilidad
  - Enviar mensajes bien formados
  - Aceptar mensajes incorrectos
- Aplicación al diseño de APIs
  - Procesar campos de interés ignorando el resto
  - Permitir que las APIs evolucionen después

</Es>

</div>

<div class="absolute right-16 top-24 text-center text-xs font-serif"><img src="/images/jon-postel.jpg" class="h-32 mx-auto" />Jon Postel</div>
<div class="absolute right-12 bottom-8 text-xs text-right"><a href="https://en.wikipedia.org/wiki/Robustness_principle">https://en.wikipedia.org/wiki/Robustness_principle</a><br><a href="https://devopedia.org/postel-s-law">https://devopedia.org/postel-s-law</a></div>

---

# <T en="Demeter's Law" es="Otras recomendaciones modularidad" />

<div class="pr-40">

<En>

- Also known as Principle of less knowledge
- Named after the Demeter System (1988)
  - Units should have limited knowledge about other units
    - Only units "closely" related to the current unit.
  - Each unit should only talk to its friends
    - "Don't talk to strangers"
  - Symptoms of bad design
    - Using more than one dot...
      - `a.b.method(...)` ≈ `a.method(...)`

</En>
<Es>

- Ley de Demeter - Principio de menor conocimiento
- Nombre a partir del sistema Demeter (1988)
  - Cada módulo sólo se comunica con módulos próximos
  - Objetivo: bajar acoplamiento
    - Bajar número de métodos invocados en cada método
  - Síntomas de mal diseño:
    - Usar más de un punto...
      - `a.b.método(...)` ≈ `a.método(...)`

</Es>

</div>

<img src="/images/demeter.jpg" class="absolute right-16 top-14 h-32" />

<div class="sticky-note text-sm font-serif" style="right: 2rem; bottom: 5rem; width: 15rem; transform: rotate(10deg)">
<T en="The Law of Demeter improves loosely coupled modules. It is not always possible to follow" es="NOTA: solución de compromiso. No siempre es positivo adherirse a esta ley" />
</div>

---

# <T en="Fluent APIs" es="Otras recomendaciones modularidad" />

<En>

- Improve readability and usability of interfaces
- Advantages
  - Can lead to domain specific languages
  - Auto-complete facilities by IDEs

</En>
<Es>

- Interfaz fluida (fluent API)
  - Crear interfaces que faciliten su lectura
  - Permite encadenar métodos
- Ventajas: legibilidad
  - Facilita lenguajes de dominio específico
  - Facilidades para auto-completado en IDEs

</Es>

<div class="grid grid-cols-[1.2fr_1fr] gap-4 text-xs">
<div>

```java
Product p = new Product().setName("Pepe").setPrice(23);
```

<T en="Trick: Methods that modify, return the same object" es="Truco: métodos que modifican un objeto, devuelven dicho objeto" />

```java
class Product {
 ...
  public Product setPrice(double price) {
   this.price = price;
   return this;
  };
```

</div>
<div class="flex flex-col justify-end items-start gap-2">
  <img src="/images/stakeholder1.png" class="h-20" />
  <div class="border border-black bg-gray-100 px-2 text-sm font-serif"><T en="It does not contradict Demeter's Law because it acts on the same object" es="No contradice la Ley de Demeter porque actúa sobre el mismo objeto" /></div>
</div>
</div>

---

# <T en="Other modularity recommendations" es="Otras recomendaciones modularidad" />

<En>

- Facilitate external configuration of a module
  - Create an external configuration module
- Create a default implementation
- GRASP Principles
  - General Responsibility Assignment Software Patterns
- DRY (Don't repeat yourself)
  - Intent is declared in one place
- YAGNI (You ain't gonna need it) and KISS (Keep it simple stupid)
  - Do the Simplest Thing That Could Possibly Work

</En>
<Es>

- Facilitar configuración externa del módulo
  - Crear un módulo externo de configuración
- Proporcionar implementación por defecto
- Principios GRASP (General Responsibility Assignment Software Patterns)
- Lema DRY (Don't Repeat Yourself)
  - La intención debe estar declarada en un único sitio
- YAGNI (You ain't gonna need it) y KISS (Keep it simple stupid)
  - Haz la cosa más sencilla que pueda funcionar

</Es>

---
layout: section
---

# <T en="Modularity styles" es="Estilos de modularidad" />

---
layout: section
level: 2
---

# <T en="Layers" es="Capas" />

---

# <T en="Layers" es="Capas" />

<En>

- Divide software modules in layers
- Layers are ordered
- Each layer exposes an interface that can be used by higher layers

</En>
<Es>

- Partición del software en capas (layers)
- Orden entre capas
- Cada capa expone un interfaz (API) que puede utilizarse por las capas superiores

</Es>

<div class="layer-stack">
  <div><T en="Layer N" es="Capa N" /></div>
  <div><T en="Layer N - 1" es="Capa N - 1" /></div>
  <span>. . .</span>
  <div><T en="Layer 1" es="Capa 1" /></div>
</div>


---

# <T en="Layers" es="Capas" />

<En>

- Elements
  - Layer: set of functionalities exposed through an interface at a level N
  - Order relationship between layers

</En>
<Es>

- Elementos
  - Capa: conjunto de funcionalidades expuestas mediante un interfaz en un nivel N
  - Relación de orden: relación ordenada de las capas

</Es>

<div class="layer-stack">
  <div><T en="Layer N" es="Capa N" /></div>
  <div><T en="Layer N - 1" es="Capa N - 1" /></div>
  <span>. . .</span>
  <div><T en="Layer 1" es="Capa 1" /></div>
</div>

---

# <T en="Layers" es="Capas" />

<En>

- Constraints
  - Each software block belongs to one layer
  - There are at least 2 layers
  - A layer can be:
    - Client: consumes services from below layers
    - Server: provides services to upper layers
  - 2 variants:
    - Strict: Layer N uses only functionality from layer N-1
    - Lax: Layer N uses functionalities from layers N - 1 a 1
  - No cycles

</En>
<Es>

- Restricciones
  - Cada pieza de software está en una capa
  - Existen al menos 2 capas
  - Una capa puede ser:
    - Cliente: consume servicios de capas inferiores
    - Servidor: proporciona servicios a capas superiores
  - 2 variantes
    - Estricta (cerrada): capa N sólo puede utilizar capa N-1
    - Laxa (abierta): capa N puede utilizar capas N-1, ..., 1
  - No hay ciclos

</Es>

---

# <T en="Layers" es="Capas" />

- <T en="Example" es="Ejemplo" />

<div class="layer-stack">
  <div><T en="Presentation" es="Presentación" /></div>
  <div><T en="Business" es="Negocio" /></div>
  <div><T en="Persistence" es="Persistencia" /></div>
  <div><T en="Database" es="Base de datos" /></div>
</div>

---

# <T en="Layers" es="Capas" />

<En>

- Layers ≠ Modules
  - A layer can be a module...
  - ...but modules can be decomposed in other modules (layers can't)
  - Dividing a layer, it is possible to obtain modules

</En>
<Es>

- Capas ≠ Módulos
  - Una capa puede ser un módulo...
  - ...pero los módulos pueden descomponerse en otros módulos (las capas no)
  - Segmentando una capa se obtienen módulos

</Es>

---

# <T en="Layers ≠ tiers" es="Capas ≠ niveles (tiers)" />

<div class="grid grid-cols-[1fr_2.6fr] gap-4 text-sm">
<div><T en="Layer: conceptual separation" es="Capa (layer): separación conceptual" /></div>
<div><T en="Tier: physical separation" es="Nivel (tier): separación física" /></div>
</div>

<DragDiagram :width="940" :height="330" :box-width="140" :nodes="[
  { id: 'lp', en: 'Presentation', es: 'Presentación', x: 110, y: 75 },
  { id: 'lb', en: 'Business', es: 'Negocio', x: 110, y: 170 },
  { id: 'lr', en: 'Persistence', es: 'Persistencia', x: 110, y: 265 },
  { id: 'thin', en: 'Thin client', es: 'Cliente ligero', x: 370, y: 105, kind: 'device' },
  { id: 'ria', en: 'Rich Internet Application (RIA)', es: 'Aplicación de Internet enriquecida (RIA)', x: 370, y: 235, w: 160, kind: 'device' },
  { id: 'fw', en: 'Firewall', es: 'Cortafuegos (firewall)', x: 545, y: 170, w: 110 },
  { id: 'bl', en: 'Business logic', es: 'Lógica de negocio', x: 700, y: 170, w: 130, kind: 'server' },
  { id: 'ext', en: 'External applications', es: 'Aplicaciones externas', x: 860, y: 75, w: 130, kind: 'server' },
  { id: 'leg', en: 'Legacy systems', es: 'Sistemas heredados', x: 860, y: 170, w: 130, kind: 'server' },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 860, y: 265, w: 130, kind: 'data' },
]" :links="[
  { from: 'lp', to: 'lb', both: true }, { from: 'lb', to: 'lr', both: true },
  { from: 'thin', to: 'fw' }, { from: 'ria', to: 'fw' }, { from: 'fw', to: 'bl' },
  { from: 'bl', to: 'ext' }, { from: 'bl', to: 'leg' }, { from: 'bl', to: 'db' },
]" :groups="[
  { id: 'layers', en: '3 layers', es: '3 capas', nodes: ['lp', 'lb', 'lr'] },
  { id: 'tp', en: 'Presentation tier', es: 'Nivel de presentación', nodes: ['thin', 'ria'] },
  { id: 'tb', en: 'Business tier', es: 'Nivel de negocio', nodes: ['bl'] },
  { id: 'td', en: 'Data tier', es: 'Nivel de datos', nodes: ['ext', 'leg', 'db'] },
]" />

---

# <T en="Layers" es="Capas" />

<En>

- Advantages
  - Separates different abstraction levels
  - Loose coupling: independent evolution of each layer
    - It is possible to offer different implementations of a layer that keep the same interface
  - Reusability
    - Changes in a layer affects only to the layer that is above or below it.
    - It is possible to create standard interfaces as libraries or application frameworks
  - Testability

</En>
<Es>

- Ventajas
  - Separación de niveles de abstracción
  - Facilita evolución independiente de cada capa
    - Manteniendo el API, pueden ofrecerse diferentes implementaciones de las capas
  - Reutilización
    - Cambios en una capa afectan solamente a capa inferior/superior
    - Pueden crearse interfaces estándar a modo de librerías y marcos de aplicaciones

</Es>

---

# <T en="Layers" es="Capas" />

<En>

- Challenges
  - It is not always possible to apply it
    - We don't always have different abstraction levels
  - Performance
    - Access through layers can slow the system
  - Shortcuts
    - Sometimes, it may be necessary to skip some layers
  - It can lend to monolithic applications
    - Issues in terms of deployment, reliability, scalability
  - Sinkhole antipattern
    - Requests flow through layers without processing

</En>
<Es>

- Retos/Problemas
  - No siempre puede aplicarse
    - No siempre hay niveles de abstracción diferentes
  - Rendimiento
    - Acceso a través de capas puede ralentizar el sistema
  - Atajos
    - En ocasiones es necesario saltarse el nivel de capas
  - Anti-patrón sumidero (sinkhole)
    - Peticiones que fluyen entre las capas sin procesar

</Es>

---

# <T en="Layers" es="Capas" />

- <T en="Example: Android" es="Ejemplo: Android" />

<img src="/images/android.jpg" class="absolute right-16 top-16 h-[24rem]" />

---

# <T en="Layers" es="Capas" />

<En>

- Variants:
  - Virtual machines, APIs
  - 3-layers, N-layers

</En>
<Es>

- Variantes:
  - Máquinas virtuales, APIs
  - 3-capas, N-capas

</Es>

---

# <T en="Virtual machines" es="Máquina virtual" />

<En>

- Virtual machine = Opaque layer
  - Hides a specific OS implementation
- One can only get access through the public API

</En>
<Es>

- Capa opaca
  - Oculta una determinada implementación
- Sólo puede accederse mediante un API

</Es>

<div class="vm">
  <div class="prog"><T en="Program" es="Programa" /></div>
  <div class="arr">⇕</div>
  <div class="vmbox"><div class="api">API</div><div class="vmach"><T en="Virtual Machine" es="Máquina virtual" /></div></div>
  <div class="arr">⇕</div>
  <div class="os"><T en="Operating System" es="Sistema operativo" /></div>
</div>

<style>
.vm { position: absolute; right: 6rem; top: 6rem; display: flex; flex-direction: column; align-items: center; font-family: Georgia, serif; font-size: 0.8rem; text-align: center; }
.vm .prog { background: linear-gradient(#f4a582, #d6604d); color: white; width: 8rem; padding: 0.4rem; border-radius: 0.3rem; }
.vm .arr { color: #3a7f8f; font-size: 1.4rem; line-height: 1.2; }
.vm .vmbox { background: #aaa; padding: 0.6rem; width: 10rem; }
.vm .api { background: white; border: 1px solid #777; padding: 0.15rem; }
.vm .vmach { background: linear-gradient(#a6a3d6, #6e6aaa); color: white; padding: 0.3rem; }
.vm .os { border: 1px solid #555; background: linear-gradient(#fff, #ddd); width: 8rem; padding: 0.4rem; border-radius: 0.3rem; }
</style>

---

# <T en="Virtual machines" es="Máquina virtual" />

<En>

- Advantages
  - Portability
  - Simplifies software development
    - Higher-level programming
  - Facilitates emulation
- Challenges
  - Performance
    - JIT techniques
  - Computational overload generated by the new layer

</En>
<Es>

- Ventajas
  - Portabilidad
  - Simplicidad en desarrollo de software
    - Programación a nivel más alto
  - Facilidades para simulación
- Problemas
  - Ejecución más lenta
    - Técnicas JIT
  - Sobrecarga computacional debido a la nueva capa

</Es>

---

# <T en="Virtual machines" es="Máquina virtual" />

<En>

- Applications
  - Programming languages
    - JVM: Java Virtual Machine
    - CLR .Net
  - Emulation software

</En>
<Es>

- Aplicaciones
  - Lenguajes de programación
    - JVM: Java Virtual Machine
    - CLR .Net
  - Software de emulación

</Es>

---

# <T en="3-layers (N-layers)" es="3-capas (N-capas)" />

<En>

- Technical partitioning
  - Each layer requires different technical capabilities

</En>
<Es>

- División técnica
  - Cada capa requiere diferentes capacidades técnicas

</Es>

<div class="layer-stack">
  <div><T en="Presentation" es="Presentación" /></div>
  <div><T en="Business" es="Negocio" /></div>
  <div><T en="Persistence" es="Persistencia" /></div>
</div>

---
layout: section
level: 2
---

# <T en="Aspect Oriented" es="Aspectos" />

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En>

- Aspects:
  - Modules that implement crosscutting features

</En>
<Es>

- Aspectos: módulos que implementan características transversales

</Es>

<div class="aspects">
  <div class="ttl"><T en="Aspects" es="Aspectos" /></div>
  <div class="layers">
    <div><T en="Presentation" es="Presentación" /></div>
    <div><T en="Business" es="Negocio" /></div>
    <div><T en="Data" es="Datos" /></div>
  </div>
  <div class="cols">
    <div>Logging</div>
    <div><T en="Monitorization" es="Monitorización" /></div>
    <div><T en="Internationalization" es="Internacionalización" /></div>
    <div><T en="Security" es="Seguridad" /></div>
  </div>
</div>

<style>
.aspects { position: relative; width: 26rem; height: 15rem; margin: 1rem auto 0; font-family: Georgia, serif; font-size: 0.8rem; }
.aspects .ttl { text-align: center; margin-left: -6rem; }
.aspects .layers { position: absolute; left: 0; right: 0; top: 2.5rem; display: flex; flex-direction: column; gap: 1.2rem; }
.aspects .layers div { border: 1px solid #555; border-radius: 0.4rem; background: linear-gradient(#fff, #ddd); padding: 0.7rem 1rem; text-align: right; box-shadow: 2px 2px 3px rgba(0,0,0,.3); }
.aspects .cols { position: absolute; left: 2.5rem; top: 1.5rem; bottom: 0; display: flex; gap: 0.6rem; }
.aspects .cols div { writing-mode: vertical-rl; transform: rotate(180deg); background: linear-gradient(90deg, #d8efef, #b3dcdc); border: 1px solid #6aa; width: 2.2rem; display: flex; align-items: center; justify-content: center; }
</style>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En>

- Elements:
  - *Crosscutting concern*
    - Functionality that is required in several places of an application
    - Examples: logging, monitoring, i18n, security,...
    - Generate *tangling* code
  - Aspect. Captures a *crosscutting-concern* in a module

</En>
<Es>

- Elementos:
  - *Crosscutting concern* (característica transversal)
    - Funcionalidad que se requiere en numerosas partes de una aplicación
    - Ejemplo: logging, monitorización, i18n, seguridad,...
    - Generan código enredado (*tangling*)
  - Aspecto. Captura un *crosscutting-concern* en un módulo

</Es>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En>

- Example: Book flight seats
  - Several methods to do the booking:
    - Book a seat
    - Book a row
    - Book two consecutive seats
    - ...
  - In each method:
    - Check permission (security)
    - Concurrence (block seats)
    - Transactions (do the whole operation in one step)
    - Create a log of the operation
    - ...

</En>
<Es>

- Ejemplo: reservar asientos de avión
  - Varios métodos de reserva:
    - Reservar un asiento
    - Reservar una fila
    - Reservar un par de asientos juntos
    - ...
  - En cada reserva es necesario:
    - Comprobar permisos (seguridad)
    - Concurrencia (bloquear asientos)
    - Transacciones (realizar la operación en un solo paso)
    - Crear un log de la operación
    - ...

</Es>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En><img src="/images/aop-traditional-en.png" class="mx-auto h-[25rem] -mt-4" /></En>
<Es><img src="/images/aop-traditional-es.png" class="mx-auto h-[25rem] -mt-4" /></Es>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

- <T en="Structure" es="Estructura" />

<DragDiagram class="mt-6" :width="860" :height="260" :box-width="170" :nodes="[
  { id: 'core', en: 'Core application logic', es: 'Lógica principal de la aplicación', x: 110, y: 60, kind: 'code' },
  { id: 'asp', en: 'Crosscutting concerns (aspects)', es: 'Características transversales (aspectos)', x: 110, y: 200, kind: 'code' },
  { id: 'weaver', en: 'Aspect compiler (weaving)', es: 'Compilador de aspectos (tejido, weaving)', x: 430, y: 130, kind: 'tool' },
  { id: 'app', en: 'Final application', es: 'Aplicación final', x: 740, y: 130, kind: 'result' },
]" :links="[
  { from: 'core', to: 'weaver' }, { from: 'asp', to: 'weaver' }, { from: 'weaver', to: 'app' },
]" />

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<div class="pr-80">

<En>

- Definitions
  - *Join point*: Point where an aspect can be inserted
  - Aspect:
    - Contains:
      - *Advice*: defines the job of the aspect
      - *Pointcut*: where the aspect will be introduced
        - It can match one or more *join points*

</En>
<Es>

- Definiciones
  - *Join point*: punto en el que se puede introducir un aspecto
  - Aspecto:
    - Formado por:
      - *Advice*: define el trabajo que realiza un aspecto
      - *Pointcut*: dónde se va a introducir un aspecto
        - Puede encajar uno o varios *join points*

</Es>

</div>

<En><img src="/images/join-points-en.png" class="absolute right-16 top-20 h-80" /></En>
<Es><img src="/images/join-points-es.png" class="absolute right-16 top-20 h-80" /></Es>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En><img src="/images/aspectj-en.png" class="mx-auto h-[25rem] -mt-4" /></En>
<Es><img src="/images/aspectj-es.png" class="mx-auto h-[25rem] -mt-4" /></Es>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En>

- Constraints:
  - An aspect can affect one or more traditional modules
  - An aspect captures all the definitions of a *crosscutting-concern*
  - The aspect must be inserted in the code
    - Tools for automatic introduction

</En>
<Es>

- Restricciones:
  - Un aspecto afecta a uno o más módulos tradicionales.
  - Un aspecto captura todas las definiciones de una *crosscutting-concern*
  - El aspecto es introducido en el código
    - Herramientas de introducción automática

</Es>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En>

- Advantages
  - Simpler design
    - Basic application is clean of crosscutting concerns
  - Facilitates system modifiability and maintenance
    - Crosscutting concerns are localized in a single module
  - Reuse
    - *Crosscutting concerns* can be reused in other systems

</En>
<Es>

- Ventajas
  - Diseño más simple
    - Aplicación básica limpia
  - Facilitar modificación y mantenimiento del sistema
    - *Crosscutting concerns* localizados
  - Reutilización
    - Los *crosscutting concerns* pueden reutilizarse en otros sistemas

</Es>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En>

- Challenges
  - External tools are needed
    - Aspects compiler. Example: AspectJ
    - Other tools: Spring, JBoss
  - Debugging is more complex
    - A bug in one aspect module can have unknown consequences in other modules
    - Program flow is more complex
  - Team development needs new skills
    - Not every developer knows aspect oriented programming

</En>
<Es>

- Problemas
  - Necesidad de herramientas externas.
    - Compilador de aspectos: AspectJ
    - Otras herramientas: Spring, JBoss
  - Depuración más compleja
    - Un error en un módulo de aspectos podría tener consecuencias imprevistas en otros módulos
    - Flujo de programa más complicado
  - Necesidad de habilidades del equipo de desarrollo
    - No todos los desarrolladores lo conocen

</Es>

---

# <T en="Aspect Oriented" es="Orientación a aspectos" />

<En>

- Applications
  - AspectJ = Java extension with AOP
  - Guice = Dependency injection Framework
  - Spring = Enterprise framework with dependency injection and AOP
- Variants
  - DCI (Data-Context-Interaction): It is centered in the identification of roles from use cases
    - Apache Polygene

</En>
<Es>

- Aplicaciones
  - AspectJ = extensión de Java con AOP
  - Guice = framework de inyección de dependencias
  - Spring = marco de aplicaciones empresariales con inyección de dependencias y AOP
- Variantes
  - DCI (Data-Context-Interaction): se centra en identificar roles a partir de los casos de uso
    - Apache Polygene

</Es>

---
layout: section
level: 2
---

# <T en="Domain based" es="Basados en dominio" />

<div class="text-sm opacity-80">

<En>

Domain driven design · Hexagonal architecture · Data centered · Naked Objects

</En>
<Es>

Domain driven design · Estilo hexagonal · Modelos centrados en datos · Domain Driven Design de N-capas · Naked Objects

</Es>

</div>

---

# <T en="Technical vs domain partitioning" es="Particionado técnico vs por dominio" />

<div class="grid grid-cols-2 gap-6 text-sm">
<div><T en="Technical partitioning: organize the modules by technical capabilities" es="Particionado técnico: organizar los módulos según capacidades técnicas" /></div>
<div><T en="Domain partitioning: organize the modules by domain" es="Particionado por dominio: organizar los módulos según el dominio" /></div>
</div>

<DragDiagram :width="940" :height="320" :box-width="130" :nodes="[
  { id: 'pr', en: 'Presentation', es: 'Presentación', x: 200, y: 50 },
  { id: 'bu', en: 'Business', es: 'Negocio', x: 200, y: 110 },
  { id: 'pe', en: 'Persistence', es: 'Persistencia', x: 200, y: 170 },
  { id: 'db1', en: 'Database', es: 'Base de datos', x: 200, y: 285, kind: 'data' },
  { id: 'cat', en: 'Catalog checkout', es: 'Catálogo y compra', x: 560, y: 70 },
  { id: 'ship', en: 'Ship to customer', es: 'Envío al cliente', x: 705, y: 70 },
  { id: 'ana', en: 'Analytics', es: 'Analítica', x: 850, y: 70 },
  { id: 'inv', en: 'Update inventory', es: 'Actualizar inventario', x: 560, y: 150 },
  { id: 'rep', en: 'Reporting', es: 'Informes', x: 705, y: 150 },
  { id: 'acc', en: 'Update accounts', es: 'Actualizar cuentas', x: 850, y: 150 },
  { id: 'db2', en: 'Database', es: 'Base de datos', x: 705, y: 285, kind: 'data' },
]" :links="[
  { from: 'pr', to: 'bu', both: true }, { from: 'bu', to: 'pe', both: true },
  { from: 'pe', to: 'db1', both: true }, { from: 'rep', to: 'db2', both: true },
]" :groups="[
  { id: 'tech', en: 'Technical partitioning', es: 'Particionado técnico', nodes: ['pr', 'bu', 'pe'] },
  { id: 'dom', en: 'Domain partitioning', es: 'Particionado por dominio', nodes: ['cat', 'ship', 'ana', 'inv', 'rep', 'acc'] },
]" />

---

# <T en="Data model vs domain model" es="Modelos de datos vs dominio" />

<div class="grid grid-cols-2 gap-8">
<div class="border-r-2 border-indigo-800 pr-4">

<En>

- Data models
  - Physical:
    - Data representation
    - Tables, columns, keys, ...
  - Logical:
    - Data structure
    - Entities and relationships

</En>
<Es>

- Modelos de datos
  - Físico:
    - Representación datos
    - Tablas, columnas, claves, ...
  - Lógico:
    - Estructura de los datos
    - Entidades y relaciones

</Es>

</div>
<div class="font-serif">

<En>

- Domain models
  - Conceptual model of some domain
  - Vocabulary and context
    - Entities, relationships
  - Behaviour
    - Business rules

</En>
<Es>

- Modelos de dominio
  - Modelo conceptual del dominio
  - Vocabulario y contexto
    - Entidades, relaciones
  - Comportamiento
    - Reglas de negocio

</Es>

</div>
</div>

---

# <T en="Domain based" es="Estilos basados en dominio" />

<En>

- Centered on the domain and the business logic
  - Goal: Anticipate and handle changes in domain
  - Collaboration between developers and domain experts

</En>
<Es>

- Centrar el enfoque en el dominio y la lógica
  - Se anticipan cambios en el dominio
  - Colaboración desarrolladores y expertos de dominio

</Es>

---

# <T en="Domain based" es="Basados en dominio" />

<En>

- Elements
  - Domain model: formed by:
    - Context
    - Entities
    - Relationships
  - Application
    - Manipulates domain elements

</En>
<Es>

- Elementos
  - Modelo de dominio: suele estar formado por
    - Contexto
    - Entidades
    - Relaciones
  - Aplicación
    - Manipula elementos del dominio

</Es>

---

# <T en="Domain based" es="Basados en dominio" />

<En>

- Constraints
  - Domain model is a clearly identified module separated from other modules
  - Domain centered application
    - Application must adapt to domain model changes
  - No topological constraints

</En>
<Es>

- Restricciones
  - Modelo de dominio refleja un contexto
  - Aplicación centrada en dominio
    - La aplicación debe adaptarse a los cambios en el modelo de dominio
  - No hay restricciones topológicas

</Es>

---

# <T en="Domain based" es="Basados en dominio" />

<En>

- Advantages:
  - Facilitates team communication
    - Ubiquitous language
  - Reflects domain structure
    - Address domain changes
    - Share and reuse models
  - Reinforce data quality and consistency
  - Facilitates system testing
    - It is possible to create testing doubles with fake domain data

</En>
<Es>

- Ventajas:
  - Facilita comunicación del equipo
    - Lenguaje ubicuo
  - Refleja estructura del dominio
    - Facilidad para afrontar cambios en dominio
    - Compartir y reutilizar modelos
  - Refuerza calidad y consistencia de datos
  - Facilita realización de pruebas del sistema
    - Creación de dobles de pruebas

</Es>

---

# <T en="Domain based" es="Basados en dominio" />

<En>

- Challenges:
  - Collaboration with domain experts
  - Stalled analysis phase
    - It is necessary to establish context boundaries
  - Technological dependency
    - Avoid domain models that depend on some specific persistence technologies
  - Synchronization
    - Synchronize system with domain changes

</En>
<Es>

- Problemas/retos:
  - Colaboración con expertos del dominio
  - Análisis estancado
    - Establecer límites del contexto
  - Modelos anémicos
    - Objetos sin comportamiento (delegado a otra capa)
  - Dependencia tecnológica
    - Evitar modelos de dominio dependientes de tecnologías de persistencia concretas
  - Sincronización
    - Establecer técnicas para sincronizar sistema con cambios del dominio

</Es>

---

# <T en="Domain based" es="Basados en dominio" />

<En>

- Variants
  - DDD - *Domain driven design*
  - Hexagonal style
  - Data centered
  - N-Layered Domain Driven Design
  - Naked Objects

</En>
<Es>

- Variantes
  - DDD - *Domain driven design*
  - Estilo hexagonal, arquitectura limpia
  - Centrados en datos
  - N-Layered Domain Driven Design
  - Naked Objects

</Es>

---
level: 3
toc: { en: "DDD", es: "DDD" }
---

# DDD - Domain Driven Design

<En>

- General approach to software development
- Proposed by Eric Evans (2004)
- Connect the implementation to an evolving domain
- Collaboration between technical and domain experts
- Ubiquitous language
  - Common vocabulary shared by the experts and the development team

</En>
<Es>

- Filosofía de desarrollo
- Objetivo: comprensión del dominio
- Involucrar expertos de dominio - equipo desarrollo
- Lenguaje ubicuo
  - Vocabulario común que deben conocer tanto los expertos de dominio como el equipo de desarrollo

</Es>

<div class="absolute right-12 bottom-8 text-xs font-mono"><a href="http://ddd.fed.wiki.org/view/welcome-visitors/view/domain-driven-design">http://ddd.fed.wiki.org/view/welcome-visitors/view/domain-driven-design</a></div>

---

# DDD - Domain Driven Design

<div class="text-sm">

<En>

- Elements
  - Bounded context
    - Specifies the boundaries of the domain
  - Entities
    - An object with an identity
  - Value objects
    - Contain attributes but no identity
  - Aggregates
    - Collection of objects bound together by some root entity
  - Repositories
    - Storage service
  - Factories
    - Creates objects
  - Services
    - External operations

</En>
<Es>

- Elementos
  - Límites contextuales (bounded context)
    - Límites del dominio
  - Entidades
    - Objeto con identidad propia (sus valores pueden ser modificados)
  - Objetos valor:
    - Contienen atributos, pero no identidad (inmutables)
  - Agregados:
    - Colección de objetos ligados por una entidad raíz
  - Repositorios
    - Servicio de almacenamiento
  - Factoría
    - Se encarga de la creación de objetos solamente
  - Servicios
    - Operaciones externas

</Es>

</div>

---

# DDD - Domain Driven Design

<En>

- Constraints
  - Entities inside aggregates are only accessible through the root entity
  - Repositories handle storage
  - Value objects are immutable
    - Usually contain only attributes

</En>
<Es>

- Restricciones
  - Elementos de un agregado no son accesibles desde el exterior. Solamente a través de la entidad raíz
  - Repositorios son los que gestionan almacenamiento
  - Objetos valor son inmutables
    - Normalmente tienen solamente atributos

</Es>

---

# DDD - Domain driven design

<En>

- Advantages
  - Code organization
    - Identification of the main parts
  - Maintenance/evolution of the system
    - Facilitates refactoring
    - It adapts to Behaviour Driven Development
  - Team communication

</En>
<Es>

- Ventajas
  - Organización de código
    - Identificación de partes importantes
  - Mantenimiento/evolución del sistema
    - Facilidades para refactorizar
    - Se adapta a Behaviour Driven Development
  - Facilita comunicación

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[760px]">
<DragDiagram :width="760" :height="80" :box-width="200" :nodes="[
  { id: 'pb', en: 'Problem space: domain experts', es: 'Espacio del problema: expertos del dominio', x: 110, y: 30, w: 210, kind: 'human' },
  { id: 'ul', en: 'Ubiquitous language', es: 'Lenguaje ubicuo', x: 380, y: 30, w: 170 },
  { id: 'sl', en: 'Solution space: development team', es: 'Espacio de la solución: equipo de desarrollo', x: 650, y: 30, w: 210, kind: 'human' },
]" :links="[{ from: 'pb', to: 'ul', both: true }, { from: 'ul', to: 'sl', both: true }]" />
</div>
---

# DDD - Domain driven design

<En>

- Challenges
  - Involve domain experts in development
    - It is not always possible
  - Apparent complexity
    - It adds some constraints to development
    - Useful for complex, non-trivial domains

</En>
<Es>

- Problemas
  - Involucrar expertos de negocio en desarrollo
    - No siempre es fácil
  - Complejidad aparente
    - Impone restricciones en desarrollo
    - Estilo útil para dominios relativamente complejos

</Es>

---
level: 3
---

# <T en="Hexagonal style" es="Estilo hexagonal" />

<En>

- Other names:
  - ports and adapters, onion, clean architecture, etc.
- Based on a clean Domain model
  - Infrastructures and frameworks are outside
  - Access through ports and adapters

</En>
<Es>

- Otros nombres:
  - Puertos y adaptadores, onion, clean, etc.
- Enfoque en modelo de dominio
  - Infraestructuras y frameworks están en el exterior
  - Acceso mediante puertos y adaptadores

</Es>

<div class="absolute right-8 bottom-6 w-[760px]">
<DragDiagram :width="820" :height="225" :box-width="110" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 60, y: 65, kind: 'human' },
  { id: 'test', en: 'Tests', es: 'Pruebas', x: 60, y: 180, kind: 'tool' },
  { id: 'a1', en: 'Adapter', es: 'Adaptador', x: 205, y: 65, kind: 'interface' },
  { id: 'a2', en: 'Adapter', es: 'Adaptador', x: 205, y: 180, kind: 'interface' },
  { id: 'p1', en: 'Port', es: 'Puerto', x: 320, y: 122, w: 80, kind: 'interface' },
  { id: 'dm', en: 'Domain model', es: 'Modelo de dominio', x: 420, y: 122, w: 100 },
  { id: 'p2', en: 'Port', es: 'Puerto', x: 520, y: 122, w: 80, kind: 'interface' },
  { id: 'a3', en: 'Adapter', es: 'Adaptador', x: 635, y: 65, kind: 'interface' },
  { id: 'a4', en: 'Adapter', es: 'Adaptador', x: 635, y: 180, kind: 'interface' },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 765, y: 65, w: 100, kind: 'data' },
  { id: 'ext', en: 'External service', es: 'Servicio externo', x: 765, y: 180, w: 100, kind: 'server' },
]" :links="[
  { from: 'user', to: 'a1', both: true }, { from: 'test', to: 'a2', both: true },
  { from: 'a1', to: 'p1' }, { from: 'a2', to: 'p1' },
  { from: 'p2', to: 'a3' }, { from: 'p2', to: 'a4' },
  { from: 'a3', to: 'db', both: true }, { from: 'a4', to: 'ext', both: true },
]" :groups="[
  { id: 'app', en: 'Application', es: 'Aplicación', nodes: ['p1', 'dm', 'p2'] },
  { id: 'hex', en: 'Adapters', es: 'Adaptadores', nodes: ['app', 'a1', 'a2', 'a3', 'a4'] },
]" />
</div>

<div class="absolute right-12 top-28 text-xs leading-5 text-right">
<a href="http://alistair.cockburn.us/Hexagonal+architecture">Hexagonal architecture (A. Cockburn)</a><br>
<a href="http://blog.8thlight.com/uncle-bob/2012/08/13/the-clean-architecture.html">The clean architecture (R. C. Martin)</a>
</div>

---

# <T en="Hexagonal style" es="Estilo hexagonal" />

<En>

- Example
  - Traditional application in layers
  - Incorporates new services
  - Testing DB

</En>
<Es>

- Ejemplo
  - Aplicación en capas tradicional
  - Se incorporan nuevos servicios
  - BD de pruebas

</Es>

<div class="absolute right-6 bottom-6 w-[760px]">
<DragDiagram :width="820" :height="325" :box-width="110" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 60, y: 105, w: 100, kind: 'device' },
  { id: 'extapp', en: 'External application', es: 'Aplicación externa', x: 60, y: 245, w: 100, kind: 'server' },
  { id: 'ui', en: 'UI adapter', es: 'Adaptador UI', x: 190, y: 105, w: 105, kind: 'interface' },
  { id: 'rest', en: 'REST adapter', es: 'Adaptador REST', x: 190, y: 245, w: 105, kind: 'interface' },
  { id: 'api', en: 'API port', es: 'Puerto API', x: 300, y: 175, w: 90, kind: 'interface' },
  { id: 'dm', en: 'Domain model', es: 'Modelo de dominio', x: 408, y: 175, w: 95 },
  { id: 'logp', en: 'Logging port', es: 'Puerto de logs', x: 515, y: 120, w: 105, kind: 'interface' },
  { id: 'datap', en: 'Data port', es: 'Puerto de datos', x: 515, y: 235, w: 105, kind: 'interface' },
  { id: 'prad', en: 'Printer adapter', es: 'Adaptador impresora', x: 645, y: 65, kind: 'interface' },
  { id: 'myad', en: 'MySQL adapter', es: 'Adaptador MySQL', x: 645, y: 140, kind: 'interface' },
  { id: 'moad', en: 'MongoDB adapter', es: 'Adaptador MongoDB', x: 645, y: 210, kind: 'interface' },
  { id: 'tead', en: 'Test DB adapter', es: 'Adaptador BD de pruebas', x: 645, y: 280, kind: 'interface' },
  { id: 'printer', en: 'Printer', es: 'Impresora', x: 770, y: 65, w: 90, kind: 'device' },
  { id: 'mysql', en: 'MySQL', es: 'MySQL', x: 770, y: 140, w: 90, kind: 'data' },
  { id: 'mongo', en: 'MongoDB', es: 'MongoDB', x: 770, y: 210, w: 90, kind: 'data' },
]" :links="[
  { from: 'user', to: 'ui', both: true }, { from: 'extapp', to: 'rest', both: true },
  { from: 'ui', to: 'api' }, { from: 'rest', to: 'api' },
  { from: 'logp', to: 'prad' }, { from: 'prad', to: 'printer' },
  { from: 'datap', to: 'myad' }, { from: 'datap', to: 'moad' }, { from: 'datap', to: 'tead' },
  { from: 'myad', to: 'mysql', both: true }, { from: 'moad', to: 'mongo', both: true },
]" :groups="[
  { id: 'app', en: 'Application', es: 'Aplicación', nodes: ['api', 'dm', 'logp', 'datap'] },
  { id: 'hex', en: 'Adapters', es: 'Adaptadores', nodes: ['app', 'ui', 'rest', 'prad', 'myad', 'moad', 'tead'] },
]" />
</div>

---

# <T en="Hexagonal style" es="Estilo hexagonal" />

<En>

- Elements
  - Domain model
    - Represents business logic: Entities and relationships
    - Plain Objects (POJOs: Plain Old Java Objects)
  - Ports
    - Communication interface
    - They can be with the: User, Database, etc.
  - Adapters
    - One adapter by each external element
    - Examples: REST, User, DB SQL, DB mock,...

</En>
<Es>

- Elementos
  - Modelo de dominio
    - Representa lógica de negocio: entidades y relaciones
    - Objetos planos (POJO)
  - Puertos
    - Interfaz de comunicación
    - Habitualmente: usuario, base de datos
  - Adaptadores
    - Un adaptador por cada elemento externo
    - Ejemplo: REST, usuario, BD SQL, BD mock,...

</Es>

---

# <T en="Hexagonal style" es="Estilo hexagonal" />

<En>

- Advantages
  - Understanding
    - Improves domain understanding
  - Timelessness
    - Less dependency on technologies and frameworks
  - Adaptability (*time to market*)
    - It is easier to adapt the application to changes in the domain
  - Testability
    - It is possible to substitute real databases by mock databases

</En>
<Es>

- Ventajas
  - Comprensión
    - Facilita la comprensión del dominio
  - Atemporalidad
    - Menor dependencia de tecnologías y frameworks
  - Adaptabilidad (*time to market*)
    - Facilidad para adaptar aplicación a cambios dominio
  - Testabilidad
    - Puede testearse sustituyendo BD reales por BD mock

</Es>

---

# <T en="Hexagonal style" es="Estilo hexagonal" />

<En>

- Challenges
  - It can be difficult to separate domain from the persistence system
    - Lots of frameworks combine both
  - Asymmetry of ports & adapters
    - Not all are equal
    - Active ports (user) vs passive ports (logger)

</En>
<Es>

- Problemas
  - Puede ser difícil separar dominio de persistencia
    - Muchos frameworks mezclan ambos
  - Asimetría de puertos & adaptadores
    - No todos son iguales
    - Puertos activos (ej. usuario) vs pasivos (ej. logger)

</Es>

---
level: 3
---

# <T en="Clean architecture" es="Arquitectura limpia" />

<En><img src="/images/clean-architecture-en.png" class="mx-auto h-[24rem] -mt-2" /></En>
<Es><img src="/images/clean-architecture-es.png" class="mx-auto h-[24rem] -mt-2" /></Es>

---

# <T en="Data centered" es="Centrados en datos" />

<En>

- Simple domains based on data
  - CRUD (Create-Retrieve-Update-Delete) operations
- Advantages:
  - Semi-automatic generation (*scaffolding*)
  - Rapid development (time-to-market)
- Challenges
  - Evolution to more complex domains
  - Anemic domains
    - Classes that only contain *getters/setters*
    - Objects without behavior (delegated to other layers)
      - Can be like procedural programming

</En>
<Es>

- Dominios sencillos basados en datos
  - Operaciones CRUD
    - Create-Retrieve-Update-Delete
- Ventajas:
  - Generación pseudo-automática (*scaffolding*)
  - Velocidad rápida de desarrollo (time-to-market)
- Problemas
  - Evolución a dominios más complejos
  - Dominios anémicos
    - Clases que solamente tienen *getters/setters*

</Es>

<div class="absolute right-12 bottom-8 text-[0.6rem] font-mono">Anemic Models: <a href="https://www.link-intersystems.com/blog/2011/10/01/anemic-vs-rich-domain-models/">https://www.link-intersystems.com/blog/2011/10/01/anemic-vs-rich-domain-models/</a></div>

---

# Naked Objects

<En>

- Domain objects contain all business logic
- User interface = Direct representation of domain objects
  - It can be automatically generated
- Automatic generation of:
  - User interfaces
  - REST APIs

</En>
<Es>

- Objetos de dominio encapsulan toda la lógica de negocio
- Interfaz de usuario = representación directa de objetos de dominio
  - Puede crearse automáticamente
- Puede generarse API automáticamente
  - RESTful Objects

</Es>

<img src="/images/naked-objects.png" class="absolute right-12 bottom-8 h-56" />

---

# Naked Objects

<En>

- Advantages
  - Adaptability to domain
  - Maintenance
- Challenges
  - It may be difficult to adapt interface to special cases
- Applications
  - Naked Objects (.Net), Apache Isis (Java)

</En>
<Es>

- Ventajas
  - Adaptación al dominio
  - Mantenimiento
- Problemas/retos
  - Difícil de adaptar interfaz a casos especiales
- Aplicaciones
  - Naked Objects (.Net), Apache Isis (Java)

</Es>

---
layout: section
hideInToc: true
---

# <T en="End of Presentation" es="Fin de la presentación" />
