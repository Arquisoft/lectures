---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 12 · Allocation / Disposición
info: Software Architecture – Allocation, deployment and software in production (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 12
year: 2025-26
authors:
  - Jose E. Labra Gayo
---

# <T en="Allocation, deployment and software in production" es="Disposición (Allocation), despliegue y software en producción" />

---

# <T en="Allocation" es="Disposición" />

<En>

- Relationship between Software and its environment
- Where does each component run?
  - Infrastructure?
  - Deployment?

</En>
<Es>

- Relación del software con el entorno
- ¿Dónde se ejecuta cada componente?
  - ¿Infraestructura?
  - ¿Despliegue?

</Es>

<En><img src="/images/allocation-en.jpg" class="absolute mix-blend-multiply" style="left: 57.8%; top: 51.0%; width: 30.1%" /></En>
<Es><img src="/images/allocation-es.jpg" class="absolute mix-blend-multiply" style="left: 52.2%; top: 49.5%; width: 33.0%" /></Es>

---

# <T en="Allocation" es="Disposición" />

<En>

<div style="width: 68%">

- Packaging, distribution and deployment
  - Software computation options
  - Execution environments
  - Continuous delivery and deployment pipeline
- Software in production
  - Software in production patterns
  - Software in production testing
  - Logging & Monitoring
  - Incidents & post-mortem
  - Chaos engineering

</div>

</En>
<Es>

- Empaquetamiento, distribución, despliegue
  - Opciones de ejecución
  - Entornos de ejecución
  - Tubería de despliegue, despliegue continuo
- Software en producción
  - Patrones para software en producción
  - Pruebas de software en producción
  - Logging & Monitorización
  - Incidentes y post-mortem
  - Ingeniería del caos

</Es>

---
layout: section
---

# <T en="Packaging, distribution and deployment" es="Empaquetamiento, distribución y despliegue" />

---

# <T en="Packaging" es="Empaquetamiento" />

<En>

- Create an executable from source code
- A typical package consists of:
  - Compiled code
      - Even for interpreted languages: Transpiled, obfuscated & minimized
  - Configuration files
    - Environment variables
    - Credentials, etc.
  - Libraries & dependencies
  - User manuals & docs
  - Installation scripts

</En>
<Es>

- Crear ejecutable a partir del código fuente
- Consiste en:
  - Código compilado
      - Incluso para lenguajes interpretados (Javascript): *Transpiled*, ofuscado & minimizado
  - Ficheros de configuración
    - Variables de entorno
    - Credenciales, etc.
  - Librerías & dependencias
  - Manuales de usuario y documentación
  - Scripts de instalación

</Es>

<En><img src="/images/packaging-en.jpg" class="absolute mix-blend-multiply" style="left: 62.9%; top: 51.7%; width: 20.0%" /></En>
<Es><img src="/images/packaging-es.jpg" class="absolute mix-blend-multiply" style="left: 66.2%; top: 55.6%; width: 20.0%" /></Es>

---

# <T en="The problem of shipping software" es="El problema de enviar software" />

<En>

- Most software is not standalone
- Lots of dependencies
  - Libraries, shared libraries, operating system libraries, ...
- Developer's environment ≠ Production environment

</En>
<Es>

- La mayoría del software no es autónomo
- Muchas dependencias
  - Librerías, librerías compartidas, sist. operativo...
- Entorno desarrollo ≠ Entorno de producción

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[760px]">
<DragDiagram :width="760" :height="175" :box-width="110" :nodes="[
  { id: 'dapp', en: 'Application', es: 'Aplicación', x: 180, y: 55, w: 120, kind: 'code' },
  { id: 'dlib', en: 'Libraries', es: 'Librerías', x: 75, y: 140, w: 100 },
  { id: 'dos', en: 'Developer OS', es: 'SO de desarrollo', x: 185, y: 140, w: 110 },
  { id: 'ddb', en: 'Test DB', es: 'BD de pruebas', x: 300, y: 140, w: 110, kind: 'data' },
  { id: 'papp', en: 'Application', es: 'Aplicación', x: 580, y: 55, w: 120, kind: 'code' },
  { id: 'plib', en: 'Libraries', es: 'Librerías', x: 475, y: 140, w: 100 },
  { id: 'pos', en: 'Production OS', es: 'SO de producción', x: 585, y: 140, w: 110 },
  { id: 'pdb', en: 'Production DB', es: 'BD de producción', x: 700, y: 140, w: 110, kind: 'data' },
]" :links="[
  { from: 'dapp', to: 'dlib' },
  { from: 'dapp', to: 'dos' },
  { from: 'dapp', to: 'ddb' },
  { from: 'papp', to: 'plib' },
  { from: 'papp', to: 'pos' },
  { from: 'papp', to: 'pdb' },
  { from: 'dapp', to: 'papp', en: 'ship', es: 'enviar' },
]" :groups="[
  { id: 'dg', en: 'Developer environment', es: 'Entorno de desarrollo', nodes: ['dapp', 'dlib', 'dos', 'ddb'] },
  { id: 'pg', en: 'Production environment', es: 'Entorno de producción', nodes: ['papp', 'plib', 'pos', 'pdb'] },
]" />
</div>

---

# <T en="Distribution channels" es="Canales de distribución" />

<En>

<div style="width: 56%">

- Physical distribution
  - CDs, DVDs, ...
- Web based
  - Downloads, FTP, ...
- Application markets
  - Linux packages
  - App stores:
    - AppStore,
    - Google Play,
    - Windows Store

</div>

</En>
<Es>

<div style="width: 58%">

- Distribución tradicional
  - CDs, DVDs, ...
- Basada en Web
  - Descargas, FTP, ...
- Mercados de aplicación
  - Paquetes Linux
  - Almacenes de aplicaciones
    - AppStore,
    - Google Play,
    - Windows Store

</div>

</Es>

<img src="/images/distribution-channels.png" class="absolute mix-blend-multiply" style="left: 66.4%; top: 25.4%; width: 11.0%" />
<img src="/images/distribution-channels-2.jpg" class="absolute mix-blend-multiply" style="left: 55.8%; top: 42.5%; width: 22.6%" />

---
layout: section
---

# <T en="Computing options and execution environments" es="Opciones de cómputo y entornos de ejecución" />

---

# <T en="Deployment view" es="Punto de vista de despliegue" />

<En>

- UML has deployment diagrams
- Artifacts associated with computational nodes
- 2 types of nodes:
  - Device node
  - Execution environment node

</En>
<Es>

- UML proporciona diagramas de despliegue
- Artefactos asociados con nodos computacionales
- 2 tipos de nodos:
  - Nodo dispositivo (Device)
  - Nodo de entorno de ejecución

</Es>

<div class="absolute right-12 bottom-6 w-[500px]">
<DragDiagram :width="500" :height="185" :box-width="160" :nodes="[
  { id: 'a1', en: '«artifact» Angular 1', es: '«artefacto» Angular 1', x: 110, y: 60, w: 160, kind: 'code' },
  { id: 'a2', en: '«artifact» Artifact 2', es: '«artefacto» Artefacto 2', x: 110, y: 150, w: 160, kind: 'code' },
  { id: 'a3', en: '«artifact» Artifact 3', es: '«artefacto» Artefacto 3', x: 370, y: 150, w: 160, kind: 'code' },
]" :links="[
  { from: 'a2', to: 'a3', en: 'TCP/IP', es: 'TCP/IP', dashed: true },
]" :groups="[
  { id: 'n1', en: '«device» Node one', es: '«dispositivo» Nodo uno', nodes: ['a1', 'a2'] },
  { id: 'n2', en: '«execution environment» Node two', es: '«entorno de ejecución» Nodo dos', nodes: ['a3'] },
]" />
</div>

---
level: 2
---

# <T en="Software computing options" es="Opciones de ejecución de software" />

<En>

- On-premises
- Cloud computing
- Edge computing
- Fog computing

</En>
<Es>

- Centro de datos (*On-premises*)
- Cloud computing
- Edge computing
- Fog computing

</Es>

---

# <T en="On premises computing" es="Computación on premises" />

<En>

- Software run *in the building*
  - Client's computers/data center

</En>
<Es>

- Software se ejecuta en el edificio
  - Instalaciones del cliente/centro de datos

</Es>

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - More control of the hardware environment
    - Upgrades, customization
  - Security
    - When it is well configured

</En>
<Es>

- Ventajas
  - Más control del entorno hardware
    - Actualizaciones, personalización
  - Seguridad
    - Cuando está bien configurado

</Es>

</div>
<div>

<En>

- Challenges
  - It requires hardware investment
    - Which hardware is necessary? Return of investment?
  - Maintenance costs
    - Also costs of licenses, space, ...
  - System administration skills are necessary
  - Reliability usually requires on-call people

</En>
<Es>

- Retos
  - Requiere inversión en hardware
    - ¿Qué hardware es necesario? ¿Retorno de la inversión?
  - Costes de mantenimiento
    - También costes de licencias, espacio, ...
  - Son necesarios conocimientos de administración de sistemas
  - La fiabilidad suele requerir personal de guardia

</Es>

</div>
</div>


---

# <T en="Cloud computing" es="Computación en la nube" />

<En>

- Computer resources on demand
  - Software as a service (SaaS)

</En>
<Es>

- Recursos computacionales bajo demanda
  - Software as a service (SaaS)

</Es>

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - No initial investment
  - Less expensive
  - Affordable access to expensive hardware
  - No need for system administration skills

</En>
<Es>

- Ventajas
  - Sin inversión inicial
  - Menos caro
  - Acceso asequible a hardware caro
  - No son necesarios conocimientos de administración de sistemas

</Es>

</div>
<div>

<En>

- Challenges
  - Security
  - Dependency on cloud providers
  - Variable costs (possible surprises)
  - It requires configuration skills

</En>
<Es>

- Retos
  - Seguridad
  - Dependencia de los proveedores de la nube
  - Costes variables (posibles sorpresas)
  - Requiere conocimientos de configuración

</Es>

</div>
</div>


---

# <T en="Pets vs cattle metaphor" es="Metáfora mascota (pet) vs ganado (cattle)" />

<En>

- Old way: servers are pets
  - Each server has a name, for example "Bob", the mail server
  - When Bob fails, everybody works to repair him
- New way: servers are cattle
  - Servers have numbers, for example www001 to www100
  - When a server fails, you replace it

</En>
<Es>

- Forma antigua: los servidores son mascotas
  - Cada servidor tiene un nombre, por ejemplo "Bob", el servidor de correo
  - Cuando Bob falla, todos trabajan para repararlo
