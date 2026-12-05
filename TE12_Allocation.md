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

<En><img src="/images/the-problem-of-shipping-software-en.jpg" class="absolute mix-blend-multiply" style="left: 56.2%; top: 51.0%; width: 30.9%" /></En>
<Es><img src="/images/the-problem-of-shipping-software-es.jpg" class="absolute mix-blend-multiply" style="left: 56.2%; top: 51.0%; width: 30.9%" /></Es>
<En><img src="/images/the-problem-of-shipping-software-2-en.jpg" class="absolute mix-blend-multiply" style="left: 17.0%; top: 54.1%; width: 37.5%" /></En>
<Es><img src="/images/the-problem-of-shipping-software-2-es.jpg" class="absolute mix-blend-multiply" style="left: 17.0%; top: 54.1%; width: 37.5%" /></Es>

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

# <T en="Deployment" es="Despliegue" />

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

<img src="/images/deployment-view.png" class="absolute mix-blend-multiply" style="left: 45.9%; top: 60.5%; width: 36.6%" />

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

# <T en="On premises computing" es="Computación *on premises*" />

<En>

- Software run *in the building*
  - Client's computers/data center

</En>
<Es>

- Software se ejecuta en el edificio
  - Instalaciones del cliente/centro de datos

</Es>

<En><img src="/images/on-premises-computing-en.jpg" class="absolute mix-blend-multiply" style="left: 6.3%; top: 31.4%; width: 86.4%" /></En>
<Es><img src="/images/on-premises-computing-es.jpg" class="absolute mix-blend-multiply" style="left: 5.7%; top: 26.8%; width: 93.2%" /></Es>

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

<En><img src="/images/cloud-computing-en.jpg" class="absolute mix-blend-multiply" style="left: 4.0%; top: 34.0%; width: 84.7%" /></En>
<Es><img src="/images/cloud-computing-es.jpg" class="absolute mix-blend-multiply" style="left: 5.5%; top: 34.9%; width: 89.5%" /></Es>

---

# <T en="Pets vs cattle metaphor" es="Metáfora mascota (pet) vs ganado (cattle)" />

<En><img src="/images/pets-vs-cattle-metaphor-en.png" class="absolute mix-blend-multiply" style="left: 3.3%; top: 19.9%; width: 94.7%" /></En>
<En><img src="/images/pets-vs-cattle-metaphor-2-en.jpg" class="absolute mix-blend-multiply" style="left: 5.2%; top: 38.1%; width: 82.6%" /></En>
<Es><img src="/images/pets-vs-cattle-metaphor-es.jpg" class="absolute mix-blend-multiply" style="left: 2.6%; top: 19.1%; width: 95.6%" /></Es>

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

<En><img src="/images/edge-computing-en.jpg" class="absolute mix-blend-multiply" style="left: 8.0%; top: 39.9%; width: 75.5%" /></En>
<Es><img src="/images/edge-computing-es.jpg" class="absolute mix-blend-multiply" style="left: 5.5%; top: 45.2%; width: 87.5%" /></Es>

---

# Fog computing

<En>

- Computating at intermediate nodes
  - Local Area Network

</En>
<Es>

- Computación en nodos intermedios
  - Red área local

</Es>

<En><img src="/images/fog-computing-en.png" class="absolute mix-blend-multiply" style="left: 14.2%; top: 34.1%; width: 70.1%" /></En>
<Es><img src="/images/fog-computing-es.png" class="absolute mix-blend-multiply" style="left: 14.9%; top: 34.1%; width: 69.6%" /></Es>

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
<En><img src="/images/physical-hosts-2-en.png" class="absolute mix-blend-multiply" style="left: 18.1%; top: 64.2%; width: 53.6%" /></En>
<Es><img src="/images/physical-hosts-2-es.png" class="absolute mix-blend-multiply" style="left: 17.7%; top: 72.8%; width: 51.1%" /></Es>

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

<En><img src="/images/virtual-machines-en.png" class="absolute mix-blend-multiply" style="left: 62.7%; top: 9.0%; width: 25.6%" /></En>
<Es><img src="/images/virtual-machines-es.png" class="absolute mix-blend-multiply" style="left: 70.3%; top: 8.4%; width: 25.6%" /></Es>
<En><img src="/images/virtual-machines-2-en.png" class="absolute mix-blend-multiply" style="left: 18.7%; top: 68.9%; width: 65.0%" /></En>
<Es><img src="/images/virtual-machines-2-es.png" class="absolute mix-blend-multiply" style="left: 6.4%; top: 68.9%; width: 89.2%" /></Es>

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

<div style="width: 68%">

- Client-server architecture

</div>

</En>
<Es>

<div style="width: 68%">

- Arquitectura cliente-servidor

</div>

</Es>

<En><img src="/images/docker-high-level-architecture-en.jpg" class="absolute mix-blend-multiply" style="left: 14.8%; top: 30.8%; width: 72.3%" /></En>
<Es><img src="/images/docker-high-level-architecture-es.jpg" class="absolute mix-blend-multiply" style="left: 14.9%; top: 30.8%; width: 72.1%" /></Es>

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

