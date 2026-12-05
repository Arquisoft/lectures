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

<En><img src="/images/batch-en.jpg" class="absolute mix-blend-multiply" style="left: 20.8%; top: 29.5%; width: 78.7%" /></En>
<Es><img src="/images/batch-es.png" class="absolute mix-blend-multiply" style="left: 79.0%; top: 18.9%; width: 17.2%" /></Es>
<Es><img src="/images/batch-2-es.png" class="absolute mix-blend-multiply" style="left: 29.6%; top: 42.5%; width: 46.4%" /></Es>
<Es><img src="/images/batch-3-es.jpg" class="absolute mix-blend-multiply" style="left: 47.2%; top: 67.1%; width: 52.4%" /></Es>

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

<En><img src="/images/batch-4-en.jpg" class="absolute mix-blend-multiply" style="left: 48.7%; top: 79.3%; width: 46.4%" /></En>
<Es><img src="/images/batch-4-es.jpg" class="absolute mix-blend-multiply" style="left: 51.3%; top: 83.2%; width: 46.4%" /></Es>

---

# <T en="Batch" es="Secuencial - Batch" />

<En>

<div style="width: 47%">

- Advantages
  - Low coupling between components
  - Re-configurability
  - Debugging
    - It is possible to debug each input independently

</div>

</En>
<Es>

<div style="width: 45%">

- Ventajas
  - Débil acoplamiento entre componentes
  - Re-configurabilidad
  - Depuración
    - Se puede depurar cada entrada de forma independiente

</div>

</Es>

<En><img src="/images/batch-5-en.png" class="absolute mix-blend-multiply" style="left: 6.4%; top: 16.9%; width: 91.0%" /></En>
<Es><img src="/images/batch-5-es.jpg" class="absolute mix-blend-multiply" style="left: 13.0%; top: 16.9%; width: 84.7%" /></Es>

---

# Pipes & Filters

<En>

- Data flows through pipes and is processed by filters

</En>
<Es>

- Datos fluyen a través de tuberías (pipes) y son procesados mediante filtros

</Es>

<En><img src="/images/pipes-filters-en.png" class="absolute mix-blend-multiply" style="left: 76.8%; top: 10.6%; width: 17.2%" /></En>
<En><img src="/images/pipes-filters-2-en.png" class="absolute mix-blend-multiply" style="left: 3.8%; top: 33.7%; width: 65.1%" /></En>
<En><img src="/images/pipes-filters-3-en.jpg" class="absolute mix-blend-multiply" style="left: 74.1%; top: 56.8%; width: 24.9%" /></En>
<Es><img src="/images/pipes-filters-es.jpg" class="absolute mix-blend-multiply" style="left: 8.1%; top: 17.9%; width: 90.9%" /></Es>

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

<En><img src="/images/pipes-filters-4-en.jpg" class="absolute mix-blend-multiply" style="left: 51.8%; top: 73.9%; width: 46.4%" /></En>
<Es><img src="/images/pipes-filters-4-es.jpg" class="absolute mix-blend-multiply" style="left: 54.1%; top: 77.0%; width: 44.0%" /></Es>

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

<En><img src="/images/pipes-filters-4-en.jpg" class="absolute mix-blend-multiply" style="left: 51.8%; top: 73.9%; width: 46.4%" /></En>
<Es><img src="/images/pipes-filters-5-es.jpg" class="absolute mix-blend-multiply" style="left: 31.2%; top: 63.9%; width: 65.1%" /></Es>

---

# Pipes & Filters

<En>

<div style="width: 48%">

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

</div>

</En>
<Es>

<div style="width: 49%">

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

</div>

</Es>

<En><img src="/images/pipes-filters-6-en.jpg" class="absolute mix-blend-multiply" style="left: 48.5%; top: 16.9%; width: 49.6%" /></En>
<Es><img src="/images/pipes-filters-6-es.jpg" class="absolute mix-blend-multiply" style="left: 50.0%; top: 16.9%; width: 48.0%" /></Es>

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

<img src="/images/pipes-filters-7.jpg" class="absolute mix-blend-multiply" style="left: 58.3%; top: 80.9%; width: 39.7%" />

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

<En><img src="/images/pipes-filters-uniform-interface-en.png" class="absolute mix-blend-multiply" style="left: 24.9%; top: 58.8%; width: 65.1%" /></En>
<Es><img src="/images/pipes-filters-uniform-interface-es.jpg" class="absolute mix-blend-multiply" style="left: 51.0%; top: 75.9%; width: 45.8%" /></Es>

---

# <T en="Pipes & Filters - uniform interface" es="Pipes & Filters - interfaz uniforme" />

<En>

- Advantages:
  - Independent development of filters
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
- Problemas:
  - Empeora rendimiento si los datos deben transformarse desde su representación original
    - Marshalling

</Es>

<img src="/images/pipes-filters-uniform-interface-es.jpg" class="absolute mix-blend-multiply" style="left: 51.0%; top: 75.9%; width: 45.8%" />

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

<img src="/images/pipes-filters-uniform-interface-es.jpg" class="absolute mix-blend-multiply" style="left: 51.0%; top: 75.9%; width: 45.8%" />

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

<En><img src="/images/master-slave-en.png" class="absolute mix-blend-multiply" style="left: 19.4%; top: 53.7%; width: 57.2%" /></En>
<Es><img src="/images/master-slave-es.png" class="absolute mix-blend-multiply" style="left: 19.4%; top: 53.7%; width: 57.2%" /></Es>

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

<En><img src="/images/master-slave-2-en.jpg" class="absolute mix-blend-multiply" style="left: 47.0%; top: 66.1%; width: 50.6%" /></En>
<Es><img src="/images/master-slave-2-es.jpg" class="absolute mix-blend-multiply" style="left: 51.8%; top: 63.6%; width: 46.9%" /></Es>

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
- Problemas
  - Dificultad de coordinación entre nodos *slave*
  - Dependencia de nodo *Master*
  - Dependencia de configuración física

</Es>

