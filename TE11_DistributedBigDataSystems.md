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

- An application generates a data file that is consumed by another
  - One of the most common solutions
- Advantages
  - Independence between A and B
  - Low coupling
  - Easier debugging
    - By checking intermediate files

</En>
<Es>

<div style="width: 68%">

- Una aplicación genera un fichero de datos que es consumido por otra
  - Una de las soluciones más comunes

</div>

</Es>

<En><img src="/images/file-transfer-en.png" class="absolute mix-blend-multiply" style="left: 82.6%; top: 37.0%; width: 12.3%" /></En>
<Es><img src="/images/file-transfer-es.png" class="absolute mix-blend-multiply" style="left: 69.6%; top: 45.4%; width: 12.3%" /></Es>

---

# <T en="File transfer" es="Transferencia de ficheros" />

<En>

<div style="width: 43%">

- Advantages
  - Low coupling
    - A and B are independent
  - Debugging
    - Analyzing intermediate files

</div>

</En>
<Es>

<div style="width: 43%">

- Ventajas
  - Bajo acoplamiento
    - Independencia entre aplicación A y B
  - Facilita depuración
    - Se pueden analizar datos del fichero

</div>

</Es>

<En><img src="/images/file-transfer-2-en.png" class="absolute mix-blend-multiply" style="left: 48.9%; top: 15.0%; width: 51.0%" /></En>
<Es><img src="/images/file-transfer-2-es.png" class="absolute mix-blend-multiply" style="left: 48.9%; top: 15.0%; width: 51.0%" /></Es>

---

# <T en="Shared database" es="Base de datos compartida" />

<En>

- Applications store their data in a shared database
- Advantage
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

<En><img src="/images/shared-database-en.png" class="absolute mix-blend-multiply" style="left: 58.4%; top: 49.5%; width: 38.2%" /></En>
<Es><img src="/images/shared-database-es.png" class="absolute mix-blend-multiply" style="left: 55.4%; top: 33.8%; width: 38.2%" /></Es>
<img src="/images/shared-database-2.png" class="absolute mix-blend-multiply" style="left: 59.6%; top: 15.0%; width: 38.2%" />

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

- Problemas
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

<En><img src="/images/shared-database-en.png" class="absolute mix-blend-multiply" style="left: 58.4%; top: 49.5%; width: 38.2%" /></En>
<Es><img src="/images/shared-database-2.png" class="absolute mix-blend-multiply" style="left: 59.6%; top: 15.0%; width: 38.2%" /></Es>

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

</En>
<Es>

- Una aplicación invoca una función de otra aplicación que puede estar en otra máquina
  - En la invocación puede pasar parámetros
  - Obtiene una respuesta
- Gran variedad de aplicaciones
  - RPC, RMI, CORBA, .Net Remoting, ...
  - Servicios web, ...

</Es>

<En><img src="/images/remote-procedure-call-rpc-en.png" class="absolute mix-blend-multiply" style="left: 56.9%; top: 35.7%; width: 41.5%" /></En>
<Es><img src="/images/remote-procedure-call-rpc-es.png" class="absolute mix-blend-multiply" style="left: 57.6%; top: 42.0%; width: 41.5%" /></Es>
<En><img src="/images/remote-procedure-call-rpc-2-en.png" class="absolute mix-blend-multiply" style="left: 48.7%; top: 62.6%; width: 46.8%" /></En>
<Es><img src="/images/remote-procedure-call-rpc-2-es.png" class="absolute mix-blend-multiply" style="left: 49.8%; top: 65.2%; width: 47.0%" /></Es>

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

<En><img src="/images/remote-procedure-call-rpc-3-en.png" class="absolute mix-blend-multiply" style="left: 56.3%; top: 42.0%; width: 41.4%" /></En>
<Es><img src="/images/remote-procedure-call-rpc-3-es.png" class="absolute mix-blend-multiply" style="left: 54.4%; top: 50.5%; width: 41.5%" /></Es>

---

# <T en="Remote Procedure Call (RPC)" es="Invocación procedimiento remoto" />

