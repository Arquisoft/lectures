---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 11 · Distributed systems / Sistemas distribuidos
info: Software Architecture – Distributed, scalable and Big Data systems (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 11
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Distributed Systems" es="Sistemas distribuidos" />

<div class="text-xl opacity-80"><T en="Scalable and Big Data systems" es="Sistemas escalables y Big data" /></div>

---
layout: section
---

# <T en="Distributed systems" es="Sistemas distribuidos" />

<div class="text-sm opacity-80">

<En>

Integration styles · Topologies: Hub & Spoke, Bus · Broker pattern · Peer-to-peer · Service Oriented Architectures · WS-* vs REST · Service based architectures · Microservices · Serverless

</En>
<Es>

Estilos de integración · Topologías: Hub & Spoke, Bus · Patrón Broker · Peer-to-peer · Arquitecturas orientadas a servicios · WS-*, REST · Service Based Architectures · Microservicios · Serverless

</Es>

</div>

---
layout: section
---

# <T en="Integration styles" es="Estilos de integración" />

<div class="text-sm opacity-80">

<En>

File transfer · Shared database · Remote procedure call · Messaging

</En>
<Es>

Transferencia de ficheros · Base de datos compartida · Invocación procedimiento remoto · Mensajería

</Es>

</div>

---

# <T en="File transfer" es="Transferencia de ficheros" />

<En>

- An application generates a data file that another application consumes
  - One of the most common solutions

</En>
<Es>

- Una aplicación genera un fichero de datos que otra aplicación consume
  - Una de las soluciones más comunes

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[600px]">
<DragDiagram :width="600" :height="80" :box-width="130" :nodes="[
  { id: 'a', en: 'Application A', es: 'Aplicación A', x: 75, y: 40 },
  { id: 'f', en: 'File', es: 'Fichero', x: 300, y: 40, w: 110, kind: 'data' },
  { id: 'b', en: 'Application B', es: 'Aplicación B', x: 525, y: 40 },
]" :links="[
  { from: 'a', to: 'f', en: 'exports', es: 'exporta' },
  { from: 'f', to: 'b', en: 'imports', es: 'importa' },
]" />
</div>

---

# <T en="File transfer" es="Transferencia de ficheros" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Low coupling
    - A and B are independent
  - Debugging
    - Analyzing intermediate files

</En>
<Es>

- Ventajas
  - Bajo acoplamiento
    - Independencia entre aplicación A y B
  - Facilita depuración
    - Se pueden analizar datos del fichero

</Es>

</div>
<div>

<En>

- Challenges
  - Agree on a common file format
    - It can increase coupling
  - Coordination
    - After A sends the file, B can change it: there are 2 files
  - It usually requires manual adjustments

</En>
<Es>

- Retos
  - Acordar un formato de fichero común
    - Puede aumentar el acoplamiento
  - Coordinación
    - Después de que A envía el fichero, B puede cambiarlo: hay 2 ficheros
  - Normalmente requiere ajustes manuales

</Es>

</div>
</div>



---

# <T en="Shared database" es="Base de datos compartida" />

<En>

- Applications store their data in a shared database
- Advantages
  - Data are always available
  - Everyone has access to the same information
  - Consistency
  - Familiar format
    - SQL for everything

</En>
<Es>

- Las aplicaciones almacenan sus datos en una base de datos común
- Ventajas
  - Datos siempre disponibles
  - Todo el mundo accede a la misma información
  - Consistencia
  - Formato familiar
    - SQL para todo?

</Es>

<div class="absolute right-10 top-30 w-[400px]">
<DragDiagram :width="400" :height="190" :box-width="120" :nodes="[
  { id: 'a', en: 'Application A', es: 'Aplicación A', x: 65, y: 30, w: 120 },
  { id: 'b', en: 'Application B', es: 'Aplicación B', x: 200, y: 30, w: 120 },
  { id: 'c', en: 'Application C', es: 'Aplicación C', x: 335, y: 30, w: 120 },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 200, y: 160, w: 130, kind: 'data' },
]" :links="[
  { from: 'a', to: 'db', both: true },
  { from: 'b', to: 'db', both: true },
  { from: 'c', to: 'db', both: true },
]" />
</div>

---

# <T en="Shared database" es="Base de datos compartida" />

<En>

- Challenges
  - Database schema can evolve
    - It requires a common schema for all applications
      - That can cause problems/conflicts
    - External packages are needed (common database)
  - Performance and scalability
    - Database as a bottleneck
  - Synchronization
    - Distributed databases can be problematic
    - Scalability

</En>
<Es>

- Retos
  - El esquema de la base de datos puede variar
    - Requiere esquema común para todas las aplicaciones
      - Fuente de problemas y conflictos
    - Necesidad de paquetes externos (acceso BD común)
  - Rendimiento y escalabilidad
    - Base de datos como cuello de botella
  - Sincronización
    - Problema con bases de datos distribuidas
    - Escalabilidad
    - NoSQL ?

</Es>

<div class="absolute right-12 bottom-6 w-[360px]">
<DragDiagram :width="400" :height="190" :box-width="120" :legend="false" :nodes="[
  { id: 'a', en: 'Application A', es: 'Aplicación A', x: 65, y: 30, w: 120 },
  { id: 'b', en: 'Application B', es: 'Aplicación B', x: 200, y: 30, w: 120 },
  { id: 'c', en: 'Application C', es: 'Aplicación C', x: 335, y: 30, w: 120 },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 200, y: 160, w: 130, kind: 'data' },
]" :links="[
  { from: 'a', to: 'db', both: true },
  { from: 'b', to: 'db', both: true },
  { from: 'c', to: 'db', both: true },
]" />
</div>

---

# <T en="Shared database" es="Base de datos compartida" />

<En>

- Variants
  - *Data warehousing*: Database used for data analysis and reports
  - ETL: process based on 3 stages
    - Extraction: Get data from heterogeneous sources
    - Transform: Process data
    - Load: Store data in a shared database

</En>
<Es>

- Variaciones
  - *Data* *warehousing*: Base de datos utilizada para análisis de datos e informes
  - ETL: proceso basado en tres fases
    - Extracción: Obtención de fuentes heterogéneas
    - Transformación: Procesado de los datos
    - Carga (Load): Almacenamiento en base de datos compartida

</Es>

---

# <T en="Remote Procedure Call (RPC)" es="Invocación procedimiento remoto" />

<En>

- An application calls a function from another application that could be in another machine
  - Invocation can pass parameters
  - Obtains an answer
- Stub: on the client side
  - It simulates a local method call for the client
- Skeleton: on the server side
  - It is the gatekeeper of the service implementation

</En>
<Es>

- Una aplicación invoca una función de otra aplicación que puede estar en otra máquina
  - En la invocación puede pasar parámetros
  - Obtiene una respuesta
- *Stub*: en el lado del cliente
  - Simula para el cliente la llamada a un método local
- *Skeleton*: en el lado del servidor
  - Controla el acceso a la implementación del servicio

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[760px]">
<DragDiagram :width="760" :height="110" :box-width="120" :nodes="[
  { id: 'a', en: 'Application A (client)', es: 'Aplicación A (cliente)', x: 95, y: 55, w: 170, kind: 'device' },
  { id: 'st', en: 'Stub', es: 'Stub', x: 270, y: 55, w: 90, kind: 'interface' },
  { id: 'sk', en: 'Skeleton', es: 'Skeleton', x: 490, y: 55, w: 100, kind: 'interface' },
  { id: 'b', en: 'Application B (server)', es: 'Aplicación B (servidor)', x: 665, y: 55, w: 170, kind: 'server' },
]" :links="[
  { from: 'a', to: 'st', both: true },
  { from: 'st', to: 'sk', en: 'call procedure', es: 'llamada al procedimiento', curve: 18 },
  { from: 'sk', to: 'st', en: 'answer', es: 'respuesta', curve: 18 },
  { from: 'sk', to: 'b', both: true },
]" />
</div>

---

# <T en="Remote Procedure Call (RPC)" es="Invocación procedimiento remoto" />

<En>

- Advantages
  - Encapsulation of implementation
  - Multiple interfaces for the same information
    - Different representations can be offered
  - Model familiar for developers
    - It is similar to invoke a method

</En>
<Es>

- Ventajas
  - Encapsulación de implementación
  - Múltiples interfaces para la misma información
    - Se pueden ofrecer distintas representaciones
  - Modelo familiar para desarrolladores
    - Similar a llamar a un método

</Es>

<div class="absolute right-12 bottom-6 w-[590px]">
<DragDiagram :width="590" :height="80" :box-width="100" :legend="false" :nodes="[
  { id: 'a', en: 'Application A', es: 'Aplicación A', x: 65, y: 40, w: 120, kind: 'device' },
  { id: 'st', en: 'Stub', es: 'Stub', x: 175, y: 40, w: 70, kind: 'interface' },
  { id: 'sk', en: 'Skeleton', es: 'Skeleton', x: 400, y: 40, w: 90, kind: 'interface' },
  { id: 'b', en: 'Application B', es: 'Aplicación B', x: 525, y: 40, w: 120, kind: 'server' },
]" :links="[
  { from: 'a', to: 'st', both: true },
  { from: 'st', to: 'sk', en: 'call', es: 'llamada', curve: 16 },
  { from: 'sk', to: 'st', en: 'answer', es: 'respuesta', curve: 16 },
  { from: 'sk', to: 'b', both: true },
]" />
</div>

---

# <T en="Remote Procedure Call (RPC)" es="Invocación procedimiento remoto" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Challenges
  - False sense of simplicity
    - Remote procedure ≠ local procedure
      - 8 fallacies of distributed computing
  - Synchronous procedure calls
    - They increase the coupling between applications

</En>
<Es>

- Retos
  - Falsa sensación de sencillez
    - Procedimiento remoto ≠ procedimiento local
      - 8 falacias de la computación distribuida
  - Invocaciones síncronas
    - Aumentan el acoplamiento entre aplicaciones

</Es>

</div>
<div>

<En>

- 8 fallacies of distributed computing
  - The network is reliable
  - Latency is zero
  - Bandwidth is infinite
  - The network is secure
  - Topology does not change
  - There is one administrator
  - Transport cost is zero
  - The network is homogeneous

</En>
<Es>

- 8 falacias de la computación distribuida
  - La red es fiable
  - La latencia es cero
  - El ancho de banda es infinito
  - La red es segura
  - La topología no cambia
  - Hay un único administrador
  - El coste de transporte es cero
  - La red es homogénea

</Es>

</div>
</div>



---

# <T en="Remote Procedure Call" es="Invocación procedimiento remoto" />

<En>

- Applications
  - RPC, RMI, CORBA, .Net Remoting, ...
- Variants
  - Basic web services (SOAP, …)
  - gRPC

</En>
<Es>

- Aplicaciones
  - RPC, RMI, CORBA, .Net Remoting, ...
- Variantes
  - Servicios web básicos (SOAP, …)
  - gRPC

</Es>

---

# <T en="Remote procedure call - gRPC" es="Invocación procedimiento remoto - gRPC" />

<En>