<En><img src="/images/master-slave-3-en.jpg" class="absolute mix-blend-multiply" style="left: 50.0%; top: 68.0%; width: 47.7%" /></En>
<Es><img src="/images/master-slave-3-es.jpg" class="absolute mix-blend-multiply" style="left: 54.1%; top: 61.4%; width: 44.5%" /></Es>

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

<img src="/images/master-slave-4.jpg" class="absolute mix-blend-multiply" style="left: 43.6%; top: 64.0%; width: 54.1%" />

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

<En><img src="/images/mvc-en.jpg" class="absolute mix-blend-multiply" style="left: 30.0%; top: 50.0%; width: 68.8%" /></En>
<Es><img src="/images/mvc-es.jpg" class="absolute mix-blend-multiply" style="left: 41.1%; top: 59.3%; width: 57.2%" /></Es>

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

<img src="/images/mvc-2.jpg" class="absolute mix-blend-multiply" style="left: 12.9%; top: 49.5%; width: 73.1%" />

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

<En><img src="/images/mvc-3-en.jpg" class="absolute mix-blend-multiply" style="left: 42.3%; top: 59.0%; width: 56.1%" /></En>
<Es><img src="/images/mvc-3-es.jpg" class="absolute mix-blend-multiply" style="left: 55.2%; top: 15.0%; width: 44.8%" /></Es>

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

<En><img src="/images/mvc-3-en.jpg" class="absolute mix-blend-multiply" style="left: 42.3%; top: 59.0%; width: 56.1%" /></En>
<Es><img src="/images/mvc-4-es.jpg" class="absolute mix-blend-multiply" style="left: 54.7%; top: 54.9%; width: 43.3%" /></Es>

---

# MVC

<En>

<div style="width: 47%">

- Advantages
  - Supports multiple views of the same model
  - Views synchronization
  - Separation of concerns
    - Interaction (controller), state (model)
  - It is easy to create new views and controllers
  - Easy to modify *look & feel*
  - Creation of generic frameworks

</div>

</En>
<Es>

<div style="width: 47%">

- Ventajas
  - Múltiples vistas del mismo modelo
  - Sincronización de vistas
  - Separación de incumbencias
    - Interacción (controlador), funcionalidad (modelo)
  - Facilidad para crear nuevas vistas y controladores
    - Intercambiar *look &* *feel*
  - Potencial para creación de marcos genéricos

</div>

</Es>

<En><img src="/images/mvc-5-en.jpg" class="absolute mix-blend-multiply" style="left: 50.0%; top: 16.9%; width: 48.5%" /></En>
<Es><img src="/images/mvc-5-es.jpg" class="absolute mix-blend-multiply" style="left: 50.0%; top: 16.9%; width: 45.0%" /></Es>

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

<En><img src="/images/mvc-6-en.jpg" class="absolute mix-blend-multiply" style="left: 54.0%; top: 67.4%; width: 44.4%" /></En>
<Es><img src="/images/mvc-4-es.jpg" class="absolute mix-blend-multiply" style="left: 55.2%; top: 68.6%; width: 43.3%" /></Es>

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

<En><img src="/images/mvc-3-en.jpg" class="absolute mix-blend-multiply" style="left: 42.3%; top: 59.0%; width: 56.1%" /></En>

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

<En><img src="/images/pac-en.png" class="absolute mix-blend-multiply" style="left: 15.1%; top: 48.4%; width: 72.5%" /></En>
<Es><img src="/images/pac-es.png" class="absolute mix-blend-multiply" style="left: 15.1%; top: 48.4%; width: 72.5%" /></Es>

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

<En><img src="/images/pac-3-en.jpg" class="absolute mix-blend-multiply" style="left: 48.7%; top: 15.0%; width: 51.1%" /></En>
<Es><img src="/images/pac-3-es.jpg" class="absolute mix-blend-multiply" style="left: 48.7%; top: 15.0%; width: 51.3%" /></Es>

---

# PAC

<En>

<div style="width: 47%">

- Advantages
  - Separation of concerns
    - Identifies functionalities
  - Support for changes and extensions
    - It is possible to modify an agent without affecting others
  - Multitask
    - Agents can reside in different threads, processes or machines

</div>

</En>
<Es>

<div style="width: 47%">

- Ventajas
  - Separación de responsabilidades
  - Soporte para cambios y extensiones
    - modificar un agente sin modificar el resto
  - Multitarea
    - Los agentes pueden ejecutarse en paralelo

</div>

</Es>

<En><img src="/images/pac-4-en.jpg" class="absolute mix-blend-multiply" style="left: 48.7%; top: 15.0%; width: 51.4%" /></En>
<Es><img src="/images/pac-4-es.jpg" class="absolute mix-blend-multiply" style="left: 3.9%; top: 16.9%; width: 95.1%" /></Es>

---

# PAC

<En>

- Applications
  - Network monitoring systems
  - Mobile robots
  - Drupal is based on PAC
- Relationships
  - This patterns is related with MVC
    - MVC has no agent hierarchy
  - This pattern was re-discovered as Hierarchical MVC

</En>
<Es>

- Aplicaciones
  - Sistema de monitorización de redes
  - Robots móviles
- Relaciones
  - Relacionado con MVC
    - En MVC el componente de Presentación se separa en Vista y Controlador
    - En MVC no hay componentes de control ni jerarquía de agentes.
  - Redescubierto y rebautizado como MVC jerárquico

</Es>

<Es><img src="/images/pac-5-es.jpg" class="absolute mix-blend-multiply" style="left: 45.8%; top: 15.0%; width: 52.5%" /></Es>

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

<En><img src="/images/shared-data-en.png" class="absolute mix-blend-multiply" style="left: 25.4%; top: 58.8%; width: 49.9%" /></En>
<Es><img src="/images/shared-data-es.png" class="absolute mix-blend-multiply" style="left: 25.4%; top: 58.8%; width: 49.9%" /></Es>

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

<En><img src="/images/shared-data-2-en.png" class="absolute mix-blend-multiply" style="left: 36.7%; top: 69.7%; width: 49.9%" /></En>
<Es><img src="/images/shared-data-2-es.jpg" class="absolute mix-blend-multiply" style="left: 48.1%; top: 68.9%; width: 49.8%" /></Es>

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