<En>

- Challenges
  - False sense of simplicity
    - Remote procedure  procedure
      - 8 fallacies of distributed computing
  - Synchronous procedure calls
    - Increase application coupling

</En>
<Es>

- Problemas
  - Falsa sensación de sencillez
    - Procedimiento remoto  Procedimiento
      - 8 falacias de computación distribuida
  - Invocaciones mediante sincronización
    - Aumenta acoplamiento entre aplicaciones

</Es>

<En><img src="/images/remote-procedure-call-rpc-4-en.png" class="absolute mix-blend-multiply" style="left: 10.5%; top: 28.4%; width: 84.6%" /></En>
<Es><img src="/images/remote-procedure-call-rpc-4-es.png" class="absolute mix-blend-multiply" style="left: 57.6%; top: 26.2%; width: 41.5%" /></Es>
<Es><img src="/images/remote-procedure-call-rpc-5-es.png" class="absolute mix-blend-multiply" style="left: 17.1%; top: 47.4%; width: 26.6%" /></Es>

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

# <T en="Remote procedure call - gRPC" es="Invocación procedimiento remote - gRPC" />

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
  - Applications send messages a continue their execution

</En>
<Es>

- Múltiples aplicaciones independientes se comunican enviando mensajes a un canal
- Comunicación asíncrona
  - Las aplicaciones envían mensajes y continúan ejecutándose

</Es>

<En><img src="/images/messaging-en.png" class="absolute mix-blend-multiply" style="left: 57.9%; top: 50.6%; width: 39.1%" /></En>
<Es><img src="/images/messaging-es.png" class="absolute mix-blend-multiply" style="left: 55.6%; top: 48.5%; width: 39.1%" /></Es>

---

# <T en="Messaging" es="Mensajería" />

<En>

<div style="width: 43%">

- Advantages
  - Low coupling
    - Applications are independent between each other
  - Asynchronous communication
    - Applications continue their execution
  - Implementation encapsulation
    - The only thing exposed is the type of messages

</div>

</En>
<Es>

<div style="width: 48%">

- Ventajas
  - Bajo acoplamiento
    - Aplicaciones independientes entre sí
  - Comunicación asíncrona
    - Las aplicaciones continúan la ejecución
  - Encapsulación
    - Sólo se expone el tipo de mensajes

</div>

</Es>

<En><img src="/images/messaging-2-en.png" class="absolute mix-blend-multiply" style="left: 57.9%; top: 15.0%; width: 39.1%" /></En>
<En><img src="/images/messaging-3-en.png" class="absolute mix-blend-multiply" style="left: 50.1%; top: 37.8%; width: 38.5%" /></En>
<Es><img src="/images/messaging-2-es.png" class="absolute mix-blend-multiply" style="left: 46.1%; top: 22.3%; width: 39.1%" /></Es>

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

- Hub = Centralized message Broker
  - It is in charge of integration
- Every spoke ( Application) connects directly with the Hub
- Hub handles the integration logic = single point of failure

</En>
<Es>

- Hub = Bróker centralizado de mensajes
  - Se encarga de la integración
- Cada spoke (aplicación) se conecta directamente al hub
- El Hub gestiona la lógica de integración (punto único de fallo)

</Es>

<En><img src="/images/hub-spoke-centralized-en.png" class="absolute mix-blend-multiply" style="left: 30.0%; top: 55.1%; width: 66.6%" /></En>
<Es><img src="/images/hub-spoke-centralized-es.png" class="absolute mix-blend-multiply" style="left: 28.9%; top: 52.8%; width: 66.6%" /></Es>

---

# Bus

<En>

- Each application contains its own integration machine
  - The logic (intelligence) is moved to the endpoints
  - Bus  dumb pipe that carries "smart" messages
- Publish/Subscribe style

</En>
<Es>

- Cada aplicación contiene su propia máquina de integración
  - La lógica (inteligencia) se mueve a los terminales
  - Bus  canal *tonto* que lleva mensajes *listos*