- gRPC ([https://grpc.io/](https://grpc.io/)), proposed by Google
  - Emphasis on performance:
    - Based on Protocol Buffers
      - Binary serialization instead of XML or JSON
    - Built on http/2 transport protocol (Streaming)
  - Strongly typed contracts using .proto files

</En>
<Es>

- gRPC ([https://grpc.io/](https://grpc.io/)), propuesto inicialmente por Google
  - Énfasis en el rendimiento
  - Se basa en *protocol* *buffers*
    - Serialización binaria en lugar de XML o JSON
    - Construido sobre protocolo http/2 (streaming)
  - Contratos fuertemente tipados usando ficheros .proto

</Es>

---

# <T en="Messaging" es="Mensajería" />

<En>

- Multiple independent applications communicate sending messages through a channel
- Asynchronous communication
  - Applications send messages and continue their execution

</En>
<Es>

- Múltiples aplicaciones independientes se comunican enviando mensajes a un canal
- Comunicación asíncrona
  - Las aplicaciones envían mensajes y continúan ejecutándose

</Es>

<div class="absolute right-12 bottom-6 w-[440px]">
<DragDiagram :width="440" :height="140" :box-width="120" :nodes="[
  { id: 'a', en: 'Application A', es: 'Aplicación A', x: 70, y: 30 },
  { id: 'b', en: 'Application B', es: 'Aplicación B', x: 220, y: 30 },
  { id: 'c', en: 'Application C', es: 'Aplicación C', x: 370, y: 30 },
  { id: 'ch', en: 'Message channel', es: 'Canal de mensajes', x: 220, y: 115, w: 420, kind: 'connector' },
]" :links="[
  { from: 'a', to: 'ch', en: 'send', es: 'envía' },
  { from: 'ch', to: 'b', en: 'receive', es: 'recibe' },
  { from: 'ch', to: 'c' },
]" />
</div>

---

# <T en="Messaging" es="Mensajería" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Low coupling
    - Applications are independent between each other
  - Asynchronous communication
    - Applications continue their execution
  - Implementation encapsulation
    - The only thing exposed is the type of messages

</En>
<Es>

- Ventajas
  - Bajo acoplamiento
    - Aplicaciones independientes entre sí
  - Comunicación asíncrona
    - Las aplicaciones continúan la ejecución
  - Encapsulación
    - Sólo se expone el tipo de mensajes

</Es>

</div>
<div>

<En>

- Challenges
  - Implementation complexity
    - Asynchronous communication
  - Data transfer
    - Adapt message formats
  - Different topologies

</En>
<Es>

- Retos
  - Complejidad de implementación
    - Comunicación asíncrona
  - Transferencia de datos
    - Adaptar formatos de mensajes
  - Distintas topologías

</Es>

</div>
</div>



---
layout: section
---

# <T en="Integration topologies" es="Topologías de integración" />

<div class="text-sm opacity-80">

<En>

Hub & Spoke · Bus

</En>
<Es>

Hub & Spoke · Bus

</Es>

</div>

---

# <T en="Hub & Spoke (Centralized)" es="Hub & Spoke (central/radial)" />

<En>

- Hub = centralized message broker
  - It is in charge of integration
- Every spoke (≈ Application) connects directly with the Hub
- Hub handles the integration logic = single point of failure

</En>
<Es>

- Hub = Bróker centralizado de mensajes
  - Se encarga de la integración
- Cada spoke (aplicación) se conecta directamente al hub
- El Hub gestiona la lógica de integración (punto único de fallo)

</Es>

<div class="absolute right-12 bottom-6 w-[640px]">
<DragDiagram :width="640" :height="190" :box-width="120" :nodes="[
  { id: 'h', en: 'Hub or broker: central integration engine', es: 'Hub o bróker: motor central de integración', x: 320, y: 95, w: 200, kind: 'connector' },
  { id: 'a1', en: 'Application 1', es: 'Aplicación 1', x: 70, y: 25 },
  { id: 'a2', en: 'Application 2', es: 'Aplicación 2', x: 570, y: 25 },
  { id: 'a3', en: 'Application 3', es: 'Aplicación 3', x: 70, y: 165 },
  { id: 'a4', en: 'Application 4', es: 'Aplicación 4', x: 570, y: 165 },
]" :links="[
  { from: 'a1', to: 'h', en: 'adapter', es: 'adaptador', both: true },
  { from: 'a2', to: 'h', en: 'adapter', es: 'adaptador', both: true },
  { from: 'a3', to: 'h', en: 'adapter', es: 'adaptador', both: true },
  { from: 'a4', to: 'h', en: 'adapter', es: 'adaptador', both: true },
]" />
</div>

---

# Bus

<En>

- Each application contains its own integration machine
  - The logic (intelligence) is moved to the endpoints
  - Bus ≈ dumb pipe that carries "smart" messages
- Publish/Subscribe style

</En>
<Es>

- Cada aplicación contiene su propia máquina de integración
  - La lógica (inteligencia) se mueve a los terminales
  - Bus ≈ canal *tonto* que lleva mensajes *listos*
- Estilo Publish/Subscribe

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="245" :box-width="150" :nodes="[
  { id: 'e1', en: 'Integration engine', es: 'Motor de integración', x: 95, y: 50, w: 150, kind: 'interface' },
  { id: 'e2', en: 'Integration engine', es: 'Motor de integración', x: 465, y: 50, w: 150, kind: 'interface' },
  { id: 'e3', en: 'Integration engine', es: 'Motor de integración', x: 95, y: 215, w: 150, kind: 'interface' },
  { id: 'e4', en: 'Integration engine', es: 'Motor de integración', x: 465, y: 215, w: 150, kind: 'interface' },
  { id: 'bus', en: 'Message bus', es: 'Bus de mensajes', x: 280, y: 128, w: 540, kind: 'connector' },
]" :links="[
  { from: 'e1', to: 'bus', both: true },
  { from: 'e2', to: 'bus', both: true },
  { from: 'e3', to: 'bus', both: true },
  { from: 'e4', to: 'bus', both: true },
]" :groups="[
  { id: 'g1', en: 'Application 1', es: 'Aplicación 1', nodes: ['e1'] },
  { id: 'g2', en: 'Application 2', es: 'Aplicación 2', nodes: ['e2'] },
  { id: 'g3', en: 'Application 3', es: 'Aplicación 3', nodes: ['e3'] },
  { id: 'g4', en: 'Application 4', es: 'Aplicación 4', nodes: ['e4'] },
]" />
</div>

---

# Enterprise Service Bus (ESB)

<En>

- Defines the messaging backbone
  - Protocol conversion
  - Data transformation
  - Routing
- Despite the "Bus", ESB is closer to Hub & Spoke than to bus

</En>
<Es>

- Define un esqueleto (*backbone*) de mensajería
  - Conversión de protocolos
  - Transformación de formatos
  - Enrutamiento
- A pesar de contener "Bus", está más cerca de Hub & Spoke

</Es>

---

# <T en="MOM (Message Oriented Middleware)" es="Message Oriented Middleware (MOM)" />

<En>

- Message infrastructure
- Software or API that is focused on sending/receiving messages
- MOM handles:
  - Asynchronicity (Fire and forget):
    - A system can send a message without waiting for a response
  - Reliability and persistence:
    - In case of a crash, the messages are not lost
  - Throttling and load leveling
    - If a system receives too many messages, the MOM can act as a buffer

</En>
<Es>

- Infraestructura de mensajería
- API Software enfocada en enviar/recibir mensajes
- MOM gestiona:
  - Asincronía (envía y olvida)
    - Un sistema envía un mensaje sin tener que esperar por la respuesta
  - Fiabilidad y persistencia
    - En caso de una caída del sistema los mensajes no se pierden
  - Regulación (throttling) y limitación de carga
    - Si un sistema recibe demasiados mensajes, el MOM puede actuar como búffer

</Es>

---

# <T en="Broker" es="Patrón Bróker" />

<En>

- Intermediate node that manages communication between a client and a server

</En>
<Es>

- Nodo intermediario que gestiona la comunicación entre un cliente y un servidor

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[700px]">
<DragDiagram :width="700" :height="170" :box-width="100" :nodes="[
  { id: 'c1', en: 'Client', es: 'Cliente', x: 55, y: 30, w: 90, kind: 'device' },
  { id: 'st1', en: 'Stub', es: 'Stub', x: 165, y: 30, w: 80, kind: 'interface' },
  { id: 'b1', en: 'Broker', es: 'Bróker', x: 350, y: 30, w: 110, kind: 'connector' },
  { id: 'sk1', en: 'Skeleton', es: 'Skeleton', x: 535, y: 30, w: 90, kind: 'interface' },
  { id: 's1', en: 'Server', es: 'Servidor', x: 645, y: 30, w: 90, kind: 'server' },
  { id: 'c2', en: 'Client', es: 'Cliente', x: 55, y: 140, w: 90, kind: 'device' },
  { id: 'st2', en: 'Stub', es: 'Stub', x: 165, y: 140, w: 80, kind: 'interface' },
  { id: 'b2', en: 'Broker', es: 'Bróker', x: 350, y: 140, w: 110, kind: 'connector' },
  { id: 'sk2', en: 'Skeleton', es: 'Skeleton', x: 535, y: 140, w: 90, kind: 'interface' },
  { id: 's2', en: 'Server', es: 'Servidor', x: 645, y: 140, w: 90, kind: 'server' },
]" :links="[
  { from: 'c1', to: 'st1', both: true },
  { from: 'st1', to: 'b1', both: true },
  { from: 'b1', to: 'sk1', both: true },
  { from: 'sk1', to: 's1', both: true },
  { from: 'c2', to: 'st2', both: true },
  { from: 'st2', to: 'b2', both: true },
  { from: 'b2', to: 'sk2', both: true },
  { from: 'sk2', to: 's2', both: true },
  { from: 'b1', to: 'b2', en: 'bridge', es: 'bridge', both: true },
]" />
</div>

---

# <T en="Broker" es="Patrón Bróker" />

<En>

- Elements
  - Broker
    - Manages communication
  - Client: Sends requests
    - Client Proxy: *stub*
  - Server: Returns answers
    - Server Proxy: *skeleton*
  - Bridge: Can connect brokers

</En>
<Es>

- Elementos
  - Bróker
    - Se encarga de la comunicación
  - Cliente: Envía peticiones
    - Proxy de cliente: *stub*
  - Servidor: Devuelve respuestas
    - Proxy de servidor: *skeleton*
  - Bridge: Puede conectar brókers entre sí

</Es>

<div class="absolute right-12 bottom-6 w-[600px]">
<DragDiagram :width="600" :height="60" :box-width="100" :legend="false" :nodes="[
  { id: 'c1', en: 'Client', es: 'Cliente', x: 50, y: 30, w: 90, kind: 'device' },
  { id: 'st1', en: 'Stub', es: 'Stub', x: 150, y: 30, w: 70, kind: 'interface' },
  { id: 'b1', en: 'Broker', es: 'Bróker', x: 300, y: 30, w: 100, kind: 'connector' },
  { id: 'sk1', en: 'Skeleton', es: 'Skeleton', x: 450, y: 30, w: 90, kind: 'interface' },
  { id: 's1', en: 'Server', es: 'Servidor', x: 550, y: 30, w: 90, kind: 'server' },
]" :links="[
  { from: 'c1', to: 'st1', both: true },
  { from: 'st1', to: 'b1', both: true },
  { from: 'b1', to: 'sk1', both: true },
  { from: 'sk1', to: 's1', both: true },
]" />
</div>

---

# <T en="Broker" es="Patrón Bróker" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Separation of concerns
    - Delegates low level communication aspects to the broker
    - Separate maintenance
    - Reusability
  - Servers are independent from clients
  - Portability
    - Broker = low level aspects
  - Interoperability
    - Using *bridges*

</En>
<Es>

- Ventajas
  - Separación de responsabilidades
    - Delega aspectos comunicación al bróker
    - Mantenimiento por separado
    - Reutilización
  - Servidores independientes de clientes
  - Portabilidad
    - Bróker = aspectos de bajo nivel
  - Interoperabilidad
    - Mediante *bridges*

</Es>

</div>
<div>

<En>

- Challenges
  - Performance
    - The broker adds an indirection layer
  - It can increase the coupling between components
  - Broker = single point of failure

</En>
<Es>

- Retos
  - Rendimiento
    - El bróker añade un nivel de indirección
  - Puede aumentar el acoplamiento entre componentes
  - Bróker = punto único de fallo

</Es>

</div>
</div>

<En><img src="/images/broker-3-en.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 40.0%" /></En>
<Es><img src="/images/broker-3-es.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 47.5%" /></Es>

---

# <T en="Broker" es="Patrón Bróker" />

<En>

- Applications
  - CORBA and distributed systems
  - Android uses a variation of Broker pattern

</En>
<Es>

- Aplicaciones
  - CORBA y sistemas distribuidos
  - Android utiliza variación de patrón Bróker

</Es>

---

# Peer-to-Peer

<En>

- Equal and autonomous nodes (*peers*) that communicate between them

</En>
<Es>

- Nodos (*peers*) iguales y autónomos se comunican entre sí

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[500px]">
<DragDiagram :width="500" :height="210" :box-width="80" :nodes="[
  { id: 'p0', en: 'Peer', es: 'Peer', x: 70, y: 40, w: 80, kind: 'server' },
  { id: 'p1', en: 'Peer', es: 'Peer', x: 250, y: 22, w: 80, kind: 'server' },
  { id: 'p2', en: 'Peer', es: 'Peer', x: 430, y: 40, w: 80, kind: 'server' },
  { id: 'p3', en: 'Peer', es: 'Peer', x: 70, y: 170, w: 80, kind: 'server' },
  { id: 'p4', en: 'Peer', es: 'Peer', x: 250, y: 188, w: 80, kind: 'server' },
  { id: 'p5', en: 'Peer', es: 'Peer', x: 430, y: 170, w: 80, kind: 'server' },
  { id: 'net', en: 'Network', es: 'Red', x: 250, y: 105, w: 120, kind: 'network' },
]" :links="[
  { from: 'p0', to: 'net', arrow: false },
  { from: 'p1', to: 'net', arrow: false },
  { from: 'p2', to: 'net', arrow: false },
  { from: 'p3', to: 'net', arrow: false },
  { from: 'p4', to: 'net', arrow: false },
  { from: 'p5', to: 'net', arrow: false },
]" />
</div>

---

# Peer-to-Peer

<En>

- Elements
  - Computational nodes: *peers*
    - They contain their own state and control thread
  - Network protocol
- Constraints
  - There is no main node
  - All peers are equal

</En>
<Es>

- Elementos
  - Nodos computacionales: *peers*
    - Tienen su propio estado e hilo de control
  - Protocolo de red
- Restricciones
  - No existe un nodo principal
  - Todos los *peers* son iguales

</Es>

---

# Peer-to-Peer

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Decentralized information and control
  - Fault tolerance
    - There is no single point of failure
    - A failure in one peer does not compromise the whole system

</En>
<Es>

- Ventajas
  - Información y control descentralizados
  - Tolerancia a fallos
    - No hay un punto único de fallo
    - Fallo de un nodo único no es determinante

</Es>

</div>
<div>

<En>

- Challenges
  - Keep the state of the system
    - Complexity of the protocol
  - Bandwidth limitations
    - Network and protocol latency
  - Security
    - Detect malicious peers

</En>
<Es>

- Retos
  - Mantener el estado del sistema
    - Complejidad del protocolo
  - Limitaciones de ancho de banda
    - Latencia de la red y del protocolo
  - Seguridad
    - Detectar *peers* maliciosos

</Es>

</div>
</div>



---

# Peer-to-Peer

<En>

- Popular applications
  - Napster, BitTorrent, Gnutella, ...
  - This architecture style is not only to share files
    - e-Commerce (B2B)
    - Collaborative systems
    - Sensor networks
    - Blockchain
    - ...
- Variants
  - Super-peers

</En>
<Es>

- Aplicaciones populares
  - Napster, BitTorrent, Gnutella, ...
  - No sólo compartir ficheros
    - Comercio electrónico (B2B)
    - Sistemas colaborativos
    - Redes de sensores
    - Blockchain
    - ...
- Variantes
  - Super-peers

</Es>

---
layout: section
---

# <T en="Service Oriented Architectures" es="Servicios" />

<div class="text-sm opacity-80">

<En>

SOA – Service Oriented Architectures · SOA · WS-* vs REST · Service based architectures · Microservices · Serverless

</En>
<Es>

SOA - Service Oriented Architectures · WS-* · REST · Arquitecturas basadas en servicios · Microservicios · Serverless

</Es>

</div>

---

# SOA

<En>

- SOA = Service Oriented Architecture
- Services are defined by an interface

</En>
<Es>

- SOA = Service Oriented Architecture
- Los servicios están definidos mediante un interfaz

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[600px]">
<DragDiagram :width="600" :height="215" :box-width="120" :nodes="[
  { id: 'net', en: 'Internet', es: 'Internet', x: 300, y: 115, w: 120, kind: 'network' },
  { id: 'i1', en: 'Interface', es: 'Interfaz', x: 90, y: 100, w: 120, kind: 'interface' },
  { id: 'i2', en: 'Interface', es: 'Interfaz', x: 500, y: 50, w: 120, kind: 'interface' },
  { id: 'i3', en: 'Interface', es: 'Interfaz', x: 500, y: 180, w: 120, kind: 'interface' },
]" :links="[
  { from: 'i1', to: 'net', both: true },
  { from: 'i2', to: 'net', both: true },
  { from: 'i3', to: 'net', both: true },
]" :groups="[
  { id: 'g1', en: 'Service 1', es: 'Servicio 1', nodes: ['i1'] },
  { id: 'g2', en: 'Service 2', es: 'Servicio 2', nodes: ['i2'] },
  { id: 'g3', en: 'Service 3', es: 'Servicio 3', nodes: ['i3'] },
]" />
</div>

---

# SOA

<En>

- Elements
  - Provider: Provides service
  - Consumer: Does requests to the service
  - Messages: Exchanged information
  - Contract: Description of the functionality provided by the service
  - Endpoint: Service location
  - Policy: Service level agreements
    - Security, performance, etc.

</En>
<Es>

- Elementos
  - Proveedor : Proporciona el servicio
  - Consumidor: Realiza peticiones al servicio
  - Mensajes: Información intercambiada
  - Contrato o interfaz: Descripción de la funcionalidad ofrecida por el servicio
  - Terminal: Ubicación del servicio
  - Política: Acuerdos de gobierno del servicio
    - Seguridad, rendimiento, etc.

</Es>

---

# SOA

<En>

- Constraints (source: *SOA Patterns*, A. Rotem-Gal-Oz)

</En>
<Es>

- Restricciones (fuente: *SOA Patterns*, A. Rotem-Gal-Oz)

</Es>