<En><img src="/images/shared-data-3-en.jpg" class="absolute mix-blend-multiply" style="left: 45.4%; top: 68.9%; width: 49.9%" /></En>
<Es><img src="/images/shared-data-3-es.jpg" class="absolute mix-blend-multiply" style="left: 47.2%; top: 66.9%; width: 49.8%" /></Es>

---

# <T en="Shared data" es="Datos compartidos" />

<En>

<div style="width: 44%">

- Advantages
  - Independent components
    - They don't need to be aware of the existence of other components
  - Data consistency
    - Centralized global state
    - Unique *Backup* of all the system state

</div>

</En>
<Es>

<div style="width: 47%">

- Ventajas
  - Componentes independientes
    - No necesitan conocer existencia de otros componentes
  - Facilita comunicación entre componentes
  - Consistencia de datos
    - Estado global centralizado
    - *Backup* único de todo el sistema

</div>

</Es>

<En><img src="/images/shared-data-4-en.jpg" class="absolute mix-blend-multiply" style="left: 50.8%; top: 15.0%; width: 48.1%" /></En>
<Es><img src="/images/shared-data-4-es.jpg" class="absolute mix-blend-multiply" style="left: 51.3%; top: 15.0%; width: 46.8%" /></Es>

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

<En><img src="/images/shared-data-3-en.jpg" class="absolute mix-blend-multiply" style="left: 48.1%; top: 69.2%; width: 49.9%" /></En>
<Es><img src="/images/shared-data-5-es.jpg" class="absolute mix-blend-multiply" style="left: 55.9%; top: 74.4%; width: 42.2%" /></Es>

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

<En><img src="/images/blackboard-en.png" class="absolute mix-blend-multiply" style="left: 16.5%; top: 64.2%; width: 68.3%" /></En>
<Es><img src="/images/blackboard-es.png" class="absolute mix-blend-multiply" style="left: 16.5%; top: 64.2%; width: 68.3%" /></Es>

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

<En><img src="/images/blackboard-2-en.png" class="absolute mix-blend-multiply" style="left: 16.5%; top: 64.2%; width: 68.3%" /></En>
<Es><img src="/images/blackboard-es.png" class="absolute mix-blend-multiply" style="left: 16.5%; top: 64.2%; width: 68.3%" /></Es>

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

<En><img src="/images/blackboard-2-en.png" class="absolute mix-blend-multiply" style="left: 16.5%; top: 64.2%; width: 68.3%" /></En>
<Es><img src="/images/blackboard-es.png" class="absolute mix-blend-multiply" style="left: 16.5%; top: 64.2%; width: 68.3%" /></Es>

---

# Blackboard

<En>

<div style="width: 45%">

- Advantages
  - Experimentability
    - Can be used for open problems
    - Facilitates strategy changes
  - Reusability
    - Knowledge sources can be reused
  - Fault tolerance

</div>

</En>
<Es>

<div style="width: 46%">

- Ventajas
  - Experimentación
    - Aplicable para problemas abiertos
    - Facilita cambio de estrategias
  - Reusabilidad
    - Fuentes de conocimiento reutilizables
  - Tolerancia a fallos

</div>

</Es>

<En><img src="/images/blackboard-3-en.jpg" class="absolute mix-blend-multiply" style="left: 48.2%; top: 19.8%; width: 50.9%" /></En>
<Es><img src="/images/blackboard-3-es.jpg" class="absolute mix-blend-multiply" style="left: 48.1%; top: 15.0%; width: 50.5%" /></Es>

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

<En><img src="/images/blackboard-4-en.jpg" class="absolute mix-blend-multiply" style="left: 39.4%; top: 15.0%; width: 60.6%" /></En>
<Es><img src="/images/blackboard-4-es.png" class="absolute mix-blend-multiply" style="left: 36.0%; top: 15.0%; width: 64.0%" /></Es>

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

<En><img src="/images/rule-based-systems-en.png" class="absolute mix-blend-multiply" style="left: 53.7%; top: 43.5%; width: 23.9%" /></En>
<Es><img src="/images/rule-based-systems-es.png" class="absolute mix-blend-multiply" style="left: 26.7%; top: 56.7%; width: 23.9%" /></Es>
<En><img src="/images/rule-based-systems-2-en.png" class="absolute mix-blend-multiply" style="left: 77.6%; top: 52.4%; width: 15.8%" /></En>
<Es><img src="/images/rule-based-systems-2-es.png" class="absolute mix-blend-multiply" style="left: 50.7%; top: 65.1%; width: 15.8%" /></Es>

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

<En><img src="/images/rule-based-systems-3-en.png" class="absolute mix-blend-multiply" style="left: 45.0%; top: 66.8%; width: 23.9%" /></En>
<Es><img src="/images/rule-based-systems-3-es.png" class="absolute mix-blend-multiply" style="left: 46.5%; top: 69.7%; width: 17.7%" /></Es>
<En><img src="/images/rule-based-systems-4-en.png" class="absolute mix-blend-multiply" style="left: 69.0%; top: 75.5%; width: 15.8%" /></En>
<Es><img src="/images/rule-based-systems-4-es.png" class="absolute mix-blend-multiply" style="left: 70.5%; top: 78.0%; width: 15.8%" /></Es>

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
  - Base de conocimiento declarativa
    - Se basa en reglas del tipo:
      - IF *antecedentes* THEN *consecuente*
    - Expresividad limitada respecto a lenguajes imperativos

</Es>

<En><img src="/images/rule-based-systems-5-en.png" class="absolute mix-blend-multiply" style="left: 44.8%; top: 66.6%; width: 24.1%" /></En>
<Es><img src="/images/rule-based-systems-5-es.png" class="absolute mix-blend-multiply" style="left: 46.5%; top: 68.7%; width: 23.9%" /></Es>
<En><img src="/images/rule-based-systems-4-en.png" class="absolute mix-blend-multiply" style="left: 69.0%; top: 75.5%; width: 15.8%" /></En>
<Es><img src="/images/rule-based-systems-6-es.png" class="absolute mix-blend-multiply" style="left: 70.5%; top: 76.8%; width: 15.8%" /></Es>