- Estilo Publish/Subscribe

</Es>

<En><img src="/images/bus-2-en.png" class="absolute mix-blend-multiply" style="left: 39.5%; top: 36.9%; width: 57.2%" /></En>
<Es><img src="/images/bus-2-es.png" class="absolute mix-blend-multiply" style="left: 39.5%; top: 46.7%; width: 57.2%" /></Es>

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

<En><img src="/images/broker-en.png" class="absolute mix-blend-multiply" style="left: 34.5%; top: 37.4%; width: 58.9%" /></En>
<Es><img src="/images/broker-es.png" class="absolute mix-blend-multiply" style="left: 18.9%; top: 36.3%; width: 59.0%" /></Es>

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

<En><img src="/images/broker-2-en.png" class="absolute mix-blend-multiply" style="left: 22.4%; top: 77.3%; width: 53.0%" /></En>
<Es><img src="/images/broker-2-es.png" class="absolute mix-blend-multiply" style="left: 22.4%; top: 77.3%; width: 53.0%" /></Es>

---

# <T en="Broker" es="Patrón Bróker" />

<En>

<div style="width: 47%">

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

</div>

</En>
<Es>

<div style="width: 46%">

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

</div>

</Es>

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

- Equal and autonomous nodes (*peers*) that communicate between them.

</En>
<Es>

- Nodos (*peers*) iguales y autónomos se comunican entre sí

</Es>

<En><img src="/images/peer-to-peer-en.png" class="absolute mix-blend-multiply" style="left: 31.8%; top: 32.5%; width: 40.1%" /></En>
<Es><img src="/images/peer-to-peer-es.png" class="absolute mix-blend-multiply" style="left: 29.5%; top: 41.9%; width: 40.1%" /></Es>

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
- Restricción
  - No existe un nodo principal

</Es>

---

# Peer-to-Peer

<En>

<div style="width: 46%">

- Advantages
  - Decentralized information and control
  - Fault tolerance
    - There is no single point of failure
    - A failure in one peer does not compromise the whole system

</div>

</En>
<Es>

<div style="width: 46%">

- Ventajas
  - Información y control descentralizados
  - Tolerancia a fallos
    - No hay un punto único de fallo
    - Fallo de un nodo único no es determinante

</div>

</Es>

<En><img src="/images/peer-to-peer-2-en.png" class="absolute mix-blend-multiply" style="left: 50.2%; top: 20.1%; width: 48.7%" /></En>
<Es><img src="/images/peer-to-peer-2-es.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 20.1%; width: 50.2%" /></Es>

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

<En><img src="/images/soa-en.png" class="absolute mix-blend-multiply" style="left: 21.8%; top: 46.3%; width: 53.0%" /></En>
<Es><img src="/images/soa-es.png" class="absolute mix-blend-multiply" style="left: 21.9%; top: 46.3%; width: 52.9%" /></Es>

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
  - Contrato o interfaz: Descripción de la funcioanlidad ofrecida por el servicio
  - Terminal: Ubicación del servicio
  - Política: Acuerdos de gobierno del servicio
    - Seguridad, rendimiento, etc.

</Es>

---

# SOA

<En>

<div style="width: 68%">

- Constraints

</div>

</En>
<Es>

<div style="width: 68%">

- Restriccciones

</div>

</Es>

<En><img src="/images/soa-2-en.png" class="absolute mix-blend-multiply" style="left: 17.0%; top: 14.2%; width: 69.2%" /></En>
<Es><img src="/images/soa-2-es.png" class="absolute mix-blend-multiply" style="left: 16.8%; top: 15.3%; width: 69.2%" /></Es>
<img src="/images/soa-3.png" class="absolute mix-blend-multiply" style="left: 66.6%; top: 97.0%; width: 21.7%" />

---

# SOA

<En>

<div style="width: 48%">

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

</div>

</En>
<Es>

<div style="width: 46%">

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

</div>

</Es>