<En><img src="/images/docker-images-en.jpg" class="absolute mix-blend-multiply" style="left: 58.3%; top: 62.9%; width: 37.6%" /></En>
<Es><img src="/images/docker-images-es.jpg" class="absolute mix-blend-multiply" style="left: 54.5%; top: 70.6%; width: 31.9%" /></Es>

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

<En><img src="/images/docker-containers-en.jpg" class="absolute mix-blend-multiply" style="left: 50.7%; top: 18.0%; width: 45.7%" /></En>
<Es><img src="/images/docker-containers-es.jpg" class="absolute mix-blend-multiply" style="left: 54.1%; top: 70.3%; width: 32.2%" /></Es>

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
- Es possible utilizar registros privados

</Es>

<En><img src="/images/docker-registry-en.jpg" class="absolute mix-blend-multiply" style="left: 55.6%; top: 57.6%; width: 38.7%" /></En>
<Es><img src="/images/docker-containers-es.jpg" class="absolute mix-blend-multiply" style="left: 54.1%; top: 70.3%; width: 32.2%" /></Es>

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

<En><img src="/images/docker-client-en.jpg" class="absolute mix-blend-multiply" style="left: 40.8%; top: 45.6%; width: 51.3%" /></En>
<Es><img src="/images/docker-client-es.jpg" class="absolute mix-blend-multiply" style="left: 34.6%; top: 51.9%; width: 50.7%" /></Es>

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

<En><img src="/images/docker-daemon-en.jpg" class="absolute mix-blend-multiply" style="left: 29.3%; top: 47.8%; width: 57.1%" /></En>
<Es><img src="/images/docker-daemon-es.jpg" class="absolute mix-blend-multiply" style="left: 31.1%; top: 49.8%; width: 55.4%" /></Es>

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

<En><img src="/images/virtual-machines-vs-containers-en.png" class="absolute mix-blend-multiply" style="left: 7.1%; top: 27.6%; width: 25.6%" /></En>
<Es><img src="/images/virtual-machines-vs-containers-es.png" class="absolute mix-blend-multiply" style="left: 19.0%; top: 27.3%; width: 25.6%" /></Es>
<En><img src="/images/virtual-machines-vs-containers-2-en.png" class="absolute mix-blend-multiply" style="left: 65.6%; top: 27.3%; width: 25.6%" /></En>
<Es><img src="/images/virtual-machines-vs-containers-2-es.png" class="absolute mix-blend-multiply" style="left: 52.6%; top: 27.3%; width: 25.6%" /></Es>

---

# <T en="Containers consequences" es="Consecuencias dontenedores" />

<En><img src="/images/containers-consequences-en.png" class="absolute mix-blend-multiply" style="left: 5.6%; top: 21.2%; width: 91.4%" /></En>
<Es><img src="/images/containers-consequences-es.png" class="absolute mix-blend-multiply" style="left: 5.0%; top: 14.8%; width: 92.7%" /></Es>

---

# <T en="Mutable vs Immutable infrastructure" es="Infraestructura mutable vs inmutable" />

<En>

<div style="width: 35%">

- Mutable infrastructure

</div>

</En>
<Es>

<div style="width: 35%">

- Infraestructura mutable

</div>

</Es>

<En><img src="/images/mutable-vs-immutable-infrastructure-en.png" class="absolute mix-blend-multiply" style="left: 50.4%; top: 22.9%; width: 30.6%" /></En>
<En><img src="/images/mutable-vs-immutable-infrastructure-2-en.png" class="absolute mix-blend-multiply" style="left: 5.7%; top: 34.1%; width: 33.0%" /></En>
<En><img src="/images/mutable-vs-immutable-infrastructure-3-en.png" class="absolute mix-blend-multiply" style="left: 49.3%; top: 31.4%; width: 38.1%" /></En>
<Es><img src="/images/mutable-vs-immutable-infrastructure-es.png" class="absolute mix-blend-multiply" style="left: 50.1%; top: 22.5%; width: 33.7%" /></Es>
<Es><img src="/images/mutable-vs-immutable-infrastructure-2-es.png" class="absolute mix-blend-multiply" style="left: 13.8%; top: 31.4%; width: 74.0%" /></Es>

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

<En><img src="/images/deployment-pipeline-en.png" class="absolute mix-blend-multiply" style="left: 17.1%; top: 26.3%; width: 66.9%" /></En>
<Es><img src="/images/deployment-pipeline-es.png" class="absolute mix-blend-multiply" style="left: 12.3%; top: 25.8%; width: 72.9%" /></Es>

---

# <T en="Manual deployment" es="Despliegue manual" />

<En>

- Vicious circle of deployment size and risk

</En>
<Es>

- Círculo vicioso de tamaño y riesgo de despliegue

</Es>