---

# <T en="Rule based systems" es="Sistemas basados en reglas" />

<En>

<div style="width: 48%">

- Advantages
  - Maintainability
    - It may be easy to modify the knowledge base
    - Specially tailored to be modified by domain experts
  - Separation of concerns
    - Algorithm
    - Domain knowledge
  - Reusability

</div>

</En>
<Es>

<div style="width: 47%">

- Ventajas
  - Mantenibilidad
    - Solución declarativa
    - Puede ser gestionada por expertos del dominio
  - Separación de responsabilidades
    - Algoritmo
    - Conocimiento del dominio
  - Reutilización

</div>

</Es>

<En><img src="/images/rule-based-systems-7-en.png" class="absolute mix-blend-multiply" style="left: 49.9%; top: 20.1%; width: 44.7%" /></En>
<Es><img src="/images/rule-based-systems-7-es.png" class="absolute mix-blend-multiply" style="left: 55.0%; top: 15.0%; width: 45.0%" /></Es>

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

<Es><img src="/images/rule-based-systems-8-es.png" class="absolute mix-blend-multiply" style="left: 57.2%; top: 17.6%; width: 40.0%" /></Es>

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

<En><img src="/images/call-return-en.png" class="absolute mix-blend-multiply" style="left: 31.3%; top: 77.6%; width: 41.2%" /></En>
<Es><img src="/images/call-return-es.png" class="absolute mix-blend-multiply" style="left: 52.3%; top: 36.0%; width: 41.2%" /></Es>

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

<img src="/images/call-return-2.png" class="absolute mix-blend-multiply" style="left: 31.3%; top: 77.6%; width: 41.2%" />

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
- Problemas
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

<En><img src="/images/client-server-en.jpg" class="absolute mix-blend-multiply" style="left: 37.8%; top: 60.0%; width: 47.9%" /></En>
<Es><img src="/images/client-server-es.jpg" class="absolute mix-blend-multiply" style="left: 38.2%; top: 60.0%; width: 47.5%" /></Es>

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

<En><img src="/images/client-server-en.jpg" class="absolute mix-blend-multiply" style="left: 37.8%; top: 60.0%; width: 47.9%" /></En>
<Es><img src="/images/client-server-2-es.jpg" class="absolute mix-blend-multiply" style="left: 38.2%; top: 60.0%; width: 47.5%" /></Es>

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

<En><img src="/images/client-server-en.jpg" class="absolute mix-blend-multiply" style="left: 37.8%; top: 60.0%; width: 47.9%" /></En>
<Es><img src="/images/client-server-3-es.jpg" class="absolute mix-blend-multiply" style="left: 38.2%; top: 69.3%; width: 38.9%" /></Es>

---

# <T en="Client-Server" es="Cliente-Servidor" />

<En>

<div style="width: 45%">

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

</div>

</En>
<Es>

<div style="width: 48%">

- Ventajas
  - Servidores pueden estar distribuidos
  - Separación de funcionalidad cliente/servidor
    - Desarrollo independiente
    - Escalabilidad
  - Funcionalidad general disponible para todos los clientes
    - Aunque no todos los servidores deben ofrecer toda la funcionalidad

</div>

</Es>

<En><img src="/images/client-server-4-en.png" class="absolute mix-blend-multiply" style="left: 47.7%; top: 20.2%; width: 51.1%" /></En>
<Es><img src="/images/client-server-4-es.jpg" class="absolute mix-blend-multiply" style="left: 49.9%; top: 20.1%; width: 46.5%" /></Es>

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

<Es><img src="/images/client-server-3-es.jpg" class="absolute mix-blend-multiply" style="left: 38.2%; top: 69.3%; width: 38.9%" /></Es>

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

<En><img src="/images/client-server-stateless-en.jpg" class="absolute mix-blend-multiply" style="left: 38.2%; top: 60.0%; width: 47.5%" /></En>
<Es><img src="/images/client-server-2-es.jpg" class="absolute mix-blend-multiply" style="left: 38.2%; top: 60.0%; width: 47.5%" /></Es>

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
- Problemas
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

<En><img src="/images/replicated-server-en.jpg" class="absolute mix-blend-multiply" style="left: 23.4%; top: 47.4%; width: 56.9%" /></En>
<Es><img src="/images/replicated-server-es.jpg" class="absolute mix-blend-multiply" style="left: 23.4%; top: 49.3%; width: 56.9%" /></Es>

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
- Problemas
  - Mantenimiento de consistencia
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

<En><img src="/images/client-server-with-cache-en.jpg" class="absolute mix-blend-multiply" style="left: 23.4%; top: 61.0%; width: 46.1%" /></En>
<Es><img src="/images/client-server-with-cache-es.jpg" class="absolute mix-blend-multiply" style="left: 23.4%; top: 61.0%; width: 46.1%" /></Es>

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

---

# <T en="Client-server with cache" es="Cliente-servidor con caché" />

<En>

<div style="width: 43%">

- Advantages:
  - Less network overload
    - Lots of repeated requests can be stored in the cache
  - Less answer time
    - Cached answers arrive earlier

</div>

</En>
<Es>

<div style="width: 47%">

- Ventajas:
  - Menor carga en la red
    - Muchas peticiones repetidas se almacenan en caché
  - Menor tiempo de respuesta
    - Respuestas de caché llegan antes

</div>

</Es>

<En><img src="/images/client-server-with-cache-2-en.png" class="absolute mix-blend-multiply" style="left: 48.2%; top: 20.1%; width: 48.0%" /></En>
<Es><img src="/images/client-server-with-cache-2-es.png" class="absolute mix-blend-multiply" style="left: 48.2%; top: 20.1%; width: 42.0%" /></Es>

---

# <T en="Event driven architecture (EDA)" es="Arquitectura basada en eventos" />

<Es>

  - EDA (Event-Driven-Architecture)

</Es>