<En><img src="/images/soa-4-en.png" class="absolute mix-blend-multiply" style="left: 49.8%; top: 22.2%; width: 43.5%" /></En>
<Es><img src="/images/soa-4-es.png" class="absolute mix-blend-multiply" style="left: 48.5%; top: 16.3%; width: 46.0%" /></Es>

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

<En><img src="/images/ws-en.png" class="absolute mix-blend-multiply" style="left: 25.9%; top: 35.0%; width: 53.2%" /></En>
<Es><img src="/images/ws-es.png" class="absolute mix-blend-multiply" style="left: 25.9%; top: 35.0%; width: 53.2%" /></Es>

---

# 

<En><img src="/images/distributedbigdatasystems-en.jpg" class="absolute mix-blend-multiply" style="left: 20.2%; top: 15.0%; width: 66.1%" /></En>
<Es><img src="/images/distributedbigdatasystems-es.jpg" class="absolute mix-blend-multiply" style="left: 12.8%; top: 15.0%; width: 85.4%" /></Es>

---

# WS-*

<En><img src="/images/ws-2-en.png" class="absolute mix-blend-multiply" style="left: 20.0%; top: 24.4%; width: 58.8%" /></En>
<Es><img src="/images/ws-2-es.png" class="absolute mix-blend-multiply" style="left: 20.4%; top: 15.0%; width: 59.0%" /></Es>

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

<En>

<div style="margin-left: 50%; width: 50%">

- Challenges
  - Not all specifications were mature
    - Over-specification
    - Lack of implementations
  - RPC style abuse
    - Uniform interface
    - Sometimes, bad use of HTTP architecture
      - Overload of GET/POST methods

</div>

</En>
<Es>

<div style="width: 45%">

- Ventajas
  - Especificaciones realizadas por comunidad
    - W3c, OASIS, etc.
  - Adopción industrial
    - Implementaciones
  - Visión integral de servicios web
  - Numerosas extensiones:
    - Seguridad, orquestación, coreografía, etc.

</div>

</Es>

<En><img src="/images/ws-7-en.png" class="absolute mix-blend-multiply" style="left: 4.1%; top: 21.8%; width: 45.8%" /></En>
<Es><img src="/images/ws-7-es.png" class="absolute mix-blend-multiply" style="left: 48.8%; top: 21.8%; width: 47.6%" /></Es>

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

- REST - Representational State Transfer
- Diagram

</En>
<Es>

- REST - Representational State Transfer
- Transferencia de representación de estado

</Es>

<En><img src="/images/rest-2-en.png" class="absolute mix-blend-multiply" style="left: 18.9%; top: 32.9%; width: 53.0%" /></En>
<Es><img src="/images/rest-2-es.png" class="absolute mix-blend-multiply" style="left: 22.4%; top: 46.3%; width: 53.0%" /></Es>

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

<En>

<div style="width: 47%">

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

</div>

</En>
<Es>

<div style="width: 46%">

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

</div>

</Es>

<En><img src="/images/rest-4-en.png" class="absolute mix-blend-multiply" style="left: 50.5%; top: 23.5%; width: 44.6%" /></En>
<Es><img src="/images/rest-4-es.png" class="absolute mix-blend-multiply" style="left: 48.8%; top: 21.8%; width: 44.5%" /></Es>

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

<En><img src="/images/rest-as-a-composed-style-en.png" class="absolute mix-blend-multiply" style="left: 21.9%; top: 33.0%; width: 56.8%" /></En>
<Es><img src="/images/rest-as-a-composed-style-es.png" class="absolute mix-blend-multiply" style="left: 21.9%; top: 33.0%; width: 56.8%" /></Es>

---

# <T en="Service based architecture" es="Arquitectura basada en servicios" />

<En>

- Pragmatic architectural style based on SOA

</En>
<Es>

- Estilo arquitectónico pragmático basado en SOA
  - Una de las implementaciones más habituales

</Es>