<div class="absolute left-14 right-14 bottom-6">
<DragDiagram :width="800" :height="270" :box-width="140" :nodes="[
  { id: 'cons', en: 'Service consumer', es: 'Consumidor del servicio', x: 85, y: 135, w: 150 },
  { id: 'serv', en: 'Service', es: 'Servicio', x: 715, y: 135, w: 130 },
  { id: 'pol', en: 'Policy', es: 'Política', x: 400, y: 30, w: 150, kind: 'step' },
  { id: 'ep', en: 'Endpoint', es: 'Terminal (endpoint)', x: 400, y: 100, w: 150, kind: 'interface' },
  { id: 'ct', en: 'Contracts', es: 'Contratos', x: 400, y: 170, w: 150, kind: 'interface' },
  { id: 'ms', en: 'Messages', es: 'Mensajes', x: 400, y: 240, w: 150, kind: 'data' },
]" :links="[
  { from: 'cons', to: 'pol', en: 'adheres to', es: 'se adhiere a' },
  { from: 'cons', to: 'ep', en: 'binds to', es: 'se enlaza a' },
  { from: 'cons', to: 'ct', en: 'understands', es: 'entiende' },
  { from: 'cons', to: 'ms', en: 'sends, receives', es: 'envía, recibe', both: true },
  { from: 'serv', to: 'pol', en: 'governed by', es: 'gobernado por' },
  { from: 'serv', to: 'ep', en: 'exposes', es: 'expone' },
  { from: 'serv', to: 'ct', en: 'implements', es: 'implementa' },
  { from: 'serv', to: 'ms', en: 'sends, receives', es: 'envía, recibe', both: true },
  { from: 'ep', to: 'ct', en: 'serves', es: 'sirve', dashed: true },
  { from: 'ct', to: 'ms', en: 'describes', es: 'describe', dashed: true },
]" />
</div>

---

# SOA

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Independent of language and platform
  - Interoperability
    - Use of standards
  - Low coupling
  - Decentralized
  - Reusability
  - Scalability
    - one-to-many vs one-to-one
  - Partial solution for legacy systems
    - Adding a web services layer

</En>
<Es>

- Ventajas
  - Independencia de lenguaje y plataforma
  - Interoperabilidad
    - Utilización de estándares
  - Acoplamiento débil
  - Descentralizado
  - Reusabilidad
  - Escalabilidad
    - Comunicación uno-a-uno frente uno-a-muchos
  - Mantenimiento sistemas *legacy*
    - Añadir una capa de servicios web

</Es>

</div>
<div>

<En>

- Challenges
  - Performance
    - For example, real-time systems
  - Overkill in very homogeneous environments
  - Security
    - Risk of a public API for external parties
    - Denial of service (DoS) attacks
  - Service composition and coordination

</En>
<Es>

- Retos
  - Rendimiento
    - Por ejemplo, sistemas de tiempo real
  - Excesivo en entornos muy homogéneos
  - Seguridad
    - Riesgo de exponer el API a terceros
    - Ataques de denegación de servicio (DoS)
  - Composición y coordinación de servicios

</Es>

</div>
</div>



---

# SOA

<En>

- Variants:
  - WS-*
  - REST

</En>
<Es>

- Variantes:
  - WS-*
  - REST

</Es>

---

# WS-*

<En>

- WS-* model = Set of specifications
  - SOAP, WSDL, UDDI, etc....
  - Proposed by W3C, OASIS, WS-I, etc.
  - Goal: Reference SOA implementation

</En>
<Es>

- Modelo WS-* = Conjunto de especificaciones
  - SOAP, WSDL, UDDI, etc....
  - Propuesto por W3c, OASIS, WS-I, etc.
  - Objetivo: Implementación SOA de referencia

</Es>

---

# WS-*

<En>

- Web Services Architecture

</En>
<Es>

- Arquitectura de servicios web

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[700px]">
<DragDiagram :width="700" :height="360" :box-width="140" :nodes="[
  { id: 'sec', en: 'Security', es: 'Seguridad', x: 60, y: 190, w: 100 },
  { id: 'mg', en: 'Management', es: 'Gestión', x: 640, y: 190, w: 100 },
  { id: 'pr', en: 'Processes: discovery, aggregation, choreography', es: 'Procesos: descubrimiento, agregación, coreografía', x: 350, y: 62, w: 420 },
  { id: 'de', en: 'Descriptions: Web Services Description Language (WSDL)', es: 'Descripciones: Web Services Description Language (WSDL)', x: 350, y: 118, w: 420, kind: 'interface' },
  { id: 'sx', en: 'SOAP extensions: reliability, correlation, transactions', es: 'Extensiones SOAP: fiabilidad, correlación, transacciones', x: 350, y: 205, w: 380, kind: 'connector' },
  { id: 'so', en: 'SOAP', es: 'SOAP', x: 350, y: 255, w: 380, kind: 'connector' },
  { id: 'co', en: 'Communications: HTTP, SMTP, FTP, JMS, IIOP, …', es: 'Comunicaciones: HTTP, SMTP, FTP, JMS, IIOP, …', x: 350, y: 335, w: 420, kind: 'network' },
]" :links="[
  { from: 'co', to: 'so' },
  { from: 'so', to: 'sx', arrow: false },
  { from: 'sx', to: 'de' },
  { from: 'de', to: 'pr' },
]" :groups="[
  { id: 'msg', en: 'Messages', es: 'Mensajes', nodes: ['sx', 'so'] },
  { id: 'base', en: 'Base technologies: XML, DTD, Schema', es: 'Tecnologías base: XML, DTD, Schema', nodes: ['pr', 'de', 'msg'] },
]" />
</div>

---

# 

<En><img src="/images/distributedbigdatasystems-en.jpg" class="absolute mix-blend-multiply" style="left: 20.2%; top: 15.0%; width: 66.1%" /></En>
<Es><img src="/images/distributedbigdatasystems-es.jpg" class="absolute mix-blend-multiply" style="left: 12.8%; top: 15.0%; width: 85.4%" /></Es>

---

# WS-*

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[700px]">
<DragDiagram :width="700" :height="215" :box-width="150" :nodes="[
  { id: 'u', en: 'UDDI registry', es: 'Registro UDDI', x: 350, y: 30, w: 150, kind: 'data' },
  { id: 'im', en: 'Web service implementation', es: 'Implementación del servicio web', x: 115, y: 180, w: 210, kind: 'server' },
  { id: 'cs', en: 'Web service consumer', es: 'Consumidor del servicio web', x: 585, y: 180, w: 210, kind: 'device' },
]" :links="[
  { from: 'im', to: 'u', en: 'publishes WSDL', es: 'publica WSDL' },
  { from: 'cs', to: 'u', en: 'searches, obtains WSDL', es: 'busca, obtiene WSDL', both: true },
  { from: 'cs', to: 'im', en: 'SOAP request (XML over HTTP)', es: 'petición SOAP (XML sobre HTTP)', curve: 22 },
  { from: 'im', to: 'cs', en: 'SOAP answer (XML over HTTP)', es: 'respuesta SOAP (XML sobre HTTP)', curve: 22 },
]" />
</div>

---

# WS-*

<En>

- Web Services ecosystems

</En>
<Es>

- Ecosistema de servicios Web

</Es>

<En><img src="/images/ws-3-en.jpg" class="absolute mix-blend-multiply" style="left: 16.8%; top: 24.4%; width: 66.4%" /></En>
<Es><img src="/images/ws-3-es.jpg" class="absolute mix-blend-multiply" style="left: 19.5%; top: 18.0%; width: 65.0%" /></Es>

---

# WS-*

<En>

- SOAP
- Defines messages format and bindings with several protocols
  - Initially *Simple Object Access Protocol*
- Evolution
  - Developed from XML-RPC
  - SOAP 1.0 (1999), 1.1 (2000), 1.2 (2007)
  - Initial development by Microsoft
  - Posterior adoption by IBM, Sun, etc.
  - Good Industrial adoption

</En>
<Es>

- SOAP
- Define el formato de los mensajes y varios enlaces con protocolos
  - Originalmente *Simple* *Object* *Access* *Protocol*
- Evolución
  - Desarrollado a partir de XML-RPC
  - SOAP 1.0 (1999), 1.1 (2000), 1.2 (2007)
  - Participación inicial de Microsoft
  - Adopción posterior de IBM, Sun, etc.
  - *Bastante* aceptación industrial

</Es>

---

# WS-*

<En>

- Message format in SOAP

</En>
<Es>

<div style="width: 68%">

- Esquema de SOAP

</div>

</Es>

<img src="/images/ws-4.png" class="absolute mix-blend-multiply" style="left: 20.8%; top: 36.4%; width: 58.3%" />

---

# WS-*

<En>

- Example of SOAP over HTTP

</En>
<Es>

- Ejemplo de SOAP sobre HTTP

</Es>

<En><img src="/images/ws-5-en.png" class="absolute mix-blend-multiply" style="left: 24.3%; top: 24.4%; width: 60.3%" /></En>
<Es><img src="/images/ws-5-es.png" class="absolute mix-blend-multiply" style="left: 24.3%; top: 24.4%; width: 60.3%" /></Es>
<En><img src="/images/ws-6-en.png" class="absolute mix-blend-multiply" style="left: 14.2%; top: 55.5%; width: 9.9%" /></En>
<Es><img src="/images/ws-6-es.png" class="absolute mix-blend-multiply" style="left: 14.2%; top: 55.5%; width: 9.9%" /></Es>

---

# WS-*

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Specifications developed by the community
    - W3C, OASIS, etc.
  - Industrial adoption
    - Implementations
  - Integral view of web services
  - Numerous extensions
    - Security, orchestration, choreography, etc.

</En>
<Es>

- Ventajas
  - Especificaciones realizadas por la comunidad
    - W3C, OASIS, etc.
  - Adopción industrial
    - Implementaciones
  - Visión integral de servicios web
  - Numerosas extensiones
    - Seguridad, orquestación, coreografía, etc.

</Es>

</div>
<div>

<En>

- Challenges
  - Not all specifications were mature
    - Over-specification
    - Lack of implementations
  - Abuse of the RPC style
    - Uniform interface
    - Sometimes, bad use of the HTTP architecture
      - Overload of GET/POST methods

</En>
<Es>

- Retos
  - No todas las especificaciones eran maduras
    - Exceso de especificaciones
    - Falta de implementaciones
  - Abuso del estilo RPC
    - Interfaz uniforme
    - A veces, mal uso de la arquitectura HTTP
      - Sobrecarga de los métodos GET/POST

</Es>

</div>
</div>



---

# WS-*

<En>

- Applications
  - Lots of applications have been using SOAP
    - Example: eBay (50mill. SOAP transactions/day)
  - But…some popular web services ceased to offer SOAP support
    - Examples: Amazon, Google, etc.

</En>
<Es>

- SOAP en la práctica
  - Numerosas aplicaciones utilizan SOAP
    - Ejemplo: eBay (50mill. transacciones SOAP al día)
  - Pero…algunos servicios web populares dejaron de ofrecer soporte SOAP
    - Ejemplos: Amazon, Google, etc.

</Es>

---

# REST

<En>

- REST = REpresentational State Transfer
  - Architectural style
  - Source: Roy T Fielding PhD dissertation (2000)
  - Inspired by Web architecture (HTTP/1.1)

</En>
<Es>

- REST = REpresentational State Transfer
  - Estilo de arquitectura
  - Origen: Tesis doctoral de Roy T Fielding (2000)
  - Inspirado en la arquitectura de la Web (HTTP/1.1)

</Es>

<img src="/images/rest.jpg" class="absolute mix-blend-multiply" style="left: 60.0%; top: 55.2%; width: 18.5%" />

---

# REST

<En>

- REST: Representational State Transfer

</En>
<Es>

- REST: Representational State Transfer (transferencia de representación de estado)

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[620px]">
<DragDiagram :width="620" :height="235" :box-width="140" :nodes="[
  { id: 'app', en: 'Application', es: 'Aplicación', x: 70, y: 130, w: 120, kind: 'device' },
  { id: 'net', en: 'Internet (HTTP)', es: 'Internet (HTTP)', x: 290, y: 130, w: 140, kind: 'network' },
  { id: 'r1', en: 'GET, PUT, POST, DELETE', es: 'GET, PUT, POST, DELETE', x: 510, y: 60, w: 190, kind: 'interface' },
  { id: 'r2', en: 'GET, PUT, POST, DELETE', es: 'GET, PUT, POST, DELETE', x: 510, y: 205, w: 190, kind: 'interface' },
]" :links="[
  { from: 'app', to: 'net', both: true },
  { from: 'net', to: 'r1', en: 'URI', es: 'URI' },
  { from: 'net', to: 'r2', en: 'URI', es: 'URI' },
]" :groups="[
  { id: 'g1', en: 'Resource 1', es: 'Recurso 1', nodes: ['r1'] },
  { id: 'g2', en: 'Resource 2', es: 'Recurso 2', nodes: ['r2'] },
]" />
</div>

---

# REST

<En>

- Set of constraints
  - Resources with uniform interface
    - Identified by URIs
    - Fixed set of actions: GET, PUT, POST, DELETE
  - Resource representations are returned
  - Stateless
- REST = Architectural style
  - Some levels of adoption:
    - RESTful
    - REST-RPC hybrid

</En>
<Es>

- Conjunto de restricciones
  - Recursos con interfaz uniforme
    - Identificables mediante URIs
  - Se devuelven representaciones de los recursos
  - Sin estado
  - Interfaces genéricos
    - Conjunto acciones: GET, PUT, POST, DELETE
- REST = estilo de arquitectura
  - Varios niveles de adopción:
    - RESTful
    - Híbrido REST-RPC

</Es>

---

# <T en="REST uniform interface" es="REST" />

<En><img src="/images/rest-uniform-interface-en.png" class="absolute mix-blend-multiply" style="left: 5.5%; top: 23.7%; width: 76.7%" /></En>
<En><img src="/images/rest-uniform-interface-2-en.png" class="absolute mix-blend-multiply" style="left: 16.2%; top: 39.4%; width: 69.8%" /></En>
<En><img src="/images/rest-uniform-interface-3-en.png" class="absolute mix-blend-multiply" style="left: 16.1%; top: 81.1%; width: 69.1%" /></En>
<Es><img src="/images/rest-uniform-interface-es.png" class="absolute mix-blend-multiply" style="left: 4.6%; top: 21.2%; width: 87.2%" /></Es>

---

# REST

<En>

- Stateless client/server protocol
- State handled by client
  - HATEOAS *(Hypermedia As The Engine of Application State)*
    - Representations return URIs to available options
    - Chaining of resource requests

</En>
<Es>

- Protocolo cliente/servidor sin estado
- Estado gestionado por el cliente
  - HATEOAS *(**Hypermedia* *As* *The* *Engine* *of* *Application* *State**)*
    - *Respuestas devuelven* *URIs* *a opciones disponibles*
    - Peticiones sucesivas de recursos

</Es>

<En><img src="/images/rest-3-en.png" class="absolute mix-blend-multiply" style="left: 22.5%; top: 58.3%; width: 50.8%" /></En>
<Es><img src="/images/rest-3-es.png" class="absolute mix-blend-multiply" style="left: 20.7%; top: 54.9%; width: 50.5%" /></Es>

---

# REST

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Client/Server
    - Separation of concerns
    - Low coupling
  - Uniform interface
    - Facilitates comprehension
    - Independent development
  - Scalability
  - Improves answer times
  - Less network load (cached)
    - Less bandwidth

</En>
<Es>

- Ventajas
  - Cliente/Servidor
    - Separación de responsabilidades
    - Acoplamiento débil
  - Interfaz uniforme
    - Facilita comprensión
    - Desarrollo independiente
  - Escalabilidad
  - Mejora tiempos de respuesta
  - Menor carga en red (caché)
    - Ahorro de ancho de banda

</Es>

</div>
<div>

<En>

- Challenges
  - REST is only partially adopted
    - Only JSON or XML is used
      - Web services without contract or description
    - RPC style REST
  - It is difficult to add other requirements
    - Security, transactions, composition, etc.

</En>
<Es>

- Retos
  - Adopción parcial de REST
    - Sólo se usa JSON o XML
      - Servicios web sin contrato ni descripción
    - REST con estilo RPC
  - Es difícil añadir otros requisitos
    - Seguridad, transacciones, composición, etc.