- Forma nueva: los servidores son ganado
  - Los servidores tienen números, por ejemplo www001 a www100
  - Cuando un servidor falla, se sustituye

</Es>

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- *Pet* servers
  - Unique and indispensable
  - GUI driven, hand crafted
  - Reserved, scale-up

</En>
<Es>

- Servidores mascota (*pet*)
  - Únicos e indispensables
  - Gestionados con interfaz gráfica, artesanales
  - Reservados, escalado vertical

</Es>

</div>
<div>

<En>

- *Cattle* servers
  - Disposable, one of the herd
  - API driven, automated
  - On demand, scale-out

</En>
<Es>

- Servidores ganado (*cattle*)
  - Desechables, uno del rebaño
  - Gestionados con API, automatizados
  - Bajo demanda, escalado horizontal

</Es>

</div>
</div>

<div class="absolute right-14 top-10 text-xs opacity-70">

[cloudscaling.com/blog/cloud-computing/the-history-of-pets-vs-cattle/](http://cloudscaling.com/blog/cloud-computing/the-history-of-pets-vs-cattle/)

</div>

---

# Edge computing

<En>

- Computing done at customer devices
  - Connected devices process data closer to where it is created
  - Example: IOTs, Connected cars, ...

</En>
<Es>

- Computación realizada en los dispositivos del usuario
  - Los dispositivos conectados procesan datos más cerca de donde se crean los datos
  - Ejemplo: IOT, Coches conectados, ...

</Es>

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Faster response (real time)
  - Micro data storage
  - On-premises visualization
  - Independence (no network)

</En>
<Es>

- Ventajas
  - Respuesta más rápida (tiempo real)
  - Microalmacenamiento de datos
  - Visualización local
  - Independencia (sin red)

</Es>

</div>
<div>

<En>

- Challenges
  - Less computing power
  - No access to the necessary data
  - Development of embedded systems

</En>
<Es>

- Retos
  - Menos potencia de cálculo
  - Sin acceso a los datos necesarios
  - Desarrollo de sistemas empotrados

</Es>

</div>
</div>


---

# Fog computing

<En>

- Computing at intermediate nodes
  - Local Area Network

</En>
<Es>

- Computación en nodos intermedios
  - Red área local

</Es>

<div class="absolute left-14 bottom-6 w-[480px]">
<DragDiagram :width="480" :height="280" :box-width="120" :nodes="[
  { id: 'ba', en: 'Business analytics and intelligence', es: 'Analítica e inteligencia de negocio', x: 240, y: 55, w: 230, kind: 'server' },
  { id: 'f1', en: 'Fog node', es: 'Nodo fog', x: 130, y: 155, w: 120, kind: 'server' },
  { id: 'f2', en: 'Fog node', es: 'Nodo fog', x: 350, y: 155, w: 120, kind: 'server' },
  { id: 'a0', en: 'Application', es: 'Aplicación', x: 60, y: 255, w: 100, kind: 'device' },
  { id: 'a1', en: 'Application', es: 'Aplicación', x: 180, y: 255, w: 100, kind: 'device' },
  { id: 'a2', en: 'Application', es: 'Aplicación', x: 300, y: 255, w: 100, kind: 'device' },
  { id: 'a3', en: 'Application', es: 'Aplicación', x: 420, y: 255, w: 100, kind: 'device' },
]" :links="[
  { from: 'f1', to: 'ba' },
  { from: 'f2', to: 'ba' },
  { from: 'a0', to: 'f1' },
  { from: 'a1', to: 'f1' },
  { from: 'a2', to: 'f2' },
  { from: 'a3', to: 'f2' },
]" :groups="[
  { id: 'cl', en: 'Cloud layer: slower', es: 'Capa cloud: más lenta', nodes: ['ba'] },
  { id: 'fl', en: 'Fog layer', es: 'Capa fog', nodes: ['f1', 'f2'] },
  { id: 'el', en: 'Edge layer: faster', es: 'Capa edge: más rápida', nodes: ['a0', 'a1', 'a2', 'a3'] },
]" />
</div>
<div class="absolute right-14 top-36 w-[340px]">

<En>

- Advantages
  - Local network
  - Control of the response
- Challenges
  - Complexity
  - Security

</En>
<Es>

- Ventajas
  - Red local
  - Control de la respuesta
- Retos
  - Complejidad
  - Seguridad

</Es>

</div>

---
level: 2
---

# <T en="Execution environments" es="Entornos de ejecución" />

<En>

- Where will the software run?
- Which dependencies does it have?
  - Operating systems
  - Shared libraries
- Several options
  - Physical Hosts
  - Virtual machines
  - Containers

</En>
<Es>

- ¿Dónde se ejecutará el software?
- ¿Qué dependencias tiene?
  - Sistema operativo
  - Librerías compartidas
- Varias opciones
  - Máquinas físicas
  - Máquinas virtuales
  - Contenedores

</Es>

<img src="/images/execution-environments.jpg" class="absolute mix-blend-multiply" style="left: 55.6%; top: 20.6%; width: 42.8%" />

---

# <T en="Physical hosts" es="Máquinas físicas" />

<En>

- Lots of possibilities
  - Commodity computer
  - Super-computers
  - Server farms
  - End-user devices

</En>
<Es>

- Múltiples posibilidades
  - Ordenador convencional
  - Super-computadores
  - Granjas de servidores
  - Dispositivos usuario final

</Es>

<En><img src="/images/physical-hosts-en.jpg" class="absolute mix-blend-multiply" style="left: 51.3%; top: 15.0%; width: 37.0%" /></En>
<Es><img src="/images/physical-hosts-es.jpg" class="absolute mix-blend-multiply" style="left: 51.2%; top: 15.0%; width: 40.6%" /></Es>
<div class="absolute left-14 bottom-10 w-[440px]">

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Control
  - Performance

</En>
<Es>

- Ventajas
  - Control
  - Rendimiento

</Es>

</div>
<div>

<En>

- Challenges
  - Reliability
  - Portability

</En>
<Es>

- Retos
  - Fiabilidad
  - Portabilidad

</Es>

</div>
</div>

</div>

---

# <T en="System Virtual machines" es="Máquinas virtuales de sistema" />

<En>

- Isolated emulation of a real machine
  - Virtual hardware emulator
  - Run multiple operating systems in a single machine
- Examples: VMWare, Virtualbox, ...

</En>
<Es>

- Emulación aislada de máquina real
  - Emulador hardware virtual
  - Permiten ejecutar múltiples sistemas operativos en una máquina
- Ejemplos: VMWare, Virtualbox, ...

</Es>

<img src="/images/system-virtual-machines.png" class="absolute mix-blend-multiply" style="left: 71.5%; top: 75.2%; width: 15.0%" />

---

# <T en="Virtual machines" es="Máquinas virtuales" />

<En>

<div style="width: 71%">

- Running apps on VMs
  - Requires guest operating system + libraries

</div>

</En>
<Es>

<div style="width: 54%">

- Ejecución de aplicaciones en máquinas virtuales
  - Requieren sistema operativo + librerías

</div>

</Es>

<div class="absolute right-12 top-8 w-[300px]">
<DragDiagram :width="300" :height="275" :box-width="85" :legend="false" :nodes="[
  { id: 'aA', en: 'App A', es: 'App A', x: 55, y: 50, w: 85, kind: 'code' },
  { id: 'lA', en: 'Bins/libs', es: 'Bins/libs', x: 55, y: 100, w: 85 },
  { id: 'oA', en: 'Guest OS', es: 'SO invitado', x: 55, y: 150, w: 85 },
  { id: 'aB', en: 'App B', es: 'App B', x: 150, y: 50, w: 85, kind: 'code' },
  { id: 'lB', en: 'Bins/libs', es: 'Bins/libs', x: 150, y: 100, w: 85 },
  { id: 'oB', en: 'Guest OS', es: 'SO invitado', x: 150, y: 150, w: 85 },
  { id: 'aC', en: 'App C', es: 'App C', x: 245, y: 50, w: 85, kind: 'code' },
  { id: 'lC', en: 'Bins/libs', es: 'Bins/libs', x: 245, y: 100, w: 85 },
  { id: 'oC', en: 'Guest OS', es: 'SO invitado', x: 245, y: 150, w: 85 },
  { id: 'hv', en: 'Virtual hardware (hypervisor)', es: 'Hardware virtual (hipervisor)', x: 150, y: 205, w: 275 },
  { id: 'inf', en: 'Infrastructure', es: 'Infraestructura', x: 150, y: 255, w: 275, kind: 'server' },
]" :links="[]" :groups="[
  { id: 'vm', en: 'VM', es: 'VM', nodes: ['aB', 'lB', 'oB'] },
]" />
</div>
<div class="absolute left-14 bottom-8 w-[560px]">

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Portability
  - Isolation
  - Emulation of whole machines

</En>
<Es>

- Ventajas
  - Portabilidad
  - Aislamiento
  - Emulación de máquinas completas

</Es>

</div>
<div>

<En>

- Challenges
  - Resource consumption
  - Startup times
  - Less performance than bare metal
  - They can take a lot of space
    - Each VM requires its own guest OS

</En>
<Es>

- Retos
  - Consumo de recursos
  - Tiempos de arranque
  - Menos rendimiento que el hardware sin virtualizar
  - Pueden ocupar mucho espacio
    - Cada VM requiere su propio SO invitado

</Es>

</div>
</div>

</div>

---
level: 2
---

# <T en="Containers & docker" es="Contenedores y docker" />

<En>

- Operating system level virtualization
  - Multiple isolated servers run on a single server
  - The same OS kernel implements the *guest* servers
    - Requires full process isolation at OS kernel
- Docker (started in 2011) supports containers
  - Several parts
    - Specification for container descriptions (images)
    - Platform that runs containers
    - Container registry (Docker-hub)

</En>
<Es>

- Virtualización a nivel de sistema operativo
  - Múltiples servidores aislados ejecutan en un servidor
  - El mismo kernel de sist. operativo implementa los servidores invitados
    - Requiere aislamiento de procesos completo a nivel de núcleo de sist. operativo
- Docker (comienza en 2011) soporta contenedores
  - Varias partes
    - Especificación descripciones contenedores (imágenes)
    - Plataforma ejecución contenedores
    - Registro contenedores (Docker-hub)

</Es>

<En><img src="/images/containers-docker-en.png" class="absolute mix-blend-multiply" style="left: 70.3%; top: 71.7%; width: 16.1%" /></En>
<Es><img src="/images/containers-docker-es.png" class="absolute mix-blend-multiply" style="left: 80.4%; top: 73.6%; width: 12.5%" /></Es>