<En><img src="/images/manual-deployment-en.png" class="absolute mix-blend-multiply" style="left: 26.4%; top: 33.4%; width: 51.3%" /></En>
<Es><img src="/images/manual-deployment-es.png" class="absolute mix-blend-multiply" style="left: 26.4%; top: 33.4%; width: 51.3%" /></Es>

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

# <T en="Software in production" es="Software en producción" />

<img src="/images/software-in-production.jpg" class="absolute mix-blend-multiply" style="left: 17.7%; top: 26.2%; width: 62.7%" />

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
  - Estado interno incorrecto, iniciado por un defecto o inyectado
- Error:
  - Operación incorrecta observable
- Fallo (failure):
  - Falta de disponibilidad. Sistema que no responde

</Es>

<En><img src="/images/system-problems-en.png" class="absolute mix-blend-multiply" style="left: 52.4%; top: 82.4%; width: 29.0%" /></En>
<Es><img src="/images/system-problems-es.png" class="absolute mix-blend-multiply" style="left: 52.4%; top: 82.4%; width: 29.0%" /></Es>
<En><img src="/images/system-problems-2-en.png" class="absolute mix-blend-multiply" style="left: 57.1%; top: 76.7%; width: 17.8%" /></En>
<Es><img src="/images/system-problems-2-es.png" class="absolute mix-blend-multiply" style="left: 54.5%; top: 76.7%; width: 25.4%" /></Es>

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

<En><img src="/images/circuit-breaker-en.jpg" class="absolute mix-blend-multiply" style="left: 17.5%; top: 40.9%; width: 67.8%" /></En>
<Es><img src="/images/circuit-breaker-es.jpg" class="absolute mix-blend-multiply" style="left: 17.5%; top: 40.9%; width: 67.8%" /></Es>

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

<En><img src="/images/bulkheads-en.png" class="absolute mix-blend-multiply" style="left: 40.0%; top: 37.4%; width: 56.4%" /></En>
<En><img src="/images/bulkheads-2-en.png" class="absolute mix-blend-multiply" style="left: 18.9%; top: 52.5%; width: 17.9%" /></En>
<Es><img src="/images/bulkheads-2-en.png" class="absolute mix-blend-multiply" style="left: 18.9%; top: 52.5%; width: 17.9%" /></Es>
<Es><img src="/images/bulkheads-2-es.png" class="absolute mix-blend-multiply" style="left: 40.0%; top: 52.6%; width: 20.7%" /></Es>
<Es><img src="/images/bulkheads-3-es.png" class="absolute mix-blend-multiply" style="left: 74.3%; top: 53.3%; width: 23.0%" /></Es>

---

# <T en="Steady state" es="Estado estacionario (*steady* *state*)" />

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

# <T en="Create backpressure" es="Crear *backpressure*" />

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

<En><img src="/images/create-backpressure-en.png" class="absolute mix-blend-multiply" style="left: 46.1%; top: 82.0%; width: 38.5%" /></En>
<Es><img src="/images/create-backpressure-es.png" class="absolute mix-blend-multiply" style="left: 58.5%; top: 75.7%; width: 38.5%" /></Es>

---

# <T en="Governor" es="Regulador (*governor*)" />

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

# <T en="Testing in production" es="*Pruebas* *en* *producción*" />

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

<En><img src="/images/canary-release-en.jpg" class="absolute mix-blend-multiply" style="left: 15.9%; top: 46.5%; width: 63.1%" /></En>
<Es><img src="/images/canary-release-es.jpg" class="absolute mix-blend-multiply" style="left: 15.9%; top: 46.5%; width: 63.1%" /></Es>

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

<En><img src="/images/feature-toggles-en.jpg" class="absolute mix-blend-multiply" style="left: 13.7%; top: 48.0%; width: 51.1%" /></En>
<Es><img src="/images/feature-toggles-es.jpg" class="absolute mix-blend-multiply" style="left: 15.7%; top: 48.0%; width: 47.7%" /></Es>
<img src="/images/feature-toggles-2.png" class="absolute mix-blend-multiply" style="left: 65.2%; top: 55.6%; width: 6.1%" />
<img src="/images/feature-toggles-3.png" class="absolute mix-blend-multiply" style="left: 73.1%; top: 56.0%; width: 5.7%" />
<img src="/images/feature-toggles-4.png" class="absolute mix-blend-multiply" style="left: 65.2%; top: 72.5%; width: 6.1%" />
<img src="/images/feature-toggles-5.png" class="absolute mix-blend-multiply" style="left: 73.1%; top: 73.0%; width: 5.7%" />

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
---

# <T en="End of presentation" es="Fin de la presentación" />

---

# 

<En><img src="/images/allocation-2-en.jpg" class="absolute mix-blend-multiply" style="left: 37.3%; top: 49.0%; width: 21.2%" /></En>
<Es><img src="/images/allocation-2-es.jpg" class="absolute mix-blend-multiply" style="left: 37.3%; top: 49.0%; width: 21.2%" /></Es>