</Es>

</div>
</div>



---

# <T en="REST as a composed style" es="REST" />

<En>

- Layers
- Client-Server
  - Stateless
  - Cached
  - Replicated server
- Uniform interface
  - Resource identifiers (URIs)
  - Auto-descriptive messages (MIME types)
  - Links to other resources (HATEOAS)
- Code on demand (optional)

</En>
<Es>

- En capas
- Cliente-servidor
  - Sin estado
  - Caché
  - Servidor replicado
- Interfaz uniforme
  - Identificación de recursos (URIs)
  - Manipulación de representaciones de recursos
  - Mensajes auto-descriptivos (tipos MIME)
  - Enlaces a otros recursos (HATEOAS)
- Código bajo demanda (opcional)

</Es>

---

# <T en="REST as a composed style" es="REST como estilo compuesto" />

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[660px]">
<DragDiagram :width="660" :height="245" :box-width="120" :nodes="[
  { id: 'ly', en: 'Layers', es: 'Capas', x: 90, y: 35, w: 120 },
  { id: 'cs', en: 'Client-server', es: 'Cliente-servidor', x: 330, y: 35, w: 140 },
  { id: 'sl', en: 'Stateless', es: 'Sin estado', x: 80, y: 120, w: 120 },
  { id: 'ca', en: 'Cache', es: 'Caché', x: 210, y: 120, w: 120 },
  { id: 're', en: 'Replicated', es: 'Replicado', x: 340, y: 120, w: 120 },
  { id: 'ui', en: 'Uniform interface', es: 'Interfaz uniforme', x: 470, y: 120, w: 120 },
  { id: 'cd', en: 'Code on demand', es: 'Código bajo demanda', x: 600, y: 120, w: 120 },
  { id: 'rest', en: 'REST', es: 'REST', x: 330, y: 215, w: 120, kind: 'result' },
]" :links="[
  { from: 'cs', to: 'sl' },
  { from: 'cs', to: 'ca' },
  { from: 'cs', to: 're' },
  { from: 'sl', to: 'rest' },
  { from: 'ca', to: 'rest' },
  { from: 're', to: 'rest' },
  { from: 'ui', to: 'rest' },
  { from: 'ly', to: 'rest', curve: -60 },
  { from: 'cd', to: 'rest', en: 'optional', es: 'opcional', dashed: true },
]" />
</div>

---

# <T en="Service based architecture" es="Arquitectura basada en servicios" />

<En>

- Pragmatic architectural style based on SOA
  - One of the most common implementations

</En>
<Es>

- Estilo arquitectónico pragmático basado en SOA
  - Una de las implementaciones más habituales

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[620px]">
<DragDiagram :width="620" :height="220" :box-width="140" :nodes="[
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 310, y: 30, w: 580, kind: 'interface' },
  { id: 's1', en: 'Service 1', es: 'Servicio 1', x: 104, y: 110, w: 160 },
  { id: 's2', en: 'Service 2', es: 'Servicio 2', x: 310, y: 110, w: 160 },
  { id: 's3', en: 'Service 3', es: 'Servicio 3', x: 516, y: 110, w: 160 },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 310, y: 195, w: 140, kind: 'data' },
]" :links="[
  { from: 'ui', to: 's1' },
  { from: 'ui', to: 's2' },
  { from: 'ui', to: 's3' },
  { from: 's1', to: 'db', both: true },
  { from: 's2', to: 'db', both: true },
  { from: 's3', to: 'db', both: true },
]" />
</div>

---

# <T en="Service based architecture" es="Arquitectura basada en servicios" />

<En>

- Elements
  - Services = independently deployed units
    - Usually composed of different components
  - User interface accesses services remotely (Internet)
  - Database shared by those services

</En>
<Es>

- Elementos
  - Servicios = Unidades desplegadas independientemente
    - Normalmente formados por varios componentes
  - El interfaz de usuario accede a servicios de forma remota (Internet)
  - Base de datos compartida por los servicios

</Es>

<div class="absolute right-12 bottom-6 w-[440px]">
<DragDiagram :width="440" :height="220" :box-width="140" :legend="false" :nodes="[
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 220, y: 30, w: 400, kind: 'interface' },
  { id: 's1', en: 'Service 1', es: 'Servicio 1', x: 74, y: 110, w: 125 },
  { id: 's2', en: 'Service 2', es: 'Servicio 2', x: 220, y: 110, w: 125 },
  { id: 's3', en: 'Service 3', es: 'Servicio 3', x: 366, y: 110, w: 125 },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 220, y: 195, w: 140, kind: 'data' },
]" :links="[
  { from: 'ui', to: 's1' },
  { from: 'ui', to: 's2' },
  { from: 'ui', to: 's3' },
  { from: 's1', to: 'db', both: true },
  { from: 's2', to: 'db', both: true },
  { from: 's3', to: 'db', both: true },
]" />
</div>

---

# <T en="Service based architecture" es="Arquitectura basada en servicios" />

<En>

- Constraints
  - Each service is independently deployed
  - Services are usually coarse grained
  - User interface can be divided (different topologies)
  - Database is usually shared by each service

</En>
<Es>

- Restricciones
  - Cada servicio es desplegado de forma independiente
  - Servicios pueden ser grandes
  - Interfaz de usuario puede dividirse (varias topologías)
  - Base de datos compartida por cada servicio

</Es>

<div class="absolute right-12 bottom-6 w-[440px]">
<DragDiagram :width="440" :height="220" :box-width="140" :legend="false" :nodes="[
  { id: 'ui', en: 'User interface', es: 'Interfaz de usuario', x: 220, y: 30, w: 400, kind: 'interface' },
  { id: 's1', en: 'Service 1', es: 'Servicio 1', x: 74, y: 110, w: 125 },
  { id: 's2', en: 'Service 2', es: 'Servicio 2', x: 220, y: 110, w: 125 },
  { id: 's3', en: 'Service 3', es: 'Servicio 3', x: 366, y: 110, w: 125 },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 220, y: 195, w: 140, kind: 'data' },
]" :links="[
  { from: 'ui', to: 's1' },
  { from: 'ui', to: 's2' },
  { from: 'ui', to: 's3' },
  { from: 's1', to: 'db', both: true },
  { from: 's2', to: 'db', both: true },
  { from: 's3', to: 'db', both: true },
]" />
</div>

---

# <T en="Service based architecture" es="Arquitectura basada en servicios" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Modularity of development
    - Services can be independently developed
  - Technology diversity
    - Each service can be developed using a different programming language & technology
  - Time to market
    - Several frameworks
  - Availability
  - Reliability

</En>
<Es>

- Ventajas
  - Modularidad de desarrollo
    - Servicios independientes
  - Diversidad tecnológica
    - Cada servicio puede implementarse con tecnologías y lenguajes diferentes
  - *Time to* *market*
    - Varios *frameworks* disponibles
  - Disponibilidad
  - Fiabilidad

</Es>

</div>
<div>

<En>

- Challenges
  - Scalability
    - Database partitioning
  - Evolution of services
    - Adaptation to change is usually difficult
    - Services can be monoliths
  - Conway's law
    - Database team, user interface team, programmers

</En>
<Es>

- Retos
  - Escalabilidad
    - Particionado de la base de datos
  - Evolución de los servicios
    - Normalmente es difícil adaptarse al cambio
    - Los servicios pueden ser monolitos
  - Ley de Conway
    - Equipo de base de datos, equipo de interfaz de usuario, programadores

</Es>

</div>
</div>



---

# <T en="Microservices" es="Microservicios" />

<En>

- Applications decomposed in microservices
- Microservice = small, autonomous services that work together
- Each microservice = independent building and deployment block
  - Highly uncoupled
  - Focus on a specific task
  - Manage their own data

</En>
<Es>

- Descomponer aplicaciones en microservicios
- Cada microservicio = bloque independiente de construcción/despliegue
  - Altamente desacoplados
  - Enfocados a hacer una tarea bien definida
  - Gestionan sus datos

</Es>

<div class="absolute right-12 bottom-8 w-[440px]">
<DragDiagram :width="440" :height="264" :box-width="121" :nodes="[
  { id: 'c1', en: 'Client requests', es: 'Peticiones de clientes', x: 70, y: 32, w: 130, kind: 'device' },
  { id: 'c2', en: 'Client requests', es: 'Peticiones de clientes', x: 220, y: 32, w: 130, kind: 'device' },
  { id: 'c3', en: 'Client requests', es: 'Peticiones de clientes', x: 370, y: 32, w: 130, kind: 'device' },
  { id: 'api', en: 'API layer', es: 'Capa API', x: 220, y: 90, w: 410, kind: 'interface' },
  { id: 's0', en: 'Service', es: 'Servicio', x: 86, y: 160, w: 121 },
  { id: 's1', en: 'Service', es: 'Servicio', x: 219, y: 160, w: 121 },
  { id: 's2', en: 'Service', es: 'Servicio', x: 352, y: 160, w: 121 },
  { id: 'd0', en: 'Database', es: 'Base de datos', x: 86, y: 230, w: 121, kind: 'data' },
  { id: 'd1', en: 'Database', es: 'Base de datos', x: 219, y: 230, w: 121, kind: 'data' },
  { id: 'd2', en: 'Database', es: 'Base de datos', x: 352, y: 230, w: 121, kind: 'data' },
]" :links="[
  { from: 'c1', to: 'api', both: true },
  { from: 'c2', to: 'api', both: true },
  { from: 'c3', to: 'api', both: true },
  { from: 'api', to: 's0', both: true },
  { from: 'api', to: 's1', both: true },
  { from: 'api', to: 's2', both: true },
  { from: 's0', to: 'd0', both: true },
  { from: 's1', to: 'd1', both: true },
  { from: 's2', to: 'd2', both: true },
]" />
</div>
<div class="absolute left-14 bottom-2 text-xs opacity-70">

[martinfowler.com/articles/microservices.html](http://martinfowler.com/articles/microservices.html)

</div>

---

# <T en="Microservices" es="Microservicios" />

<En>

- Structure of a microservices architecture

</En>
<Es>

- Estructura de una arquitectura de microservicios

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[700px]">
<DragDiagram :width="700" :height="264" :box-width="120" :nodes="[
  { id: 'c1', en: 'Client requests', es: 'Peticiones de clientes', x: 180, y: 32, w: 130, kind: 'device' },
  { id: 'c2', en: 'Client requests', es: 'Peticiones de clientes', x: 350, y: 32, w: 130, kind: 'device' },
  { id: 'c3', en: 'Client requests', es: 'Peticiones de clientes', x: 520, y: 32, w: 130, kind: 'device' },
  { id: 'api', en: 'API layer', es: 'Capa API', x: 350, y: 90, w: 670, kind: 'interface' },
  { id: 's0', en: 'Service', es: 'Servicio', x: 86, y: 160, w: 120 },
  { id: 's1', en: 'Service', es: 'Servicio', x: 218, y: 160, w: 120 },
  { id: 's2', en: 'Service', es: 'Servicio', x: 350, y: 160, w: 120 },
  { id: 's3', en: 'Service', es: 'Servicio', x: 482, y: 160, w: 120 },
  { id: 's4', en: 'Service', es: 'Servicio', x: 614, y: 160, w: 120 },
  { id: 'd0', en: 'Database', es: 'Base de datos', x: 86, y: 230, w: 120, kind: 'data' },
  { id: 'd1', en: 'Database', es: 'Base de datos', x: 218, y: 230, w: 120, kind: 'data' },
  { id: 'd2', en: 'Database', es: 'Base de datos', x: 350, y: 230, w: 120, kind: 'data' },
  { id: 'd3', en: 'Database', es: 'Base de datos', x: 482, y: 230, w: 120, kind: 'data' },
  { id: 'd4', en: 'Database', es: 'Base de datos', x: 614, y: 230, w: 120, kind: 'data' },
]" :links="[
  { from: 'c1', to: 'api', both: true },
  { from: 'c2', to: 'api', both: true },
  { from: 'c3', to: 'api', both: true },
  { from: 'api', to: 's0', both: true },
  { from: 'api', to: 's1', both: true },
  { from: 'api', to: 's2', both: true },
  { from: 'api', to: 's3', both: true },
  { from: 'api', to: 's4', both: true },
  { from: 's0', to: 'd0', both: true },
  { from: 's1', to: 'd1', both: true },
  { from: 's2', to: 'd2', both: true },
  { from: 's3', to: 'd3', both: true },
  { from: 's4', to: 'd4', both: true },
]" />
</div>

---

# <T en="Microservices" es="Microservicios" />

<En>

- Elements
  - A service + database form a deployed component
  - A service contains several modules and its own database
  - API layer (optional) offers a proxy or naming service

</En>
<Es>

- Elementos
  - Componente desplegado = Servicio + base datos
  - Un servicio contiene varios módulos y su propia base de datos
  - Capa API (opcional) es un proxy o servicio de nombrado

</Es>

<div class="absolute right-12 bottom-6 w-[440px]">
<DragDiagram :width="440" :height="264" :box-width="121" :legend="false" :nodes="[
  { id: 'c1', en: 'Client requests', es: 'Peticiones de clientes', x: 70, y: 32, w: 130, kind: 'device' },
  { id: 'c2', en: 'Client requests', es: 'Peticiones de clientes', x: 220, y: 32, w: 130, kind: 'device' },
  { id: 'c3', en: 'Client requests', es: 'Peticiones de clientes', x: 370, y: 32, w: 130, kind: 'device' },
  { id: 'api', en: 'API layer', es: 'Capa API', x: 220, y: 90, w: 410, kind: 'interface' },
  { id: 's0', en: 'Service', es: 'Servicio', x: 86, y: 160, w: 121 },
  { id: 's1', en: 'Service', es: 'Servicio', x: 219, y: 160, w: 121 },
  { id: 's2', en: 'Service', es: 'Servicio', x: 352, y: 160, w: 121 },
  { id: 'd0', en: 'Database', es: 'Base de datos', x: 86, y: 230, w: 121, kind: 'data' },
  { id: 'd1', en: 'Database', es: 'Base de datos', x: 219, y: 230, w: 121, kind: 'data' },
  { id: 'd2', en: 'Database', es: 'Base de datos', x: 352, y: 230, w: 121, kind: 'data' },
]" :links="[
  { from: 'c1', to: 'api', both: true },
  { from: 'c2', to: 'api', both: true },
  { from: 'c3', to: 'api', both: true },
  { from: 'api', to: 's0', both: true },
  { from: 'api', to: 's1', both: true },
  { from: 'api', to: 's2', both: true },
  { from: 's0', to: 'd0', both: true },
  { from: 's1', to: 'd1', both: true },
  { from: 's2', to: 'd2', both: true },
]" />
</div>

---

# <T en="Microservices" es="Microservicios" />

<En>

- Constraints
  - Distributed
  - Bounded context:
    - Each service models a domain or workflow
  - Data isolation
  - Independency:
    - No mediator or orchestrator

</En>
<Es>

- Restricciones
  - Servicios distribuidos
  - Contexto definido (*bounded* *context*):
    - Cada servicio modela un dominio o flujo de trabajo
  - Aislamiento de datos
  - Independencia:
    - No hay mediador u orquestador

</Es>