---

# <T en="Docker high-level architecture" es="Arquitectura alto nivel docker" />

<En>

- Client-server architecture

</En>
<Es>

- Arquitectura cliente-servidor

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[720px]">
<DragDiagram :width="720" :height="225" :box-width="130" :nodes="[
  { id: 'cl', en: 'Docker client: build, pull, run', es: 'Cliente Docker: build, pull, run', x: 85, y: 125, w: 150, kind: 'device' },
  { id: 'dm', en: 'Docker daemon (dockerd)', es: 'Demonio Docker (dockerd)', x: 345, y: 60, w: 180 },
  { id: 'ct', en: 'Containers', es: 'Contenedores', x: 265, y: 190, w: 125 },
  { id: 'im', en: 'Images', es: 'Imágenes', x: 430, y: 190, w: 110, kind: 'data' },
  { id: 'rg', en: 'Docker registry (Docker Hub)', es: 'Registro Docker (Docker Hub)', x: 630, y: 125, w: 150, kind: 'data' },
]" :links="[
  { from: 'cl', to: 'dm', en: 'commands', es: 'órdenes' },
  { from: 'dm', to: 'ct', en: 'runs', es: 'ejecuta' },
  { from: 'dm', to: 'im', en: 'builds', es: 'construye' },
  { from: 'im', to: 'ct', dashed: true },
  { from: 'rg', to: 'im', en: 'pull', es: 'pull', curve: 18 },
  { from: 'im', to: 'rg', en: 'push', es: 'push', curve: 18 },
]" :groups="[
  { id: 'host', en: 'Docker host (server)', es: 'Host Docker (servidor)', nodes: ['dm', 'ct', 'im'] },
]" />
</div>

---

# <T en="Docker images" es="Imágenes Docker" />

<En>

- Container image = read-only template with instructions to create a running container
  - DSL language
  - Typically described in a *Dockerfile*
- Layered architecture
  - An image is usually *based on* another image + some customization
  - Each instruction creates a layer in the image
  - Lower layers can be reused

</En>
<Es>

- Imagen contenedor = plantilla de solo lectura con instrucciones para crear un contenedor
  - Lenguaje dominio específico
  - Habitualmente en un *Dockerfile*
- Arquitectura en capas
  - Una imagen suele basarse en otra imagen + alguna personalización
  - Cada instrucción crea una capa en la imagen
  - Reutilización capas inferiores

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="225" :box-width="101" :legend="false" :nodes="[
  { id: 'cl', en: 'Docker client: build, pull, run', es: 'Cliente Docker: build, pull, run', x: 66, y: 125, w: 130, kind: 'device' },
  { id: 'dm', en: 'Docker daemon (dockerd)', es: 'Demonio Docker (dockerd)', x: 268, y: 60, w: 140 },
  { id: 'ct', en: 'Containers', es: 'Contenedores', x: 206, y: 190, w: 97 },
  { id: 'im', en: 'Images', es: 'Imágenes', x: 334, y: 190, w: 85, kind: 'data' },
  { id: 'rg', en: 'Docker registry (Docker Hub)', es: 'Registro Docker (Docker Hub)', x: 490, y: 125, w: 130, kind: 'data' },
]" :links="[
  { from: 'cl', to: 'dm', en: 'commands', es: 'órdenes' },
  { from: 'dm', to: 'ct', en: 'runs', es: 'ejecuta' },
  { from: 'dm', to: 'im', en: 'builds', es: 'construye' },
  { from: 'im', to: 'ct', dashed: true },
  { from: 'rg', to: 'im', en: 'pull', es: 'pull', curve: 18 },
  { from: 'im', to: 'rg', en: 'push', es: 'push', curve: 18 },
]" :groups="[
  { id: 'host', en: 'Docker host (server)', es: 'Host Docker (servidor)', nodes: ['dm', 'ct', 'im'] },
]" />
</div>

---

# <T en="Docker containers" es="Contenedores docker" />

<En>

- A runnable instance of an image
- Containers are usually isolated
  - From other containers
  - From the host machine
- It is possible to configure isolation
  - Data volumes, network, ...

</En>
<Es>

- Instancia de una imagen ejecutable
- Los contenedores suelen estar aislados
  - De otros contenedores
  - De la máquina anfitrión
- Es posible configurar el aislamiento
  - Volúmenes de datos, red, ...

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="225" :box-width="101" :legend="false" :nodes="[
  { id: 'cl', en: 'Docker client: build, pull, run', es: 'Cliente Docker: build, pull, run', x: 66, y: 125, w: 130, kind: 'device' },
  { id: 'dm', en: 'Docker daemon (dockerd)', es: 'Demonio Docker (dockerd)', x: 268, y: 60, w: 140 },
  { id: 'ct', en: 'Containers', es: 'Contenedores', x: 206, y: 190, w: 97 },
  { id: 'im', en: 'Images', es: 'Imágenes', x: 334, y: 190, w: 85, kind: 'data' },
  { id: 'rg', en: 'Docker registry (Docker Hub)', es: 'Registro Docker (Docker Hub)', x: 490, y: 125, w: 130, kind: 'data' },
]" :links="[
  { from: 'cl', to: 'dm', en: 'commands', es: 'órdenes' },
  { from: 'dm', to: 'ct', en: 'runs', es: 'ejecuta' },
  { from: 'dm', to: 'im', en: 'builds', es: 'construye' },
  { from: 'im', to: 'ct', dashed: true },
  { from: 'rg', to: 'im', en: 'pull', es: 'pull', curve: 18 },
  { from: 'im', to: 'rg', en: 'push', es: 'push', curve: 18 },
]" :groups="[
  { id: 'host', en: 'Docker host (server)', es: 'Host Docker (servidor)', nodes: ['dm', 'ct', 'im'] },
]" />
</div>

---

# <T en="Docker registry" es="Registro Docker" />

<En>

- A Database of container images
- Docker Hub is a public registry (used by default)
- It is possible to use private registries

</En>
<Es>

- Base de datos de imágenes de contenedores
- Docker Hub es un registro público (utilizado por defecto)
- Es posible utilizar registros privados

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="225" :box-width="101" :legend="false" :nodes="[
  { id: 'cl', en: 'Docker client: build, pull, run', es: 'Cliente Docker: build, pull, run', x: 66, y: 125, w: 130, kind: 'device' },
  { id: 'dm', en: 'Docker daemon (dockerd)', es: 'Demonio Docker (dockerd)', x: 268, y: 60, w: 140 },
  { id: 'ct', en: 'Containers', es: 'Contenedores', x: 206, y: 190, w: 97 },
  { id: 'im', en: 'Images', es: 'Imágenes', x: 334, y: 190, w: 85, kind: 'data' },
  { id: 'rg', en: 'Docker registry (Docker Hub)', es: 'Registro Docker (Docker Hub)', x: 490, y: 125, w: 130, kind: 'data' },
]" :links="[
  { from: 'cl', to: 'dm', en: 'commands', es: 'órdenes' },
  { from: 'dm', to: 'ct', en: 'runs', es: 'ejecuta' },
  { from: 'dm', to: 'im', en: 'builds', es: 'construye' },
  { from: 'im', to: 'ct', dashed: true },
  { from: 'rg', to: 'im', en: 'pull', es: 'pull', curve: 18 },
  { from: 'im', to: 'rg', en: 'push', es: 'push', curve: 18 },
]" :groups="[
  { id: 'host', en: 'Docker host (server)', es: 'Host Docker (servidor)', nodes: ['dm', 'ct', 'im'] },
]" />
</div>

---

# <T en="Docker client" es="Cliente docker" />

<En>

- docker command
  - Communicates with the docker daemon using the API
  - Typical commands: docker pull, docker run, ...

</En>
<Es>

- Comando docker
  - Se comunica con el daemon docker utilizando el API
  - Comandos típicos: docker pull, docker run, ...

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="225" :box-width="101" :legend="false" :nodes="[
  { id: 'cl', en: 'Docker client: build, pull, run', es: 'Cliente Docker: build, pull, run', x: 66, y: 125, w: 130, kind: 'device' },
  { id: 'dm', en: 'Docker daemon (dockerd)', es: 'Demonio Docker (dockerd)', x: 268, y: 60, w: 140 },
  { id: 'ct', en: 'Containers', es: 'Contenedores', x: 206, y: 190, w: 97 },
  { id: 'im', en: 'Images', es: 'Imágenes', x: 334, y: 190, w: 85, kind: 'data' },
  { id: 'rg', en: 'Docker registry (Docker Hub)', es: 'Registro Docker (Docker Hub)', x: 490, y: 125, w: 130, kind: 'data' },
]" :links="[
  { from: 'cl', to: 'dm', en: 'commands', es: 'órdenes' },
  { from: 'dm', to: 'ct', en: 'runs', es: 'ejecuta' },
  { from: 'dm', to: 'im', en: 'builds', es: 'construye' },
  { from: 'im', to: 'ct', dashed: true },
  { from: 'rg', to: 'im', en: 'pull', es: 'pull', curve: 18 },
  { from: 'im', to: 'rg', en: 'push', es: 'push', curve: 18 },
]" :groups="[
  { id: 'host', en: 'Docker host (server)', es: 'Host Docker (servidor)', nodes: ['dm', 'ct', 'im'] },
]" />
</div>

---

# <T en="Docker daemon" es="Daemon docker" />

<En>

- The docker daemon (dockerd) listens to API requests manages images and containers
  - It can also communicate with other daemons

</En>
<Es>

- El daemon docker (dockerd) escucha peticiones del API y gestiona imágenes y contenedores
  - También puede comunicarse con otros demonios

</Es>

<div class="absolute right-12 bottom-6 w-[560px]">
<DragDiagram :width="560" :height="225" :box-width="101" :legend="false" :nodes="[
  { id: 'cl', en: 'Docker client: build, pull, run', es: 'Cliente Docker: build, pull, run', x: 66, y: 125, w: 130, kind: 'device' },
  { id: 'dm', en: 'Docker daemon (dockerd)', es: 'Demonio Docker (dockerd)', x: 268, y: 60, w: 140 },
  { id: 'ct', en: 'Containers', es: 'Contenedores', x: 206, y: 190, w: 97 },
  { id: 'im', en: 'Images', es: 'Imágenes', x: 334, y: 190, w: 85, kind: 'data' },
  { id: 'rg', en: 'Docker registry (Docker Hub)', es: 'Registro Docker (Docker Hub)', x: 490, y: 125, w: 130, kind: 'data' },
]" :links="[
  { from: 'cl', to: 'dm', en: 'commands', es: 'órdenes' },
  { from: 'dm', to: 'ct', en: 'runs', es: 'ejecuta' },
  { from: 'dm', to: 'im', en: 'builds', es: 'construye' },
  { from: 'im', to: 'ct', dashed: true },
  { from: 'rg', to: 'im', en: 'pull', es: 'pull', curve: 18 },
  { from: 'im', to: 'rg', en: 'push', es: 'push', curve: 18 },
]" :groups="[
  { id: 'host', en: 'Docker host (server)', es: 'Host Docker (servidor)', nodes: ['dm', 'ct', 'im'] },
]" />
</div>