<En><img src="/images/event-driven-architecture-eda-en.png" class="absolute mix-blend-multiply" style="left: 15.9%; top: 46.8%; width: 63.7%" /></En>
<Es><img src="/images/event-driven-architecture-eda-es.png" class="absolute mix-blend-multiply" style="left: 21.2%; top: 57.9%; width: 36.5%" /></Es>
<Es><img src="/images/event-driven-architecture-eda-2-es.png" class="absolute mix-blend-multiply" style="left: 59.0%; top: 57.2%; width: 25.8%" /></Es>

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

<En><img src="/images/event-driven-architecture-en.png" class="absolute mix-blend-multiply" style="left: 37.1%; top: 82.8%; width: 48.6%" /></En>
<Es><img src="/images/event-driven-architecture-es.png" class="absolute mix-blend-multiply" style="left: 38.3%; top: 84.6%; width: 48.7%" /></Es>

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

<En><img src="/images/event-driven-architecture-en.png" class="absolute mix-blend-multiply" style="left: 37.1%; top: 82.8%; width: 48.6%" /></En>
<Es><img src="/images/event-driven-architecture-es.png" class="absolute mix-blend-multiply" style="left: 38.3%; top: 84.6%; width: 48.7%" /></Es>

---

# <T en="Event driven architecture" es="Basados en eventos" />

<En>

<div style="width: 43%">

- Advantages
  - Decoupling
    - Producer does not depend on consumer, nor vice versa.
  - Timelessness
    - Events are published without any need to wait for the termination of any cycle
  - Asynchronous
    - In order to publish an event there is no need to finish any process

</div>

</En>
<Es>

<div style="width: 47%">

- Ventajas
  - Desacoplamiento
    - Productor de eventos no depende del consumidor, ni viceversa.
  - Atemporalidad
    - Los eventos se publican sin necesidad de esperar por la finalización de un ciclo
  - Asincronicidad
    - Para publicar un evento no es necesario esperar a terminar de procesar otro evento

</div>

</Es>

<En><img src="/images/event-driven-architecture-2-en.png" class="absolute mix-blend-multiply" style="left: 38.3%; top: 20.0%; width: 48.7%" /></En>
<Es><img src="/images/event-driven-architecture-2-es.png" class="absolute mix-blend-multiply" style="left: 38.3%; top: 20.1%; width: 48.7%" /></Es>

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

<En><img src="/images/event-driven-architecture-3-en.png" class="absolute mix-blend-multiply" style="left: 38.3%; top: 84.6%; width: 48.7%" /></En>
<Es><img src="/images/event-driven-architecture-es.png" class="absolute mix-blend-multiply" style="left: 38.3%; top: 84.6%; width: 48.7%" /></Es>

---

# Publish-subscribe

<En>

- Components subscribe to a channel to receive messages from other components

</En>
<Es>

- Componentes se subscriben a un canal para recibir mensajes de otros componentes

</Es>

<En><img src="/images/publish-subscribe-en.png" class="absolute mix-blend-multiply" style="left: 16.7%; top: 43.2%; width: 50.9%" /></En>
<Es><img src="/images/publish-subscribe-es.png" class="absolute mix-blend-multiply" style="left: 17.3%; top: 57.9%; width: 50.9%" /></Es>
<En><img src="/images/publish-subscribe-2-en.png" class="absolute mix-blend-multiply" style="left: 77.7%; top: 42.1%; width: 16.0%" /></En>
<Es><img src="/images/publish-subscribe-2-es.png" class="absolute mix-blend-multiply" style="left: 69.6%; top: 74.7%; width: 16.4%" /></Es>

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

<En><img src="/images/publish-subscribe-3-en.png" class="absolute mix-blend-multiply" style="left: 50.8%; top: 15.0%; width: 47.8%" /></En>
<En><img src="/images/publish-subscribe-4-en.png" class="absolute mix-blend-multiply" style="left: 84.1%; top: 34.7%; width: 13.7%" /></En>
<Es><img src="/images/publish-subscribe-3-es.png" class="absolute mix-blend-multiply" style="left: 37.3%; top: 78.7%; width: 47.8%" /></Es>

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

<En><img src="/images/publish-subscribe-3-en.png" class="absolute mix-blend-multiply" style="left: 50.8%; top: 15.0%; width: 47.8%" /></En>
<En><img src="/images/publish-subscribe-4-en.png" class="absolute mix-blend-multiply" style="left: 84.1%; top: 34.7%; width: 13.7%" /></En>
<Es><img src="/images/publish-subscribe-3-es.png" class="absolute mix-blend-multiply" style="left: 37.3%; top: 78.7%; width: 47.8%" /></Es>

---

# Publish-subscribe

<En>

<div style="width: 49%">

- Advantages
  - Communication quality
    - Improves performance
    - Debugging
  - Low coupling between components
    - Consumers do not depend on publishers
    - ...nor vice versa...

</div>

</En>
<Es>

<div style="width: 50%">

- Ventajas
  - Calidad de comunicación
    - Mayor eficiencia
    - Depuración
  - Bajo acoplamiento
    - Suscriptores no dependen de publicadores
    - ...ni viceversa
  - Escalabilidad

</div>

</Es>

<En><img src="/images/publish-subscribe-5-en.png" class="absolute mix-blend-multiply" style="left: 49.4%; top: 15.0%; width: 49.1%" /></En>
<Es><img src="/images/publish-subscribe-5-es.png" class="absolute mix-blend-multiply" style="left: 37.3%; top: 19.9%; width: 53.9%" /></Es>

---

# <T en="Actor models" es="Modelos de Actores" />

<En>

- Used for concurrent computation
  - Actors instead of objects
  - There is no shared state between actors
  - Asynchronous message passing
- Theoretical developments since 1973 (Carl Hewitt)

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

<En><img src="/images/actor-models.jpg" class="absolute mix-blend-multiply" style="left: 55.4%; top: 65.6%; width: 31.4%" /></En>
<Es><img src="/images/actor-models-2-es.jpg" class="absolute mix-blend-multiply" style="left: 55.1%; top: 69.6%; width: 31.3%" /></Es>

---

# <T en="Actor models" es="Modelos de actores" />