<div class="absolute right-12 bottom-6 w-[440px]">
<DragDiagram :width="440" :height="264" :box-width="121" :legend="false" :nodes="[
  { id: 'c1', en: 'Client requests', es: 'Peticiones de clientes', x: 70, y: 32, w: 130, kind: 'device' },
  { id: 'c2', en: 'Client requests', es: 'Peticiones de clientes', x: 220, y: 32, w: 130, kind: 'device' },
  { id: 'c3', en: 'Client requests', es: 'Peticiones de clientes', x: 370, y: 32, w: 130, kind: 'device' },
  { id: 'api', en: 'API layer', es: 'Capa API', x: 220, y: 90, w: 410, kind: 'interface' },
  { id: 's0', en: 'Service', es: 'Servicio', x: 86, y: 160, w: 121 },
  { id: 's1', en: 'Service', es: 'Servicio', x: 219, y: 160, w: 121 },
  { id: 's2', en: 'Service', es: 'Servicio', x: 352, y: 160, w: 121 },
  { id: 'd0', en: 'Database', es: 'Base de datos', x: 86, y: 230, w: 121, kind: 'data' },
  { id: 'd1', en: 'Database', es: 'Base de datos', x: 219, y: 230, w: 121, kind: 'data' },
  { id: 'd2', en: 'Database', es: 'Base de datos', x: 352, y: 230, w: 121, kind: 'data' },
]" :links="[
  { from: 'c1', to: 'api', both: true },
  { from: 'c2', to: 'api', both: true },
  { from: 'c3', to: 'api', both: true },
  { from: 'api', to: 's0', both: true },
  { from: 'api', to: 's1', both: true },
  { from: 'api', to: 's2', both: true },
  { from: 's0', to: 'd0', both: true },
  { from: 's1', to: 'd1', both: true },
  { from: 's2', to: 'd2', both: true },
]" />
</div>

---

# <T en="Features/advantages" es="Características/ventajas" />

<En>

- Technology heterogeneity
- Resilience
- Scalability
- Deployability
- Organizational alignment
- Decentralized data management
- Optimizing for replaceability

</En>
<Es>

- Diversidad tecnológica
- Resiliencia
- Escalabilidad bajo demanda
- Desplegabilidad
- Alineación de la organización
- Gestión descentralizada de datos
- Optimización para sustitución

</Es>

---

# <T en="Technology heterogeneity" es="Microservicios y diversidad" />

<En>

- Each microservice can be implemented in its own programming language and technology stack
  - Facilitates experimentation with new technologies
  - Flexibility

</En>
<Es>

- Cada microservicio puede implementarse en su propio lenguaje de programación y pila tecnológica
  - Facilita experimentación con nuevas tecnologías
  - Flexibilidad

</Es>

<div class="absolute right-12 bottom-6 w-[540px]">
<DragDiagram :width="540" :height="150" :box-width="140" :nodes="[
  { id: 's0', en: 'Posts (Scala)', es: 'Publicaciones (Scala)', x: 80, y: 35, w: 150, kind: 'code' },
  { id: 'd0', en: 'GraphDB', es: 'GraphDB', x: 80, y: 125, w: 120, kind: 'data' },
  { id: 's1', en: 'Friends (Node.js)', es: 'Amigos (Node.js)', x: 270, y: 35, w: 150, kind: 'code' },
  { id: 'd1', en: 'MongoDB', es: 'MongoDB', x: 270, y: 125, w: 120, kind: 'data' },
  { id: 's2', en: 'Pictures (Java)', es: 'Imágenes (Java)', x: 460, y: 35, w: 150, kind: 'code' },
  { id: 'd2', en: 'MySQL', es: 'MySQL', x: 460, y: 125, w: 120, kind: 'data' },
]" :links="[
  { from: 's0', to: 'd0', both: true },
  { from: 's1', to: 'd1', both: true },
  { from: 's2', to: 'd2', both: true },
  { from: 's0', to: 's1', both: true },
  { from: 's1', to: 's2', both: true },
]" />
</div>

---

# <T en="Resilience" es="Resiliencia" />

<En>

- If a component of a system fails and the failure doesn't scale, the system can carry on working
  - In a monolithic system if a component fails, the whole system stops working

</En>
<Es>

- Si un componente de un sistema falla y el fallo no escala, el sistema puede seguir funcionando
  - En un sistema monolito, si un componente falla, todo el sistema deja de funcionar

</Es>

<img src="/images/resilience.png" class="absolute mix-blend-multiply" style="left: 62.7%; top: 47.3%; width: 32.2%" />

---

# <T en="Scalability" es="Escalabilidad" />

<En>

- It is possible to scale on demand specific services
  - Monolithic systems require to scale the whole system
  - Not all components have the same needs
    - Microservices can be replicated as needed

</En>
<Es>

- Es posible escalar bajo demanda ciertos microservicios
  - Los sistemas monolito requieren escalar todo el sistema de forma homogénea
  - No todos los componentes tienen las mismas necesidades de escalabilidad
    - Los microservicios pueden ser replicadas según sea necesario

</Es>

---

# <T en="Scalability" es="Escalabilidad" />

<En><img src="/images/scalability-en.png" class="absolute mix-blend-multiply" style="left: 4.5%; top: 21.8%; width: 42.5%" /></En>
<Es><img src="/images/scalability-es.png" class="absolute mix-blend-multiply" style="left: 6.8%; top: 25.0%; width: 40.0%" /></Es>
<En><img src="/images/scalability-2-en.png" class="absolute mix-blend-multiply" style="left: 52.8%; top: 21.8%; width: 40.8%" /></En>
<Es><img src="/images/scalability-2-es.png" class="absolute mix-blend-multiply" style="left: 54.3%; top: 25.3%; width: 44.0%" /></Es>
<En><img src="/images/scalability-3-en.png" class="absolute mix-blend-multiply" style="left: 21.8%; top: 33.0%; width: 7.6%" /></En>
<Es><img src="/images/scalability-3-es.png" class="absolute mix-blend-multiply" style="left: 6.8%; top: 51.6%; width: 41.1%" /></Es>
<En><img src="/images/scalability-4-en.jpg" class="absolute mix-blend-multiply" style="left: 4.5%; top: 50.5%; width: 40.8%" /></En>
<Es><img src="/images/scalability-4-es.jpg" class="absolute mix-blend-multiply" style="left: 23.7%; top: 64.7%; width: 19.2%" /></Es>
<img src="/images/scalability-5.jpg" class="absolute mix-blend-multiply" style="left: 58.2%; top: 61.7%; width: 19.3%" />

---

# <T en="Deployability" es="Desplegabilidad" />

<En>

- Deploy each service independently
  - Enables to do a change in a service and deploy it inmediately
  - Towards continuous deployment

</En>
<Es>

- Puede despegarse cada servicio de forma independiente
  - Permite realizar un cambio en un servicio y desplegarlo inmediatamente
  - Facilita el despliegue continuo

</Es>

---

# <T en="Organizational alignment" es="Alineación de la organización" />

<En>

- Inverse Conway Law maneuver
  - Evolve teams and organizational structure to promote the desired architecture
- Create teams following the modular decomposition
  - Cross-functional teams
- Service ownership: the team owning a service is responsible for making changes and deploying it
  - "You build it, you run it" (Amazon)
- Goal: increased autonomy and speed of delivery

</En>
<Es>

- Maniobra inversa de Ley de Conway
  - Evolucionar los equipos y las estructuras organizativas para promover la arquitectura deseada
- Crear equipos siguiendo la descomposición modular
  - Equipos con funcionalidad cruzada
- Propiedad del servicio: el equipo que es dueño del servicio es responsable de realizar cambios y desplegarlo
  - "You build it, you run it" (Amazon)
- Objetivo: mayor autonomía y velocidad de despliegue

</Es>

---

# <T en="Traditional applications" es="Aplicaciones tradicionales" />

<En><img src="/images/traditional-applications-en.jpg" class="absolute mix-blend-multiply" style="left: 22.9%; top: 21.1%; width: 53.1%" /></En>
<Es><img src="/images/traditional-applications-es.jpg" class="absolute mix-blend-multiply" style="left: 26.3%; top: 21.5%; width: 64.1%" /></Es>

---

# <T en="With microservices" es="Con microservicios" />

<Es>

- Equipos basados en capacidades

</Es>

<En><img src="/images/with-microservices-en.jpg" class="absolute mix-blend-multiply" style="left: 16.6%; top: 22.0%; width: 69.0%" /></En>
<Es><img src="/images/with-microservices-es.jpg" class="absolute mix-blend-multiply" style="left: 28.9%; top: 28.9%; width: 66.7%" /></Es>

---

# <T en="Decentralized data management" es="Gestión de datos descentralizada" />

<En>

- Each team/service handles its own data

</En>
<Es>

- Cada equipo/servicio gestiona sus datos

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[620px]">
<DragDiagram :width="620" :height="225" :box-width="110" :nodes="[
  { id: 'm1', en: 'Module', es: 'Módulo', x: 60, y: 60, w: 90 },
  { id: 'm2', en: 'Module', es: 'Módulo', x: 170, y: 60, w: 90 },
  { id: 'm3', en: 'Module', es: 'Módulo', x: 115, y: 115, w: 90 },
  { id: 'db', en: 'Database', es: 'Base de datos', x: 115, y: 195, w: 150, kind: 'data' },
  { id: 's0', en: 'Microservice 1', es: 'Microservicio 1', x: 320, y: 80, w: 110 },
  { id: 'd0', en: 'Database', es: 'Base de datos', x: 320, y: 195, w: 110, kind: 'data' },
  { id: 's1', en: 'Microservice 2', es: 'Microservicio 2', x: 440, y: 80, w: 110 },
  { id: 'd1', en: 'Database', es: 'Base de datos', x: 440, y: 195, w: 110, kind: 'data' },
  { id: 's2', en: 'Microservice 3', es: 'Microservicio 3', x: 560, y: 80, w: 110 },
  { id: 'd2', en: 'Database', es: 'Base de datos', x: 560, y: 195, w: 110, kind: 'data' },
]" :links="[
  { from: 'm1', to: 'db', both: true },
  { from: 'm2', to: 'db', both: true },
  { from: 'm3', to: 'db', both: true },
  { from: 's0', to: 'd0', both: true },
  { from: 's1', to: 'd1', both: true },
  { from: 's2', to: 'd2', both: true },
]" :groups="[
  { id: 'mono', en: 'Monolith: single database', es: 'Monolito: una base de datos', nodes: ['m1', 'm2', 'm3'] },
  { id: 'ms', en: 'Microservices: application databases', es: 'Microservicios: bases de datos de la aplicación', nodes: ['s0', 's1', 's2', 'd0', 'd1', 'd2'] },
]" />
</div>

---

# <T en="Optimizing for replaceability" es="Optimización para sustitución" />

<En>

- Traditional systems usually contained old legacy systems which no one wants to touch
- With microservices
  - Less cost to replace a microservice with a better implementation
  - Or even delete it

</En>
<Es>

- Sistemas tradicionales normalmente contienen sistemas antiguos (legacy) que nadie se atreve a tocar
- Con microservicios
  - Menor coste para sustituir un microservicio por una mejor implementación
  - O incluso borrarlo

</Es>

---

# <T en="Challenges of microservices" es="Retos de los microservicios" />

<En>

- Management of many microservices
  - Too many microservices = antipattern (nanoservices)
  - Ensure the consistency of the application
- Complexity of the management of a distributed system
  - New challenges: latency, message format, load balance, fault tolerance, etc.
- Testing and deployment
  - Operational complexity
- Antipattern: distributed monolith
  - Microservices that are tangled and that you cannot deploy independently
- Structural decay (see the next slide)

</En>
<Es>

- Gestión de muchos microservicios
  - Demasiados microservicios = antipatrón (nanoservicios)
  - Asegurar la consistencia de la aplicación
- Complejidad de la gestión de un sistema distribuido
  - Nuevos retos: latencia, formato de mensajes, balanceo de carga, tolerancia a fallos, etc.
- Pruebas y despliegue
  - Complejidad operacional
- Antipatrón: monolito distribuido
  - Microservicios enredados que no se pueden desplegar de forma independiente
- Deterioro estructural (ver la siguiente diapositiva)

</Es>

<div class="absolute left-14 bottom-2 text-xs opacity-70">