<En><img src="/images/service-based-architecture-en.png" class="absolute mix-blend-multiply" style="left: 25.9%; top: 33.4%; width: 62.6%" /></En>
<Es><img src="/images/service-based-architecture-es.png" class="absolute mix-blend-multiply" style="left: 20.5%; top: 46.8%; width: 62.7%" /></Es>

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
  - Base de datos

</Es>

<En><img src="/images/service-based-architecture-2-en.jpg" class="absolute mix-blend-multiply" style="left: 55.7%; top: 50.6%; width: 41.2%" /></En>
<Es><img src="/images/service-based-architecture-2-es.jpg" class="absolute mix-blend-multiply" style="left: 48.8%; top: 47.5%; width: 44.4%" /></Es>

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

<En><img src="/images/service-based-architecture-3-en.jpg" class="absolute mix-blend-multiply" style="left: 55.2%; top: 55.8%; width: 41.1%" /></En>
<Es><img src="/images/service-based-architecture-3-es.jpg" class="absolute mix-blend-multiply" style="left: 54.0%; top: 55.8%; width: 44.4%" /></Es>

---

# <T en="Service based architecture" es="Arquitectura basada en servicios" />

<En>

<div style="width: 44%">

- Advantages
  - Modularity of development
    - Services can be independently developed
  - Technology diversity
    - Each service can be developed using a different programming language & technology
  - Time to market
    - Several frameworks
  - Availability
  - Reliability

</div>

</En>
<Es>

<div style="width: 44%">

- Ventajas
  - Modularidad de desarrollo
    - Servicios independientes
  - Diversidad tecnológica
    - Cada servicio puede implementarse con tecnologías y lenguajes diferentes
  - *Time to* *market*
    - Varios *frameworks* disponibles
  - Disponibilidad
  - Fiabilidad

</div>

</Es>

<En><img src="/images/service-based-architecture-4-en.jpg" class="absolute mix-blend-multiply" style="left: 46.1%; top: 17.2%; width: 50.8%" /></En>
<Es><img src="/images/service-based-architecture-4-es.jpg" class="absolute mix-blend-multiply" style="left: 46.1%; top: 17.2%; width: 45.6%" /></Es>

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

<En><img src="/images/microservices-en.png" class="absolute mix-blend-multiply" style="left: 55.8%; top: 45.8%; width: 34.2%" /></En>
<Es><img src="/images/microservices-es.jpg" class="absolute mix-blend-multiply" style="left: 69.4%; top: 26.7%; width: 27.3%" /></Es>
<En><img src="/images/microservices-2-en.png" class="absolute mix-blend-multiply" style="left: 48.2%; top: 89.8%; width: 49.3%" /></En>
<Es><img src="/images/microservices-2-es.png" class="absolute mix-blend-multiply" style="left: 39.1%; top: 95.1%; width: 49.3%" /></Es>

---

# <T en="Microservices" es="Microservicios" />

<En>

- Diagram

</En>
<Es>

- Diagrama

</Es>

<En><img src="/images/microservices-3-en.png" class="absolute mix-blend-multiply" style="left: 28.6%; top: 15.0%; width: 60.7%" /></En>
<Es><img src="/images/microservices-3-es.png" class="absolute mix-blend-multiply" style="left: 20.9%; top: 27.5%; width: 60.7%" /></Es>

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
  - Servicio puede contener varios módulos
  - Capa API (opcional) es un proxy o servicio de nombrado

</Es>

<En><img src="/images/microservices-4-en.png" class="absolute mix-blend-multiply" style="left: 62.3%; top: 48.0%; width: 34.1%" /></En>
<Es><img src="/images/microservices-4-es.png" class="absolute mix-blend-multiply" style="left: 58.8%; top: 48.9%; width: 38.1%" /></Es>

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

<En><img src="/images/microservices-5-en.png" class="absolute mix-blend-multiply" style="left: 62.3%; top: 13.0%; width: 34.1%" /></En>
<Es><img src="/images/microservices-5-es.png" class="absolute mix-blend-multiply" style="left: 60.6%; top: 48.0%; width: 38.1%" /></Es>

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