<En>

<div style="margin-left: 52%; width: 49%">

- Challenges
  - Message sending
    - How to handle arriving messages
  - Actor Coordination
  - Non-consistent systems by definition

</div>

</En>
<Es>

<div style="width: 50%">

- Ventajas
  - Paralelismo
  - Trasparencia y escalabilidad
    - Direcciones internas vs externas
  - Modelos de actores no locales
      - Servicios Web, sistemas multi-agentes

</div>

</Es>

<En><img src="/images/actor-models-3-en.png" class="absolute mix-blend-multiply" style="left: 5.9%; top: 20.2%; width: 45.1%" /></En>
<Es><img src="/images/actor-models-3-es.jpg" class="absolute mix-blend-multiply" style="left: 52.0%; top: 20.1%; width: 45.7%" /></Es>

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

- *Command* *Query* *Responsability* *Seggregation*
  - Separar el modelo en 2 partes
    - Command (*modificación*): Realiza cambios
    - Query (*consulta*): Sólo realiza consultas, actualiza interfaz

</Es>

<En><img src="/images/cqrs-en.png" class="absolute mix-blend-multiply" style="left: 20.9%; top: 54.7%; width: 58.1%" /></En>
<Es><img src="/images/cqrs-es.png" class="absolute mix-blend-multiply" style="left: 20.9%; top: 54.7%; width: 58.1%" /></Es>

---

# CQRS

<En>

- *Command Query Responsibility Segregation*
  - Separate models in 2 parts
    - Command: Does changes (updates information)
    - Query: Only queries (get information)

</En>

<En><img src="/images/cqrs-2-en.png" class="absolute mix-blend-multiply" style="left: 20.9%; top: 54.6%; width: 58.1%" /></En>
<Es><img src="/images/cqrs-2-es.png" class="absolute mix-blend-multiply" style="left: 5.4%; top: 27.5%; width: 69.5%" /></Es>
<Es><img src="/images/cqrs-3-es.png" class="absolute mix-blend-multiply" style="left: 20.9%; top: 54.6%; width: 58.1%" /></Es>

---

# CQRS

<En>

<div style="width: 46%">

- Scalability
  - Optimize queries (read-only)
  - Asynchronous commands
- Facilitates team decomposition and organization
  - One team for read access (queries)
  - Another team for write/update access (command)

</div>

</En>
<Es>

<div style="width: 45%">

- Ventajas
  - Escalabilidad
    - Optimizar consultas (sólo lectura)
    - Comandos asíncronos
  - Facilita descomposición de equipos

</div>

</Es>

<En><img src="/images/cqrs-4-en.png" class="absolute mix-blend-multiply" style="left: 8.7%; top: 19.0%; width: 88.6%" /></En>
<Es><img src="/images/cqrs-4-es.png" class="absolute mix-blend-multiply" style="left: 20.7%; top: 18.3%; width: 78.2%" /></Es>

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

<En><img src="/images/event-sourcing-en.png" class="absolute mix-blend-multiply" style="left: 21.2%; top: 48.8%; width: 48.9%" /></En>
<Es><img src="/images/event-sourcing-es.png" class="absolute mix-blend-multiply" style="left: 20.7%; top: 58.2%; width: 48.9%" /></Es>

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
  - Almacén de eventos
    - Almacena cambios en el estado
  - Eventos
    - No cambian, se enuncian en pasado

</Es>

<En><img src="/images/event-sourcing-2-en.png" class="absolute mix-blend-multiply" style="left: 20.7%; top: 58.2%; width: 48.9%" /></En>
<Es><img src="/images/event-sourcing-es.png" class="absolute mix-blend-multiply" style="left: 20.7%; top: 58.2%; width: 48.9%" /></Es>

---

# Event Sourcing

<En>

<div style="width: 45%">

- Fault tolerance
- Traceability
  - Determine the state of the application at any time
- Rebuild and event-replay
  - It is possible to discard an application state and re-run the events to rebuild a new state
- Scalability
  - Append-only DB can be optimized

</div>

</En>
<Es>

<div style="width: 50%">

- Tolerancia a fallos
- Trazabilidad
  - Determinar estado de aplicación en cada momento
- Reconstrucción
  - Si aparecen eventos erróneos, se pueden deshacer sus acciones y reconstruir el resto
- Escalabilidad
  - BD de sólo append

</div>

</Es>

<En><img src="/images/event-sourcing-3-en.png" class="absolute mix-blend-multiply" style="left: 15.6%; top: 20.2%; width: 14.6%" /></En>
<Es><img src="/images/event-sourcing-3-es.png" class="absolute mix-blend-multiply" style="left: 14.9%; top: 17.4%; width: 10.6%" /></Es>
<En><img src="/images/event-sourcing-4-en.png" class="absolute mix-blend-multiply" style="left: 47.9%; top: 19.0%; width: 43.6%" /></En>
<Es><img src="/images/event-sourcing-4-es.png" class="absolute mix-blend-multiply" style="left: 52.0%; top: 17.4%; width: 46.4%" /></Es>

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

<En><img src="/images/plugins-en.png" class="absolute mix-blend-multiply" style="left: 53.7%; top: 33.7%; width: 34.7%" /></En>
<Es><img src="/images/plugins-es.png" class="absolute mix-blend-multiply" style="left: 30.6%; top: 56.9%; width: 34.7%" /></Es>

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
    - Arranca, localiza, inicializa y ejecuta *plugins*

</Es>

<En><img src="/images/plugins-2-en.png" class="absolute mix-blend-multiply" style="left: 50.7%; top: 68.4%; width: 34.8%" /></En>
<Es><img src="/images/plugins-2-es.png" class="absolute mix-blend-multiply" style="left: 38.3%; top: 68.4%; width: 34.8%" /></Es>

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

<En><img src="/images/plugins-3-en.png" class="absolute mix-blend-multiply" style="left: 51.9%; top: 67.1%; width: 34.7%" /></En>
<Es><img src="/images/plugins-3-es.png" class="absolute mix-blend-multiply" style="left: 45.4%; top: 68.4%; width: 34.8%" /></Es>