[martinfowler.com/articles/microservice-trade-offs.html](https://martinfowler.com/articles/microservice-trade-offs.html) · [ufried.com/blog/microservices_fallacy_1](https://www.ufried.com/blog/microservices_fallacy_1/)

</div>

---

# <T en="Microservices structural decay" es="Deterioro estructural microservicios" />

<En>

- Code dependencies between services
  - Too much shared libraries
- Too much inter-service communication
- Too many orchestration requests
- Microservice aggregation
- Database coupling
- Antipattern: distributed monolith

</En>
<Es>

- Dependencias de código entre microservicios
  - Demasiadas librerías compartidas
- Demasiada comunicación entre servicios
- Demasiadas peticiones de orquestación
- Agregación de microservicios
- Acoplamiento de la base de datos
- Antipatrón: Monolito distribuido

</Es>

<En><img src="/images/microservices-structural-decay-en.png" class="absolute mix-blend-multiply" style="left: 49.1%; top: 57.9%; width: 48.6%" /></En>
<Es><img src="/images/microservices-structural-decay-es.png" class="absolute mix-blend-multiply" style="left: 28.4%; top: 83.3%; width: 48.7%" /></Es>

---

# <T en="Some microservices patterns" es="Algunos patrones de microservicios" />

<En>

- API Gateway: External Access
  - GraphQL
- Sidecar: Deployment
- Strangler Fig: Migration
- Access token: Security
- More info: [https://microservices.io/](https://microservices.io/)

</En>
<Es>

- API Gateway: Acceso externo
  - GraphQL
- Sidecar: Despliegue
- Higuera estranguladora (Strangler Fig): Migración
- Token de acceso: Seguridad
- Más información: [https://microservices.io/](https://microservices.io/)

</Es>

---

# API Gateway

<En>

- Offer a single point of entry
  - A client shouldn't have to know about a lot of different endpoints
- Consequences
  - Centralized entry point
    - Map a single public URL to internal microservices
  - Protocol translation
    - Can translate REST/GraphQL requests to internal gRPC calls
  - Security
    - Handle OAuth/JWT so internal microservices don't need to handle it
  - Request aggregation
    - One call to the external API can be translated to several microservice calls
  - Rate limiting
    - Protecting internal microservices from spikes of traffic or DDoS attacks

</En>
<Es>

- Ofrecer un punto de entrada único
  - Un cliente no debería tener que acceder a través de muchos endpoints
- Aspectos
  - Punto de entrada centralizado
    - Mapear una URL pública simple a microservicios internos
  - Traducción de protocolos
    - Puede traducir peticiones REST/GraphQL a llamadas gRPC
  - Seguridad
    - Gestionar autorización para liberar a microservicios internos
  - Agregación de peticiones
    - Una llamada al API externo se traduce a varias llamadas a microservicios
  - Limitación de velocidad
    - Proteger microservicios internos de picos de tráfico o ataques DDoS

</Es>

<div class="absolute right-8 top-20 w-[290px]">
<DragDiagram :width="290" :height="275" :box-width="80" :nodes="[
  { id: 'c1', en: 'External client 1', es: 'Cliente externo 1', x: 75, y: 30, w: 130, kind: 'device' },
  { id: 'c2', en: 'External client 2', es: 'Cliente externo 2', x: 215, y: 30, w: 130, kind: 'device' },
  { id: 'gw', en: 'API gateway', es: 'API gateway', x: 145, y: 105, w: 270, kind: 'interface' },
  { id: 's0', en: 'Service 1', es: 'Servicio 1', x: 55, y: 180, w: 80 },
  { id: 's1', en: 'Service 2', es: 'Servicio 2', x: 145, y: 180, w: 80 },
  { id: 's2', en: 'Service 3', es: 'Servicio 3', x: 235, y: 180, w: 80 },
  { id: 'd0', en: 'DB', es: 'BD', x: 55, y: 250, w: 80, kind: 'data' },
  { id: 'd1', en: 'DB', es: 'BD', x: 145, y: 250, w: 80, kind: 'data' },
  { id: 'd2', en: 'DB', es: 'BD', x: 235, y: 250, w: 80, kind: 'data' },
]" :links="[
  { from: 'c1', to: 'gw' },
  { from: 'c2', to: 'gw' },
  { from: 'gw', to: 's0' },
  { from: 'gw', to: 's1' },
  { from: 'gw', to: 's2' },
  { from: 's0', to: 'd0', both: true },
  { from: 's1', to: 'd1', both: true },
  { from: 's2', to: 'd2', both: true },
]" />
</div>

---

# GraphQL

<En>

- Also known as: Query based integration
  - Initially developed by Meta
- Client specifies required data as a query
  - Which fields needs in a single request
    - Goal: eliminate:
      - Over-fetching (obtaining more data than necessary)
      - Under-fetching (needing multiple calls to get related data)
  - Single smart endpoint
    - Single URL with resolvers to pull data from different microservices
  - Strongly typed schema
    - Schema Definition Language defines data models
  - More info: [https://graphql.org/](https://graphql.org/)

</En>
<Es>

- También conocido como: Integración basada en Consultas
  - Desarrollado inicialmente en Meta
- Cliente especifica datos necesarios como consulta
  - Qué campos necesita en una petición simple
    - Objetivo: eliminar
      - Over-fetching (obtener más datos de los necesarios)
      - Under-fetching (tener que hacer llamadas multiples para obtener datos relacionados)
    - Endpoint único e inteligente
    - URL única que extrae datos de diferentes microservicios
  - Esquema fuertemente tipado
    - El Schema Definition Language define modelos de datos
  - Más información: [https://graphql.org/](https://graphql.org/)

</Es>

<En><img src="/images/graphql-en.jpg" class="absolute mix-blend-multiply" style="left: 82.8%; top: 8.5%; width: 14.8%" /></En>
<Es><img src="/images/graphql-es.jpg" class="absolute mix-blend-multiply" style="left: 82.8%; top: 7.6%; width: 16.0%" /></Es>

---

# Sidecar

<En>

- Offload cross-cutting tasks from the main application into a separate container
  - Cross-cutting tasks = logging, configuration, monitoring, …
  - The sidecar can be written in a different language or technology
  - It starts and stops with the main application
- Some use cases
  - Monitor one application
  - Collect logs and stream them to a central collector
  - Healthchecking and restarting
- Consequences
  - Separation of concerns
  - Consistent interface for platform services

</En>
<Es>

- Descargar tareas transversales de la aplicación principal a un contenedor separado
  - Tareas transversales = logging, configuración, monitorización, …
  - El sidecar puede estar desarrollado en lenguaje/tecnología diferente
  - Comienza y termina con la aplicación principal
- Algunos casos de uso
  - Monitorizar una aplicación
  - Recoger logs y hacerlos fluir a un recolector central
  - Chequeo de salud y reinicio
- Consecuencias
  - Separación de preocupaciones
  - Interfaz consistente a plataformas de servicios

</Es>

<En><img src="/images/sidecar-en.jpg" class="absolute mix-blend-multiply" style="left: 62.5%; top: 45.3%; width: 35.8%" /></En>
<Es><img src="/images/sidecar-es.jpg" class="absolute mix-blend-multiply" style="left: 62.5%; top: 45.3%; width: 35.8%" /></Es>

---

# <T en="Strangler Fig" es="Higuera estranguladora" />

<En>

<div class="text-sm">

- Pattern for migration from a monolith to microservices
- Main idea: Incremental migration instead of "big bang" rewrite
- Steps:
  - Legacy preservation:
    - Wrap existing monolith in a facade
  - Routing layer
    - Send requests to legacy system or new microservices
  - Coexistence
    - Both systems run in production simultaneously
  - Gradual replacement
    - Over time, functionality is strangled out of the monolith piece by piece
  - Risk mitigation
    - If a newly service fails, it is easy to route traffic back to legacy system
  - Decommisioning
    - Once the monolith is an empty Shell with no traffic it is safely turned off

</div>

</En>
<Es>

<div class="text-sm">

- Patrón para migrar de un monolito a microservicios
- Idea principal: Migración incremental en lugar de re-escritura total
- Pasos:
  - Mantener monolito *legacy*:
    - Envolver monolito existente en una fachada
  - Capa de enrutamiento
    - Enviar peticiones al sistema *legacy* o a microservicios nuevos
  - Coexistencia
    - Ambos sistemas en producción simultáneamente
  - Substitución gradual
    - Con el tiempo la funcionalidad del monolito se va estrangulando
  - Mitigación de riesgos
    - Si el servicio nuevo falla, es fácil enrutar el tráfico de vuelta al sistema *legacy*
  - Desmantelamiento
    - Una vez que el monolito está vacío de funcionalidad se puede apagar

</div>

</Es>

<En><img src="/images/strangler-fig-en.jpg" class="absolute mix-blend-multiply" style="left: 2.5%; top: 55.9%; width: 97.5%" /></En>
<Es><img src="/images/strangler-fig-es.jpg" class="absolute mix-blend-multiply" style="left: 6.0%; top: 68.4%; width: 94.1%" /></Es>

---

# <T en="Access Token" es="Token de acceso" />

<En>

- The clients carry a self-contained *password* or token
  - It avoids using user or session ids
- The token proves the identity in each microservice
- Self-described claims
  - The token contains claims (User Ids, roles, expiration…)
- Each microservice can verify the token's authenticity locally
  - Stateless validation
- Decoupled architecture
  - Microservices don't need to know how a user logged in
  - They only care if the token is valid

</En>
<Es>

- Los clientes utilizan un token o clave autocontenida
  - Evita utilizar ids de sesión o del usuario
- El token puede certificar la identidad en cada microservicio
- Afirmaciones auto-descritas
  - El token contiene afirmaciones (Ids de usuario, roles, expiración…)
- Cada microservicio puede verificar autenticidad del token localmente
  - Validación sin estado
- Arquitectura desacoplada
  - Los microservicios no tienen que conocer cómo se ha logueado el usuario
  - Solo se preocupen de si el token es válido

</Es>

<En><img src="/images/access-token-en.png" class="absolute mix-blend-multiply" style="left: 78.3%; top: 13.0%; width: 17.4%" /></En>
<Es><img src="/images/access-token-es.png" class="absolute mix-blend-multiply" style="left: 78.3%; top: 5.5%; width: 21.7%" /></Es>

---

# <T en="Other Microservices patterns" es="Patrones Microservicios" />

<En><img src="/images/other-microservices-patterns-en.png" class="absolute mix-blend-multiply" style="left: 33.3%; top: 15.0%; width: 66.8%" /></En>
<Es><img src="/images/other-microservices-patterns-es.png" class="absolute mix-blend-multiply" style="left: 35.2%; top: 15.0%; width: 64.8%" /></Es>

---

# <T en="Serverless" es="Arquitectura serverless" />

<En>

- Also known as:
  - Function as a service (FaaS)
  - Backend as a service (BaaS)
- Applications depend on third-party services
- Developers don’t need to care about servers
  - Automatic scalability
- Rich clients
  - *Single Page Applications, Mobile apps*
- Examples:
  - AWS Lambda, Google Cloud Functions/Firebase, Ms Azure Functions

</En>
<Es>

- También conocido como:
  - Function as a service (FaaS)
  - Backend as a service (BaaS)
- Aplicaciones dependen de servicios de terceras partes
- Los desarrolladores no tienen que preocuparse de los servidores
  - Escalabilidad automática
- Clientes ricos
  - *Aplicaciones Single Page, Aplicaciones móviles*
- Ejemplos:
  - AWS Lambda, Google Cloud Functions/Firebase, Ms Azure Functions

</Es>

<div class="absolute right-10 top-8 w-[390px]">
<DragDiagram :width="390" :height="60" :box-width="100" :nodes="[
  { id: 'u', en: 'User', es: 'Usuario', x: 55, y: 30, w: 100, kind: 'human' },
  { id: 'w', en: 'WWW', es: 'WWW', x: 190, y: 30, w: 90, kind: 'network' },
  { id: 'cs', en: 'Cloud server', es: 'Servidor en la nube', x: 325, y: 30, w: 130, kind: 'server' },
]" :links="[
  { from: 'u', to: 'w', both: true },
  { from: 'w', to: 'cs', both: true },
]" />
</div>
<div class="absolute left-14 bottom-2 text-xs opacity-70">

[en.wikipedia.org/wiki/Serverless_computing](https://en.wikipedia.org/wiki/Serverless_computing) · [martinfowler.com/articles/serverless.html](https://martinfowler.com/articles/serverless.html)

</div>

---

# Serverless

<En>

- Elements
  - Client that runs functions as a service
  - Cloud server which provides backend as a service
- Constraints
  - No management of server hosts
  - Ephemeral lifecycle: stateless and short-lived functions
  - Automatic scalability and provisioning based on load
  - Costs based on usage
  - Operational abstraction
    - Developers focus on business-logic
    - Server-management tasks shifted to the provider
      - OS updates, cluster sizing, HW provisioning

</En>
<Es>

- Elementos
  - Cliente ejecuta funciones como servicios
  - Servidor en la nube proporciona *backend* *as a* *service*
- Restricciones
  - No se gestionan los servidores directamente
  - Ciclo de vida efímero: funciones sin estado y de corta duración
  - Escalabilidad automática y suministro basado en carga
  - Costes basados en uso preciso
  - Abstracción operacional
    - Desarrolladores se enfocan en lógica de negocio
    - Tareas de gestión del servidor son realizadas por el proveedor
      - Actualizaciones de sistema operativo, tamaño del clúster, aprovisionamiento de hardware, etc.

</Es>

<div class="absolute right-10 top-8 w-[390px]">
<DragDiagram :width="390" :height="60" :box-width="100" :legend="false" :nodes="[
  { id: 'u', en: 'User', es: 'Usuario', x: 55, y: 30, w: 100, kind: 'human' },
  { id: 'w', en: 'WWW', es: 'WWW', x: 190, y: 30, w: 90, kind: 'network' },
  { id: 'cs', en: 'Cloud server', es: 'Servidor en la nube', x: 325, y: 30, w: 130, kind: 'server' },
]" :links="[
  { from: 'u', to: 'w', both: true },
  { from: 'w', to: 'cs', both: true },
]" />
</div>

---

# <T en="Serverless" es="Arquitectura serverless" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Automatic scalability
  - Implicit high availability
  - Performance not defined in terms of host size/cost
  - Costs based on precise usage
    - Only pay for the compute you need
    - Ideal for unpredictable/spiky workloads
  - Time to market

</En>
<Es>

- Ventajas
  - Escalabilidad automática
  - Alta disponibilidad implícita
  - Rendimiento no se mide en términos de tamaño o coste de servidor
  - Costes basados en uso
    - Sólo se paga por los recursos requeridos
    - Ideal para cargas impredecibles o con picos
  - *Time to* *market* reducido

</Es>

</div>
<div>

<En>

- Challenges
  - Vendor lock-in
    - Incompatibility between vendors
  - Resource constraints
    - Limits on execution time and available memory
  - Startup latency (cold start)
  - Integration testing
  - Monitoring and debugging

</En>
<Es>

- Retos
  - Dependencia del proveedor (*vendor lock-in*)
    - Incompatibilidad entre proveedores
  - Restricciones de recursos
    - Límites de tiempo de ejecución y de memoria disponible
  - Latencia de arranque (arranque en frío)
  - Pruebas de integración
  - Monitorización y depuración

</Es>

</div>
</div>



---
layout: section
---

# <T en="Big data and scalable systems" es="Sistemas escalables y big data" />

<div class="text-sm opacity-80">

<En>

MapReduce · Lambda architecture · Kappa architecture

</En>
<Es>

MapReduce · Arquitectura Lambda · Arquitectura Kappa

</Es>

</div>

---

# MapReduce

<En>

- Proposed by Google
  - Published in 2004
  - Internal implementation by Google
- Goal: big amounts of data
  - Lots of computational nodes
  - Fault tolerance
  - Write-once, read-many
- Style composed of:
  - Master-slave
  - Batch

</En>
<Es>

- Propuesto por Google
  - Publicado en 2004
  - Implementación interna propietaria
- Objetivo: grandes cantidades de datos
  - Muchos nodos computacionales
  - Tolerancia a fallos
  - Escritura única, lectura múltiple (*write-once, read-many*)
- Estilo compuesto de
  - Master-slave
  - Secuencial (*batch*)

</Es>

<div class="absolute right-10 top-24 w-[430px]">
<DragDiagram :width="475" :height="265" :box-width="90" :nodes="[
  { id: 'bd', en: 'Big data', es: 'Big data', x: 55, y: 145, w: 90, kind: 'data' },
  { id: 'm0', en: 'Mapper', es: 'Mapper', x: 185, y: 50, w: 90, kind: 'server' },
  { id: 'm1', en: 'Mapper', es: 'Mapper', x: 185, y: 113, w: 90, kind: 'server' },
  { id: 'm2', en: 'Mapper', es: 'Mapper', x: 185, y: 176, w: 90, kind: 'server' },
  { id: 'm3', en: 'Mapper', es: 'Mapper', x: 185, y: 239, w: 90, kind: 'server' },
  { id: 'r0', en: 'Reducer', es: 'Reducer', x: 320, y: 75, w: 90, kind: 'server' },
  { id: 'r1', en: 'Reducer', es: 'Reducer', x: 320, y: 145, w: 90, kind: 'server' },
  { id: 'r2', en: 'Reducer', es: 'Reducer', x: 320, y: 215, w: 90, kind: 'server' },
  { id: 'res', en: 'Result', es: 'Resultado', x: 430, y: 145, w: 80, kind: 'result' },
]" :links="[
  { from: 'bd', to: 'm0' },
  { from: 'bd', to: 'm1' },
  { from: 'bd', to: 'm2' },
  { from: 'bd', to: 'm3' },
  { from: 'm0', to: 'r0' },
  { from: 'm0', to: 'r1' },
  { from: 'm0', to: 'r2' },
  { from: 'm1', to: 'r0' },
  { from: 'm1', to: 'r1' },
  { from: 'm1', to: 'r2' },
  { from: 'm2', to: 'r0' },
  { from: 'm2', to: 'r1' },
  { from: 'm2', to: 'r2' },
  { from: 'm3', to: 'r0' },
  { from: 'm3', to: 'r1' },
  { from: 'm3', to: 'r2' },
  { from: 'r0', to: 'res' },
  { from: 'r1', to: 'res' },
  { from: 'r2', to: 'res' },
]" :groups="[
  { id: 'gm', en: 'Map', es: 'Map', nodes: ['m0', 'm1', 'm2', 'm3'] },
  { id: 'gr', en: 'Reduce', es: 'Reduce', nodes: ['r0', 'r1', 'r2'] },
]" />
</div>

---

# MapReduce

<En>

- Elements
  - *Master* node: Controls execution
    - Node table
    - It manages replicated file system
  - *Slave* nodes
    - Execute mappers and reducers
    - Contain replicated data blocks

</En>
<Es>

- Elementos
  - Nodo maestro: controla la ejecución
    - Gestiona sistema de ficheros con replicación
  - Nodos esclavos
    - Ejecutan tareas *mapper* y *reducer*
    - Tolerancia a fallos de nodos
    - Hardware/software heterogéneo

</Es>

<div class="absolute right-10 top-24 w-[430px]">
<DragDiagram :width="475" :height="265" :box-width="90" :legend="false" :nodes="[
  { id: 'bd', en: 'Big data', es: 'Big data', x: 55, y: 145, w: 90, kind: 'data' },
  { id: 'm0', en: 'Mapper', es: 'Mapper', x: 185, y: 50, w: 90, kind: 'server' },
  { id: 'm1', en: 'Mapper', es: 'Mapper', x: 185, y: 113, w: 90, kind: 'server' },
  { id: 'm2', en: 'Mapper', es: 'Mapper', x: 185, y: 176, w: 90, kind: 'server' },
  { id: 'm3', en: 'Mapper', es: 'Mapper', x: 185, y: 239, w: 90, kind: 'server' },
  { id: 'r0', en: 'Reducer', es: 'Reducer', x: 320, y: 75, w: 90, kind: 'server' },
  { id: 'r1', en: 'Reducer', es: 'Reducer', x: 320, y: 145, w: 90, kind: 'server' },
  { id: 'r2', en: 'Reducer', es: 'Reducer', x: 320, y: 215, w: 90, kind: 'server' },
  { id: 'res', en: 'Result', es: 'Resultado', x: 430, y: 145, w: 80, kind: 'result' },
]" :links="[
  { from: 'bd', to: 'm0' },
  { from: 'bd', to: 'm1' },
  { from: 'bd', to: 'm2' },
  { from: 'bd', to: 'm3' },
  { from: 'm0', to: 'r0' },
  { from: 'm0', to: 'r1' },
  { from: 'm0', to: 'r2' },
  { from: 'm1', to: 'r0' },
  { from: 'm1', to: 'r1' },
  { from: 'm1', to: 'r2' },
  { from: 'm2', to: 'r0' },
  { from: 'm2', to: 'r1' },
  { from: 'm2', to: 'r2' },
  { from: 'm3', to: 'r0' },
  { from: 'm3', to: 'r1' },
  { from: 'm3', to: 'r2' },
  { from: 'r0', to: 'res' },
  { from: 'r1', to: 'res' },
  { from: 'r2', to: 'res' },
]" :groups="[
  { id: 'gm', en: 'Map', es: 'Map', nodes: ['m0', 'm1', 'm2', 'm3'] },
  { id: 'gr', en: 'Reduce', es: 'Reduce', nodes: ['r0', 'r1', 'r2'] },
]" />
</div>

---

# <T en="MapReduce - Scheme" es="MapReduce - Esquema" />

<En>

- Inspired by functional programming
  - 2 components: mapper and reducer
- Data are divided for their processing
- Each data is associated with a key
  - Transforms [(key1,value1)] to [(key2,value2)]

</En>
<Es>

- Inspirado en P. funcional:
  - 2 componentes: mapper y reducer
- Los datos se trocean para su procesamiento
- Cada dato asociado a una clave
- Transforma [(clave1,valor1)] en [(clave2,valor2)]

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[660px]">
<DragDiagram :width="660" :height="70" :box-width="130" :nodes="[
  { id: 'in', en: 'Input: [(key1, value1)]', es: 'Entrada: [(clave1, valor1)]', x: 110, y: 35, w: 200, kind: 'data' },
  { id: 'mr', en: 'MapReduce', es: 'MapReduce', x: 330, y: 35, w: 130 },
  { id: 'out', en: 'Output: [(key2, value2)]', es: 'Salida: [(clave2, valor2)]', x: 550, y: 35, w: 200, kind: 'result' },
]" :links="[
  { from: 'in', to: 'mr' },
  { from: 'mr', to: 'out' },
]" />
</div>