<En><img src="/images/technology-heterogeneity-en.png" class="absolute mix-blend-multiply" style="left: 43.5%; top: 42.1%; width: 49.9%" /></En>
<Es><img src="/images/technology-heterogeneity-es.png" class="absolute mix-blend-multiply" style="left: 44.6%; top: 45.0%; width: 50.6%" /></Es>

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

<En><img src="/images/decentralized-data-management-en.png" class="absolute mix-blend-multiply" style="left: 17.5%; top: 30.8%; width: 25.6%" /></En>
<Es><img src="/images/decentralized-data-management-es.png" class="absolute mix-blend-multiply" style="left: 20.2%; top: 31.7%; width: 29.9%" /></Es>
<En><img src="/images/decentralized-data-management-2-en.png" class="absolute mix-blend-multiply" style="left: 47.6%; top: 30.8%; width: 35.8%" /></En>
<Es><img src="/images/decentralized-data-management-2-es.png" class="absolute mix-blend-multiply" style="left: 50.5%; top: 31.8%; width: 37.4%" /></Es>
<En><img src="/images/decentralized-data-management-3-en.png" class="absolute mix-blend-multiply" style="left: 18.5%; top: 37.9%; width: 23.2%" /></En>
<Es><img src="/images/decentralized-data-management-3-es.png" class="absolute mix-blend-multiply" style="left: 21.4%; top: 39.1%; width: 23.2%" /></Es>
<En><img src="/images/decentralized-data-management-4-en.png" class="absolute mix-blend-multiply" style="left: 47.7%; top: 37.9%; width: 38.0%" /></En>
<Es><img src="/images/decentralized-data-management-4-es.png" class="absolute mix-blend-multiply" style="left: 47.8%; top: 39.2%; width: 38.0%" /></Es>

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

<En><img src="/images/challenges-of-microservices-en.png" class="absolute mix-blend-multiply" style="left: 5.3%; top: 20.8%; width: 86.2%" /></En>
<Es><img src="/images/challenges-of-microservices-es.png" class="absolute mix-blend-multiply" style="left: 5.3%; top: 20.6%; width: 90.0%" /></Es>
<En><img src="/images/challenges-of-microservices-2-en.png" class="absolute mix-blend-multiply" style="left: 29.2%; top: 88.8%; width: 56.0%" /></En>
<Es><img src="/images/challenges-of-microservices-2-es.png" class="absolute mix-blend-multiply" style="left: 24.3%; top: 88.4%; width: 57.3%" /></Es>

---

# <T en="Microservices structural decay" es="Deterioro estructural microservicios" />

<En>

- Code dependencies between services
  - Too much shared libraries
- Too much inter-service communication
- Too many orchestration requests
- Database coupling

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
    - Puede traducer peticiones REST/GraphQL a llamadas gRPC
  - Securidad
    - Gestionar autorización para liberar a microservicios internos
  - Agregación de peticiones
    - Una llamada al API externo se traduce a varias llamadas a microservicios
  - Limitación de velocidad
    - Proteger microservicios internos de picos de tráfico o ataques DDoS

</Es>

<img src="/images/api-gateway.png" class="absolute mix-blend-multiply" style="left: 73.6%; top: 21.6%; width: 22.7%" />
<img src="/images/api-gateway-2.png" class="absolute mix-blend-multiply" style="left: 74.0%; top: 46.6%; width: 22.3%" />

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

# <T en="Serverless" es="Arquitectura *Serverless*" />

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

<En><img src="/images/serverless-en.jpg" class="absolute mix-blend-multiply" style="left: 70.0%; top: 11.9%; width: 27.3%" /></En>
<Es><img src="/images/serverless-es.jpg" class="absolute mix-blend-multiply" style="left: 58.7%; top: 16.4%; width: 28.1%" /></Es>
<En><img src="/images/serverless-2-en.png" class="absolute mix-blend-multiply" style="left: 23.2%; top: 83.5%; width: 49.2%" /></En>
<Es><img src="/images/serverless-2-es.png" class="absolute mix-blend-multiply" style="left: 21.9%; top: 87.3%; width: 49.1%" /></Es>