---

# Plugins

<En>

<div style="width: 46%">

- Advantages
  - Extensibility
    - Application can get new functionalities in some ways that were not foreseen by the original developers
  - Customization
    - Application can have a small kernel that is extended on demand

</div>

</En>
<Es>

<div style="width: 46%">

- Ventajas
  - Extensibilidad
    - Mejorar funcionamiento de aplicación de forma no prevista inicialmente
  - Personalización
    - Aplicación puede crecer bajo demanda
    - Adaptarse a nuevos requisitos

</div>

</Es>

<En><img src="/images/plugins-4-en.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 48.7%" /></En>
<Es><img src="/images/plugins-4-es.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 49.4%" /></Es>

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

<En><img src="/images/microkernel-en.png" class="absolute mix-blend-multiply" style="left: 15.9%; top: 50.5%; width: 70.5%" /></En>
<Es><img src="/images/microkernel-es.png" class="absolute mix-blend-multiply" style="left: 19.4%; top: 50.5%; width: 70.5%" /></Es>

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

<En><img src="/images/microkernel-2-en.png" class="absolute mix-blend-multiply" style="left: 16.1%; top: 70.1%; width: 70.5%" /></En>
<Es><img src="/images/microkernel-2-es.png" class="absolute mix-blend-multiply" style="left: 16.1%; top: 70.1%; width: 70.5%" /></Es>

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

<En><img src="/images/microkernel-3-en.png" class="absolute mix-blend-multiply" style="left: 20.1%; top: 52.5%; width: 70.4%" /></En>

---

# Microkernel

<En>

<div style="width: 46%">

- Advantages
  - Portability
    - It is only needed to port the kernel
  - Flexibility and extensibility
    - Adding new functionality with new internal servers
  - Security and reliability
    - Critical parts of the system are encapsulated
    - Errors in external parts don't affect the microkernel

</div>

</En>
<Es>

<div style="width: 46%">

- Ventajas
  - Portabilidad
    - Sólo es necesario portar el kernel
  - Flexibilidad y extensibilidad
    - Añadir nueva funcionalidad mediante nuevos servidores internos
  - Seguridad y fiabilidad
    - Encapsular partes críticas
    - Los errores en partes externas no afectan al microkernel

</div>

</Es>

<En><img src="/images/microkernel-4-en.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 48.4%" /></En>
<Es><img src="/images/microkernel-4-es.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 45.4%" /></Es>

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

<En><img src="/images/reflection-en.png" class="absolute mix-blend-multiply" style="left: 59.9%; top: 58.6%; width: 33.2%" /></En>
<Es><img src="/images/reflection-es.png" class="absolute mix-blend-multiply" style="left: 64.9%; top: 65.9%; width: 33.2%" /></Es>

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

<En><img src="/images/reflection-2-en.png" class="absolute mix-blend-multiply" style="left: 60.9%; top: 48.4%; width: 33.2%" /></En>
<Es><img src="/images/reflection-2-es.png" class="absolute mix-blend-multiply" style="left: 51.5%; top: 65.3%; width: 33.2%" /></Es>

---

# Reflection

<En>

<div style="width: 46%">

- Advantages
  - Flexibility
    - Adapt to changing conditions
    - Change behavior of running system without changing source code or stopping execution

</div>

</En>
<Es>

<div style="width: 42%">

- Ventajas
  - Flexibilidad
    - El sistema puede adaptarse a condiciones cambiantes
    - No es necesario modificar código fuente ni detener ejecución para realizar cambios en sistema

</div>

</Es>

<En><img src="/images/reflection-3-en.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 45.1%" /></En>
<Es><img src="/images/reflection-3-es.png" class="absolute mix-blend-multiply" style="left: 45.0%; top: 21.4%; width: 53.7%" /></Es>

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

<En><img src="/images/reflection-4-en.png" class="absolute mix-blend-multiply" style="left: 59.9%; top: 30.4%; width: 33.2%" /></En>
<Es><img src="/images/reflection-4-es.png" class="absolute mix-blend-multiply" style="left: 46.3%; top: 63.6%; width: 33.2%" /></Es>

---

# <T en="Interpreters and DSLs" es="Intérpretes y DSLs" />

<En>

- Include a domain specific language (DSL) that is interpreted by the system

</En>
<Es>

- Incluyen un lenguaje de dominio específico que es interpretado por el sistema

</Es>

<En><img src="/images/interpreters-and-dsls-en.jpg" class="absolute mix-blend-multiply" style="left: 24.6%; top: 52.6%; width: 44.9%" /></En>
<Es><img src="/images/interpreters-and-dsls-es.jpg" class="absolute mix-blend-multiply" style="left: 24.5%; top: 52.6%; width: 45.0%" /></Es>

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

<En><img src="/images/interpreters-and-dsls-2-en.png" class="absolute mix-blend-multiply" style="left: 43.0%; top: 67.0%; width: 37.7%" /></En>
<Es><img src="/images/interpreters-and-dsls-2-es.png" class="absolute mix-blend-multiply" style="left: 41.7%; top: 67.0%; width: 39.0%" /></Es>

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

<En><img src="/images/interpreters-and-dsls-2-en.png" class="absolute mix-blend-multiply" style="left: 43.0%; top: 67.0%; width: 37.7%" /></En>
<Es><img src="/images/interpreters-and-dsls-2-es.png" class="absolute mix-blend-multiply" style="left: 41.7%; top: 67.0%; width: 39.0%" /></Es>

---

# <T en="Interpreters and DSLs" es="Intérpretes y DSLs" />

<En>

<div style="width: 48%">

- Advantages
  - Flexibility
    - Adapt application behavior to user needs
  - Usability
    - End users can write their own programs
  - Adaptability
    - Easy to adapt to unforeseen situations

</div>

</En>
<Es>

<div style="width: 48%">

- Ventajas
  - Flexibilidad
    - Modificar comportamiento según necesidades del usuario
  - Usabilidad
    - Los usuarios finales pueden escribir sus programas
    - Mayor satisfacción
  - Adaptabilidad
    - Facilidad para adaptarse a nuevas situaciones

