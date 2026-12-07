---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 14 · Software Architecture and AI / Arquitectura del software e IA
info: Software Architecture – Engineering AI-enabled systems (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 14
year: 2025-26
authors:
  - Jose E. Labra Gayo
---
# <T en="Software Architecture and Generative AI" es="Arquitectura del software e inteligencia artificial generativa" />

<T en="Engineering reliable AI-enabled software systems" es="Diseño de sistemas software fiables basados en IA" />

---

# <T en="Learning goals" es="Objetivos de aprendizaje" />
<En>

After this lecture, you should be able to:

- Explain the role of an LLM in a software system.
- Read a reference architecture for an LLM application.
- Choose between RAG, GraphRAG, workflows, and agents.
- Recognise common agentic design patterns.
- Design evaluations for AI applications.
- Analyse quality, security, and operational trade-offs.

</En>
<Es>

Al finalizar esta clase, deberías ser capaz de:

- Explicar el papel de un LLM en un sistema software.
- Interpretar una arquitectura de referencia para una aplicación basada en LLM.
- Elegir entre RAG, GraphRAG, flujos de trabajo y agentes.
- Reconocer patrones habituales de diseño agéntico.
- Diseñar evaluaciones para aplicaciones de IA.
- Analizar compromisos de calidad, seguridad y operación.

</Es>

---

# <T en="Two ways AI changes software engineering" es="Dos formas en las que la IA cambia la ingeniería del software" />
<En>

**AI for Software Engineering**

LLMs and agents help engineers analyse requirements, explore architectures, generate and review code, create tests, and maintain software.

**Software Engineering for AI systems**

Engineers build products that use LLMs, retrieval, knowledge stores, tools, agent workflows, and evaluation services.

**This lecture focuses mainly on engineering the second type of system.**

</En>
<Es>

**IA para la Ingeniería del Software**

Los LLM y los agentes ayudan a analizar requisitos, explorar arquitecturas, generar y revisar código, crear pruebas y mantener software.

**Ingeniería del Software para sistemas de IA**

Los ingenieros construyen productos que utilizan LLM, recuperación de información, bases de conocimiento, herramientas, flujos de agentes y servicios de evaluación.

**Esta clase se centra principalmente en diseñar el segundo tipo de sistema.**

</Es>

---

# <T en="A short history: why now?" es="Breve historia: ¿por qué ahora?" />
<En>

- **1950s–1980s:** symbolic AI and early neural networks.
- **1990s–2010s:** statistical machine learning and deep learning.
- **2012:** deep learning makes major progress in image recognition.
- **2017:** the Transformer architecture is introduced.
- **2020–2022:** large language models become widely usable.
- **2023–today:** RAG, multimodal models, tool use, and agents become common.

For software engineers, the key change is access to general-purpose models through APIs and local runtimes.

</En>
<Es>

- **Décadas de 1950–1980:** IA simbólica y primeras redes neuronales.
- **Décadas de 1990–2010:** aprendizaje automático estadístico y aprendizaje profundo.
- **2012:** grandes avances del aprendizaje profundo en reconocimiento de imágenes.
- **2017:** aparece la arquitectura Transformer.
- **2020–2022:** los grandes modelos de lenguaje se generalizan.
- **2023–actualidad:** RAG, modelos multimodales, uso de herramientas y agentes se vuelven habituales.

Para los ingenieros de software, el cambio clave es el acceso a modelos de propósito general mediante API y entornos de ejecución locales.

</Es>

---

# <T en="What is an LLM?" es="¿Qué es un LLM?" />
<En>

A **Large Language Model** is a neural network trained on large collections of data.

- It processes tokens and predicts the next token.
- A token can be a word, part of a word, or punctuation.
- It generates text one token at a time.

An LLM is not a complete application architecture. It is one component inside a larger system.

</En>
<Es>

Un **gran modelo de lenguaje (LLM)** es una red neuronal entrenada con grandes colecciones de datos.

- Procesa tokens y predice el siguiente token.
- Un token puede ser una palabra, parte de una palabra o un signo de puntuación.
- Genera texto token a token.

Un LLM no constituye por sí solo la arquitectura de una aplicación. Es un componente dentro de un sistema más amplio.

</Es>

---

# <T en="A simple LLM runtime" es="Ejecución simplificada de un LLM" />
<En>

The application sends a request to the model and receives generated output.

The application must still validate and use that output safely.

</En>
<Es>

La aplicación envía una petición al modelo y recibe una respuesta generada.

La aplicación sigue siendo responsable de validar y utilizar esa respuesta de forma segura.

</Es>

```mermaid
flowchart LR
    A[Input text] --> B[Tokenizer]
    B --> C[Token IDs]
    C --> D[Transformer model]
    D --> E[Next-token scores]
    E --> F[Token selection]
    F --> G[Generated tokens]
    G --> H[Output text]
```

---

# <T en="Transformer: what should an engineer know?" es="Transformer: ¿qué debe saber un ingeniero?" />
<En>

The Transformer uses **attention** to combine information from tokens in the context.

A simplified block includes:

- Self-attention.
- A feed-forward network.
- Normalisation and residual connections.

You do not need to implement attention to design an LLM application. You do need to understand its resource and latency costs.

</En>
<Es>

El Transformer utiliza **atención** para combinar información de los tokens del contexto.

Un bloque simplificado incluye:

- Autoatención (*self-attention*).
- Una red *feed-forward*.
- Normalización y conexiones residuales.

No necesitas implementar la atención para diseñar una aplicación con LLM. Sí debes comprender sus costes de recursos y latencia.

</Es>

---

# <T en="Model limits become system constraints" es="Los límites del modelo se convierten en restricciones del sistema" />
<En>

| Model property | Software impact |
|---|---|
| Context window | Limits input and history |
| Output length | Affects latency and cost |
| Model size | Affects hosting and hardware |
| Non-deterministic output | Requires validation and testing |
| Training data cutoff | May lack current or private data |
| Provider API | Creates an external dependency |

**Do not treat the model as a deterministic business rule.**

</En>
<Es>

| Propiedad del modelo | Impacto en el software |
|---|---|
| Ventana de contexto | Limita la entrada y el historial |
| Longitud de salida | Afecta a latencia y coste |
| Tamaño del modelo | Afecta al alojamiento y al hardware |
| Salida no determinista | Exige validación y pruebas |
| Fecha de corte del entrenamiento | Puede carecer de datos actuales o privados |
| API del proveedor | Crea una dependencia externa |

**No trates el modelo como una regla de negocio determinista.**

</Es>

---
layout: section
---
# <T en="From requirements to architecture" es="De los requisitos a la arquitectura" />

---

# <T en="Start with requirements, not with an agent" es="Empieza por los requisitos, no por un agente" />
<En>

Consider a university course assistant. It must:

- Answer questions about course material.
- Cite source documents.
- Respect access permissions.
- Handle questions it cannot answer.
- Support updates to course material.
- Keep response time and operating cost acceptable.

These are software requirements. They should drive the architecture.

</En>
<Es>

Considera un asistente para una asignatura universitaria. Debe:

- Responder preguntas sobre el material docente.
- Citar los documentos fuente.
- Respetar los permisos de acceso.
- Gestionar preguntas que no pueda responder.
- Admitir actualizaciones del material.
- Mantener tiempos de respuesta y costes aceptables.

Son requisitos software y deben guiar la arquitectura.

</Es>

---

# <T en="Identify the architecture drivers" es="Identifica los factores que condicionan la arquitectura" />
<En>

| Driver | Example | Design consequence |
|---|---|---|
| Quality | Answers use course sources | Retrieval and citations |
| Security | Students see allowed content only | Access control |
| Performance | Response in seconds | Caching and model choice |
| Availability | Provider may fail | Timeouts and fallback |
| Changeability | Models may change | Model gateway |
| Cost | Usage has a budget | Token limits and routing |

</En>
<Es>

| Factor | Ejemplo | Consecuencia de diseño |
|---|---|---|
| Calidad | Respuestas basadas en fuentes docentes | Recuperación y citas |
| Seguridad | Cada alumno ve solo contenido permitido | Control de acceso |
| Rendimiento | Respuesta en segundos | Caché y selección de modelo |
| Disponibilidad | El proveedor puede fallar | Tiempos límite y alternativa |
| Modificabilidad | Los modelos pueden cambiar | Pasarela de modelos |
| Coste | El uso tiene un presupuesto | Límites de tokens y enrutamiento |

</Es>

---

# <T en="Reference architecture for an LLM application" es="Arquitectura de referencia para una aplicación con LLM" />
<En>

The orchestrator coordinates the application.

The model does not own security, permissions, or business rules.

</En>
<Es>

El orquestador coordina la aplicación.

El modelo no es responsable de la seguridad, los permisos ni las reglas de negocio.

</Es>

```mermaid
flowchart LR
    U[User] --> UI[Web or mobile UI]
    UI --> API[Application API]
    API --> AUTH[Identity and access control]
    AUTH --> ORCH[Application orchestrator]
    ORCH --> CTX[Context and prompt builder]
    CTX --> GW[Model gateway]
    GW --> LLM[LLM provider or local model]
    ORCH --> RET[Retrieval service]
    RET --> DOC[(Document store)]
    RET --> IDX[(Vector or graph index)]
    ORCH --> TOOLS[Approved tools and APIs]
    ORCH --> VAL[Output validation and guardrails]
    VAL --> API
    ORCH --> OBS[Logs, metrics and traces]
```

---

# <T en="Separate responsibilities" es="Separa las responsabilidades" />
<En>

- **API:** receives requests and returns responses.
- **Identity service:** checks who the user is.
- **Orchestrator:** controls the application flow.
- **Retrieval service:** finds relevant information.
- **Model gateway:** hides provider-specific details.
- **Tool adapters:** expose approved external actions.
- **Validation:** checks outputs and actions.
- **Observability:** records what happened.

This is separation of concerns applied to AI applications.

</En>
<Es>

- **API:** recibe peticiones y devuelve respuestas.
- **Servicio de identidad:** comprueba quién es el usuario.
- **Orquestador:** controla el flujo de la aplicación.
- **Servicio de recuperación:** encuentra información relevante.
- **Pasarela de modelos:** oculta detalles específicos del proveedor.
- **Adaptadores de herramientas:** exponen acciones externas autorizadas.
- **Validación:** comprueba respuestas y acciones.
- **Observabilidad:** registra lo que ha ocurrido.

Es la separación de responsabilidades aplicada a las aplicaciones de IA.

</Es>

---

# <T en="Model gateway: isolate the provider" es="Pasarela de modelos: aislar al proveedor" />
<En>

The application calls a model gateway instead of calling a provider directly.

The gateway can offer a common interface, select a model, apply timeouts and retry limits, track cost, and support model replacement.

**Benefit:** lower coupling to one provider.

**Cost:** another component to deploy, secure, and monitor. Do not build a gateway if a simple adapter is enough.

</En>
<Es>

La aplicación llama a una pasarela de modelos en lugar de llamar directamente a un proveedor.

La pasarela puede ofrecer una interfaz común, seleccionar modelos, aplicar tiempos límite y reintentos, registrar costes y facilitar la sustitución del modelo.

**Ventaja:** menor acoplamiento a un proveedor.

**Coste:** otro componente que desplegar, proteger y monitorizar. No construyas una pasarela si basta con un adaptador sencillo.

</Es>

---

# <T en="RAG: connect the model to your data" es="RAG: conecta el modelo con tus datos" />
<En>

**Retrieval-Augmented Generation (RAG)** adds relevant external information to the model context.

A typical RAG system has two flows:

1. **Indexing:** prepare and store documents.
2. **Querying:** retrieve useful content for each question.

RAG is useful when the model needs private, domain-specific, or changing information.

</En>
<Es>

La **generación aumentada por recuperación (RAG)** añade información externa relevante al contexto del modelo.

Un sistema RAG típico tiene dos flujos:

1. **Indexación:** preparar y almacenar documentos.
2. **Consulta:** recuperar contenido útil para cada pregunta.

RAG resulta útil cuando el modelo necesita información privada, específica del dominio o cambiante.

</Es>

---

# <T en="RAG architecture: indexing and querying" es="Arquitectura RAG: indexación y consulta" />
<En>

The retrieval pipeline is a real software subsystem. It needs monitoring and tests.

</En>
<Es>

La canalización de recuperación es un subsistema software real. Necesita monitorización y pruebas.

</Es>

```mermaid {scale: 0.58}
flowchart TB
    subgraph Indexing
      direction LR
      D[Documents] --> P[Parse and clean]
      P --> C[Split into chunks]
      C --> E[Create embeddings]
      C --> S[(Source document store)]
    end
    Indexing --> V[(Vector index)]
    V --> Query
    subgraph Query
      direction LR
      Q[User question] --> QE[Question embedding]
      QE --> R[Retrieve relevant chunks]
      R --> B[Build context]
      Q --> B
      B --> M[LLM]
      M --> A[Answer with sources]
    end
```

---

# <T en="RAG: engineering decisions" es="RAG: decisiones de ingeniería" />
<En>

| Decision | Benefit | Risk or cost |
|---|---|---|
| Chunk size | Retrieval granularity | Lost context |
| Embedding model | Semantic search | Re-indexing on change |
| Vector database | Fast similarity search | Infrastructure |
| Hybrid search | Keyword + semantic | More tuning |
| Reranking | Better ordering | Latency and cost |
| Citations | Verifiable answers | Source tracking |

RAG quality depends on data and retrieval quality, not only on the LLM.

</En>
<Es>

| Decisión | Ventaja | Riesgo o coste |
|---|---|---|
| Tamaño de fragmento | Granularidad de recuperación | Pérdida de contexto |
| Modelo de *embeddings* | Búsqueda semántica | Reindexación al cambiarlo |
| Base de datos vectorial | Búsqueda rápida por similitud | Infraestructura adicional |
| Búsqueda híbrida | Palabras clave + semántica | Más ajuste |
| Reordenación | Mejores resultados | Latencia y coste |
| Citas | Respuestas verificables | Seguimiento de fuentes |

La calidad de RAG depende de los datos y de la recuperación, no solo del LLM.

</Es>

---

# <T en="GraphRAG: when relationships matter" es="GraphRAG: cuando importan las relaciones" />
<En>

Traditional RAG mainly retrieves similar text chunks.

GraphRAG also represents entities and their relationships.

Example: a course is taught by a lecturer; an assignment belongs to a course.

Use GraphRAG when a question requires links across many documents or multi-hop reasoning.

</En>
<Es>

RAG tradicional recupera principalmente fragmentos de texto similares.

GraphRAG también representa entidades y sus relaciones.

Ejemplo: una asignatura la imparte un profesor; una tarea pertenece a una asignatura.

Utiliza GraphRAG cuando una pregunta requiera conectar varios documentos o recorrer relaciones.

</Es>

---

# <T en="GraphRAG: architecture and trade-offs" es="GraphRAG: arquitectura y compromisos" />
<En>

<div class="grid grid-cols-2 gap-8">
<div>

**Benefits**

- Represents relationships across sources.
- Supports multi-hop questions.
- Can support global summaries.

</div>
<div>

**Costs**

- Entity extraction can be wrong.
- Indexing is more complex.
- Graph updates need maintenance.
- Evaluation is difficult.

</div>
</div>

GraphRAG is not automatically better than RAG.

</En>
<Es>

<div class="grid grid-cols-2 gap-8">
<div>

**Ventajas**

- Representa relaciones entre fuentes.
- Permite responder preguntas de varios saltos.
- Puede generar resúmenes globales.

</div>
<div>

**Costes**

- La extracción de entidades puede ser incorrecta.
- La indexación es más compleja.
- Los grafos necesitan mantenimiento.
- La evaluación es difícil.

</div>
</div>

GraphRAG no es automáticamente mejor que RAG.

</Es>

```mermaid {scale: 0.6}
flowchart LR
    D[Documents] --> X[Extract entities and relations]
    X --> G[(Knowledge graph)]
    D --> C[Text chunks]
    C --> V[(Vector index)]
    Q[Question] --> R[Graph and text retrieval]
    G --> R
    V --> R
    R --> P[Context builder]
    P --> L[LLM]
    L --> A[Answer]
```

---

# <T en="Choose retrieval from the question" es="Elige la recuperación según la pregunta" />
<En>

| Question | Possible approach |
|---|---|
| What is the deadline? | Keyword or vector RAG |
| What topics are in this document? | RAG |
| How are these concepts related? | GraphRAG |
| What are the themes across all feedback? | Global GraphRAG or map-reduce |
| Find the policy and check eligibility | RAG + controlled rule or tool |

The query determines the retrieval strategy.

</En>
<Es>

| Pregunta | Enfoque posible |
|---|---|
| ¿Cuál es la fecha límite? | RAG vectorial o por palabras clave |
| ¿Qué temas aparecen en este documento? | RAG |
| ¿Cómo se relacionan estos conceptos? | GraphRAG |
| ¿Cuáles son los temas comunes de todas las opiniones? | GraphRAG global o map-reduce |
| Encuentra la política y comprueba si cumplo los requisitos | RAG + regla o herramienta controlada |

La consulta determina la estrategia de recuperación.

</Es>

---
layout: section
---
# <T en="From workflows to agents" es="De los flujos de trabajo a los agentes" />

---

# <T en="From prompts to reliable application flows" es="De los prompts a flujos de aplicación fiables" />
<En>

A prompt is not a complete architecture.

A production flow may validate the request, check permissions, retrieve data, build context, call the model, validate the response, and return sources.

Use ordinary code for deterministic steps. Use an LLM where language understanding or generation adds value.

</En>
<Es>

Un prompt no es una arquitectura completa.

Un flujo de producción puede validar la petición, comprobar permisos, recuperar datos, construir el contexto, llamar al modelo, validar la respuesta y devolver las fuentes.

Utiliza código convencional para pasos deterministas. Utiliza un LLM cuando aporte valor la comprensión o generación de lenguaje.

</Es>

---

# <T en="Workflow or agent?" es="¿Flujo de trabajo o agente?" />
<En>

A **workflow** follows steps defined by the developer.

An **agent** uses a model to choose some of the next steps.

Workflows are usually easier to test and control. Agents are useful when the next action depends on information found at runtime.

</En>
<Es>

Un **flujo de trabajo** sigue pasos definidos por el desarrollador.

Un **agente** utiliza un modelo para elegir algunos de los siguientes pasos.

Los flujos suelen ser más fáciles de probar y controlar. Los agentes son útiles cuando la siguiente acción depende de información obtenida durante la ejecución.

</Es>

```mermaid {scale: 0.85}
flowchart LR
    subgraph Workflow
      A[Step 1] --> B[Step 2] --> C[Step 3]
    end
    subgraph Agent
      D[Goal] --> E[Model chooses action]
      E --> F[Tool]
      F --> G[Observe result]
      G --> E
    end
```

---

# <T en="A controlled agent architecture" es="Arquitectura de un agente controlado" />
<En>

The model proposes an action.

The application checks permissions and validates the action before execution.

**Never give an agent unrestricted access to tools or data.**

</En>
<Es>

El modelo propone una acción.

La aplicación comprueba los permisos y valida la acción antes de ejecutarla.

**Nunca concedas a un agente acceso ilimitado a herramientas o datos.**

</Es>

```mermaid
flowchart LR
    U[User goal] --> C[Agent controller]
    C --> M[LLM]
    M --> D{Proposed action}
    D -->|Answer| V[Validate final answer]
    D -->|Call tool| P[Permission and schema check]
    P --> T[Tool adapter]
    T --> X[External service]
    X --> O[Tool result]
    O --> C
    V --> R[User response]
```

---

# <T en="Make autonomy explicit" es="Haz explícito el nivel de autonomía" />
<En>

| Level | Example | Control |
|---|---|---|
| Suggest | Propose a database query | User runs it |
| Prepare | Draft an email or code change | User approves |
| Reversible action | Create a test branch | Logging and rollback |
| High-impact action | Change production data | Strong approval and policy |

Use least privilege. Set limits on steps, time, cost, and tool calls.

</En>
<Es>

| Nivel | Ejemplo | Control |
|---|---|---|
| Sugerir | Proponer una consulta SQL | El usuario la ejecuta |
| Preparar | Redactar un correo o cambio de código | El usuario aprueba |
| Acción reversible | Crear una rama de pruebas | Registro y reversión |
| Acción de alto impacto | Modificar datos de producción | Aprobación y política estrictas |

Aplica el mínimo privilegio. Limita pasos, tiempo, coste y llamadas a herramientas.

</Es>

---

# <T en="Single agent or multiple agents?" es="¿Un agente o varios?" />
<En>

A multi-agent system uses several agents with different roles.

Example: planner, researcher, analyst, and reviewer.

Multiple agents may help when tasks can be separated or need different expertise. They also add communication, coordination, latency, and cost.

**Start with one agent or a fixed workflow. Add agents only when there is a measured benefit.**

</En>
<Es>

Un sistema multiagente utiliza varios agentes con funciones diferentes.

Ejemplo: planificador, investigador, analista y revisor.

Varios agentes pueden ayudar cuando las tareas se pueden separar o requieren conocimientos distintos. También añaden comunicación, coordinación, latencia y coste.

**Empieza con un agente o un flujo fijo. Añade agentes solo si existe un beneficio medido.**

</Es>

```mermaid {scale: 0.75}
flowchart LR
    U[Task] --> M[Manager]
    M --> R[Research agent]
    M --> A[Analysis agent]
    M --> W[Writer agent]
    R --> M
    A --> M
    W --> M
    M --> O[Final result]
```

---
layout: section
---
# <T en="Agentic design patterns" es="Patrones de diseño agéntico" />

---

# <T en="A pattern catalogue for agentic systems" es="Catálogo de patrones para sistemas agénticos" />
<En>

Antonio Gullí describes reusable patterns for building agentic systems.

A pattern captures a recurring problem and a structure for solving it.

We focus on patterns that affect software architecture:

- Control flow: chaining, routing, parallelization, planning.
- Capabilities: tool use, retrieval, memory.
- Reliability: reflection, recovery, guardrails, human review.
- Efficiency: resource-aware optimization.

</En>
<Es>

Antonio Gullí describe patrones reutilizables para construir sistemas agénticos.

Un patrón recoge un problema recurrente y una estructura para resolverlo.

Nos centramos en patrones que afectan a la arquitectura software:

- Flujo de control: encadenamiento, enrutamiento, paralelización y planificación.
- Capacidades: uso de herramientas, recuperación y memoria.
- Fiabilidad: reflexión, recuperación ante fallos, barreras de seguridad y revisión humana.
- Eficiencia: optimización consciente de los recursos.

</Es>

---

# <T en="Pattern 1: chain, route, or parallelize?" es="Patrón 1: ¿encadenar, enrutar o paralelizar?" />
<En>

| Pattern | Use it when | Example |
|---|---|---|
| Prompt chaining | Steps have a known order | Extract facts, then summarise |
| Routing | Inputs need different paths | Send billing questions to billing logic |
| Parallelization | Tasks are independent | Check several documents at once |

**Engineering question:** can a deterministic workflow solve this more simply than an agent?

</En>
<Es>

| Patrón | Cuándo utilizarlo | Ejemplo |
|---|---|---|
| Encadenamiento de prompts | Los pasos tienen un orden conocido | Extraer hechos y después resumir |
| Enrutamiento | Las entradas requieren rutas distintas | Enviar consultas de facturación a su lógica específica |
| Paralelización | Las tareas son independientes | Revisar varios documentos a la vez |

**Pregunta de ingeniería:** ¿puede un flujo determinista resolverlo de forma más sencilla que un agente?

</Es>

```mermaid {scale: 0.65}
flowchart LR
    A[Request] --> B{Route}
    B -->|Question| C[Answer flow]
    B -->|Research| D[Research flow]
    D --> E[Parallel searches]
    E --> F[Combine results]
```

---

# <T en="Pattern 2: tool use and planning" es="Patrón 2: uso de herramientas y planificación" />
<En>

**Tool use** connects the model to capabilities outside the model: search, databases, APIs, calculations, or document repositories.

**Planning** breaks a goal into steps before execution.

Separate planning from execution. The plan is data: validate its schema, permissions, and limits before running it.

</En>
<Es>

El **uso de herramientas** conecta el modelo con capacidades externas: búsquedas, bases de datos, API, cálculos o repositorios documentales.

La **planificación** divide un objetivo en pasos antes de ejecutarlos.

Separa planificación y ejecución. El plan son datos: valida su esquema, permisos y límites antes de ejecutarlo.

</Es>

```mermaid
flowchart LR
    U[User goal] --> P[Planner]
    P --> V[Validate plan]
    V --> A[Execute approved tool calls]
    A --> R[Check results]
    R --> O[Response]
```

---

# <T en="Pattern 3: reflection and self-correction" es="Patrón 3: reflexión y autocorrección" />
<En>

A system can review its intermediate output:

1. Generate an answer.
2. Check it against a rubric or constraints.
3. Identify missing or unsupported parts.
4. Revise once, if useful.
5. Return the result or escalate.

Reflection does not guarantee correctness. Set a retry limit and measure whether review improves outcomes.

</En>
<Es>

Un sistema puede revisar su resultado intermedio:

1. Generar una respuesta.
2. Comprobarla con una rúbrica o unas restricciones.
3. Identificar partes ausentes o sin respaldo.
4. Revisarla una vez, si aporta valor.
5. Devolver el resultado o escalarlo.

La reflexión no garantiza la corrección. Establece un límite de reintentos y mide si la revisión mejora el resultado.

</Es>

```mermaid
flowchart LR
    A[Generate] --> B[Check]
    B -->|Pass| C[Return]
    B -->|Fail| D[Revise]
    D --> E{Retry limit reached?}
    E -->|No| B
    E -->|Yes| F[Escalate]
```

---

# <T en="Pattern 4: memory and retrieval" es="Patrón 4: memoria y recuperación" />
<En>

Choose storage according to the information:

- **Working context:** information needed for the current task.
- **Conversation memory:** selected facts from earlier turns.
- **Long-term knowledge:** documents, databases, or a knowledge graph.
- **Operational state:** task status, permissions, and completed actions.

Define what may be stored, for how long, and who can access or update it. Use databases for authoritative application state.

</En>
<Es>

Elige el almacenamiento según el tipo de información:

- **Contexto de trabajo:** información necesaria para la tarea actual.
- **Memoria conversacional:** hechos seleccionados de turnos anteriores.
- **Conocimiento a largo plazo:** documentos, bases de datos o grafos de conocimiento.
- **Estado operativo:** estado de tareas, permisos y acciones completadas.

Define qué se almacena, durante cuánto tiempo y quién puede acceder o modificarlo. Utiliza bases de datos para el estado autoritativo de la aplicación.

</Es>

---

# <T en="Pattern 5: recovery, guardrails, and human approval" es="Patrón 5: recuperación, barreras y aprobación humana" />
<En>

Agents can fail like distributed systems: timeouts, invalid responses, unavailable tools, and partial completion.

Design explicit controls:

- Validate tool arguments and outputs.
- Set time, token, cost, and step limits.
- Retry only safe, idempotent operations.
- Use fallbacks when a model or tool is unavailable.
- Log decisions and tool calls.
- Ask a human before high-impact actions.

**Autonomy must be bounded by policy, not by model confidence.**

</En>
<Es>

Los agentes pueden fallar como los sistemas distribuidos: tiempos de espera agotados, respuestas inválidas, herramientas no disponibles y tareas incompletas.

Diseña controles explícitos:

- Valida argumentos y resultados de las herramientas.
- Establece límites de tiempo, tokens, coste y pasos.
- Reintenta solo operaciones seguras e idempotentes.
- Utiliza alternativas si falla un modelo o una herramienta.
- Registra decisiones y llamadas a herramientas.
- Solicita aprobación humana antes de acciones de alto impacto.

**La autonomía debe estar limitada por políticas, no por la confianza del modelo.**

</Es>

---

# <T en="Choose patterns by the problem" es="Elige los patrones según el problema" />
<En>

| Problem | Candidate pattern | Main trade-off |
|---|---|---|
| Known sequence | Chaining | Explicit orchestration |
| Different request types | Routing | Classification errors |
| Independent subtasks | Parallelization | Coordination and cost |
| Long or uncertain task | Planning | Plan errors and latency |
| External action or data | Tool use | Security and API reliability |
| Review output | Reflection | Extra calls; no guarantee |
| Persistent context | Memory | Privacy and stale data |
| High-impact decision | Human-in-the-loop | Slower completion |

Patterns can be combined. Do not combine them without a requirement.

</En>
<Es>

| Problema | Patrón candidato | Principal compromiso |
|---|---|---|
| Secuencia conocida | Encadenamiento | Orquestación explícita |
| Tipos de petición distintos | Enrutamiento | Errores de clasificación |
| Subtareas independientes | Paralelización | Coordinación y coste |
| Tarea larga o incierta | Planificación | Errores del plan y latencia |
| Acción o datos externos | Uso de herramientas | Seguridad y fiabilidad de API |
| Revisar resultados | Reflexión | Llamadas adicionales; sin garantía |
| Contexto persistente | Memoria | Privacidad y datos obsoletos |
| Decisión de alto impacto | Intervención humana | Finalización más lenta |

Los patrones se pueden combinar. No los combines sin un requisito que lo justifique.

</Es>

---
layout: section
---
# <T en="Evaluating AI applications" es="Evaluación de aplicaciones de IA" />

---

# <T en="Evals: turn quality into an engineering process" es="Evals: convierte la calidad en un proceso de ingeniería" />
<En>

An **evaluation (eval)** is a repeatable way to measure whether an AI application meets a requirement.

A useful cycle is **analyse → measure → improve**.

Use evaluations throughout development and operation: before architecture choices, after prompt or model changes, before releases, and after deployment.

</En>
<Es>

Una **evaluación (eval)** es una forma repetible de medir si una aplicación de IA cumple un requisito.

Un ciclo útil es **analizar → medir → mejorar**.

Utiliza evaluaciones durante el desarrollo y la operación: antes de decidir la arquitectura, después de cambiar prompts o modelos, antes de publicar versiones y tras el despliegue.

</Es>

```mermaid
flowchart LR
    A[Analyse failures] --> B[Measure behaviour]
    B --> C[Improve the system]
    C --> D[Run evaluations again]
    D --> A
```

---

# <T en="Start with failure analysis" es="Empieza analizando los fallos" />
<En>

Do not begin by inventing a metric. Start with examples of real or realistic interactions (traces).

For each failure, ask:

- What did the user want?
- What did the system do?
- At which step did it fail?
- Why did it fail?
- How serious was the impact?

Group failures: missing source, wrong interpretation, unsupported claim, wrong tool, policy violation, or poor memory.

</En>
<Es>

No empieces inventando una métrica. Empieza con ejemplos de interacciones reales o realistas (trazas).

Para cada fallo, pregunta:

- ¿Qué quería el usuario?
- ¿Qué hizo el sistema?
- ¿En qué paso falló?
- ¿Por qué falló?
- ¿Qué gravedad tuvo el impacto?

Agrupa los fallos: fuente ausente, interpretación incorrecta, afirmación sin respaldo, herramienta equivocada, incumplimiento de políticas o memoria deficiente.

</Es>

---

# <T en="Build a representative evaluation dataset" es="Construye un conjunto de evaluación representativo" />
<En>

Include:

- Common requests.
- Difficult and ambiguous requests.
- Rare but important cases.
- Invalid or adversarial inputs.
- Different user roles and permissions.
- Long conversations and edge cases.

For each case, record the input, relevant context, expected properties, and evaluation method. Keep development examples separate from a held-out test set.

**A large test set is not automatically representative.**

</En>
<Es>

Incluye:

- Peticiones habituales.
- Peticiones difíciles y ambiguas.
- Casos poco frecuentes pero importantes.
- Entradas inválidas o adversarias.
- Diferentes roles y permisos de usuario.
- Conversaciones largas y casos límite.

Para cada caso, registra la entrada, el contexto relevante, las propiedades esperadas y el método de evaluación. Separa los ejemplos de desarrollo del conjunto de prueba reservado.

**Un conjunto de pruebas grande no es necesariamente representativo.**

</Es>

---

# <T en="Measure each component at the right level" es="Mide cada componente en el nivel adecuado" />
<En>

| Component | Example measures |
|---|---|
| Retrieval | Recall@k, Precision@k, MRR, nDCG |
| Generated answer | Correctness, completeness, groundedness |
| Citations | Are sources relevant and supportive? |
| End-to-end task | Did the user achieve the goal? |

For an agent, evaluate each stage: tool selection, argument validity, execution, interpretation of results, and safe task completion.

A single end-to-end score hides where the system failed.

</En>
<Es>

| Componente | Medidas de ejemplo |
|---|---|
| Recuperación | Recall@k, Precision@k, MRR, nDCG |
| Respuesta generada | Corrección, completitud y fundamentación |
| Citas | ¿Son las fuentes relevantes y respaldan la respuesta? |
| Tarea completa | ¿Consiguió el usuario su objetivo? |

En un agente, evalúa cada etapa: selección de herramienta, validez de argumentos, ejecución, interpretación de resultados y finalización segura.

Una única puntuación global oculta dónde falló el sistema.

</Es>

---

# <T en="Choose the right evaluator" es="Elige el evaluador adecuado" />
<En>

| Method | Good for | Limitation |
|---|---|---|
| Code-based checks | Schemas, permissions, exact rules | Not open-ended quality |
| Reference answers | Known facts and expected outputs | Cost to create and maintain |
| LLM-as-a-judge | Nuanced language and rubric checks | Bias and inconsistency |
| Human review | Ambiguous or high-impact cases | Slow and costly |
| User feedback | Real-world usefulness | Sparse and biased |

Use clear rubrics. Compare automated judges with human labels. An LLM judge is not ground truth.

</En>
<Es>

| Método | Adecuado para | Limitación |
|---|---|---|
| Comprobaciones con código | Esquemas, permisos y reglas exactas | No evalúan calidad abierta |
| Respuestas de referencia | Hechos conocidos y salidas esperadas | Coste de creación y mantenimiento |
| LLM como juez | Lenguaje matizado y rúbricas | Sesgo e inconsistencia |
| Revisión humana | Casos ambiguos o de alto impacto | Lenta y costosa |
| Opinión del usuario | Utilidad en el mundo real | Escasa y sesgada |

Utiliza rúbricas claras. Compara los jueces automáticos con etiquetas humanas. Un LLM juez no es la verdad de referencia.

</Es>

---

# <T en="Evaluate conversations and tool traces" es="Evalúa conversaciones y trazas de herramientas" />
<En>

Many failures only appear across multiple turns.

Test whether the system remembers relevant details, ignores stale context, handles corrections, recovers from tool failures, stops at limits, and avoids repeating actions after a timeout.

Save structured traces: model input/output, tool and arguments, tool result/error, state transitions, timing, token use, and cost.

</En>
<Es>

Muchos fallos solo aparecen a lo largo de varios turnos.

Comprueba si el sistema recuerda detalles relevantes, ignora contexto obsoleto, gestiona correcciones, se recupera de fallos de herramientas, respeta límites y evita repetir acciones tras un tiempo de espera agotado.

Guarda trazas estructuradas: entrada y salida del modelo, herramienta y argumentos, resultado o error, cambios de estado, tiempos, uso de tokens y coste.

</Es>

---

# <T en="Put evals into CI/CD and production" es="Integra las evals en CI/CD y producción" />
<En>

Treat evaluation datasets, rubrics, and prompts as versioned engineering assets.

Run offline evaluations before release. Block releases when critical quality or safety thresholds are not met. Deploy gradually and monitor production traces.

Watch for drift in models, data sources, users, and evaluators.

</En>
<Es>

Trata los conjuntos de evaluación, las rúbricas y los prompts como artefactos de ingeniería versionados.

Ejecuta evaluaciones fuera de línea antes de publicar. Bloquea versiones si no se alcanzan umbrales críticos de calidad o seguridad. Despliega gradualmente y monitoriza las trazas de producción.

Vigila cambios en modelos, fuentes de datos, usuarios y evaluadores.

</Es>

```mermaid
flowchart LR
    A[Code, prompt, or model change] --> B[Unit and integration tests]
    B --> C[Offline eval suite]
    C --> D{Quality and safety thresholds met?}
    D -->|No| E[Block release and investigate]
    D -->|Yes| F[Deploy gradually]
    F --> G[Monitor production traces]
    G --> H[Review failures and update eval set]
    H --> C
```

---

# <T en="Improve the system, not just the prompt" es="Mejora el sistema, no solo el prompt" />
<En>

When an eval fails, identify the cause before changing anything.

Possible interventions:

- Improve the prompt or output schema.
- Change chunking, retrieval, or reranking.
- Add deterministic validation.
- Change the workflow or tool interface.
- Add human approval.
- Route simple tasks to a smaller model.
- Reduce unnecessary context or agent steps.

Re-run the same evaluations after each change.

</En>
<Es>

Cuando falla una eval, identifica la causa antes de cambiar nada.

Posibles intervenciones:

- Mejorar el prompt o el esquema de salida.
- Cambiar la fragmentación, recuperación o reordenación.
- Añadir validación determinista.
- Cambiar el flujo o la interfaz de herramientas.
- Añadir aprobación humana.
- Enrutar tareas sencillas a un modelo más pequeño.
- Reducir contexto o pasos innecesarios del agente.

Repite las mismas evaluaciones después de cada cambio.

</Es>

---

# <T en="Evals are part of the architecture" es="Las evals forman parte de la arquitectura" />
<En>

A production design should include:

- A trace and feedback pipeline.
- A versioned evaluation dataset.
- Evaluators and human review workflows.
- Release gates for critical quality and safety measures.
- Production monitoring and regression analysis.

Quality emerges from the model, prompts, data, retrieval, tools, workflow, and user experience.

</En>
<Es>

Un diseño de producción debe incluir:

- Una canalización de trazas y opiniones.
- Un conjunto de evaluación versionado.
- Evaluadores y flujos de revisión humana.
- Puertas de publicación para medidas críticas de calidad y seguridad.
- Monitorización en producción y análisis de regresiones.

La calidad surge del modelo, los prompts, los datos, la recuperación, las herramientas, el flujo de trabajo y la experiencia de usuario.

</Es>

---
layout: section
---
# <T en="Quality, security, and evolution" es="Calidad, seguridad y evolución" />

---

# <T en="Security is an architecture concern" es="La seguridad es una preocupación arquitectónica" />
<En>

Important risks include prompt injection, leakage of private data, unauthorised tool calls, excessive permissions, insecure output handling, and secrets in prompts or logs.

Design controls:

- Enforce access control outside the model.
- Treat retrieved content as untrusted data.
- Validate tool arguments.
- Use least-privilege credentials.
- Keep secrets out of prompts and logs.
- Require approval for sensitive actions.

A prompt is not a security boundary.

</En>
<Es>

Entre los riesgos importantes están la inyección de prompts, la filtración de datos privados, las llamadas no autorizadas a herramientas, los permisos excesivos, el tratamiento inseguro de salidas y los secretos en prompts o registros.

Diseña controles:

- Aplica el control de acceso fuera del modelo.
- Trata el contenido recuperado como datos no confiables.
- Valida los argumentos de las herramientas.
- Utiliza credenciales con privilegios mínimos.
- Mantén los secretos fuera de prompts y registros.
- Exige aprobación para acciones sensibles.

Un prompt no es una frontera de seguridad.

</Es>

---

# <T en="Operate and evolve the system" es="Opera y evoluciona el sistema" />
<En>

Track model and prompt versions, retrieval index versions, tool calls and failures, token use, cost, latency, user feedback, and evaluation results.

Plan for provider outages, rate limits, model deprecation, data and index updates, and rollback to a known version.

LLM applications need a release and operations process like other software systems.

</En>
<Es>

Registra las versiones del modelo y los prompts, versiones del índice de recuperación, llamadas y fallos de herramientas, uso de tokens, coste, latencia, opiniones de usuarios y resultados de evaluación.

Planifica cómo responder a caídas del proveedor, límites de uso, retirada de modelos, actualizaciones de datos e índices y vuelta a una versión conocida.

Las aplicaciones con LLM necesitan procesos de publicación y operación como cualquier otro sistema software.

</Es>

---

# <T en="Use architecture methods to guide AI design" es="Utiliza métodos de arquitectura para guiar el diseño de IA" />
<En>

Attribute-Driven Design (ADD) can structure LLM-assisted architecture work:

1. Identify functional requirements.
2. Identify quality attributes and constraints.
3. Select architectural strategies.
4. Document decisions and trade-offs.
5. Evaluate the design with people and evidence.

LLMs can help explore options and write documentation. Architects remain responsible for critical decisions.

</En>
<Es>

El diseño guiado por atributos (ADD) puede estructurar el trabajo de arquitectura asistido por LLM:

1. Identificar requisitos funcionales.
2. Identificar atributos de calidad y restricciones.
3. Seleccionar estrategias arquitectónicas.
4. Documentar decisiones y compromisos.
5. Evaluar el diseño con personas y evidencias.

Los LLM pueden ayudar a explorar opciones y redactar documentación. Los arquitectos siguen siendo responsables de las decisiones críticas.

</Es>

---

# <T en="Architectural decisions need evidence" es="Las decisiones arquitectónicas necesitan evidencias" />
<En>

An Architecture Decision Record (ADR) should capture:

- Context: what problem are we solving?
- Decision: what did we choose?
- Alternatives: what else did we consider?
- Consequences: what improves and what becomes harder?
- Evidence: how did we evaluate the choice?

LLMs can draft or recover rationale. Review it before accepting it as project knowledge.

</En>
<Es>

Un registro de decisiones arquitectónicas (ADR) debe recoger:

- Contexto: ¿qué problema queremos resolver?
- Decisión: ¿qué hemos elegido?
- Alternativas: ¿qué otras opciones consideramos?
- Consecuencias: ¿qué mejora y qué se complica?
- Evidencias: ¿cómo evaluamos la elección?

Los LLM pueden redactar o recuperar la justificación. Revísala antes de aceptarla como conocimiento del proyecto.

</Es>

---

# <T en="Case study: a university course assistant" es="Caso práctico: asistente de una asignatura universitaria" />
<En>

**Requirements**

- Answer using course material and show citations.
- Respect student access rights.
- Support document updates.
- Escalate uncertain questions.
- Meet cost and latency targets.

**Possible first design**

Web UI and API, identity and access control, RAG, model gateway, output validation, citations, monitoring, and feedback.

Do not start with multiple agents. First test whether this design meets the requirements.

</En>
<Es>

**Requisitos**

- Responder con material docente y mostrar citas.
- Respetar los derechos de acceso del alumnado.
- Admitir actualizaciones de documentos.
- Escalar preguntas inciertas.
- Cumplir objetivos de coste y latencia.

**Posible diseño inicial**

Interfaz web y API, identidad y control de acceso, RAG, pasarela de modelos, validación de salidas, citas, monitorización y opiniones.

No empieces con varios agentes. Primero comprueba si este diseño satisface los requisitos.

</Es>

---

# <T en="Design exercise" es="Ejercicio de diseño" />
<En>

A new requirement arrives:

> The assistant must explain how topics in different courses are related and create a study plan for each student.

Discuss:

1. Is vector RAG enough?
2. Would a knowledge graph help?
3. Does study-plan generation need an agent?
4. Which actions require student approval?
5. What tests show that the system works?
6. Which quality attributes may become harder to satisfy?

Choose the simplest architecture that meets the requirements.

</En>
<Es>

Llega un nuevo requisito:

> El asistente debe explicar cómo se relacionan temas de distintas asignaturas y crear un plan de estudio para cada estudiante.

Debatid:

1. ¿Es suficiente RAG vectorial?
2. ¿Ayudaría un grafo de conocimiento?
3. ¿La generación del plan de estudio necesita un agente?
4. ¿Qué acciones requieren aprobación del estudiante?
5. ¿Qué pruebas demuestran que el sistema funciona?
6. ¿Qué atributos de calidad pueden ser más difíciles de satisfacer?

Elegid la arquitectura más sencilla que cumpla los requisitos.

</Es>

---

# <T en="Key takeaways" es="Ideas clave" />
<En>

- An LLM is one component in a software system.
- Requirements and quality attributes drive architecture.
- RAG connects models to external data; GraphRAG adds relationships.
- Workflows are easier to control than autonomous agents.
- Agentic patterns are reusable design choices, not a reason to add autonomy everywhere.
- Evals make quality measurable and support continuous improvement.
- Security, observability, and versioning are essential.
- Human engineers remain responsible for architecture decisions.

**Good AI products need good software engineering.**

</En>
<Es>

- Un LLM es un componente de un sistema software.
- Los requisitos y atributos de calidad guían la arquitectura.
- RAG conecta modelos con datos externos; GraphRAG añade relaciones.
- Los flujos de trabajo son más fáciles de controlar que los agentes autónomos.
- Los patrones agénticos son decisiones de diseño reutilizables, no una razón para añadir autonomía a todo.
- Las evals hacen medible la calidad y permiten mejorar continuamente.
- La seguridad, observabilidad y gestión de versiones son esenciales.
- Los ingenieros siguen siendo responsables de las decisiones arquitectónicas.

**Los buenos productos de IA necesitan buena ingeniería del software.**

</Es>

---

# <T en="Selected research: software architecture" es="Investigación seleccionada: arquitectura software" />
<En>

- Esposito et al. (2026). [Generative AI for Software Architecture: Applications, Challenges, and Future Directions](https://doi.org/10.1016/j.jss.2025.112607). *Journal of Systems and Software*.
- Cervantes, Kazman & Cai (2026). [Better Together: An LLM-Assisted Approach to Designing Software Architectures Using Attribute-Driven Design](https://doi.org/10.1109/TSE.2026.3706446). *IEEE Transactions on Software Engineering*.
- Calamo et al. (2026). [From User Stories to Architectures: Using LLM-Powered Agents to Design and Improve Microservice-Based Software](https://doi.org/10.1109/MS.2026.3668669). *IEEE Software*.
- Zhou et al. (2026). [Using LLMs in Generating Design Rationale for Software Architecture Decisions](https://doi.org/10.1145/3785010). *ACM TOSEM*.
- Su et al. (2026). [Evaluating Large Language Models for Detecting Architectural Decision Violations](https://doi.org/10.1109/ICSA66085.2026.00007). *IEEE ICSA*.

</En>
<Es>

- Esposito et al. (2026). [Generative AI for Software Architecture: Applications, Challenges, and Future Directions](https://doi.org/10.1016/j.jss.2025.112607). *Journal of Systems and Software*.
- Cervantes, Kazman y Cai (2026). [Better Together: An LLM-Assisted Approach to Designing Software Architectures Using Attribute-Driven Design](https://doi.org/10.1109/TSE.2026.3706446). *IEEE Transactions on Software Engineering*.
- Calamo et al. (2026). [From User Stories to Architectures: Using LLM-Powered Agents to Design and Improve Microservice-Based Software](https://doi.org/10.1109/MS.2026.3668669). *IEEE Software*.
- Zhou et al. (2026). [Using LLMs in Generating Design Rationale for Software Architecture Decisions](https://doi.org/10.1145/3785010). *ACM TOSEM*.
- Su et al. (2026). [Evaluating Large Language Models for Detecting Architectural Decision Violations](https://doi.org/10.1109/ICSA66085.2026.00007). *IEEE ICSA*.

La revisión de Esposito et al. es multivocal: incluye literatura académica y literatura gris.

</Es>

---

# <T en="Selected research: RAG, agents, and engineering" es="Investigación seleccionada: RAG, agentes e ingeniería" />
<En>

- Peng et al. (2025). [Graph Retrieval-Augmented Generation: A Survey](https://doi.org/10.1145/3777378). *ACM Transactions on Information Systems*.
- He, Treude & Lo (2025). [LLM-Based Multi-Agent Systems for Software Engineering: Literature Review, Vision, and the Road Ahead](https://doi.org/10.1145/3712003). *ACM TOSEM*.
- De Oliveira et al. (2026, online). [Developing LLM-Based Multi-Agent Systems in Software Engineering: A Mixed-Method Experience Report](https://doi.org/10.1007/s10664-026-10955-8). *Empirical Software Engineering*.
- Hu et al. (2026). [Assessing and Advancing Benchmarks for Evaluating Large Language Models in Software Engineering Tasks](https://doi.org/10.1145/3786771). *ACM TOSEM*.
- Zhao et al. (2026). [MaCTG: Multi-Agent Collaborative Thought Graph for Automatic Programming](https://doi.org/10.1145/3744916.3773221). *ICSE 2026*.

</En>
<Es>

- Peng et al. (2025). [Graph Retrieval-Augmented Generation: A Survey](https://doi.org/10.1145/3777378). *ACM Transactions on Information Systems*.
- He, Treude y Lo (2025). [LLM-Based Multi-Agent Systems for Software Engineering: Literature Review, Vision, and the Road Ahead](https://doi.org/10.1145/3712003). *ACM TOSEM*.
- De Oliveira et al. (2026, publicación en línea). [Developing LLM-Based Multi-Agent Systems in Software Engineering: A Mixed-Method Experience Report](https://doi.org/10.1007/s10664-026-10955-8). *Empirical Software Engineering*.
- Hu et al. (2026). [Assessing and Advancing Benchmarks for Evaluating Large Language Models in Software Engineering Tasks](https://doi.org/10.1145/3786771). *ACM TOSEM*.
- Zhao et al. (2026). [MaCTG: Multi-Agent Collaborative Thought Graph for Automatic Programming](https://doi.org/10.1145/3744916.3773221). *ICSE 2026*.

Algunos trabajos estudian prácticas de ingeniería del software, no solo la arquitectura de productos con LLM.

</Es>

---

# <T en="Further reading: agentic patterns and evals" es="Lecturas recomendadas: patrones agénticos y evals" />
<En>

**Agentic design patterns**

Antonio Gullí (2025). *[Agentic Design Patterns: A Hands-On Guide to Building Intelligent Systems](https://doi.org/10.1007/978-3-032-01402-3).* Springer.

**Evaluation of AI applications**

Shreya Shankar and Hamel Husain (2026). *[Evals for AI Engineers: Systematically Measuring and Improving AI Applications](https://www.oreilly.com/library/view/evals-for-ai/9798341660717/).* O'Reilly.

These slides summarise selected ideas for software engineering education. They are not a substitute for the books.

</En>
<Es>

**Patrones de diseño agéntico**

Antonio Gullí (2025). *[Agentic Design Patterns: A Hands-On Guide to Building Intelligent Systems](https://doi.org/10.1007/978-3-032-01402-3).* Springer.

**Evaluación de aplicaciones de IA**

Shreya Shankar y Hamel Husain (2026). *[Evals for AI Engineers: Systematically Measuring and Improving AI Applications](https://www.oreilly.com/library/view/evals-for-ai/9798341660717/).* O'Reilly.

Estas diapositivas resumen ideas seleccionadas con fines docentes. No sustituyen a los libros.

</Es>

---

# <T en="Discussion" es="Debate" />
<En>

**Where should the engineer draw the boundary?**

Which parts of an AI-enabled product should be deterministic software, model-driven, agent-controlled, or reviewed by a human?

There is no universal answer. The architecture should make the boundary explicit and testable.

</En>
<Es>

**¿Dónde debe situar el ingeniero los límites?**

¿Qué partes de un producto basado en IA deben ser software determinista, estar dirigidas por un modelo, controladas por agentes o revisadas por una persona?

No existe una respuesta universal. La arquitectura debe hacer explícitos esos límites y permitir probarlos.

</Es>

---

# <T en="Appendix: key terms" es="Apéndice: términos clave" />
<En>

| Term | Meaning |
|---|---|
| LLM | Large Language Model |
| Token | Unit of text processed by a model |
| Embedding | Vector representation of data |
| RAG | Retrieval-Augmented Generation |
| GraphRAG | RAG that uses graph structure |
| Tool calling | Model requests an external function |
| Workflow | Developer-defined sequence of steps |
| Agent | Model-driven system that chooses actions |
| Orchestrator | Component that coordinates execution |
| ADR | Architecture Decision Record |
| Eval | Repeatable evaluation of application behaviour |

</En>
<Es>

| Término | Significado |
|---|---|
| LLM | Gran modelo de lenguaje |
| Token | Unidad de texto procesada por un modelo |
| Embedding | Representación vectorial de datos |
| RAG | Generación aumentada por recuperación |
| GraphRAG | RAG que utiliza estructura de grafo |
| Llamada a herramientas | El modelo solicita una función externa |
| Flujo de trabajo | Secuencia de pasos definida por el desarrollador |
| Agente | Sistema dirigido por un modelo que elige acciones |
| Orquestador | Componente que coordina la ejecución |
| ADR | Registro de decisiones arquitectónicas |
| Eval | Evaluación repetible del comportamiento de una aplicación |

</Es>