---

# Serverless

<En>

- Elements
  - Client that runs functions as a services
  - Cloud server which provides backend as a service
- Constraints
  - No management of server hosts
  - Ephimeral lifecycle: stateless and short-lived functions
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
  - Escalabilidad automática y suministro basado en carga
  - Costes basados en uso preciso
  - Abstracción operacional
    - Desarrolladores se enfocan en lógica de negocio
    - Tareas de gestión del servidor son realizadas por el proveedor
      - Actualizaciones de sistema operativo, tamaño del clúster, aprovisionamiento de hardware, etc.

</Es>

<En><img src="/images/serverless-3-en.jpg" class="absolute mix-blend-multiply" style="left: 57.5%; top: 15.0%; width: 39.0%" /></En>
<Es><img src="/images/serverless-3-es.jpg" class="absolute mix-blend-multiply" style="left: 58.6%; top: 15.0%; width: 39.9%" /></Es>

---

# <T en="Serverless" es="Arquitectura *Serverless*" />

<En>

<div style="width: 51%">

- Advantages
  - Automatic scalability
  - Implicit high availability
  - Performance not defined in terms of host size/cost
  - Costs based on precise usage
    - Only pay for the compute you need
    - Ideal for unpredictable/spiky workloads
  - Time to market

</div>

</En>
<Es>

<div style="width: 47%">

- Ventajas
  - Escalabilidad automática
  - Alta disponibilidad implícita
  - Rendimiento no se mide en términos de tamaño o coste de servidor
  - Costes basados en uso
    - Sólo se paga por los recursos requeridos
  - *Time to* *market* reducido

</div>

</Es>

<En><img src="/images/serverless-4-en.jpg" class="absolute mix-blend-multiply" style="left: 51.8%; top: 15.0%; width: 44.8%" /></En>
<Es><img src="/images/serverless-4-es.jpg" class="absolute mix-blend-multiply" style="left: 48.3%; top: 15.0%; width: 51.7%" /></Es>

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
- Estilo compuesto de
  - Master-slave
  - Secuencial (*batch*)

</Es>

<En><img src="/images/mapreduce-en.png" class="absolute mix-blend-multiply" style="left: 52.6%; top: 25.7%; width: 43.2%" /></En>
<Es><img src="/images/mapreduce-es.png" class="absolute mix-blend-multiply" style="left: 53.9%; top: 33.8%; width: 43.1%" /></Es>

---

# MapReduce

<En>

- Elements
  - *Master* node: Controls execution
    - Node table
    - It manages replicated file system
  - S*lave nodes*
    - Execute mappers, reducers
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

<En><img src="/images/mapreduce-2-en.png" class="absolute mix-blend-multiply" style="left: 53.2%; top: 19.5%; width: 43.1%" /></En>
<Es><img src="/images/mapreduce-2-es.png" class="absolute mix-blend-multiply" style="left: 55.1%; top: 32.0%; width: 43.2%" /></Es>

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

<En><img src="/images/mapreduce-scheme-en.png" class="absolute mix-blend-multiply" style="left: 13.9%; top: 64.2%; width: 70.1%" /></En>
<Es><img src="/images/mapreduce-scheme-es.png" class="absolute mix-blend-multiply" style="left: 26.0%; top: 55.6%; width: 71.0%" /></Es>

---

# <T en="Step 1: mapper" es="Paso 1 - Mapper" />

<En>

<div style="width: 70%">

- mapper: (Key1, Value1)  [(Key2,Value2)]

</div>

</En>
<Es>

- Para cada (clave1,valor1) devuelve una lista de (clave2,valor2)
- Tipo: (clave1, valor1)  [(clave2,valor2)]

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

- reducer: (Key2, [Value2])  (Key2,Value2)

</div>

</En>
<Es>

- Para cada clave2, toma la lista de valores asociada y los combina en uno solo
- Tipo: (clave2, [valor2])  (clave2,valor2)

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

<Es>

<div style="width: 46%">