</div>

</Es>

<En><img src="/images/interpreters-and-dsls-3-en.jpg" class="absolute mix-blend-multiply" style="left: 52.4%; top: 15.0%; width: 46.1%" /></En>
<Es><img src="/images/interpreters-and-dsls-3-es.jpg" class="absolute mix-blend-multiply" style="left: 54.5%; top: 15.0%; width: 45.5%" /></Es>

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
  - End users may have too many expressivity

</En>
<Es>

- Lenguajes de dominio específico que están empotrados en lenguajes de alto nivel
- Técnica popular en lenguajes dinámicos como Haskell, Ruby, Scala, etc.
- Ventajas:
  - Se reutiliza la sintaxis del lenguaje *anfitrión*
  - Acceso a librerías y entornos del lenguaje anfitrión
- Problemas
  - Separación entre DSL y lenguaje anfitrión

</Es>

<En><img src="/images/embedded-dsls-en.png" class="absolute mix-blend-multiply" style="left: 63.2%; top: 67.6%; width: 33.6%" /></En>
<Es><img src="/images/embedded-dsls-es.png" class="absolute mix-blend-multiply" style="left: 62.3%; top: 62.7%; width: 34.6%" /></Es>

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

<En><img src="/images/mobile-code-en.png" class="absolute mix-blend-multiply" style="left: 30.0%; top: 48.8%; width: 57.3%" /></En>
<Es><img src="/images/mobile-code-es.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 60.0%; width: 57.3%" /></Es>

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

<En><img src="/images/mobile-code-2-en.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 60.0%; width: 57.3%" /></En>
<Es><img src="/images/mobile-code-es.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 60.0%; width: 57.3%" /></Es>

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

<En><img src="/images/mobile-code-2-en.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 60.0%; width: 57.3%" /></En>
<Es><img src="/images/mobile-code-es.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 60.0%; width: 57.3%" /></Es>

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
- Problemas
  - Complejidad de la implementación
  - Seguridad

</Es>

<En><img src="/images/mobile-code-2-en.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 60.0%; width: 57.3%" /></En>
<Es><img src="/images/mobile-code-es.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 60.0%; width: 57.3%" /></Es>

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

<En><img src="/images/code-on-demand-en.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 65.9%; width: 57.3%" /></En>
<Es><img src="/images/code-on-demand-es.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 65.9%; width: 57.3%" /></Es>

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

<En>

<div style="width: 46%">

- Advantages
  - Improves user experience
  - Extensibility: Application can add new functionalities that were not foreseen
    - No need to install or download a whole application
    - Always *Beta*
  - Adaptability to client environment

</div>

</En>
<Es>

<div style="width: 46%">

- Ventajas
  - Mejora experiencia de usuario
  - Extensibilidad: La aplicación puede añadir nuevas funcionalidades no previstas
    - No es necesario descargar o instalar la aplicación
    - Concepto de *Beta permanente*
  - Adaptación a entorno del cliente

</div>

</Es>

<En><img src="/images/code-on-demand-2-en.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 48.1%" /></En>
<Es><img src="/images/code-on-demand-2-es.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 47.6%" /></Es>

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

<En><img src="/images/remote-evaluation-en.png" class="absolute mix-blend-multiply" style="left: 26.5%; top: 32.7%; width: 56.1%" /></En>
<Es><img src="/images/remote-evaluation-es.png" class="absolute mix-blend-multiply" style="left: 23.5%; top: 51.2%; width: 56.1%" /></Es>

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
- Problemas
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

<En><img src="/images/mobile-agents-en.png" class="absolute mix-blend-multiply" style="left: 49.8%; top: 37.1%; width: 42.4%" /></En>
<Es><img src="/images/mobile-agents-es.png" class="absolute mix-blend-multiply" style="left: 35.8%; top: 54.7%; width: 42.4%" /></Es>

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

<En><img src="/images/mobile-agents-2-en.png" class="absolute mix-blend-multiply" style="left: 43.8%; top: 53.5%; width: 25.8%" /></En>
<Es><img src="/images/mobile-agents-2-es.png" class="absolute mix-blend-multiply" style="left: 25.9%; top: 64.2%; width: 25.8%" /></Es>
<En><img src="/images/mobile-agents-3-en.png" class="absolute mix-blend-multiply" style="left: 69.2%; top: 64.2%; width: 27.2%" /></En>
<Es><img src="/images/mobile-agents-3-es.png" class="absolute mix-blend-multiply" style="left: 51.0%; top: 77.3%; width: 27.2%" /></Es>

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

<En><img src="/images/mobile-agents-4-en.png" class="absolute mix-blend-multiply" style="left: 43.8%; top: 54.8%; width: 25.8%" /></En>
<Es><img src="/images/mobile-agents-2-es.png" class="absolute mix-blend-multiply" style="left: 25.9%; top: 64.2%; width: 25.8%" /></Es>
<En><img src="/images/mobile-agents-5-en.png" class="absolute mix-blend-multiply" style="left: 69.2%; top: 65.5%; width: 27.2%" /></En>
<Es><img src="/images/mobile-agents-3-es.png" class="absolute mix-blend-multiply" style="left: 51.0%; top: 77.3%; width: 27.2%" /></Es>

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

<En><img src="/images/mobile-agents-6-en.png" class="absolute mix-blend-multiply" style="left: 53.2%; top: 19.0%; width: 37.6%" /></En>
<Es><img src="/images/mobile-agents-6-es.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 40.7%" /></Es>

---

# <T en="Mobile agents" es="Agentes móviles" />

<En>

- Challenges
  - Complexity of configuration
  - Security
    - Malicious or incorrect code

</En>
<Es>

- Problemas
  - Complejidad de configuración
  - Seguridad
    - Código malicioso o incorrecto

</Es>

<img src="/images/mobile-agents-7.png" class="absolute mix-blend-multiply" style="left: 44.4%; top: 20.4%; width: 25.8%" />
<img src="/images/mobile-agents-8.png" class="absolute mix-blend-multiply" style="left: 69.8%; top: 31.1%; width: 27.2%" />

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