---

# <T en="Docker example" es="Ejemplo docker" />

<En>

- Sequence diagram for hello-world example

</En>
<Es>

- Diagrama de secuencia para ejemplo hello-world

</Es>

<En><img src="/images/docker-example-en.jpg" class="absolute mix-blend-multiply" style="left: 2.5%; top: 17.2%; width: 95.3%" /></En>
<En><img src="/images/docker-example-2-en.png" class="absolute mix-blend-multiply" style="left: 17.7%; top: 52.6%; width: 45.6%" /></En>
<Es><img src="/images/docker-example-es.jpg" class="absolute mix-blend-multiply" style="left: 2.5%; top: 28.1%; width: 84.6%" /></Es>

---

# <T en="Virtual machines vs Containers" es="Máquinas virtuales vs Contenedores" />

<div class="absolute left-20 bottom-6 w-[300px]">
<DragDiagram :width="300" :height="275" :box-width="85" :legend="false" :nodes="[
  { id: 'aA', en: 'App A', es: 'App A', x: 55, y: 50, w: 85, kind: 'code' },
  { id: 'lA', en: 'Bins/libs', es: 'Bins/libs', x: 55, y: 100, w: 85 },
  { id: 'oA', en: 'Guest OS', es: 'SO invitado', x: 55, y: 150, w: 85 },
  { id: 'aB', en: 'App B', es: 'App B', x: 150, y: 50, w: 85, kind: 'code' },
  { id: 'lB', en: 'Bins/libs', es: 'Bins/libs', x: 150, y: 100, w: 85 },
  { id: 'oB', en: 'Guest OS', es: 'SO invitado', x: 150, y: 150, w: 85 },
  { id: 'aC', en: 'App C', es: 'App C', x: 245, y: 50, w: 85, kind: 'code' },
  { id: 'lC', en: 'Bins/libs', es: 'Bins/libs', x: 245, y: 100, w: 85 },
  { id: 'oC', en: 'Guest OS', es: 'SO invitado', x: 245, y: 150, w: 85 },
  { id: 'hv', en: 'Virtual hardware (hypervisor)', es: 'Hardware virtual (hipervisor)', x: 150, y: 205, w: 275 },
  { id: 'inf', en: 'Infrastructure', es: 'Infraestructura', x: 150, y: 255, w: 275, kind: 'server' },
]" :links="[]" :groups="[
  { id: 'vm', en: 'VM', es: 'VM', nodes: ['aB', 'lB', 'oB'] },
]" />
</div>
<div class="absolute right-20 bottom-6 w-[300px]">
<DragDiagram :width="300" :height="275" :box-width="85" :legend="false" :nodes="[
  { id: 'aA', en: 'App A', es: 'App A', x: 55, y: 50, w: 85, kind: 'code' },
  { id: 'lA', en: 'Bins/libs', es: 'Bins/libs', x: 55, y: 100, w: 85 },
  { id: 'aB', en: 'App B', es: 'App B', x: 150, y: 50, w: 85, kind: 'code' },
  { id: 'lB', en: 'Bins/libs', es: 'Bins/libs', x: 150, y: 100, w: 85 },
  { id: 'aC', en: 'App C', es: 'App C', x: 245, y: 50, w: 85, kind: 'code' },
  { id: 'lC', en: 'Bins/libs', es: 'Bins/libs', x: 245, y: 100, w: 85 },
  { id: 'dk', en: 'Docker', es: 'Docker', x: 150, y: 155, w: 275, kind: 'tool' },
  { id: 'hos', en: 'Host OS', es: 'SO anfitrión', x: 150, y: 205, w: 275 },
  { id: 'inf', en: 'Infrastructure', es: 'Infraestructura', x: 150, y: 255, w: 275, kind: 'server' },
]" :links="[]" :groups="[
  { id: 'ct', en: 'Container', es: 'Contenedor', nodes: ['aB', 'lB'] },
]" />
</div>

---

# <T en="Containers consequences" es="Consecuencias de los contenedores" />

<div class="grid grid-cols-2 gap-8">
<div>

<En>

- Advantages
  - Consistency and portability
  - Easy to deploy
  - Isolation
  - Performance
    - Less space than VMs
    - Thousands of containers
  - Immutable architecture
    - Declarative configuration
    - Infrastructure as code
  - Automation

</En>
<Es>

- Ventajas
  - Consistencia y portabilidad
  - Fácil de desplegar
  - Aislamiento
  - Rendimiento
    - Menos espacio que las VM
    - Miles de contenedores
  - Arquitectura inmutable
    - Configuración declarativa
    - Infraestructura como código
  - Automatización

</Es>

</div>
<div>

<En>

- Challenges
  - Orchestration
  - Persistence is more complex
  - Graphical applications
  - Dependency on the platform (Linux)

</En>
<Es>

- Retos
  - Orquestación
  - La persistencia es más compleja
  - Aplicaciones gráficas
  - Dependencia de la plataforma (Linux)

</Es>

</div>
</div>


---
level: 2
---

# <T en="Mutable vs Immutable infrastructure" es="Infraestructura mutable vs inmutable" />

<En>

- Mutable: you change the servers after the deployment
- Immutable: each change creates new servers from a new base image

</En>
<Es>

- Mutable: se cambian los servidores después del despliegue
- Inmutable: cada cambio crea servidores nuevos a partir de una imagen base nueva

</Es>

<div class="absolute left-12 right-12 bottom-6">
<DragDiagram :width="900" :height="275" :box-width="110" :nodes="[
  { id: 'mcs', en: 'Config scripts', es: 'Scripts de configuración', x: 75, y: 70, w: 110, kind: 'code' },
  { id: 'mpr', en: 'Package repository', es: 'Repositorio de paquetes', x: 75, y: 150, w: 110, kind: 'data' },
  { id: 'mcm', en: 'Config management', es: 'Gestión de configuración', x: 205, y: 110, w: 110, kind: 'tool' },
  { id: 'mb', en: 'Base image', es: 'Imagen base', x: 350, y: 60, w: 110, kind: 'data' },
  { id: 'ms1', en: 'State 1', es: 'Estado 1', x: 350, y: 115, w: 110 },
  { id: 'ms2', en: 'State 2', es: 'Estado 2', x: 350, y: 170, w: 110 },
  { id: 'ms3', en: 'State 3', es: 'Estado 3', x: 350, y: 225, w: 110 },
  { id: 'ics', en: 'Config scripts', es: 'Scripts de configuración', x: 495, y: 70, w: 110, kind: 'code' },
  { id: 'ipr', en: 'Package repository', es: 'Repositorio de paquetes', x: 495, y: 150, w: 110, kind: 'data' },
  { id: 'icm', en: 'Config management', es: 'Gestión de configuración', x: 625, y: 110, w: 110, kind: 'tool' },
  { id: 'ib1', en: 'Base image 1', es: 'Imagen base 1', x: 740, y: 70, w: 100, kind: 'data' },
  { id: 'is1', en: 'State 1', es: 'Estado 1', x: 850, y: 70, w: 80 },
  { id: 'ib2', en: 'Base image 2', es: 'Imagen base 2', x: 740, y: 145, w: 100, kind: 'data' },
  { id: 'is2', en: 'State 2', es: 'Estado 2', x: 850, y: 145, w: 80 },
  { id: 'ib3', en: 'Base image 3', es: 'Imagen base 3', x: 740, y: 220, w: 100, kind: 'data' },
  { id: 'is3', en: 'State 3', es: 'Estado 3', x: 850, y: 220, w: 80 },
]" :links="[
  { from: 'mcs', to: 'mcm' },
  { from: 'mpr', to: 'mcm' },
  { from: 'mcm', to: 'mb' },
  { from: 'mb', to: 'ms1' },
  { from: 'ms1', to: 'ms2' },
  { from: 'ms2', to: 'ms3' },
  { from: 'ics', to: 'icm' },
  { from: 'ipr', to: 'icm' },
  { from: 'icm', to: 'ib1' },
  { from: 'ib1', to: 'is1' },
  { from: 'icm', to: 'ib2' },
  { from: 'ib2', to: 'is2' },
  { from: 'icm', to: 'ib3' },
  { from: 'ib3', to: 'is3' },
]" :groups="[
  { id: 'mg', en: 'Mutable infrastructure', es: 'Infraestructura mutable', nodes: ['mcs', 'mpr', 'mcm', 'mb', 'ms1', 'ms2', 'ms3'] },
  { id: 'ig', en: 'Immutable infrastructure', es: 'Infraestructura inmutable', nodes: ['ics', 'ipr', 'icm', 'ib1', 'is1', 'ib2', 'is2', 'ib3', 'is3'] },
]" />
</div>

---
level: 2
---

# <T en="Container management" es="Gestor contenedores" />

<En>

- Docker-compose = tool to define and run multi-container apps
  - YAML configuration file (docker-compose.yml)
- With a single command, create and start all the services from a multi-container configuration
- Docker-compose usually works in a single host

</En>
<Es>

- Docker-compose = herramienta para definir y ejecutar múltiples aplicaciones contenedores
  - Fichero configuración YAML (docker-compose.yml)
- Con un commando simple, crea y arranca todos los servicios a partir de una configuración multi-contenedor
- Docker-compose suele trabajar en un host sólo

</Es>

<En><img src="/images/container-management-en.jpg" class="absolute mix-blend-multiply" style="left: 64.4%; top: 60.9%; width: 32.8%" /></En>
<Es><img src="/images/container-management-es.jpg" class="absolute mix-blend-multiply" style="left: 64.3%; top: 71.9%; width: 22.4%" /></Es>

---

# <T en="Container orchestration" es="Orquestación contenedores" />

<En>

- Automatically manage clusters of containers
  - Typical features:
    - Load balancing, Container lifecycles, provisioning...