---

# <T en="Step 1: mapper" es="Paso 1 - Mapper" />

<En>

<div style="width: 70%">

- mapper: (Key1, Value1) → [(Key2,Value2)]

</div>

</En>
<Es>

- Para cada (clave1,valor1) devuelve una lista de (clave2,valor2)
- Tipo: (clave1, valor1) → [(clave2,valor2)]

</Es>

<En><img src="/images/step-1-mapper-en.png" class="absolute mix-blend-multiply" style="left: 41.3%; top: 50.5%; width: 20.2%" /></En>
<Es><img src="/images/step-1-mapper-es.png" class="absolute mix-blend-multiply" style="left: 47.3%; top: 37.9%; width: 20.2%" /></Es>

---

# <T en="Step 2: Merge and sort" es="Paso 2 - Mezcla y ordenación" />

<En>

- System merges and sorts intermediate results according to the keys

</En>
<Es>

- El sistema se encarga de mezclar y ordenar resultados intermedios en función de las claves

</Es>

<En><img src="/images/step-2-merge-and-sort-en.png" class="absolute mix-blend-multiply" style="left: 39.1%; top: 48.3%; width: 33.2%" /></En>
<Es><img src="/images/step-2-merge-and-sort-es.png" class="absolute mix-blend-multiply" style="left: 45.5%; top: 32.5%; width: 33.2%" /></Es>

---

# <T en="Step 3: Reducers" es="Paso 3 - Reducer" />

<En>

<div style="width: 70%">

- reducer: (Key2, [Value2]) → (Key2,Value2)

</div>

</En>
<Es>

- Para cada clave2, toma la lista de valores asociada y los combina en uno solo
- Tipo: (clave2, [valor2]) → (clave2,valor2)

</Es>

<En><img src="/images/step-3-reducers-en.png" class="absolute mix-blend-multiply" style="left: 49.7%; top: 53.8%; width: 13.6%" /></En>
<Es><img src="/images/step-3-reducers-es.png" class="absolute mix-blend-multiply" style="left: 49.7%; top: 53.8%; width: 13.6%" /></Es>
<En><img src="/images/step-3-reducers-2-en.png" class="absolute mix-blend-multiply" style="left: 34.8%; top: 54.7%; width: 12.5%" /></En>
<Es><img src="/images/step-3-reducers-2-es.png" class="absolute mix-blend-multiply" style="left: 34.8%; top: 54.7%; width: 12.5%" /></Es>
<En><img src="/images/step-3-reducers-3-en.png" class="absolute mix-blend-multiply" style="left: 34.8%; top: 68.2%; width: 5.5%" /></En>
<Es><img src="/images/step-3-reducers-3-es.png" class="absolute mix-blend-multiply" style="left: 34.8%; top: 68.2%; width: 5.5%" /></Es>
<En><img src="/images/step-3-reducers-4-en.png" class="absolute mix-blend-multiply" style="left: 49.7%; top: 67.3%; width: 13.6%" /></En>
<Es><img src="/images/step-3-reducers-4-es.png" class="absolute mix-blend-multiply" style="left: 49.7%; top: 67.3%; width: 13.6%" /></Es>
<En><img src="/images/step-3-reducers-5-en.png" class="absolute mix-blend-multiply" style="left: 35.0%; top: 79.8%; width: 7.8%" /></En>
<Es><img src="/images/step-3-reducers-5-es.png" class="absolute mix-blend-multiply" style="left: 35.0%; top: 79.8%; width: 7.8%" /></Es>
<En><img src="/images/step-3-reducers-6-en.png" class="absolute mix-blend-multiply" style="left: 49.7%; top: 78.9%; width: 13.6%" /></En>
<Es><img src="/images/step-3-reducers-6-es.png" class="absolute mix-blend-multiply" style="left: 49.7%; top: 78.9%; width: 13.6%" /></Es>

---

# <T en="MapReduce - general scheme" es="MapReduce - Esquema general" />

<En><img src="/images/mapreduce-general-scheme-en.png" class="absolute mix-blend-multiply" style="left: 17.2%; top: 33.6%; width: 65.6%" /></En>
<Es><img src="/images/mapreduce-general-scheme-es.png" class="absolute mix-blend-multiply" style="left: 17.2%; top: 33.6%; width: 65.6%" /></Es>

---

# <T en="MapReduce - count words" es="MapReduce - Cuenta palabras" />

<En><img src="/images/mapreduce-count-words-en.png" class="absolute mix-blend-multiply" style="left: 15.8%; top: 18.0%; width: 67.6%" /></En>
<Es><img src="/images/mapreduce-count-words-es.png" class="absolute mix-blend-multiply" style="left: 16.6%; top: 18.0%; width: 66.8%" /></Es>
<En><img src="/images/mapreduce-count-words-2-en.png" class="absolute mix-blend-multiply" style="left: 15.9%; top: 70.6%; width: 30.9%" /></En>
<Es><img src="/images/mapreduce-count-words-2-es.png" class="absolute mix-blend-multiply" style="left: 18.9%; top: 72.6%; width: 30.0%" /></Es>
<En><img src="/images/mapreduce-count-words-3-en.png" class="absolute mix-blend-multiply" style="left: 47.2%; top: 71.9%; width: 38.8%" /></En>
<Es><img src="/images/mapreduce-count-words-3-es.png" class="absolute mix-blend-multiply" style="left: 49.7%; top: 70.5%; width: 36.0%" /></Es>

---

# <T en="MapReduce - execution environment" es="MapReduce - Entorno ejecución" />

<En>

- Execution environment is in charge of:
  - Planning: Each job is divided in tasks
  - Placement of data/code
    - Each node contains its data locally
  - Synchronization:
    - *reduce* tasks must wait *map* phase
  - Error and failure handling
    - High tolerance to computational nodes failures

</En>
<Es>

- El entorno de ejecución se encarga de
  - Planificación: Cada trabajo (*job**)* se divide en tareas (*tasks**)*
  - Co-localización de datos/código
    - Cada nodo computacional contiene sus datos de forma local (no existe un sistema central)
  - Sincronización:
    - Tareas *reduce* deben esperar final de fase *map*
  - Gestión de errores y fallos
    - Alta tolerancia a fallos de los nodos computacionales

</Es>

---

# <T en="MapReduce - File system" es="MapReduce - Sistema de ficheros" />

<En>

- Google developed a distributed file system - GFS
- Hadoop created HDFS
  - Files are divided in chunks
  - 2 node types:
    - Namenode (master), datanodes (data servers)
  - Datanodes store different chunks
    - Block replication
  - *Namenode* contains metadata
    - Where is each chunk
    - Direct communication between clients and datanodes

</En>
<Es>

- Google desarrolló sistema distribuido GFS
- Hadoop creó HDFS
  - Ficheros se dividen en bloques (chunks)
  - 2 tipos de nodos:
    - Namenode (maestro), datanodes (servidores datos)
  - Datanodes almacenan diferentes bloques
    - Replicación de bloques
  - *Namenode* contiene metadatos
    - En qué nodo está cada trozo
    - Comunicación directa entre clientes y datanodes

</Es>

---

# <T en="MapReduce - File system" es="MapReduce - Sistema de ficheros" />

<En><img src="/images/mapreduce-file-system-en.png" class="absolute mix-blend-multiply" style="left: 15.2%; top: 25.3%; width: 74.4%" /></En>
<Es><img src="/images/mapreduce-file-system-es.png" class="absolute mix-blend-multiply" style="left: 14.6%; top: 25.3%; width: 78.9%" /></Es>

---

# MapReduce

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Distributed computations
    - Split of the input data
      - Replicated repository
  - Fault tolerance
    - Heterogeneous hardware and software
  - Large amounts of data
    - Write-once, read-many

</En>
<Es>

- Ventajas
  - Computaciones distribuidas
    - Troceado de los datos de entrada
      - Repositorio replicado
  - Tolerancia a fallos
    - Hardware y software heterogéneos
  - Grandes cantidades de datos
    - Escritura única, lectura múltiple

</Es>

</div>
<div>

<En>

- Challenges
  - Dependency on the master node
  - No interactivity
  - Conversion of the data to MapReduce
    - Adapt the input data
    - Convert the output data

</En>
<Es>

- Retos
  - Dependencia del nodo maestro
  - Sin interactividad
  - Conversión de los datos a MapReduce
    - Adaptar los datos de entrada
    - Convertir los datos de salida

</Es>

</div>
</div>

---

# <T en="MapReduce: Applications" es="MapReduce: Aplicaciones" />

<En>

- Lots of applications:
  - Google, 2007, 20petabytes/day, around 100,000 mapreduce jobs/day
  - PageRank algorithm can be implemented as MapReduce
  - Success stories:
    - Automatic translation, similarity, sorting, ...
  - Other companies: last.fm, facebook, Yahoo!, twitter, etc.

</En>
<Es>