- Ventajas
  - Computaciones distribuidas
    - Troceado de datos de entrada
      - Replicated repository
    - Tolerancia a fallos de nodos
      - Hardware/software heterogéneo
  - Procesamiento grandes cantidades de datos
    - Write-once. Read-many

</div>

</Es>

<En><img src="/images/mapreduce-3-en.png" class="absolute mix-blend-multiply" style="left: 6.5%; top: 20.1%; width: 85.8%" /></En>
<Es><img src="/images/mapreduce-3-es.png" class="absolute mix-blend-multiply" style="left: 48.8%; top: 20.6%; width: 38.4%" /></Es>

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

<img src="/images/lambda-architecture-3.png" class="absolute mix-blend-multiply" style="left: 80.7%; top: 10.2%; width: 4.5%" />
<En><img src="/images/lambda-architecture-4-en.png" class="absolute mix-blend-multiply" style="left: 15.2%; top: 34.1%; width: 72.7%" /></En>
<Es><img src="/images/lambda-architecture-4-es.png" class="absolute mix-blend-multiply" style="left: 14.5%; top: 34.5%; width: 72.9%" /></Es>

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

<div style="width: 49%">

- Restricciones
  - Todos los datos se almacenan en la batch layer
  - La *batch* *layer* precomputa las vistas
  - Los resultados de la speed layer podrían no ser exactos
  - La Serving layer combina vistas pre-computadas
  - Las vistas pueden ser simples bases de datos para consultas

</div>

</Es>

<En><img src="/images/lambda-architecture-5-en.png" class="absolute mix-blend-multiply" style="left: 44.2%; top: 15.0%; width: 53.0%" /></En>
<Es><img src="/images/lambda-architecture.png" class="absolute mix-blend-multiply" style="left: 80.7%; top: 10.1%; width: 4.5%" /></Es>
<Es><img src="/images/lambda-architecture-6-es.png" class="absolute mix-blend-multiply" style="left: 50.3%; top: 27.3%; width: 47.1%" /></Es>

---

# <T en="Lambda architecture" es="Arquitectura Lambda" />

<En><img src="/images/lambda-architecture-7-en.jpg" class="absolute mix-blend-multiply" style="left: 11.5%; top: 15.0%; width: 86.6%" /></En>
<Es><img src="/images/lambda-architecture-7-es.png" class="absolute mix-blend-multiply" style="left: 14.0%; top: 15.0%; width: 85.4%" /></Es>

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

- Diagram

</En>
<Es>

- Diagrama

</Es>

<En><img src="/images/kappa-architecture-3-en.png" class="absolute mix-blend-multiply" style="left: 21.9%; top: 15.0%; width: 69.3%" /></En>
<Es><img src="/images/kappa-architecture.png" class="absolute mix-blend-multiply" style="left: 80.6%; top: 12.7%; width: 4.4%" /></Es>
<Es><img src="/images/kappa-architecture-4-es.png" class="absolute mix-blend-multiply" style="left: 15.5%; top: 35.8%; width: 69.5%" /></Es>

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

<img src="/images/kappa-architecture.png" class="absolute mix-blend-multiply" style="left: 80.6%; top: 12.7%; width: 4.4%" />
<En><img src="/images/kappa-architecture-5-en.jpg" class="absolute mix-blend-multiply" style="left: 49.3%; top: 55.5%; width: 47.2%" /></En>
<Es><img src="/images/kappa-architecture-5-es.jpg" class="absolute mix-blend-multiply" style="left: 34.6%; top: 63.5%; width: 51.9%" /></Es>

---

# <T en="Kappa architecture" es="Arquitectura Kappa" />

<En><img src="/images/kappa-architecture-6-en.jpg" class="absolute mix-blend-multiply" style="left: 6.5%; top: 15.0%; width: 85.3%" /></En>
<Es><img src="/images/kappa-architecture-6-es.jpg" class="absolute mix-blend-multiply" style="left: 18.6%; top: 15.0%; width: 81.5%" /></Es>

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