- Kubernetes
  - Initially developed by Google, donated to CNCF
  - Framework for distributed systems
  - Clusters consists of pods, deployments and services
  - Available in most cloud providers
- Docker swarm
  - Developed by Docker
  - It can be considered a "mode" of running docker

</En>
<Es>

- Gestión automática de clusters de contenedores
  - Características típicas:
    - Balanceo de carga, ciclo vida contenedores, suministro,...
- Kubernetes
  - Desarrollado inicialmente en Google, luego CNCF
  - Marco sistemas distribuidos
  - Los cluster consisten en pods, despliegues y servicios
  - Disponible en la mayoría de proveedores de la nube
- Docker swarm
  - Desarrollado por Docker
  - Puede considerarse un "modo" de ejecutar docker

</Es>

<En><img src="/images/container-orchestration-en.png" class="absolute mix-blend-multiply" style="left: 80.1%; top: 37.9%; width: 10.9%" /></En>
<Es><img src="/images/container-orchestration-es.png" class="absolute mix-blend-multiply" style="left: 81.5%; top: 38.5%; width: 11.7%" /></Es>
<En><img src="/images/container-orchestration-2-en.jpg" class="absolute mix-blend-multiply" style="left: 73.1%; top: 75.4%; width: 13.0%" /></En>
<Es><img src="/images/container-orchestration-2-es.jpg" class="absolute mix-blend-multiply" style="left: 77.6%; top: 75.2%; width: 12.5%" /></Es>

---
layout: section
---

# <T en="Deployment" es="Despliegue" />

---
level: 2
---

# <T en="Deployment pipeline" es="Canal de despliegue" />

<En>

- Automated implementation of an application’s build, deploy, test and release process
- Goals
  - *Create runtime environments on demand*
  - *Fast, reliable, repeatable and predictable outcomes*
  - *Consistent environments in staging and production*
  - *Establish fast feedback loops to react upon*
  - *Make release days riskless, almost boring*

</En>
<Es>

- Implementación automatizada del proceso de construcción, despliegue, pruebas, y publicación
- Objetivos
  - *Crear entornos de ejecución bajo demanda*
  - *Resultados predecibles, rápidos, repetibles y fiables*
  - *Entornos de ensayo y producción consistentes*
  - *Bucles de realimentación rápidos para reaccionar*
  - *Hacer que los días de publicación de* *releases* *no tengan riesgo (que incluso sean aburridos)*

</Es>

---

# Deployment pipeline

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[680px]">
<DragDiagram :width="760" :height="350" :box-width="130" :nodes="[
  { id: 'dev', en: 'Developer', es: 'Desarrollador', x: 70, y: 60, w: 110, kind: 'human' },
  { id: 'vc', en: 'Version control', es: 'Control de versiones', x: 70, y: 170, w: 120, kind: 'data' },
  { id: 'bm', en: 'Build manager', es: 'Gestor de construcción', x: 260, y: 170, w: 130, kind: 'tool' },
  { id: 'bl', en: 'Build logs', es: 'Registros de construcción', x: 265, y: 275, w: 130, kind: 'data' },
  { id: 'an', en: 'Analyze', es: 'Analizar', x: 470, y: 50, w: 190 },
  { id: 'co', en: 'Compile', es: 'Compilar', x: 470, y: 89, w: 190 },
  { id: 'ut', en: 'Unit test', es: 'Pruebas unitarias', x: 470, y: 128, w: 190 },
  { id: 'pk', en: 'Package', es: 'Empaquetar', x: 470, y: 167, w: 190 },
  { id: 'pu', en: 'Publish', es: 'Publicar', x: 470, y: 206, w: 190 },
  { id: 'dt', en: 'Deploy trial', es: 'Despliegue de prueba', x: 470, y: 245, w: 190 },
  { id: 'at', en: 'Acceptance test', es: 'Pruebas de aceptación', x: 470, y: 284, w: 190 },
  { id: 'dr', en: 'Deploy real', es: 'Despliegue real', x: 470, y: 323, w: 190 },
  { id: 'art', en: 'Artifacts', es: 'Artefactos', x: 685, y: 170, w: 110, kind: 'data' },
  { id: 'cm', en: 'Config management', es: 'Gestión de configuración', x: 685, y: 285, w: 130, kind: 'tool' },
]" :links="[
  { from: 'dev', to: 'vc', en: 'commit', es: 'commit' },
  { from: 'vc', to: 'bm', en: 'notify', es: 'notifica' },
  { from: 'bm', to: 'bl', en: 'log', es: 'registra' },
  { from: 'bm', to: 'an', en: 'run', es: 'ejecuta' },
  { from: 'an', to: 'co' },
  { from: 'co', to: 'ut' },
  { from: 'ut', to: 'pk' },
  { from: 'pk', to: 'pu' },
  { from: 'pu', to: 'dt' },
  { from: 'dt', to: 'at' },
  { from: 'at', to: 'dr' },
  { from: 'pu', to: 'art', en: 'post', es: 'publica' },
  { from: 'art', to: 'dt', en: 'use', es: 'usa', dashed: true },
  { from: 'dt', to: 'cm', en: 'deploy', es: 'despliega' },
  { from: 'dr', to: 'cm' },
]" :groups="[
  { id: 'pl', en: 'Pipeline', es: 'Pipeline', nodes: ['an', 'co', 'ut', 'pk', 'pu', 'dt', 'at', 'dr'] },
]" />
</div>

---

# <T en="Manual deployment" es="Despliegue manual" />

<En>

- Vicious circle of deployment size and risk

</En>
<Es>

- Círculo vicioso de tamaño y riesgo de despliegue

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[720px]">
<DragDiagram :width="720" :height="250" :box-width="190" :nodes="[
  { id: 'd', en: 'Longer delay between deployments', es: 'Más tiempo entre despliegues', x: 360, y: 35, w: 190 },
  { id: 'c', en: 'More changes in each deployment', es: 'Más cambios en cada despliegue', x: 610, y: 125, w: 190 },
  { id: 'r', en: 'Higher risk of bugs and downtime', es: 'Más riesgo de errores y caídas', x: 360, y: 215, w: 190, kind: 'decision' },
  { id: 'v', en: 'Longer review processes', es: 'Procesos de revisión más largos', x: 110, y: 125, w: 190 },
]" :links="[
  { from: 'd', to: 'c', curve: -30 },
  { from: 'c', to: 'r', curve: -30 },
  { from: 'r', to: 'v', curve: -30 },
  { from: 'v', to: 'd', curve: -30 },
]" />
</div>

---
level: 2
---

# <T en="Continuous deployment" es="Despliegue continuo" />

<En>

- *"If it hurts do it more often"*
- In the limit: "Do everything continuously"
- Run the full pipeline in every commit
- Final stage: deployment in production
  - Possibilities
    - Confirmation by some human before going to production
    - Automatic deployment to production
    - Deployment to production marked by some tags
  - Trade-off
    - Cost of moving slower vs cost of error in deployment

</En>
<Es>

- *"Si duele, hazlo más a menudo"*
- En el límite: "Hazlo continuamente"
- Ejecutar el canal de despliegue en cada *commit*
- Fase final: despliegue en producción
  - Posibilidades
    - Confirmación por algún humano antes de ir a producción
    - Despliegue automático en producción
    - Despliegue en producción marcado por alguna etiqueta
  - Compromiso
    - Coste de avanzar más rápido vs coste de errores en producción

</Es>

---

# <T en="Continuous deployment" es="Despliegue continuo" />

<En>

- Patterns
  - Infrastructure as code
  - Keep everything in Version Control
    - Code
    - Configuration
    - Data
  - Align development and operations (DevOps)
- Tools:
  - Ansible, Chef, Puppet,…
- Best practices: 12 factors (next slide)

</En>
<Es>

- Patrones
  - Infraestructura como código
  - Mantener todo en control de versiones
    - Código
    - Configuración
    - Esquemas de datos
    - Documentación
  - Alinear desarrollo y operaciones (DevOps)
- Herramientas:
  - Ansible, Chef, Puppet,…
- Mejores prácticas: 12 factores (siguiente)

</Es>

---
level: 2
toc: { en: "12 factor", es: "12 factores" }
---

# <T en="12 factor [https://12factor.net/](https://12factor.net/)" es="12 factores [https://12factor.net/](https://12factor.net/)" />

<En>

<div class="text-sm">