- Múltiples aplicaciones:
  - Google en 2007, 20petabytes al día, en una media de 100mil trabajos mapreduce/día
  - El algoritmo PageRank puede implementarse mediante MapReduce
  - Casos de éxito:
    - Traducción automática, Similaridad entre ítems, ordenamiento (Hadoop ordena 500GB/59sg (véase: sortbenchmark.org)
  - Otras compañías: last.fm, facebook, Yahoo!, twitter, etc.

</Es>

---

# <T en="MapReduce: Applications" es="MapReduce: Implementaciones" />

<En>

- Implementations
  - Google (internal)
  - Hadoop (*open source)*
  - …
- Libraries
  - Hive (Hadoop): query language inspired by SQL
  - Pig (Hadoop): specific language that can define data flows
  - Cascading: API that can specify distributed data flows
  - Flume Java (Google)
  - Dryad (Microsoft)

</En>
<Es>

- Google (interna)
- Hadoop (*open* *source**)*
- CloudMapReduce (basado en servicios de Amazon)
- Aster Data (SQL)
- Greenplum (SQL)
- Disco (Python/Erlang)
- Holumbus (Haskell)
- …

</Es>

---

# <T en="MapReduce: Libraries/languages" es="MapReduce: Librerías/lenguajes" />

<En>

- Hive (Hadoop): query language inspired by SQL
- Pig (Hadoop): specific language to define data flows
- Cascading: API to specify distributed data flows
- Flume Java (Google)
- Dryad (Microsoft)

</En>
<Es>

- Hive (Hadoop): lenguaje de consulta inspirado en SQL
- Pig (Hadoop): lenguaje específico para definir flujos de datos
- Cascading: API para especificar flujos de datos distribuidos
- Flume Java (Google)
- Dryad (Microsoft)

</Es>

---

# <T en="Lambda architecture" es="Arquitectura lambda" />

<En>

- Handle Big Data & real time analytics
- Proposed by Nathan Marz, 2011
- 3 layers
  - Batch layer: precomputes all data with MapReduce
    - Generates partial aggregate views
    - Recomputes from all data
  - Speed layer: real time, small window of data
    - Generates fast real time views
  - Serving layer: handles queries
    - Merges the different views

</En>
<Es>

- Afrontar análisis de Big data en tiempo real
- Propuesta por Nathan Marz (2011)
- 3 capas
  - Batch layer: pre-computa todos los datos (mapReduce)
    - Genera vistas agregadas parciales
    - Re-calcula todos los datos cada cierto tiempo
  - Speed layer : Tiempo real, ventana de datos
    - Genera vistas en tiempo real rápidas
  - Serving layer: gestiona consultas
    - Mezcla las vistas diferentes

</Es>

<img src="/images/lambda-architecture.png" class="absolute mix-blend-multiply" style="left: 80.7%; top: 10.1%; width: 4.5%" />
<En><img src="/images/lambda-architecture-2-en.jpg" class="absolute mix-blend-multiply" style="left: 79.5%; top: 30.0%; width: 15.3%" /></En>
<Es><img src="/images/lambda-architecture-2-es.jpg" class="absolute mix-blend-multiply" style="left: 81.3%; top: 43.6%; width: 15.3%" /></Es>

---

# <T en="Lambda architecture" es="Arquitectura lambda" />

<En>

- Combines Real time with batch processing

</En>
<Es>

- Combina procesamiento Batch con procesamiento en tiempo real

</Es>

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="940" :height="280" :box-width="150" :nodes="[
  { id: 'ns', en: 'New data stream', es: 'Stream de nuevos datos', x: 62, y: 153, w: 114, kind: 'data' },
  { id: 'all', en: 'All data (HDFS), append only', es: 'Todos los datos (HDFS), sólo añadir', x: 215, y: 62, w: 140, kind: 'data' },
  { id: 'pv', en: 'Precompute views (MapReduce)', es: 'Vistas precalculadas (MapReduce)', x: 510, y: 62, w: 160 },
  { id: 'ps', en: 'Process stream', es: 'Procesar el stream', x: 215, y: 244, w: 120 },
  { id: 'iv', en: 'Increment views', es: 'Vistas incrementales', x: 510, y: 244, w: 150 },
  { id: 'ba', en: 'Batch views (partial aggregates)', es: 'Vistas batch (agregados parciales)', x: 740, y: 74, w: 160, kind: 'data' },
  { id: 'rv', en: 'Realtime view', es: 'Vista en tiempo real', x: 740, y: 232, w: 160, kind: 'data' },
  { id: 'q', en: 'Query', es: 'Consulta', x: 895, y: 153, w: 70, kind: 'result' },
]" :links="[
  { from: 'ns', to: 'all' },
  { from: 'ns', to: 'ps' },
  { from: 'all', to: 'pv', en: 'batch recompute', es: 'recálculo batch' },
  { from: 'pv', to: 'ba' },
  { from: 'ps', to: 'iv', en: 'realtime increment', es: 'incremento en tiempo real' },
  { from: 'iv', to: 'rv' },
  { from: 'ba', to: 'q', en: 'merge', es: 'mezcla' },
  { from: 'rv', to: 'q' },
]" :groups="[
  { id: 'bl', en: 'Batch layer', es: 'Capa batch', nodes: ['all', 'pv'] },
  { id: 'sl', en: 'Speed layer', es: 'Capa de velocidad', nodes: ['ps', 'iv'] },
  { id: 'svl', en: 'Serving layer', es: 'Capa de servicio', nodes: ['ba', 'rv', 'q'] },
]" />
</div>

---

# <T en="Lambda architecture" es="Arquitectura Lambda" />

<En>

- Constraints
  - All data is stored in the batch layer
  - The batch layer precomputes views
  - The results of the speed layer may not be accurate
  - Serving layer combines precomputed views
  - The views can be simple DBs for querying

</En>
<Es>

- Restricciones
  - Todos los datos se almacenan en la capa *batch*
  - La capa *batch* precalcula las vistas
  - Los resultados de la capa de velocidad podrían no ser exactos
  - La capa de servicio combina las vistas precalculadas
  - Las vistas pueden ser simples bases de datos para consultas

</Es>

<img src="/images/lambda-architecture.png" class="absolute mix-blend-multiply" style="left: 80.7%; top: 10.1%; width: 4.5%" />
<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="940" :height="240" :box-width="150" :legend="false" :nodes="[
  { id: 'ns', en: 'New data stream', es: 'Stream de nuevos datos', x: 62, y: 133, w: 114, kind: 'data' },
  { id: 'all', en: 'All data (HDFS), append only', es: 'Todos los datos (HDFS), sólo añadir', x: 215, y: 62, w: 140, kind: 'data' },
  { id: 'pv', en: 'Precompute views (MapReduce)', es: 'Vistas precalculadas (MapReduce)', x: 510, y: 62, w: 160 },
  { id: 'ps', en: 'Process stream', es: 'Procesar el stream', x: 215, y: 204, w: 120 },
  { id: 'iv', en: 'Increment views', es: 'Vistas incrementales', x: 510, y: 204, w: 150 },
  { id: 'ba', en: 'Batch views (partial aggregates)', es: 'Vistas batch (agregados parciales)', x: 740, y: 74, w: 160, kind: 'data' },
  { id: 'rv', en: 'Realtime view', es: 'Vista en tiempo real', x: 740, y: 192, w: 160, kind: 'data' },
  { id: 'q', en: 'Query', es: 'Consulta', x: 895, y: 133, w: 70, kind: 'result' },
]" :links="[
  { from: 'ns', to: 'all' },
  { from: 'ns', to: 'ps' },
  { from: 'all', to: 'pv', en: 'batch recompute', es: 'recálculo batch' },
  { from: 'pv', to: 'ba' },
  { from: 'ps', to: 'iv', en: 'realtime increment', es: 'incremento en tiempo real' },
  { from: 'iv', to: 'rv' },
  { from: 'ba', to: 'q', en: 'merge', es: 'mezcla' },
  { from: 'rv', to: 'q' },
]" :groups="[
  { id: 'bl', en: 'Batch layer', es: 'Capa batch', nodes: ['all', 'pv'] },
  { id: 'sl', en: 'Speed layer', es: 'Capa de velocidad', nodes: ['ps', 'iv'] },
  { id: 'svl', en: 'Serving layer', es: 'Capa de servicio', nodes: ['ba', 'rv', 'q'] },
]" />
</div>

---

# <T en="Lambda architecture" es="Arquitectura Lambda" />

<img src="/images/lambda-architecture.png" class="absolute mix-blend-multiply" style="left: 80.7%; top: 10.1%; width: 4.5%" />
<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Scalability (big data)
  - Real time
  - Decoupling
  - Fault tolerance
  - It keeps all the input data
    - Reprocessing is possible

</En>
<Es>

- Ventajas
  - Escalabilidad (*big data*)
  - Tiempo real
  - Desacoplamiento
  - Tolerancia a fallos
  - Mantiene todos los datos de entrada
    - Se pueden reprocesar

</Es>

</div>
<div>

<En>

- Challenges
  - Inherent complexity
  - The merged views can be inaccurate
    - Events can be lost

</En>
<Es>

- Retos
  - Complejidad inherente
  - Las vistas mezcladas podrían no ser exactas
    - Se podrían perder eventos

</Es>

</div>
</div>


---

# <T en="Lambda architecture" es="Arquitectura Lambda" />

<En>

- Applications
  - Spotify, Alibaba, …
- Libraries
  - Apache Storm
  - Netflix Suro project

</En>
<Es>

- Aplicaciones
  - Muchas compañías para analítica de datos
  - Spotify, Alibaba,…
- Librerías
  - Apache Storm
  - Proyecto Netflix Suro

</Es>

<img src="/images/lambda-architecture.png" class="absolute mix-blend-multiply" style="left: 80.7%; top: 10.1%; width: 4.5%" />
<En><img src="/images/lambda-architecture-8-en.jpg" class="absolute mix-blend-multiply" style="left: 37.3%; top: 44.3%; width: 60.8%" /></En>
<Es><img src="/images/lambda-architecture-8-es.jpg" class="absolute mix-blend-multiply" style="left: 42.8%; top: 42.3%; width: 54.5%" /></Es>

---

# <T en="Kappa architecture" es="Arquitectura Kappa" />

<En>

- Proposed by Jay Krepps (Apache Kafka), 2013
- Handle Big data & Real time with logs
  - Simplifies Lambda architecture
    - Removes the batch layer
  - Based on a distributed ordered log
    - Replicated cluster
    - The log can be very large

</En>
<Es>

- Propuesta por Jay Krepps (Apache Kafka, 2013)
- Afrontar Big data & Tiempo real mediante logs
  - Simplificar arquitectura Lambda
    - Suprime la batch layer
  - Se basa en un log ordenado distribuido
    - Clúster replicado
    - El log puede ser muy grande

</Es>

<img src="/images/kappa-architecture.png" class="absolute mix-blend-multiply" style="left: 80.6%; top: 12.7%; width: 4.4%" />
<En><img src="/images/kappa-architecture-2-en.jpg" class="absolute mix-blend-multiply" style="left: 79.8%; top: 37.4%; width: 17.7%" /></En>
<Es><img src="/images/kappa-architecture-2-es.png" class="absolute mix-blend-multiply" style="left: 68.3%; top: 53.8%; width: 15.9%" /></Es>

---

# <T en="Kappa architecture" es="Arquitectura Kappa" />

<En>

- Streaming layer and serving layer: there is no batch layer

</En>
<Es>

- Capa de *streaming* y capa de servicio: no hay capa *batch*

</Es>

<img src="/images/kappa-architecture.png" class="absolute mix-blend-multiply" style="left: 80.6%; top: 12.7%; width: 4.4%" />
<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="260" :box-width="140" :nodes="[
  { id: 'ds0', en: 'Data source 1', es: 'Fuente de datos 1', x: 65, y: 40, w: 120, kind: 'data' },
  { id: 'ds1', en: 'Data source 2', es: 'Fuente de datos 2', x: 65, y: 135, w: 120, kind: 'data' },
  { id: 'ds2', en: 'Data source N', es: 'Fuente de datos N', x: 65, y: 230, w: 120, kind: 'data' },
  { id: 'log', en: 'Append-only immutable log (topics)', es: 'Log inmutable de sólo añadir (topics)', x: 250, y: 155, w: 160, kind: 'data' },
  { id: 'sp', en: 'Stream processing', es: 'Procesamiento de streams', x: 440, y: 90, w: 140 },
  { id: 'db', en: 'Service database, data lakes', es: 'Base de datos de servicio, data lakes', x: 650, y: 90, w: 170, kind: 'data' },
  { id: 'sa', en: 'Streaming analytics', es: 'Analítica de streams', x: 650, y: 180, w: 170 },
  { id: 'app', en: 'App', es: 'App', x: 815, y: 135, w: 70, kind: 'device' },
]" :links="[
  { from: 'ds0', to: 'log' },
  { from: 'ds1', to: 'log' },
  { from: 'ds2', to: 'log' },
  { from: 'log', to: 'sp', both: true },
  { from: 'sp', to: 'db' },
  { from: 'log', to: 'sa' },
  { from: 'app', to: 'db', en: 'queries', es: 'consultas' },
  { from: 'app', to: 'sa' },
]" :groups="[
  { id: 'st', en: 'Streaming layer', es: 'Capa de streaming', nodes: ['log', 'sp'] },
  { id: 'sv', en: 'Serving layer', es: 'Capa de servicio', nodes: ['db', 'sa'] },
]" />
</div>

---

# <T en="Kappa architecture" es="Arquitectura Kappa" />

<En>

- Constraints
  - The event log is append-only
  - The events in the log are immutable
  - Stream processing can request events at any position
    - To handle failures or doing recomputations

</En>
<Es>

- Restricciones
  - El log de eventos es append-only
  - Los eventos en el log son inmutables
  - El procesamiento de Streams puede necesitar los eventos en cualquier posición
    - Para gestionar fallos ó hacer recomputaciones

</Es>

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="860" :height="225" :box-width="140" :legend="false" :nodes="[
  { id: 'ds0', en: 'Data source 1', es: 'Fuente de datos 1', x: 65, y: 40, w: 120, kind: 'data' },
  { id: 'ds1', en: 'Data source 2', es: 'Fuente de datos 2', x: 65, y: 117, w: 120, kind: 'data' },
  { id: 'ds2', en: 'Data source N', es: 'Fuente de datos N', x: 65, y: 194, w: 120, kind: 'data' },
  { id: 'log', en: 'Append-only immutable log (topics)', es: 'Log inmutable de sólo añadir (topics)', x: 250, y: 137, w: 160, kind: 'data' },
  { id: 'sp', en: 'Stream processing', es: 'Procesamiento de streams', x: 440, y: 72, w: 140 },
  { id: 'db', en: 'Service database, data lakes', es: 'Base de datos de servicio, data lakes', x: 650, y: 72, w: 170, kind: 'data' },
  { id: 'sa', en: 'Streaming analytics', es: 'Analítica de streams', x: 650, y: 162, w: 170 },
  { id: 'app', en: 'App', es: 'App', x: 815, y: 117, w: 70, kind: 'device' },
]" :links="[
  { from: 'ds0', to: 'log' },
  { from: 'ds1', to: 'log' },
  { from: 'ds2', to: 'log' },
  { from: 'log', to: 'sp', both: true },
  { from: 'sp', to: 'db' },
  { from: 'log', to: 'sa' },
  { from: 'app', to: 'db', en: 'queries', es: 'consultas' },
  { from: 'app', to: 'sa' },
]" :groups="[
  { id: 'st', en: 'Streaming layer', es: 'Capa de streaming', nodes: ['log', 'sp'] },
  { id: 'sv', en: 'Serving layer', es: 'Capa de servicio', nodes: ['db', 'sa'] },
]" />
</div>

---

# <T en="Kappa architecture" es="Arquitectura Kappa" />

<img src="/images/kappa-architecture.png" class="absolute mix-blend-multiply" style="left: 80.6%; top: 12.7%; width: 4.4%" />
<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Scalable (big data)
  - Real-time processing
  - Simpler than lambda
    - No batch layer

</En>
<Es>

- Ventajas
  - Escalable (*big data*)
  - Procesamiento en tiempo real
  - Más simple que lambda
    - Sin capa *batch*

</Es>

</div>
<div>

<En>

- Challenges
  - Space requirements
    - Duplication of the log and the database
    - Log compaction
  - Order of the events
  - Delivery paradigms
    - At least once
    - At most once (an event can be lost)
    - Exactly once

</En>
<Es>

- Retos
  - Requisitos de espacio
    - Duplicación del log y de la base de datos
    - Compactación del log
  - Orden de los eventos
  - Paradigmas de entrega
    - Al menos una vez
    - Como mucho una vez (se puede perder un evento)
    - Exactamente una vez

</Es>

</div>
</div>


---

# <T en="Kappa architecture" es="Arquitectura Kappa" />

<En>

- Applications & libraries
  - Apache Kafka
  - Apache Samza
  - Spark Streaming
- LinkedIn

</En>
<Es>

- Applicaciones
  - LinkedIn, Uber, Netflix, VMWare, …
- Librerías
  - Apache Kafka
  - Apache Samza
  - Spark Streaming

</Es>

<img src="/images/kappa-architecture.png" class="absolute mix-blend-multiply" style="left: 80.6%; top: 12.7%; width: 4.4%" />
<En><img src="/images/kappa-architecture-7-en.jpg" class="absolute mix-blend-multiply" style="left: 37.3%; top: 32.5%; width: 56.5%" /></En>
<Es><img src="/images/kappa-architecture-7-es.jpg" class="absolute mix-blend-multiply" style="left: 35.6%; top: 65.5%; width: 48.4%" /></Es>

---
layout: section
---

# <T en="End of presentation" es="Fin" />