- [I. Codebase](https://12factor.net/codebase) One codebase tracked in revision control, many deploys
- [II. Dependencies](https://12factor.net/dependencies) Explicitly declare and isolate dependencies
- [III.](https://12factor.net/config)[Config](https://12factor.net/config) Store config in the environment
- [IV. Backing services](https://12factor.net/backing-services) Treat backing services as attached resources
- [V. Build, release, run](https://12factor.net/build-release-run) Strictly separate build and run stages
- [VI. Processes](https://12factor.net/processes) Execute the app as one or more stateless processes
- [VII. Port binding](https://12factor.net/port-binding) Export services via port binding
- [VIII. Concurrency](https://12factor.net/concurrency) Scale out via the process model
- [IX. Disposability](https://12factor.net/disposability) Maximize robustness with fast startup and graceful shutdown
- [X. Dev/prod parity](https://12factor.net/dev-prod-parity) Keep development, staging, and production as similar as possible
- [XI. Logs](https://12factor.net/logs) Treat logs as event streams
- [XII. Admin processes](https://12factor.net/admin-processes) Run admin/management tasks as one-off processes

</div>

</En>
<Es>

<div class="text-sm">

- [I. Código base (Codebase)](https://12factor.net/es/codebase): Un código base sobre el que hacer el control de versiones y múltiples despliegues
- [II. Dependencias](https://12factor.net/es/dependencies): Declarar y aislar explícitamente las dependencias
- [III. Configuraciones](https://12factor.net/es/config): Guardar la configuración en el entorno
- [IV. Backing services](https://12factor.net/es/backing-services): Tratar a los “backing services” como recursos conectables
- [V. Construir, desplegar, ejecutar](https://12factor.net/es/build-release-run): Separar completamente la etapa de construcción de la etapa de ejecución
- [VI. Procesos](https://12factor.net/es/processes): Ejecutar la aplicación como uno o más procesos sin estado
- [VII. Asignación de puertos](https://12factor.net/es/port-binding): Publicar servicios mediante asignación de puertos
- [VIII. Concurrencia](https://12factor.net/es/concurrency): Escalar mediante modelo de procesos
- [IX. Desechabilidad](https://12factor.net/es/disposability): Hacer sistema más robusto intentando conseguir inicios rápidos y finalizaciones seguras
- [X. Paridad en desarrollo y producción](https://12factor.net/es/dev-prod-parity):
- Mantener desarrollo, preproducción y producción tan parecidos como sea posible
- [XI. Historiales](https://12factor.net/es/logs): Tratar historiales como una transmisión de eventos
- [XII. Administración de procesos](https://12factor.net/es/admin-processes):
- Ejecutar tareas gestión/administración como procesos que solo se ejecutan una vez

</div>

</Es>

---
layout: section
---

# <T en="Software in production" es="Software en producción" />

---

# <T en="Software in production" es="Software en producción" />

<img src="/images/software-in-production.jpg" class="absolute mix-blend-multiply" style="left: 17.7%; top: 26.2%; width: 62.7%" />

---
level: 2
---

# <T en="Quality attributes in production" es="Atributos de calidad en producción" />

<En>

- Configurability
  - Customize system without re-compiling it
- Observability
  - Possibility to monitor the internal state of a system
- Availability
  - Probability that a system is working at time t
- Stability
  - Produce availability despite faults and errors
- Reliability
  - Probability that a system produces correct outputs over some time *t*

</En>
<Es>

- Configurabilidad
  - Personalizar el sistema sin recompilarlo
- Observabilidad
  - Monitorizar estado interno del sistema
- Disponibilidad
  - Probabilidad que el sistema funcione en un tiempo t
- Estabilidad
  - Producir disponibilidad a pesar de faltas y errores
- Fiabilidad
  - Probabilidad que un sistema produzca salidas correctas después de algún tiempo t

</Es>

---

# <T en="Configurability" es="Configurabilidad" />

<En>

- Lots of configurable properties
  - Hostnames, port numbers, filesystem locations, ID numbers, usernames, passwords, etc.
- Config files = interface between developers and operators
  - Should be human-readable and machine processable
  - Examples: XML, JSON, YAML, ...
- Can contain sensitive information
  - Separated from source code

</En>
<Es>

- Muchas propiedades configurables
  - Hostname, nº puerto, localizaciones en sistema ficheros, IDs, nombres usuario, passwords, etc.
- Ficheros configuración = interfaz entre desarrolladores y operaciones
  - Deberían ser legibles por humanos y procesables automáticamente
  - Ejemplos: XML, JSON, YAML, ...
- Pueden contener información sensible
  - Separados de código fuente

</Es>

<img src="/images/configurability.jpg" class="absolute mix-blend-multiply" style="left: 69.2%; top: 63.7%; width: 15.4%" />

---

# Logging

<En>

- Logging is ubiquitous and easy to generate
  - White-box technology (integrated in source code)
      - They show activity and can easily persist
      - Human-readable
- Log locations
  - Separate logs from source code
- Logging levels
  - Find a good balance for logging between too noisy/silent
  - Anything marked as "ERROR" or "SEVERE" should require action
  - Remember: disable debug logs in production

</En>
<Es>

- Logging es universal y fácil de generar
  - Tecnología de caja blanca (integrado en código fuente)
      - Muestran actividad y pueden persistir fácilmente
      - Legibles por humanos
- Localizaciones de los log
  - Separar logs de código fuente
- Niveles de Logging
  - Encontrar un buen balance entre demasiado ruido y silencio
  - Cualquier cosa marcada como "ERROR" ó "SEVERE" debería requerir acción
  - Importante: deshabilitar logs de depuración en producción

</Es>

<img src="/images/logging.png" class="absolute mix-blend-multiply" style="left: 73.2%; top: 80.3%; width: 11.7%" />

---

# <T en="Monitoring" es="Monitorización" />

<En>

- Monitoring: Observe the behaviour at runtime while software is running
  - Time-series database systems
  - Time-series visualizations and dashboards
    - Prometheus, Graphite, Grafana, Datadog, Nagios, ...
  - Health checks
- Profiling: Measure performance of a software while it is running

</En>
<Es>

- Monitorizar: Observar el comportamiento en tiempo de ejecución mientras el Sistema funciona
  - Sistemas base datos series temporales
  - Visualizaciones series y cuadros de mandos
    - Prometheus, Graphite, Grafana, Datadog, Nagios, ...
  - Chequeos de salud
- *Profiling*: Medir rendimiento de un software mientras se ejecuta

</Es>

<img src="/images/monitoring.jpg" class="absolute mix-blend-multiply" style="left: 37.1%; top: 72.4%; width: 48.6%" />

---

# <T en="Data in production" es="Datos en producción" />

<En>

- High availability and data replication
- Ensure backup and restore
- Database schemas in control version
  - Change requests
  - Data migration
- Data purging
- Sensible data in production
  - Inaccessible to developers
  - Encrypted
  - . . .

</En>
<Es>

- Replicación de datos y alta disponibilidad
- Asegurar backup y restauración
- Esquemas base datos en control de versiones
  - Gestión de peticiones de cambios
  - Migración de datos
- Purga de datos (data purging)
- Datos sensibles en producción
  - Inaccesibles a desarrolladores
  - Encriptados
  - . . .

</Es>

<En><img src="/images/data-in-production-en.png" class="absolute mix-blend-multiply" style="left: 76.7%; top: 64.5%; width: 8.0%" /></En>
<Es><img src="/images/data-in-production-es.png" class="absolute mix-blend-multiply" style="left: 76.7%; top: 64.5%; width: 8.0%" /></Es>

---
level: 2
---

# <T en="System problems" es="Problemas en sistemas" />

<En>

- Fault:
  - Incorrect internal state (not necessarily observable)
  - Initiated by some defect or injection
- Error:
  - Observable incorrect operation
- Failure:
  - Loss of availability. System unresponsive

</En>
<Es>

- Falta (fault):
  - Estado interno incorrecto (no necesariamente observable)
  - Iniciado por un defecto o inyectado
- Error:
  - Operación incorrecta observable
- Fallo (failure):
  - Falta de disponibilidad. Sistema que no responde

</Es>

<div class="absolute right-12 bottom-6 w-[420px]">
<DragDiagram :width="420" :height="80" :box-width="100" :nodes="[
  { id: 'f', en: 'Fault', es: 'Falta (fault)', x: 60, y: 50, w: 100 },
  { id: 'e', en: 'Error', es: 'Error', x: 210, y: 50, w: 100 },
  { id: 'fl', en: 'Failure', es: 'Fallo (failure)', x: 360, y: 50, w: 110, kind: 'result' },
]" :links="[
  { from: 'f', to: 'e' },
  { from: 'e', to: 'fl' },
]" :groups="[
  { id: 'cr', en: 'Chain reaction', es: 'Reacción en cadena', nodes: ['f', 'e', 'fl'] },
]" />
</div>

---

# <T en="Law of large systems" es="Ley de los sistemas grandes" />

<En>

- Large systems exist in a state of continuous partial failure
- Corollary:
  - *"Everything is working"* is the anomaly
- Important:
  - Don't propagate faults

</En>
<Es>

- Los sistemas grandes existen en un estado de fallo parcial continuo
- Corolario:
  - *"**Todo* *está* *funcionando**"* es una anomalía
- Importante:
  - Evitar propagación de faltas

</Es>

<En><img src="/images/law-of-large-systems-en.jpg" class="absolute mix-blend-multiply" style="left: 63.0%; top: 34.9%; width: 30.5%" /></En>
<Es><img src="/images/law-of-large-systems-es.jpg" class="absolute mix-blend-multiply" style="left: 56.8%; top: 45.8%; width: 30.5%" /></Es>
<En><img src="/images/law-of-large-systems-2-en.png" class="absolute mix-blend-multiply" style="left: 62.4%; top: 84.4%; width: 23.4%" /></En>
<Es><img src="/images/law-of-large-systems-2-es.png" class="absolute mix-blend-multiply" style="left: 63.9%; top: 94.3%; width: 21.9%" /></Es>

---
level: 2
---

# <T en="In-production patterns" es="Patrones en producción" />

<En>

- Load balancing
- Timeouts
- Circuit breakers
- Bulkheads
- Steady state
- Fail fast
- Handshaking
- Test harnesses
- Decoupling middleware
- Create backpressure
- Governor

</En>
<Es>

- Load balancing
- Timeouts
- Circuit breakers
- Bulkheads
- Steady state
- Fail fast
- Let it crash
- Handshaking
- Test harnesses
- Decoupling middleware
- Create backpressure
- Governor

</Es>

<img src="/images/in-production-patterns.jpg" class="absolute mix-blend-multiply" style="left: 62.2%; top: 34.2%; width: 21.3%" />
<En><img src="/images/in-production-patterns-2-en.png" class="absolute mix-blend-multiply" style="left: 43.2%; top: 94.0%; width: 43.8%" /></En>
<Es><img src="/images/in-production-patterns-2-es.png" class="absolute mix-blend-multiply" style="left: 45.3%; top: 94.0%; width: 14.7%" /></Es>

---

# Load balancing

<En>

- Distribute requests across a pool of instances
- Goal:
  - Serve all requests correctly in shortest feasible time
- Decisions to take:
  - Load balancing algorithms
  - What health checks to do on instances
  - What to do when no pool members are available
- Hardware/Software load balancers

</En>
<Es>

- Distribuir peticiones entre varias instancias
- Objetivo: servir todas las peticiones correctamente en el tiempo más corto posible
- Decisiones a tomar:
  - Algoritmos de balanceo de carga
  - Qué chequeos de salud realizar en las instancias
  - Qué hacer cuando ninguna instancia está disponible
  - Sincronización entre instancias
- Balanceadores de carga
  - Hardware/Software

</Es>

<En><img src="/images/load-balancing-en.png" class="absolute mix-blend-multiply" style="left: 76.2%; top: 66.3%; width: 17.4%" /></En>
<Es><img src="/images/load-balancing-es.png" class="absolute mix-blend-multiply" style="left: 83.6%; top: 71.4%; width: 14.0%" /></Es>

---

# Timeouts

<En>

- Add a time limiter to other services requests
  - Provide fault isolation
    - A problem in some other service does not have to become your problem
- Timeouts usually followed by retries
  - It may make things worse
      - The situation may not recover automatically
      - The consumer waits more time
  - Sometimes, just failing is better

</En>
<Es>

- Añadir un limitador temporal a peticiones
  - Proporciona aislamiento de faltas
    - Un problema en algún otro servicio no debería ser un problema nuestro
- *Timeouts* normalmente van seguidos de reintentos
  - Los reintentos pueden empeorar las cosas
      - La situación no suele recuperarse automáticamente
      - El consumidor espera más tiempo
  - A veces, es mejor fallar rápido

</Es>

<img src="/images/timeouts.png" class="absolute mix-blend-multiply" style="left: 68.3%; top: 63.9%; width: 17.1%" />

---

# Circuit breaker

<En>

- Inspired by electrical fuses

</En>
<Es>

- Inspirado en fusibles eléctricos

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[640px]">
<DragDiagram :width="640" :height="225" :box-width="150" :nodes="[
  { id: 's', en: 'Start', es: 'Inicio', x: 40, y: 55, w: 60, kind: 'start' },
  { id: 'cl', en: 'Closed: pass through', es: 'Cerrado: deja pasar', x: 200, y: 55, w: 150 },
  { id: 'op', en: 'Open: do not try', es: 'Abierto: no intentar', x: 540, y: 55, w: 150, kind: 'decision' },
  { id: 'hf', en: 'Half-open: give it a try', es: 'Semiabierto: hacer un intento', x: 540, y: 190, w: 180 },
]" :links="[
  { from: 's', to: 'cl' },
  { from: 'cl', to: 'op', en: 'too many errors', es: 'demasiados errores' },
  { from: 'op', to: 'hf', en: 'every x minutes', es: 'cada x minutos', curve: 40 },
  { from: 'hf', to: 'cl', en: 'success', es: 'éxito' },
  { from: 'hf', to: 'op', en: 'fail', es: 'fallo', curve: 40 },
]" />
</div>

---

# Bulkheads

<En>

- *"Contain damage" (save part of the ship)*
- If a component breaks, the system still works
- Example: replicate instances in the cloud

</En>
<Es>

- *"Contener el daño" (salvar parte del barco)*
- Si un componente se rompe, el sistema puede funcionar
- Ejemplo: replicar instancias en la nube

</Es>

<div class="absolute left-14 bottom-6 w-[520px]">
<DragDiagram :width="520" :height="215" :box-width="60" :nodes="[
  { id: 'a', en: 'A', es: 'A', x: 60, y: 60, w: 60 },
  { id: 'b', en: 'B', es: 'B', x: 170, y: 60, w: 60 },
  { id: 'c', en: 'C', es: 'C', x: 115, y: 160, w: 80 },
  { id: 'a2', en: 'A', es: 'A', x: 330, y: 60, w: 60 },
  { id: 'b2', en: 'B', es: 'B', x: 440, y: 60, w: 60 },
  { id: 'c1', en: 'C1', es: 'C1', x: 330, y: 180, w: 60 },
  { id: 'c2', en: 'C2', es: 'C2', x: 440, y: 180, w: 60 },
]" :links="[
  { from: 'a', to: 'c' },
  { from: 'b', to: 'c' },
  { from: 'a2', to: 'c1' },
  { from: 'b2', to: 'c2' },
]" :groups="[
  { id: 'wo', en: 'Without bulkheads', es: 'Sin mamparos', nodes: ['a', 'b', 'c'] },
  { id: 'gc', en: 'C (replicated)', es: 'C (replicado)', nodes: ['c1', 'c2'] },
  { id: 'w', en: 'With bulkheads', es: 'Con mamparos', nodes: ['a2', 'b2', 'gc'] },
]" />
</div>
<img src="/images/bulkheads-3-es.png" class="absolute mix-blend-multiply" style="left: 65%; top: 50%; width: 28%" />

---

# <T en="Steady state" es="Estado estacionario (steady state)" />

<En>

- *"Nothing is infinite"*
- Keep system resources constant
- Avoid human intervention for cleanup
- Examples:
  - Data purging
  - Log files
  - In-memory caching

</En>
<Es>

- Mantener los recursos del sistema constantes
- Evitar intervención humana para limpieza
- Ejemplos:
  - Purgar datos
  - Gestión de ficheros de Log
  - Memoria caché

</Es>

<En><img src="/images/steady-state-en.jpg" class="absolute mix-blend-multiply" style="left: 79.6%; top: 70.5%; width: 17.4%" /></En>
<Es><img src="/images/steady-state-es.jpg" class="absolute mix-blend-multiply" style="left: 76.1%; top: 66.1%; width: 20.7%" /></Es>

---

# Fail fast

<En>

- Don't make consumers wait for a failure response
  - Reserve resources before starting work
  - Don't do useless work
  - Verify integration points early
  - Check all resources are available before start
  - Basic input validation
- Shed load
  - Refuse new requests when load is too high

</En>
<Es>

- No hacer esperar a los consumidores por respuestas de fallo
  - Reservar recursos antes de empezar el trabajo
  - No realizar trabajo inútil
  - Verificar los puntos de integración al principio
  - Chequear que los recursos están disponibles
  - Validación básica de entrada
- Distribuir la carga
  - Rechazar peticiones nuevas cuando carga es muy elevada

</Es>

<En><img src="/images/fail-fast-en.jpg" class="absolute mix-blend-multiply" style="left: 67.5%; top: 55.9%; width: 32.5%" /></En>
<Es><img src="/images/fail-fast-es.jpg" class="absolute mix-blend-multiply" style="left: 74.9%; top: 58.2%; width: 25.2%" /></Es>

---

# Let it crash

<En>

- "Crash components to save systems"
- Inspired by Erlang's error handling
  - If a component can't do what it has to do, let it crash
    - Let some other component do the recovery
    - Do not program defensively
- Conditions
  - Create boundaries
    - A component crashes in isolation
  - Fast replacement
  - Supervision
  - Reintegration

</En>
<Es>

- Dejar Romper componentes para salvar el sistema
  - Inspirado por gestión de errores de Erlang
  - Si un componente no puede hacer lo que tiene que hacer, dejarlo que rompa
    - Dejar que otro componente haga la recuperación
    - No programar defensivamente
- Condiciones
  - Crear límites
    - Un componente rompe aisladamente
  - Sustitución rápida
  - Supervisión
  - Reintegración

</Es>

<img src="/images/let-it-crash.jpg" class="absolute mix-blend-multiply" style="left: 75.2%; top: 27.0%; width: 17.5%" />

---

# Handshaking

<En>

- *"Agree before doing"*
- Cooperative demand control
  - Both clients and servers agree
  - The server can reject incoming work
- Services provide "health check" query
  - Load balancers check health before directing a request to some instance

</En>
<Es>

- *"Acordar antes de hacer algo"*
- Control de demanda cooperativo
  - Cliente y servidor acuerdan hacer algo
  - El servidor puede rechazar trabajo nuevo
- Los servicios proporcionan una consulta de chequeo de salud
  - “*health* *check*”
  - Balanceadores de carga chequean salud de instancias antes de petición

</Es>

<En><img src="/images/handshaking-en.jpg" class="absolute mix-blend-multiply" style="left: 62.4%; top: 67.9%; width: 23.9%" /></En>
<Es><img src="/images/handshaking-es.jpg" class="absolute mix-blend-multiply" style="left: 74.3%; top: 70.0%; width: 23.9%" /></Es>

---

# <T en="Create backpressure" es="Crear backpressure" />

<En>

- Backpressure = *resistance opposing desired flow of data*
- Input is coming faster than we can output
  - Create safety by slowing down producers
- Strategies
  - Control the producer (slow down producers)
  - Buffer (accumulate incoming data temporarily)
    - Unbounded buffers can be very dangerous
  - Drop
    - Not always acceptable to lose data

</En>
<Es>

- *Backpressure* = *resistencia que se opone al flujo de datos*
  - Cuando la entrada viene más rápido que la salida
  - Crear seguridad ralentizando a los productores
- Estrategias
  - Controlar/ralentizar productores
  - Acumular datos de entrada temporalmente: Búfer
    - Bufers sin límites pueden ser peligrosos
  - Ignorar peticiones
    - No siempre es aceptable perder datos

</Es>

<div class="absolute right-12 bottom-6 w-[400px]">
<DragDiagram :width="400" :height="80" :box-width="110" :nodes="[
  { id: 'p', en: 'Producer', es: 'Productor', x: 70, y: 40, w: 110 },
  { id: 's', en: 'Server', es: 'Servidor', x: 330, y: 40, w: 110, kind: 'server' },
]" :links="[
  { from: 'p', to: 's', en: 'requests', es: 'peticiones', curve: 18 },
  { from: 's', to: 'p', en: 'slow down', es: 'más despacio', curve: 18, dashed: true },
]" />
</div>

---

# <T en="Governor" es="Regulador (governor)" />

<En>

- Create governors to slow the rate of actions
  - When automation goes wrong, it can do bad things very quickly
  - Avoid force multiplier
- Slow things down to allow human intervention
- Apply resistance in the unsafe direction
    - Examples: shutdowns, deleting instances, ...
- Consider a response curve

</En>
<Es>

- Crear reguladores que ralentizan la velocidad de algunas acciones
  - Cuando algo automatizado se hace mal,
  - se puede hacer mal de forma muy rápida
  - Evitar multiplicadores de fuerza
- Ralentizar las cosas para permitir intervención humana
- Aplicar resistencia en acciones poco seguras
  - Ejemplos: borrar instancias, apagado de máquinas,...
- Considerar una curva de respuesta

</Es>

<img src="/images/governor.jpg" class="absolute mix-blend-multiply" style="left: 52.0%; top: 60.7%; width: 47.0%" />

---

# Test harnesses

<En>

- *"Be evil when testing"*
- Create test harnesses that check most failure modes
- Emulate out-of-spec failures
- Stress the caller
  - Produce slow responses, no responses, garbage responses
- Shared harnesses can be reused
  - Example: killer services
- Related with Chaos engineering
  - [See later]

</En>
<Es>

- Chequean la mayoría de los modos de fallo en las pruebas
  - Emular fallos fuera de la especificación
  - Poner en tensión al consumidor
    - Producir respuestas lentas, no respuestas, respuestas basura, ...
- Estos sistemas de prueba pueden compartirse
  - Ejemplo: *servicios asesinos*
  - Relacionado con Ingeniería del caos
  - [Ver siguiente]

</Es>

<En><img src="/images/test-harnesses-en.jpg" class="absolute mix-blend-multiply" style="left: 67.4%; top: 59.6%; width: 24.9%" /></En>
<Es><img src="/images/test-harnesses-es.jpg" class="absolute mix-blend-multiply" style="left: 64.0%; top: 64.3%; width: 21.9%" /></Es>

---

# <T en="Chaos engineering" es="Ingeniería del caos" />

<En>

- Started by Netflix in 2010 (Chaos Monkey)
- Test distributed systems
  - Break things on purpose
    - Failure injection testing
    - Ensure that one instance failure doesn't affect the system
  - Antifragility and resilience

</En>
<Es>

- Propuesto por Netflix en 2010 (*Chaos* *Monkey*)
- Introducir fallos adrede en los sistemas
- Probar sistemas distribuidos
  - Romper cosas a propósito
    - Pruebas mediante inyección de fallos
    - Asegurar que el fallo de una instancia no afecta al sistema global
  - Anti-fragilidad y resiliencia
    - Capacidad para absorber perturbaciones

</Es>

<img src="/images/chaos-engineering.jpg" class="absolute mix-blend-multiply" style="left: 71.6%; top: 68.4%; width: 14.0%" />
<En><img src="/images/chaos-engineering-2-en.png" class="absolute mix-blend-multiply" style="left: 26.6%; top: 92.0%; width: 38.6%" /></En>
<Es><img src="/images/chaos-engineering-2-es.png" class="absolute mix-blend-multiply" style="left: 16.8%; top: 94.0%; width: 35.2%" /></Es>

---
level: 2
---

# <T en="In-production antipatterns" es="Antipatrones en producción" />

<En>

- Integration points
- Chain reactions
- Cascading failures
- Users
- Blocked threads
- Self-denial attacks
- Scaling effects
- Unbalanced capacities
- Dogpile
- Force multiplier
- Slow responses
- Unbounded result sets

</En>
<Es>

<div style="width: 68%">

- Integration points
- Chain reactions
- Cascading failures
- Users
- Blocked threads
- Self-denial attacks
- Scaling effects
- Unbalanced capacities
- Dogpile
- Force multiplier
- Slow responses
- Unbounded result sets

</div>

</Es>

<img src="/images/in-production-patterns.jpg" class="absolute mix-blend-multiply" style="left: 62.2%; top: 34.2%; width: 21.3%" />

---
level: 2
---

# <T en="Testing in production" es="Pruebas en producción" />

<En>

<div style="width: 66%">

- Progressive delivery
  - Reduce *blast radius* of new deployments
  - Enable experimentation
- Some techniques
  - Canary releases
  - Feature toggles
  - A/B testing and multi-armed bandits

</div>

</En>
<Es>

- Despliegue progresivo
  - Reducir radio de explosión de nuevos despliegues
  - Permitir experimentación
- Algunas técnicas
  - Canary releases
  - Feature toggles
  - Pruebas A/B y multi-armed bandits

</Es>

<En><img src="/images/testing-in-production-en.jpg" class="absolute mix-blend-multiply" style="left: 10.5%; top: 65.1%; width: 75.6%" /></En>
<Es><img src="/images/testing-in-production-es.jpg" class="absolute mix-blend-multiply" style="left: 6.6%; top: 67.4%; width: 91.8%" /></Es>

---

# Canary release

<En>

- Introduce new releases by slowly rolling out the change to small subset of users
  - Infrastructure driven (router/load balancers)
  - Blue-Green deployment

</En>
<Es>

- Introducir nuevas *releases* ofreciendo lentamente el cambio a un subconjunto de usuarios
  - Desde infraestructura (rúter/balanceador de carga)
  - Despliegue Blue-Green

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[660px]">
<DragDiagram :width="660" :height="215" :box-width="130" :nodes="[
  { id: 'mu', en: 'Most users (95%)', es: 'Mayoría de usuarios (95%)', x: 80, y: 45, w: 150, kind: 'human' },
  { id: 'su', en: 'Some users (5%)', es: 'Algunos usuarios (5%)', x: 80, y: 175, w: 150, kind: 'human' },
  { id: 'rt', en: 'Router / load balancer', es: 'Rúter / balanceador de carga', x: 290, y: 110, w: 150, kind: 'connector' },
  { id: 'o0', en: 'v1.0', es: 'v1.0', x: 450, y: 45, w: 65, kind: 'server' },
  { id: 'o1', en: 'v1.0', es: 'v1.0', x: 530, y: 45, w: 65, kind: 'server' },
  { id: 'o2', en: 'v1.0', es: 'v1.0', x: 610, y: 45, w: 65, kind: 'server' },
  { id: 'n0', en: 'v1.1', es: 'v1.1', x: 450, y: 175, w: 65, kind: 'server' },
  { id: 'n1', en: 'v1.1', es: 'v1.1', x: 530, y: 175, w: 65, kind: 'server' },
  { id: 'n2', en: 'v1.1', es: 'v1.1', x: 610, y: 175, w: 65, kind: 'server' },
]" :links="[
  { from: 'mu', to: 'rt' },
  { from: 'su', to: 'rt' },
  { from: 'rt', to: 'o0' },
  { from: 'rt', to: 'n0' },
]" :groups="[
  { id: 'old', en: 'Old release', es: 'Versión anterior', nodes: ['o0', 'o1', 'o2'] },
  { id: 'new', en: 'New release', es: 'Versión nueva', nodes: ['n0', 'n1', 'n2'] },
]" />
</div>
<div class="absolute right-14 top-10 text-xs opacity-70">

[martinfowler.com/bliki/CanaryRelease.html](https://martinfowler.com/bliki/CanaryRelease.html)

</div>

---

# Feature toggles

<En>

- Also known as *feature flags*, *feature bits*
- Modify system behaviour without changing code
  - Decouple deployment from release

</En>
<Es>

- También conocidos como *feature* *flags*, *feature* *bits*
- Modificar comportamiento Sistema sin cambiar código
  - Desacoplar despliegue de *release*

</Es>

<div class="absolute left-1/2 -translate-x-1/2 bottom-6 w-[660px]">
<DragDiagram :width="660" :height="215" :box-width="130" :nodes="[
  { id: 'mu', en: 'Most users (95%)', es: 'Mayoría de usuarios (95%)', x: 80, y: 45, w: 150, kind: 'human' },
  { id: 'su', en: 'Some users (5%)', es: 'Algunos usuarios (5%)', x: 80, y: 175, w: 150, kind: 'human' },
  { id: 'rt', en: 'Router / load balancer', es: 'Rúter / balanceador de carga', x: 290, y: 110, w: 150, kind: 'connector' },
  { id: 'o', en: 'v1.0: feature off', es: 'v1.0: funcionalidad desactivada', x: 530, y: 45, w: 190, kind: 'server' },
  { id: 'nw', en: 'v1.0: feature on', es: 'v1.0: funcionalidad activada', x: 530, y: 175, w: 190, kind: 'server' },
]" :links="[
  { from: 'mu', to: 'rt' },
  { from: 'su', to: 'rt' },
  { from: 'rt', to: 'o' },
  { from: 'rt', to: 'nw' },
]" />
</div>
<div class="absolute right-14 top-10 text-xs opacity-70">

[martinfowler.com/articles/feature-toggles.html](https://martinfowler.com/articles/feature-toggles.html)

</div>

---

# <T en="Types of tests" es="Tipos de pruebas en producción" />

<En>

- A/B testing:
  - Also known as split testing, bucket testing
  - Controlled experiment to test some hypothesis
  - Divide users in groups
    - Problem: Bad alternatives shown to groups of users during experiment
- Multi-armed bandits
  - Dynamic traffic allocation
  - Bad alternatives get less users during time

</En>
<Es>

- Pruebas A/B:
  - También conocidas como split testing, bucket testing
  - Experimento controlado para probar alguna hipótesis
  - Dividir usuarios en grupos
    - Problema: malas alternativas son mostrados a grupos de usuarios durante experimento
- Multi-armed bandits
  - Disposición dinámica del tráfico
  - Intentar que las alternativas malas tengan menos usuarios

</Es>

<En><img src="/images/types-of-tests-en.jpg" class="absolute mix-blend-multiply" style="left: 64.8%; top: 66.6%; width: 34.1%" /></En>
<Es><img src="/images/types-of-tests-es.jpg" class="absolute mix-blend-multiply" style="left: 64.8%; top: 79.9%; width: 20.7%" /></Es>

---

# <T en="Load & stress testing" es="Pruebas de carga y estrés" />

<En>

- Load testing
  - Test performance under load
  - Example: simulate multiple users accessing concurrently
- Stress testing
  - Load raised beyond normal usage patterns to test system's response
  - Check upper bounds
    - What happens when limit is reached
- Several tools
  - JMeter, Gatling

</En>
<Es>

- Pruebas de carga
  - Medir rendimiento bajo una carga
  - Ejemplo: similar múltiples usuarios accediendo a la vez
- Pruebas de estrés
  - Carga llevada más allá de patrones normales para probar respuesta del Sistema
  - Probar límites superiores
    - ¿Qué ocurre cuando se alcanza el límite?
- Varias herramientas
  - JMeter, Gatling

</Es>

<En><img src="/images/load-stress-testing-en.jpg" class="absolute mix-blend-multiply" style="left: 61.7%; top: 55.5%; width: 24.8%" /></En>
<Es><img src="/images/load-stress-testing-es.jpg" class="absolute mix-blend-multiply" style="left: 64.7%; top: 60.4%; width: 21.8%" /></Es>

---
level: 2
---

# <T en="Incidents & post-mortem" es="Incidentes y post-mortem" />

<En>

- Resolve and review incident
- Ensure team view it as blameless
- Create post-mortem report
  - Incident details
  - Root Cause Analysis
  - Timeline and actions taken to resolve it
- Identify preventive measures

</En>
<Es>

- Resolver y revisar un incidente
- Asegurar que el equipo lo ve sin buscar culpables
- Crear informe *post-mortem*
  - Detalles del incidente
  - Línea temporal y acciones tomadas para resolverlo
  - Análisis de causa raíz (*root cause*)
- Identificar medidas preventivas

</Es>

<En><img src="/images/incidents-post-mortem-en.jpg" class="absolute mix-blend-multiply" style="left: 48.5%; top: 57.0%; width: 51.5%" /></En>
<Es><img src="/images/incidents-post-mortem-es.jpg" class="absolute mix-blend-multiply" style="left: 56.3%; top: 60.5%; width: 29.4%" /></Es>
<Es><img src="/images/incidents-post-mortem-2-es.png" class="absolute mix-blend-multiply" style="left: 15.7%; top: 92.9%; width: 50.2%" /></Es>

---
layout: section
hideInToc: true
---

# <T en="End of presentation" es="Fin de la presentación" />

---

# 

<En><img src="/images/allocation-2-en.jpg" class="absolute mix-blend-multiply" style="left: 37.3%; top: 49.0%; width: 21.2%" /></En>
<Es><img src="/images/allocation-2-es.jpg" class="absolute mix-blend-multiply" style="left: 37.3%; top: 49.0%; width: 21.2%" /></Es>
