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

- Describe how software development approaches evolve
- Explain how an LLM is built and its role in a software system
- Read a reference architecture for an LLM application
- Select RAG, GraphRAG, workflows or agents
- Connect agents to tools with MCP and skills
- Recognise agentic design patterns
- Design evaluations for AI applications
- Discuss how AI changes the work of software engineers

</En>
<Es>

- Describir cómo evolucionan los enfoques de desarrollo de software
- Explicar cómo se construye un LLM y su papel en un sistema software
- Interpretar una arquitectura de referencia para una aplicación con LLM
- Elegir entre RAG, GraphRAG, flujos de trabajo o agentes
- Conectar agentes con herramientas mediante MCP y *skills*
- Reconocer patrones de diseño agéntico
- Diseñar evaluaciones para aplicaciones de IA
- Debatir cómo cambia la IA el trabajo de los ingenieros de software

</Es>

---

# <T en="Two relations between AI and software engineering" es="Dos relaciones entre IA e ingeniería del software" />

<En>

- **AI for software engineering**
  - AI helps engineers to do their work
  - Requirements, design, code, tests, review, maintenance
- **Software engineering for AI systems**
  - Engineers build products that contain AI components
  - LLMs, retrieval, tools, agents, evaluations
- This lecture is mainly about the second relation
  - The last part is about the first relation

</En>
<Es>

- **IA para la ingeniería del software**
  - La IA ayuda a los ingenieros en su trabajo
  - Requisitos, diseño, código, pruebas, revisión, mantenimiento
- **Ingeniería del software para sistemas de IA**
  - Los ingenieros construyen productos con componentes de IA
  - LLM, recuperación, herramientas, agentes, evaluaciones
- Esta clase trata principalmente la segunda relación
  - La última parte trata la primera relación

</Es>

---
layout: section
---

# <T en="From programming to AI agents" es="De la programación a los agentes de IA" />

---

# <T en="Evolution of software development" es="Evolución del desarrollo de software" />

<div class="text-sm">

<En>

| Period | Approach | Main idea |
|---|---|---|
| 1950s | Machine code, assembler | Program the hardware directly |
| 1960s | High-level languages, NATO conference (1968) | Software engineering starts as a discipline |
| 1970s | Structured programming, waterfall | Control complexity with structure and phases |
| 1980s–1990s | Object orientation, CASE tools, UML | Model the problem domain |
| 2000s | Agile methods, open source | Short iterations and fast feedback |
| 2010s | DevOps, cloud, continuous delivery | Automate build, test and deployment |
| 2020s | AI assistants and coding agents | Generate code from intent |

**Each step increases the level of abstraction.**

</En>
<Es>

| Periodo | Enfoque | Idea principal |
|---|---|---|
| Años 50 | Código máquina, ensamblador | Programar el *hardware* directamente |
| Años 60 | Lenguajes de alto nivel, conferencia de la OTAN (1968) | Nace la ingeniería del software como disciplina |
| Años 70 | Programación estructurada, cascada | Controlar la complejidad con estructura y fases |
| Años 80–90 | Orientación a objetos, herramientas CASE, UML | Modelar el dominio del problema |
| Años 2000 | Métodos ágiles, código abierto | Iteraciones cortas y realimentación rápida |
| Años 2010 | DevOps, nube, entrega continua | Automatizar construcción, pruebas y despliegue |
| Años 2020 | Asistentes de IA y agentes de programación | Generar código a partir de la intención |

**Cada paso aumenta el nivel de abstracción.**

</Es>

</div>

---

# <T en="Programming in natural language: an old goal" es="Programar en lenguaje natural: un objetivo antiguo" />

<div class="text-sm">

<En>

| Approach | Period | Promise | Result |
|---|---|---|---|
| COBOL | 1959 | Code similar to English, for business users | Programmers still write the code |
| 4GL (fourth-generation languages) | 1970s–1980s | Programs without programmers (SQL, report generators) | Good for narrow domains |
| MDA (Model-Driven Architecture) | 2001 | Generate code from models | Models become as complex as code |
| Low-code / no-code | 2010s | Applications without code | Simple applications, vendor lock-in |
| Spec-driven development | 2025– | Agents generate code from specifications | Open question |

**Each attempt moves the problem: we still need a precise specification.**

</En>
<Es>

| Enfoque | Periodo | Promesa | Resultado |
|---|---|---|---|
| COBOL | 1959 | Código parecido al inglés, para usuarios de negocio | Los programadores siguen escribiendo el código |
| 4GL (lenguajes de cuarta generación) | Años 70–80 | Programas sin programadores (SQL, generadores de informes) | Útiles en dominios concretos |
| MDA (*Model-Driven Architecture*) | 2001 | Generar código a partir de modelos | Los modelos son tan complejos como el código |
| *Low-code* / *no-code* | Años 2010 | Aplicaciones sin código | Aplicaciones sencillas, dependencia del proveedor |
| Desarrollo guiado por especificaciones (*spec-driven*) | 2025– | Los agentes generan código desde especificaciones | Pregunta abierta |

**Cada intento desplaza el problema: seguimos necesitando una especificación precisa.**

</Es>

</div>

---

# <T en="Two classic warnings" es="Dos advertencias clásicas" />

<En>

<div class="grid grid-cols-2 gap-8">
<div>

**Peter Naur (1985)**<br>*Programming as Theory Building*

- A program is a theory in the minds of its programmers
- Code and documents do not contain all the theory
- A program "dies" when its team leaves
- With AI: code without a theory gives comprehension debt

</div>
<div>

**Edsger W. Dijkstra (1978)**<br>*On the foolishness of "natural language programming"*

- Natural language is ambiguous
- A formal notation is an advantage, not a problem
- Formal notations make errors visible
- With AI: specifications, types and tests must be precise

</div>
</div>

**AI changes who writes the code. It does not remove the need for a theory and a precise specification.**

</En>
<Es>

<div class="grid grid-cols-2 gap-8">
<div>

**Peter Naur (1985)**<br>*Programming as Theory Building*

- Un programa es una teoría en la mente de sus programadores
- El código y los documentos no contienen toda la teoría
- Un programa "muere" cuando su equipo se va
- Con IA: código sin teoría produce deuda de comprensión

</div>
<div>

**Edsger W. Dijkstra (1978)**<br>*On the foolishness of "natural language programming"*

- El lenguaje natural es ambiguo
- Una notación formal es una ventaja, no un problema
- Las notaciones formales hacen visibles los errores
- Con IA: especificaciones, tipos y pruebas deben ser precisos

</div>
</div>

**La IA cambia quién escribe el código. No elimina la necesidad de una teoría y de una especificación precisa.**

</Es>

---

# <T en="A short history of AI" es="Breve historia de la IA" />

<En>

- **1950s–1980s:** symbolic AI and first neural networks
- **1990s–2010s:** statistical machine learning
- **2012:** deep learning improves image recognition
- **2017:** Transformer architecture
- **2020–2022:** large language models (LLMs) become usable
- **2023–today:** RAG, tool use, agents, coding agents
- Key change for engineers
  - General-purpose models are available through APIs

</En>
<Es>

- **1950–1980:** IA simbólica y primeras redes neuronales
- **1990–2010:** aprendizaje automático estadístico
- **2012:** el aprendizaje profundo mejora el reconocimiento de imágenes
- **2017:** arquitectura *Transformer*
- **2020–2022:** los grandes modelos de lenguaje (LLM) se pueden usar
- **2023–hoy:** RAG, uso de herramientas, agentes, agentes de programación
- Cambio clave para los ingenieros
  - Hay modelos de propósito general disponibles mediante API

</Es>

---

# <T en="Evolution of AI coding strategies" es="Evolución de las estrategias de programación con IA" />

<div class="grid grid-cols-[1fr_2fr] gap-6 items-center">
<div>

<En>

- Code completions
- Chat-based programming
- Vibe coding
- Coding agents
- Agent clusters
- Agent fleets
- Traditional programming decreases

</En>
<Es>

- Completado de código
- Programación con chat
- *Vibe coding*
- Agentes de programación
- Grupos de agentes (*clusters*)
- Flotas de agentes (*fleets*)
- La programación tradicional disminuye

</Es>

</div>
<div>

<img src="/images/evolution-of-ai-coding-strategies.webp" class="w-full" />

</div>
</div>

<div class="text-xs opacity-70 mt-2">

<T en="Source" es="Fuente" />: Steve Yegge (2025). [Revenge of the junior developer](https://sourcegraph.com/blog/revenge-of-the-junior-developer). Sourcegraph blog.

</div>

---
layout: section
---

# <T en="Large language models" es="Grandes modelos de lenguaje" />

---

# <T en="What is an LLM?" es="¿Qué es un LLM?" />

<En>

- **Large Language Model**
  - A neural network trained on very large amounts of text
- It predicts the next *token*
  - A token is a word, a part of a word or a symbol
  - It generates the output one token at a time
- An LLM is **one component** of a system
  - It is not the full architecture

</En>
<Es>

- **Gran modelo de lenguaje** (*Large Language Model*)
  - Red neuronal entrenada con cantidades muy grandes de texto
- Predice el siguiente *token*
  - Un *token* es una palabra, parte de una palabra o un símbolo
  - Genera la salida *token* a *token*
- Un LLM es **un componente** del sistema
  - No es la arquitectura completa

</Es>

```mermaid {scale: 0.9}
flowchart LR
    A[<T en="Input text" es="Texto de entrada" />] --> B[<T en="Tokenizer" es="Tokenizador" />]
    B --> C[<T en="Transformer model" es="Modelo Transformer" />]
    C --> D[<T en="Next token" es="Siguiente token" />]
    D -->|<T en="repeat" es="repetir" />| C
    D --> E[<T en="Output text" es="Texto de salida" />]
```

---

# <T en="Transformer: what an engineer must know" es="Transformer: qué debe saber un ingeniero" />

<En>

- **Attention** combines information from all tokens in the context
- Cost increases with the size of the context
  - More tokens → more latency and more cost
- You do not need to implement a Transformer
  - You must know its limits and costs

</En>
<Es>

- La **atención** combina información de todos los *tokens* del contexto
- El coste aumenta con el tamaño del contexto
  - Más *tokens* → más latencia y más coste
- No es necesario implementar un *Transformer*
  - Es necesario conocer sus límites y costes

</Es>

---

# <T en="How an LLM is built" es="Cómo se construye un LLM" />

<En>

- **Training:** adjust the parameters of the model to reduce its prediction errors
- **Pre-training:** predict the next token in very large amounts of text → base model
- **Fine-tuning:** train on examples of instructions and good answers
- **RLHF:** learn from human preferences → assistant model

</En>
<Es>

- **Entrenamiento:** ajustar los parámetros del modelo para reducir sus errores de predicción
- **Preentrenamiento:** predecir el siguiente *token* en cantidades muy grandes de texto → modelo base
- **Ajuste fino** (*fine-tuning*): entrenar con ejemplos de instrucciones y buenas respuestas
- **RLHF:** aprender de las preferencias humanas → modelo asistente

</Es>

<DragDiagram :width="980" :height="270" :box-width="130" :nodes="[
  { id: 'data', en: 'Data sources: web, books, code', es: 'Fuentes de datos: web, libros, código', x: 75, y: 50, kind: 'data' },
  { id: 'clean', en: 'Filter and clean the data', es: 'Filtrar y limpiar los datos', x: 282, y: 50 },
  { id: 'pre', en: 'Pre-training: predict the next token', es: 'Preentrenamiento: predecir el siguiente token', x: 490, y: 50 },
  { id: 'base', en: 'Base model', es: 'Modelo base', x: 698, y: 50, kind: 'model' },
  { id: 'sft', en: 'Supervised fine-tuning (SFT)', es: 'Ajuste fino supervisado (SFT)', x: 905, y: 50 },
  { id: 'humans', en: 'Human annotators', es: 'Anotadores humanos', x: 905, y: 210, kind: 'human' },
  { id: 'rlhf', en: 'RLHF', es: 'RLHF', x: 698, y: 210 },
  { id: 'assistant', en: 'Assistant model', es: 'Modelo asistente', x: 490, y: 210, kind: 'model' },
  { id: 'eval', en: 'Evaluation and red teaming', es: 'Evaluación y red teaming', x: 282, y: 210 },
  { id: 'deploy', en: 'Deployment', es: 'Despliegue', x: 75, y: 210 },
]" :links="[
  { from: 'data', to: 'clean' }, { from: 'clean', to: 'pre' }, { from: 'pre', to: 'base' }, { from: 'base', to: 'sft' },
  { from: 'humans', to: 'sft', en: 'examples', es: 'ejemplos' }, { from: 'sft', to: 'rlhf' },
  { from: 'humans', to: 'rlhf', en: 'preferences', es: 'preferencias' },
  { from: 'rlhf', to: 'assistant' }, { from: 'assistant', to: 'eval' }, { from: 'eval', to: 'deploy' },
]" />

<div class="text-xs opacity-60 text-right"><T en="Drag the boxes to move them" es="Arrastra las cajas para moverlas" /></div>

---

# <T en="Training data" es="Datos de entrenamiento" />

<En>

- Sources
  - Public web pages (for example, Common Crawl), books, articles, source code
  - Licensed data and data from users
  - Examples written by human annotators
  - Synthetic data, generated by other models
- Quality is more important than quantity
  - Remove duplicates, spam, toxic text and personal data
- Problems
  - Bias, copyright and licences
  - Test data in the training data (*contamination*)
  - Training cut-off date

**The model learns what is in the data, also its errors and its biases.**

</En>
<Es>

- Fuentes
  - Páginas web públicas (por ejemplo, Common Crawl), libros, artículos, código fuente
  - Datos con licencia y datos de usuarios
  - Ejemplos escritos por anotadores humanos
  - Datos sintéticos, generados por otros modelos
- La calidad es más importante que la cantidad
  - Eliminar duplicados, *spam*, texto tóxico y datos personales
- Problemas
  - Sesgos, derechos de autor y licencias
  - Datos de prueba dentro de los datos de entrenamiento (*contaminación*)
  - Fecha de corte del entrenamiento

**El modelo aprende lo que hay en los datos, también sus errores y sus sesgos.**

</Es>

---

# <T en="RLHF: learning from human feedback" es="RLHF: aprender de la opinión humana" />

<En>

- **RLHF:** Reinforcement Learning from Human Feedback
  1. The model writes two or more answers to a prompt
  2. Humans select the better answer
  3. A **reward model** learns these preferences
  4. Reinforcement learning changes the model to get a high reward
- Variants: DPO (no reward model), RLAIF and Constitutional AI (feedback from an AI with written principles)

</En>
<Es>

- **RLHF:** aprendizaje por refuerzo a partir de opiniones humanas (*Reinforcement Learning from Human Feedback*)
  1. El modelo escribe dos o más respuestas a un *prompt*
  2. Las personas eligen la mejor respuesta
  3. Un **modelo de recompensa** aprende esas preferencias
  4. El aprendizaje por refuerzo cambia el modelo para obtener una recompensa alta
- Variantes: DPO (sin modelo de recompensa), RLAIF e IA constitucional (opiniones de una IA con principios escritos)

</Es>

<DragDiagram :height="210" :nodes="[
  { id: 'prompt', en: 'Prompt', es: 'Prompt', x: 85, y: 50, kind: 'data' },
  { id: 'model', en: 'Model writes answers A and B', es: 'El modelo escribe las respuestas A y B', x: 290, y: 50, kind: 'model' },
  { id: 'human', en: 'Human selects the better answer', es: 'Una persona elige la mejor respuesta', x: 500, y: 50, kind: 'human' },
  { id: 'reward', en: 'Reward model', es: 'Modelo de recompensa', x: 710, y: 50, kind: 'model' },
  { id: 'rl', en: 'Reinforcement learning', es: 'Aprendizaje por refuerzo', x: 500, y: 170 },
]" :links="[
  { from: 'prompt', to: 'model' }, { from: 'model', to: 'human' },
  { from: 'human', to: 'reward', en: 'preferences', es: 'preferencias' },
  { from: 'reward', to: 'rl', en: 'score', es: 'puntuación' },
  { from: 'rl', to: 'model', en: 'update', es: 'actualizar' },
]" />

---

# <T en="Alignment" es="Alineamiento" />

<En>

- **Alignment:** make the model behave as people intend
  - Helpful, honest and harmless
- Techniques
  - Fine-tuning, RLHF, Constitutional AI
  - Written model specifications
  - Red teaming: people try to make the model fail
- Problems
  - **Reward hacking:** the model optimises the reward, not the real goal
  - **Sycophancy:** the model agrees with the user to get approval
  - **Jailbreaks:** prompts that avoid the safety rules

**The alignment of a model is not a security control: keep validation in the application.**

</En>
<Es>

- **Alineamiento** (*alignment*): conseguir que el modelo se comporte como las personas quieren
  - Útil, honesto e inofensivo
- Técnicas
  - Ajuste fino, RLHF, IA constitucional
  - Especificaciones escritas del modelo
  - *Red teaming*: personas que intentan hacer fallar al modelo
- Problemas
  - ***Reward hacking*:** el modelo optimiza la recompensa, no el objetivo real
  - **Complacencia** (*sycophancy*): el modelo da la razón al usuario para obtener su aprobación
  - ***Jailbreaks*:** *prompts* que evitan las reglas de seguridad

**El alineamiento de un modelo no es un control de seguridad: mantén la validación en la aplicación.**

</Es>

---

# <T en="Model limits are system constraints" es="Los límites del modelo son restricciones del sistema" />

<En>

| Model property | Impact on the system |
|---|---|
| Context window | Limits input and history |
| Output length | Latency and cost |
| Model size | Hosting and hardware |
| Non-deterministic output | Validation and tests |
| Training cut-off date | No recent or private data |
| Hallucinations | Answers can be false |
| Provider API | External dependency |

**The model is not a deterministic business rule.**

</En>
<Es>

| Propiedad del modelo | Impacto en el sistema |
|---|---|
| Ventana de contexto | Limita la entrada y el historial |
| Longitud de salida | Latencia y coste |
| Tamaño del modelo | Alojamiento y *hardware* |
| Salida no determinista | Validación y pruebas |
| Fecha de corte del entrenamiento | Sin datos recientes ni privados |
| Alucinaciones | Las respuestas pueden ser falsas |
| API del proveedor | Dependencia externa |

**El modelo no es una regla de negocio determinista.**

</Es>

---

# <T en="Grounding" es="Fundamentación (grounding)" />

<En>

- **Grounding:** connect the answer to trusted sources of facts
  - The model can generate false text that looks correct (*hallucination*)
- Ways to ground an answer
  - Add documents to the context (RAG)
  - Call tools: databases, APIs, search
  - Show citations to the sources
- Check that each claim has support in a source
  - Give no answer when there is no source

</En>
<Es>

- **Fundamentación** (*grounding*): conectar la respuesta con fuentes de hechos fiables
  - El modelo puede generar texto falso que parece correcto (*alucinación*)
- Formas de fundamentar una respuesta
  - Añadir documentos al contexto (RAG)
  - Llamar a herramientas: bases de datos, API, búsquedas
  - Mostrar citas a las fuentes
- Comprobar que cada afirmación tiene apoyo en una fuente
  - No responder si no hay fuente

</Es>

```mermaid {scale: 0.85}
flowchart LR
    Q[<T en="Question" es="Pregunta" />] --> S[<T en="Find sources" es="Buscar fuentes" />]
    S --> M[LLM]
    Q --> M
    M --> C{<T en="Claims supported?" es="¿Afirmaciones con apoyo?" />}
    C -->|<T en="yes" es="sí" />| A[<T en="Answer with citations" es="Respuesta con citas" />]
    C -->|<T en="no" es="no" />| N[<T en="No answer or ask a human" es="Sin respuesta o consultar a una persona" />]
```

---
layout: section
---

# <T en="From requirements to architecture" es="De los requisitos a la arquitectura" />

---

# <T en="Start with requirements, not with an agent" es="Empieza por los requisitos, no por un agente" />

<En>

- Example: an assistant for a university course
- Requirements
  - Answer questions about the course material
  - Show the source documents
  - Respect access permissions
  - Identify questions that it cannot answer
  - Accept updates to the material
  - Keep response time and cost low
- These requirements drive the architecture

</En>
<Es>

- Ejemplo: un asistente para una asignatura universitaria
- Requisitos
  - Responder preguntas sobre el material de la asignatura
  - Mostrar los documentos fuente
  - Respetar los permisos de acceso
  - Identificar las preguntas que no puede responder
  - Admitir cambios en el material
  - Mantener bajos el tiempo de respuesta y el coste
- Estos requisitos guían la arquitectura

</Es>

---

# <T en="Architecture drivers" es="Factores que guían la arquitectura" />

<En>

| Driver | Example | Design decision |
|---|---|---|
| Correctness | Answers use course sources | Retrieval and citations |
| Security | Students see only allowed content | Access control |
| Performance | Answer in seconds | Cache and model selection |
| Availability | The provider can fail | Timeouts and fallback |
| Modifiability | Models change | Model gateway |
| Cost | Usage has a budget | Token limits and routing |

</En>
<Es>

| Factor | Ejemplo | Decisión de diseño |
|---|---|---|
| Corrección | Respuestas basadas en fuentes | Recuperación y citas |
| Seguridad | Cada alumno ve solo contenido permitido | Control de acceso |
| Rendimiento | Respuesta en segundos | Caché y selección de modelo |
| Disponibilidad | El proveedor puede fallar | Tiempos límite y alternativa |
| Modificabilidad | Los modelos cambian | Pasarela de modelos |
| Coste | El uso tiene un presupuesto | Límites de *tokens* y enrutamiento |

</Es>

---

# <T en="Reference architecture for an LLM application" es="Arquitectura de referencia para una aplicación con LLM" />

<En>

- The orchestrator controls the flow
- Security and business rules are **outside** the model

</En>
<Es>

- El orquestador controla el flujo
- La seguridad y las reglas de negocio están **fuera** del modelo

</Es>

```mermaid {scale: 0.6}
flowchart LR
    U[<T en="User" es="Usuario" />] --> API[<T en="Application API" es="API de la aplicación" />]
    API --> AUTH[<T en="Identity and access control" es="Identidad y control de acceso" />]
    AUTH --> ORCH[<T en="Orchestrator" es="Orquestador" />]
    ORCH --> CTX[<T en="Context builder" es="Constructor de contexto" />]
    CTX --> GW[<T en="Model gateway" es="Pasarela de modelos" />]
    GW --> LLM[LLM]
    ORCH --> RET[<T en="Retrieval service" es="Servicio de recuperación" />]
    RET --> DOC[(<T en="Documents and index" es="Documentos e índice" />)]
    ORCH --> TOOLS[<T en="Approved tools" es="Herramientas autorizadas" />]
    ORCH --> VAL[<T en="Output validation" es="Validación de salida" />]
    VAL --> API
    ORCH --> OBS[<T en="Logs, metrics, traces" es="Registros, métricas, trazas" />]
```

---

# <T en="Separate the responsibilities" es="Separa las responsabilidades" />

<En>

- **API:** receives requests and sends responses
- **Identity service:** identifies the user
- **Orchestrator:** controls the application flow
- **Retrieval service:** finds relevant information
- **Model gateway:** hides the model provider
- **Tool adapters:** give access to approved actions
- **Validation:** checks outputs and actions
- **Observability:** records what happens
- Separation of concerns, applied to AI applications

</En>
<Es>

- **API:** recibe peticiones y envía respuestas
- **Servicio de identidad:** identifica al usuario
- **Orquestador:** controla el flujo de la aplicación
- **Servicio de recuperación:** busca información relevante
- **Pasarela de modelos:** oculta el proveedor del modelo
- **Adaptadores de herramientas:** dan acceso a acciones autorizadas
- **Validación:** comprueba salidas y acciones
- **Observabilidad:** registra lo que ocurre
- Separación de responsabilidades aplicada a aplicaciones de IA

</Es>

---

# <T en="Model gateway" es="Pasarela de modelos" />

<En>

- The application calls a gateway, not the provider
- Responsibilities
  - One interface for different models
  - Model selection and routing
  - Timeouts, retries and fallback
  - Cost tracking
- Benefit: low coupling to one provider
- Cost: one more component to deploy and monitor
  - A simple adapter can be sufficient

</En>
<Es>

- La aplicación llama a la pasarela, no al proveedor
- Responsabilidades
  - Una interfaz para modelos diferentes
  - Selección y enrutamiento de modelos
  - Tiempos límite, reintentos y alternativas
  - Control de costes
- Ventaja: bajo acoplamiento a un proveedor
- Coste: un componente más que desplegar y monitorizar
  - Un adaptador sencillo puede ser suficiente

</Es>

---

# <T en="Context engineering" es="Ingeniería del contexto" />

<En>

- The model only knows its **context**
  - Context engineering: select what goes in the context
- Types of context
  - Instructions, knowledge, memory, examples, tools, guardrails
- **Static context:** loaded on each call
  - System instructions, rule files (e.g. `AGENTS.md`)
  - Reliable but expensive
- **Dynamic context:** loaded when necessary
  - Retrieved documents, tool results, skills
- The boundary is an architecture decision
  - Review it and keep it in version control

</En>
<Es>

- El modelo solo conoce su **contexto**
  - Ingeniería del contexto: seleccionar qué entra en el contexto
- Tipos de contexto
  - Instrucciones, conocimiento, memoria, ejemplos, herramientas, barreras
- **Contexto estático:** se carga en cada llamada
  - Instrucciones del sistema, ficheros de reglas (p. ej. `AGENTS.md`)
  - Fiable pero caro
- **Contexto dinámico:** se carga cuando es necesario
  - Documentos recuperados, resultados de herramientas, *skills*
- El límite entre ambos es una decisión de arquitectura
  - Revísalo y guárdalo en el control de versiones

</Es>

---
layout: section
---

# <T en="Retrieval: RAG and GraphRAG" es="Recuperación: RAG y GraphRAG" />

---

# <T en="RAG: connect the model to your data" es="RAG: conecta el modelo con tus datos" />

<En>

- **Retrieval-Augmented Generation (RAG)**
  - Add relevant external information to the context
- Two flows
  - **Indexing:** prepare and store the documents
  - **Query:** find useful content for each question
- Use RAG for private, specific or changing data
- RAG is a common grounding technique

</En>
<Es>

- **Generación aumentada por recuperación (RAG)**
  - Añadir información externa relevante al contexto
- Dos flujos
  - **Indexación:** preparar y almacenar los documentos
  - **Consulta:** buscar contenido útil para cada pregunta
- Útil para datos privados, específicos o cambiantes
- RAG es una técnica habitual de fundamentación

</Es>

---

# <T en="RAG architecture" es="Arquitectura RAG" />

<En>

- The retrieval pipeline is a software subsystem
  - It needs tests and monitoring

</En>
<Es>

- La canalización de recuperación es un subsistema software
  - Necesita pruebas y monitorización

</Es>

```mermaid {scale: 0.52}
flowchart TB
    subgraph IDX [<T en="Indexing" es="Indexación" />]
      direction LR
      D[<T en="Documents" es="Documentos" />] --> P[<T en="Parse and clean" es="Analizar y limpiar" />]
      P --> C[<T en="Split into chunks" es="Dividir en fragmentos" />]
      C --> E[<T en="Create embeddings" es="Crear embeddings" />]
      C --> S[(<T en="Source documents" es="Documentos fuente" />)]
    end
    IDX --> V[(<T en="Vector index" es="Índice vectorial" />)]
    V --> QRY
    subgraph QRY [<T en="Query" es="Consulta" />]
      direction LR
      Q[<T en="User question" es="Pregunta del usuario" />] --> QE[<T en="Question embedding" es="Embedding de la pregunta" />]
      QE --> R[<T en="Find relevant chunks" es="Buscar fragmentos relevantes" />]
      R --> B[<T en="Build context" es="Construir contexto" />]
      Q --> B
      B --> M[LLM]
      M --> A[<T en="Answer with sources" es="Respuesta con fuentes" />]
    end
```

---

# <T en="RAG: design decisions" es="RAG: decisiones de diseño" />

<En>

| Decision | Benefit | Risk or cost |
|---|---|---|
| Chunk size | Retrieval precision | Loss of context |
| Embedding model | Semantic search | Re-index after a change |
| Vector database | Fast similarity search | Infrastructure |
| Hybrid search | Keywords + semantics | More tuning |
| Reranking | Better order | Latency and cost |
| Citations | Answers you can verify | Source tracking |

**RAG quality depends on the data and the retrieval, not only on the LLM.**

</En>
<Es>

| Decisión | Ventaja | Riesgo o coste |
|---|---|---|
| Tamaño de fragmento | Precisión de la recuperación | Pérdida de contexto |
| Modelo de *embeddings* | Búsqueda semántica | Reindexar tras un cambio |
| Base de datos vectorial | Búsqueda rápida por similitud | Infraestructura |
| Búsqueda híbrida | Palabras clave + semántica | Más ajuste |
| Reordenación (*reranking*) | Mejor orden | Latencia y coste |
| Citas | Respuestas verificables | Seguimiento de fuentes |

**La calidad de RAG depende de los datos y de la recuperación, no solo del LLM.**

</Es>

---

# <T en="GraphRAG: when relationships are important" es="GraphRAG: cuando importan las relaciones" />

<En>

- Basic RAG finds similar text chunks
- GraphRAG also stores entities and relationships
  - Example: a lecturer teaches a course
  - Example: an assignment belongs to a course
- Use it for questions that connect many documents
  - *Multi-hop* questions

</En>
<Es>

- RAG básico busca fragmentos de texto similares
- GraphRAG también almacena entidades y relaciones
  - Ejemplo: un profesor imparte una asignatura
  - Ejemplo: una práctica pertenece a una asignatura
- Útil para preguntas que conectan muchos documentos
  - Preguntas de varios saltos (*multi-hop*)

</Es>

---

# <T en="GraphRAG: architecture and trade-offs" es="GraphRAG: arquitectura y compromisos" />

<En>

<div class="grid grid-cols-2 gap-8">
<div>

**Benefits**

- Relationships across sources
- Multi-hop questions
- Global summaries

</div>
<div>

**Costs**

- Entity extraction can be wrong
- More complex indexing
- Graph maintenance
- Difficult evaluation

</div>
</div>

</En>
<Es>

<div class="grid grid-cols-2 gap-8">
<div>

**Ventajas**

- Relaciones entre fuentes
- Preguntas de varios saltos
- Resúmenes globales

</div>
<div>

**Costes**

- La extracción de entidades puede fallar
- Indexación más compleja
- Mantenimiento del grafo
- Evaluación difícil

</div>
</div>

</Es>

```mermaid {scale: 0.6}
flowchart LR
    D[<T en="Documents" es="Documentos" />] --> X[<T en="Extract entities and relations" es="Extraer entidades y relaciones" />]
    X --> G[(<T en="Knowledge graph" es="Grafo de conocimiento" />)]
    D --> C[<T en="Text chunks" es="Fragmentos de texto" />]
    C --> V[(<T en="Vector index" es="Índice vectorial" />)]
    Q[<T en="Question" es="Pregunta" />] --> R[<T en="Graph and text retrieval" es="Recuperación de grafo y texto" />]
    G --> R
    V --> R
    R --> L[LLM]
    L --> A[<T en="Answer" es="Respuesta" />]
```

---

# <T en="Select the retrieval from the question" es="Elige la recuperación según la pregunta" />

<En>

| Question | Possible approach |
|---|---|
| What is the deadline? | Keyword or vector RAG |
| What topics are in this document? | RAG |
| How are these concepts related? | GraphRAG |
| What are the themes in all the feedback? | Global GraphRAG or map-reduce |
| Find the rule and check if I can apply | RAG + rule or tool |

**The question determines the retrieval strategy.**

</En>
<Es>

| Pregunta | Enfoque posible |
|---|---|
| ¿Cuál es la fecha límite? | RAG vectorial o por palabras clave |
| ¿Qué temas hay en este documento? | RAG |
| ¿Cómo se relacionan estos conceptos? | GraphRAG |
| ¿Qué temas hay en todas las opiniones? | GraphRAG global o *map-reduce* |
| Busca la norma y comprueba si puedo solicitarlo | RAG + regla o herramienta |

**La pregunta determina la estrategia de recuperación.**

</Es>

---
layout: section
---

# <T en="Workflows, agents and tools" es="Flujos de trabajo, agentes y herramientas" />

---

# <T en="Workflow or agent?" es="¿Flujo de trabajo o agente?" />

<En>

- **Workflow:** the developer defines the steps
  - Easier to test and control
- **Agent:** the model selects some of the next steps
  - Useful when the next step depends on runtime data
- Use normal code for deterministic steps
  - Use an LLM only where language adds value

</En>
<Es>

- **Flujo de trabajo:** el desarrollador define los pasos
  - Más fácil de probar y controlar
- **Agente:** el modelo elige algunos de los pasos siguientes
  - Útil cuando el siguiente paso depende de datos en ejecución
- Usa código normal para los pasos deterministas
  - Usa un LLM solo donde el lenguaje aporta valor

</Es>

```mermaid {scale: 0.6}
flowchart TB
    subgraph AG [<T en="Agent" es="Agente" />]
      direction LR
      D[<T en="Goal" es="Objetivo" />] --> E[<T en="Model selects action" es="El modelo elige acción" />]
      E --> F[<T en="Tool" es="Herramienta" />]
      F --> G[<T en="Observe result" es="Observar resultado" />]
      G --> E
    end
    subgraph WF [<T en="Workflow" es="Flujo de trabajo" />]
      direction LR
      A[<T en="Step 1" es="Paso 1" />] --> B[<T en="Step 2" es="Paso 2" />] --> C[<T en="Step 3" es="Paso 3" />]
    end
```

---

# <T en="A controlled agent" es="Un agente controlado" />

<En>

- The model **proposes** an action
- The application checks permissions and validates the action
- Then the application executes it

**Do not give an agent unlimited access to tools or data.**

</En>
<Es>

- El modelo **propone** una acción
- La aplicación comprueba permisos y valida la acción
- Después la aplicación la ejecuta

**No des a un agente acceso ilimitado a herramientas o datos.**

</Es>

```mermaid
flowchart LR
    U[<T en="User goal" es="Objetivo del usuario" />] --> C[<T en="Agent controller" es="Controlador del agente" />]
    C --> M[LLM]
    M --> D{<T en="Proposed action" es="Acción propuesta" />}
    D -->|<T en="answer" es="responder" />| V[<T en="Validate answer" es="Validar respuesta" />]
    D -->|<T en="call tool" es="usar herramienta" />| P[<T en="Check permission and schema" es="Comprobar permiso y esquema" />]
    P --> T[<T en="Tool" es="Herramienta" />]
    T --> C
    V --> R[<T en="Response" es="Respuesta" />]
```

---

# <T en="Agent = model + harness" es="Agente = modelo + arnés" />

<En>

- The model is only one part of an agent
- The **harness** is everything around the model
  - Instructions and rule files
  - Tools and MCP servers
  - Skills
  - Memory
  - Sandboxes and permissions
  - Hooks: deterministic code at fixed points
  - Observability
- Most agent failures are harness failures
  - Debug the harness first

</En>
<Es>

- El modelo es solo una parte del agente
- El **arnés** (*harness*) es todo lo que rodea al modelo
  - Instrucciones y ficheros de reglas
  - Herramientas y servidores MCP
  - *Skills*
  - Memoria
  - Entornos aislados (*sandboxes*) y permisos
  - *Hooks*: código determinista en puntos fijos
  - Observabilidad
- La mayoría de los fallos de un agente son fallos del arnés
  - Depura primero el arnés

</Es>

---

# <T en="Model Context Protocol (MCP)" es="Model Context Protocol (MCP)" />

<En>

- Open standard (2024) to connect AI applications to tools and data
- Elements
  - **Host:** the AI application (IDE, chat, agent)
  - **Client:** one connection from the host to a server
  - **Server:** gives access to a system
- A server offers **tools**, **resources** and **prompts**
- Messages use JSON-RPC, over `stdio` or HTTP

</En>
<Es>

- Estándar abierto (2024) para conectar aplicaciones de IA con herramientas y datos
- Elementos
  - **Anfitrión** (*host*): la aplicación de IA (IDE, chat, agente)
  - **Cliente:** una conexión del anfitrión con un servidor
  - **Servidor:** da acceso a un sistema
- Un servidor ofrece **herramientas**, **recursos** y **prompts**
- Los mensajes usan JSON-RPC, sobre `stdio` o HTTP

</Es>

```mermaid {scale: 0.65}
flowchart LR
    subgraph H [<T en="Host: AI application" es="Anfitrión: aplicación de IA" />]
      L[LLM]
      C1[<T en="MCP client" es="Cliente MCP" />]
      C2[<T en="MCP client" es="Cliente MCP" />]
    end
    C1 <--> S1[<T en="MCP server: Git" es="Servidor MCP: Git" />]
    C2 <--> S2[<T en="MCP server: database" es="Servidor MCP: base de datos" />]
    S1 --> R1[(<T en="Repository" es="Repositorio" />)]
    S2 --> R2[(<T en="Database" es="Base de datos" />)]
```

---

# <T en="MCP: architecture trade-offs" es="MCP: compromisos de arquitectura" />

<En>

<div class="grid grid-cols-2 gap-8">
<div>

**Benefits**

- Reuse one server in many hosts
- Low coupling between agent and tool
- Tools are discovered at runtime
- Large ecosystem of servers

</div>
<div>

**Risks**

- Prompt injection in tool results
- Malicious tool descriptions
- Too many permissions
- Third-party servers
- Too many tools fill the context

</div>
</div>

- Controls
  - Use a list of approved servers
  - Give each server the minimum permissions
  - Ask the user before high-impact tool calls

</En>
<Es>

<div class="grid grid-cols-2 gap-8">
<div>

**Ventajas**

- Un servidor sirve para muchos anfitriones
- Bajo acoplamiento entre agente y herramienta
- Las herramientas se descubren en ejecución
- Gran ecosistema de servidores

</div>
<div>

**Riesgos**

- Inyección de *prompts* en los resultados
- Descripciones de herramientas maliciosas
- Demasiados permisos
- Servidores de terceros
- Demasiadas herramientas llenan el contexto

</div>
</div>

- Controles
  - Usa una lista de servidores autorizados
  - Da a cada servidor los permisos mínimos
  - Pregunta al usuario antes de acciones de alto impacto

</Es>

---

# <T en="Agent skills" es="Skills de agentes" />

<En>

- A **skill** is a folder with a `SKILL.md` file
  - Metadata: name and description
  - Instructions: a workflow or procedure
  - Optional scripts and reference files
- Progressive disclosure
  - At start, the agent loads only names and descriptions
  - It loads the full skill when a task needs it
- Skills give procedural knowledge
  - Examples: "review a pull request", "create a PDF"
- Open format, used by different agents

</En>
<Es>

- Una ***skill*** es una carpeta con un fichero `SKILL.md`
  - Metadatos: nombre y descripción
  - Instrucciones: un flujo de trabajo o procedimiento
  - *Scripts* y ficheros de referencia opcionales
- Carga progresiva (*progressive disclosure*)
  - Al empezar, el agente solo carga nombres y descripciones
  - Carga la *skill* completa cuando una tarea la necesita
- Las *skills* aportan conocimiento procedimental
  - Ejemplos: "revisar un *pull request*", "crear un PDF"
- Formato abierto, usado por agentes diferentes

</Es>

---

# <T en="Rules, tools, MCP and skills" es="Reglas, herramientas, MCP y skills" />

<En>

| Mechanism | It gives the agent | When loaded | Example |
|---|---|---|---|
| Rule file | Project conventions | Always | `AGENTS.md` |
| Tool | An action | Description always, call on demand | `run_tests()` |
| MCP server | A set of tools and data | When connected | GitHub server |
| Skill | A procedure | On demand | `code-review` skill |

- Put stable rules in rule files
- Put actions in tools; put procedures in skills

</En>
<Es>

| Mecanismo | Aporta al agente | Cuándo se carga | Ejemplo |
|---|---|---|---|
| Fichero de reglas | Convenciones del proyecto | Siempre | `AGENTS.md` |
| Herramienta | Una acción | Descripción siempre, llamada bajo demanda | `run_tests()` |
| Servidor MCP | Herramientas y datos | Al conectarse | Servidor de GitHub |
| *Skill* | Un procedimiento | Bajo demanda | *Skill* `code-review` |

- Pon las reglas estables en ficheros de reglas
- Pon las acciones en herramientas y los procedimientos en *skills*

</Es>

---

# <T en="Make the autonomy level explicit" es="Haz explícito el nivel de autonomía" />

<En>

| Level | Example | Control |
|---|---|---|
| Suggest | Propose a database query | The user executes it |
| Prepare | Write a draft email or code change | The user approves |
| Reversible action | Create a test branch | Logs and rollback |
| High-impact action | Change production data | Strict approval and policy |

- Least privilege
- Limits on steps, time, cost and tool calls

</En>
<Es>

| Nivel | Ejemplo | Control |
|---|---|---|
| Sugerir | Proponer una consulta a la base de datos | El usuario la ejecuta |
| Preparar | Redactar un correo o un cambio de código | El usuario aprueba |
| Acción reversible | Crear una rama de pruebas | Registros y vuelta atrás |
| Acción de alto impacto | Cambiar datos de producción | Aprobación y política estrictas |

- Mínimo privilegio
- Límites de pasos, tiempo, coste y llamadas a herramientas

</Es>

---

# <T en="One agent or many agents?" es="¿Un agente o varios?" />

<En>

- Multi-agent system: agents with different roles
  - Example: manager, researcher, analyst, writer
- Useful when tasks are independent or need different expertise
- Costs: communication, coordination, latency, money
- **A2A** (Agent2Agent): open protocol for communication between agents

**Start with one agent or a workflow. Add agents only when you measure a benefit.**

</En>
<Es>

- Sistema multiagente: agentes con funciones diferentes
  - Ejemplo: gestor, investigador, analista, redactor
- Útil si las tareas son independientes o necesitan conocimientos distintos
- Costes: comunicación, coordinación, latencia, dinero
- **A2A** (*Agent2Agent*): protocolo abierto de comunicación entre agentes

**Empieza con un agente o un flujo. Añade agentes solo si mides un beneficio.**

</Es>

```mermaid {scale: 0.7}
flowchart LR
    U[<T en="Task" es="Tarea" />] --> M[<T en="Manager" es="Gestor" />]
    M <--> R[<T en="Research agent" es="Agente investigador" />]
    M <--> A[<T en="Analysis agent" es="Agente analista" />]
    M <--> W[<T en="Writer agent" es="Agente redactor" />]
    M --> O[<T en="Final result" es="Resultado final" />]
```

---

# <T en="Blackboard pattern for multi-agent systems" es="Patrón Blackboard en sistemas multiagente" />

<En>

- We saw the *Blackboard* style in lecture 10
  - Knowledge sources add partial solutions to a shared blackboard
- In a multi-agent system
  - **Knowledge sources** → agents
  - **Blackboard** → shared state: facts, hypotheses, partial results
  - **Control** → selects the next agent from the blackboard state
- Agents do not call each other
  - Easy to add or remove agents
- Risks: concurrent writes, wrong data spreads, difficult control

</En>
<Es>

- Vimos el estilo *Blackboard* en el tema 10
  - Las fuentes de conocimiento añaden soluciones parciales a una pizarra común
- En un sistema multiagente
  - **Fuentes de conocimiento** → agentes
  - ***Blackboard*** → estado compartido: hechos, hipótesis, resultados parciales
  - **Control** → elige el siguiente agente según el estado del *blackboard*
- Los agentes no se llaman entre sí
  - Es fácil añadir o quitar agentes
- Riesgos: escrituras concurrentes, propagación de datos erróneos, control difícil

</Es>

```mermaid {scale: 0.7}
flowchart LR
    C[<T en="Control" es="Control" />] -->|<T en="activates" es="activa" />| A1[<T en="Agent: search" es="Agente: búsqueda" />]
    C -->|<T en="activates" es="activa" />| A2[<T en="Agent: analysis" es="Agente: análisis" />]
    C -->|<T en="activates" es="activa" />| A3[<T en="Agent: review" es="Agente: revisión" />]
    A1 <--> B[(Blackboard)]
    A2 <--> B
    A3 <--> B
    B -->|<T en="state" es="estado" />| C
```

---
layout: section
---

# <T en="Agentic design patterns" es="Patrones de diseño agéntico" />

---

# <T en="A pattern catalogue for agentic systems" es="Catálogo de patrones para sistemas agénticos" />

<En>

- Antonio Gullí: *Agentic Design Patterns* (2025)
- A pattern: a recurrent problem and a structure to solve it
- Patterns with an effect on the architecture
  - **Control flow:** chaining, routing, parallelization, planning
  - **Capabilities:** tool use, retrieval, memory
  - **Reliability:** reflection, recovery, guardrails, human review
  - **Efficiency:** resource-aware optimization

</En>
<Es>

- Antonio Gullí: *Agentic Design Patterns* (2025)
- Un patrón: un problema recurrente y una estructura para resolverlo
- Patrones con efecto en la arquitectura
  - **Flujo de control:** encadenamiento, enrutamiento, paralelización, planificación
  - **Capacidades:** uso de herramientas, recuperación, memoria
  - **Fiabilidad:** reflexión, recuperación ante fallos, barreras, revisión humana
  - **Eficiencia:** optimización según los recursos

</Es>

---

# <T en="Chaining, routing and parallelization" es="Encadenamiento, enrutamiento y paralelización" />

<En>

| Pattern | Use it when | Example |
|---|---|---|
| Prompt chaining | The steps have a known order | Extract facts, then summarise |
| Routing | Inputs need different paths | Send billing questions to billing logic |
| Parallelization | Tasks are independent | Check many documents at the same time |

**Question:** can a deterministic workflow solve the problem?

</En>
<Es>

| Patrón | Cuándo usarlo | Ejemplo |
|---|---|---|
| Encadenamiento | Los pasos tienen un orden conocido | Extraer hechos y después resumir |
| Enrutamiento | Las entradas necesitan rutas distintas | Enviar consultas de facturación a su lógica |
| Paralelización | Las tareas son independientes | Revisar muchos documentos a la vez |

**Pregunta:** ¿puede un flujo determinista resolver el problema?

</Es>

```mermaid {scale: 0.65}
flowchart LR
    A[<T en="Request" es="Petición" />] --> B{<T en="Route" es="Enrutar" />}
    B -->|<T en="question" es="pregunta" />| C[<T en="Answer flow" es="Flujo de respuesta" />]
    B -->|<T en="research" es="investigación" />| D[<T en="Parallel searches" es="Búsquedas en paralelo" />]
    D --> F[<T en="Combine results" es="Combinar resultados" />]
```

---

# <T en="Tool use and planning" es="Uso de herramientas y planificación" />

<En>

- **Tool use:** the model calls capabilities outside the model
  - Search, databases, APIs, calculations
- **Planning:** divide a goal into steps before execution
- Keep planning and execution separate
  - The plan is data
  - Validate its schema, permissions and limits before execution

</En>
<Es>

- **Uso de herramientas:** el modelo llama a capacidades externas
  - Búsquedas, bases de datos, API, cálculos
- **Planificación:** dividir un objetivo en pasos antes de ejecutarlos
- Separa planificación y ejecución
  - El plan son datos
  - Valida su esquema, permisos y límites antes de ejecutarlo

</Es>

```mermaid
flowchart LR
    U[<T en="Goal" es="Objetivo" />] --> P[<T en="Planner" es="Planificador" />]
    P --> V[<T en="Validate plan" es="Validar plan" />]
    V --> A[<T en="Execute approved tool calls" es="Ejecutar llamadas autorizadas" />]
    A --> R[<T en="Check results" es="Comprobar resultados" />]
    R --> O[<T en="Response" es="Respuesta" />]
```

---

# <T en="Reflection and self-correction" es="Reflexión y autocorrección" />

<En>

- The system reviews its own output
  - Generate → check against rules → revise
- Reflection does not guarantee correctness
  - Set a retry limit
  - Measure if the review improves the result

</En>
<Es>

- El sistema revisa su propia salida
  - Generar → comprobar con reglas → revisar
- La reflexión no garantiza la corrección
  - Fija un límite de reintentos
  - Mide si la revisión mejora el resultado

</Es>

```mermaid
flowchart LR
    A[<T en="Generate" es="Generar" />] --> B{<T en="Check" es="Comprobar" />}
    B -->|<T en="pass" es="correcto" />| C[<T en="Return" es="Devolver" />]
    B -->|<T en="fail" es="falla" />| D{<T en="Retry limit?" es="¿Límite de reintentos?" />}
    D -->|<T en="no" es="no" />| E[<T en="Revise" es="Revisar" />]
    E --> B
    D -->|<T en="yes" es="sí" />| F[<T en="Escalate" es="Escalar" />]
```

---

# <T en="Memory" es="Memoria" />

<En>

- Select the storage for each type of information
  - **Working context:** data for the current task
  - **Conversation memory:** selected facts from earlier turns
  - **Long-term knowledge:** documents, databases, knowledge graphs
  - **Operational state:** task status, permissions, completed actions
- Define what you store, for how long, and who can read it
- Keep authoritative state in a database, not in the context

</En>
<Es>

- Elige el almacenamiento para cada tipo de información
  - **Contexto de trabajo:** datos de la tarea actual
  - **Memoria de conversación:** hechos seleccionados de turnos anteriores
  - **Conocimiento a largo plazo:** documentos, bases de datos, grafos
  - **Estado operativo:** estado de tareas, permisos, acciones completadas
- Define qué se guarda, durante cuánto tiempo y quién puede leerlo
- Guarda el estado de referencia en una base de datos, no en el contexto

</Es>

---

# <T en="Recovery, guardrails and human approval" es="Recuperación, barreras y aprobación humana" />

<En>

- Agents fail like distributed systems
  - Timeouts, invalid responses, unavailable tools, partial tasks
- Controls
  - Validate tool arguments and results
  - Limit time, tokens, cost and steps
  - Retry only safe, idempotent operations
  - Use a fallback when a model or tool fails
  - Log decisions and tool calls
  - Ask a human before high-impact actions

**A policy limits the autonomy, not the confidence of the model.**

</En>
<Es>

- Los agentes fallan como los sistemas distribuidos
  - Tiempos agotados, respuestas inválidas, herramientas caídas, tareas a medias
- Controles
  - Valida argumentos y resultados de las herramientas
  - Limita tiempo, *tokens*, coste y pasos
  - Reintenta solo operaciones seguras e idempotentes
  - Usa una alternativa si falla un modelo o una herramienta
  - Registra decisiones y llamadas a herramientas
  - Pide aprobación humana antes de acciones de alto impacto

**Una política limita la autonomía, no la confianza del modelo.**

</Es>

---

# <T en="Select patterns from the problem" es="Elige los patrones según el problema" />

<En>

<div class="text-xs">

| Problem | Pattern | Main trade-off |
|---|---|---|
| Known sequence | Chaining | Explicit orchestration |
| Different request types | Routing | Classification errors |
| Independent subtasks | Parallelization | Coordination and cost |
| Long or uncertain task | Planning | Plan errors and latency |
| External action or data | Tool use | Security and API reliability |
| Output review | Reflection | More calls, no guarantee |
| Persistent context | Memory | Privacy and old data |
| Shared partial results | Blackboard | Control complexity |
| High-impact decision | Human in the loop | Slower completion |

</div>

</En>
<Es>

<div class="text-xs">

| Problema | Patrón | Principal compromiso |
|---|---|---|
| Secuencia conocida | Encadenamiento | Orquestación explícita |
| Tipos de petición distintos | Enrutamiento | Errores de clasificación |
| Subtareas independientes | Paralelización | Coordinación y coste |
| Tarea larga o incierta | Planificación | Errores del plan y latencia |
| Acción o datos externos | Uso de herramientas | Seguridad y fiabilidad de la API |
| Revisar la salida | Reflexión | Más llamadas, sin garantía |
| Contexto persistente | Memoria | Privacidad y datos antiguos |
| Resultados parciales compartidos | *Blackboard* | Complejidad del control |
| Decisión de alto impacto | Persona en el bucle | Finalización más lenta |

</div>

</Es>

---
layout: section
---

# <T en="Evaluating AI applications" es="Evaluación de aplicaciones de IA" />

---

# <T en="Evals" es="Evals" />

<En>

- **Eval:** a repeatable measurement of a requirement
- Cycle: **analyse → measure → improve**
- Run evals
  - Before architecture decisions
  - After a prompt or model change
  - Before each release
  - In production

</En>
<Es>

- **Eval:** una medida repetible de un requisito
- Ciclo: **analizar → medir → mejorar**
- Ejecuta *evals*
  - Antes de decisiones de arquitectura
  - Tras cambiar un *prompt* o un modelo
  - Antes de cada versión
  - En producción

</Es>

```mermaid
flowchart LR
    A[<T en="Analyse failures" es="Analizar fallos" />] --> B[<T en="Measure behaviour" es="Medir comportamiento" />]
    B --> C[<T en="Improve the system" es="Mejorar el sistema" />]
    C --> A
```

---

# <T en="Start with failure analysis" es="Empieza por el análisis de fallos" />

<En>

- Do not start with a metric
  - Start with real interactions (*traces*)
- For each failure
  - What did the user want?
  - What did the system do?
  - Which step failed, and why?
  - How serious is the impact?
- Group the failures
  - Missing source, wrong interpretation, unsupported claim, wrong tool, policy violation

</En>
<Es>

- No empieces por una métrica
  - Empieza por interacciones reales (*trazas*)
- Para cada fallo
  - ¿Qué quería el usuario?
  - ¿Qué hizo el sistema?
  - ¿Qué paso falló y por qué?
  - ¿Qué gravedad tiene el impacto?
- Agrupa los fallos
  - Fuente ausente, interpretación errónea, afirmación sin apoyo, herramienta errónea, violación de políticas

</Es>

---

# <T en="A representative evaluation dataset" es="Un conjunto de evaluación representativo" />

<En>

- Include
  - Common requests
  - Difficult and ambiguous requests
  - Rare but important cases
  - Invalid or adversarial inputs
  - Different user roles and permissions
  - Long conversations
- For each case: input, context, expected properties, evaluation method
- Keep a separate test set

**A large dataset is not always representative.**

</En>
<Es>

- Incluye
  - Peticiones habituales
  - Peticiones difíciles y ambiguas
  - Casos raros pero importantes
  - Entradas inválidas o adversarias
  - Roles y permisos de usuario diferentes
  - Conversaciones largas
- Para cada caso: entrada, contexto, propiedades esperadas, método de evaluación
- Mantén un conjunto de prueba separado

**Un conjunto grande no siempre es representativo.**

</Es>

---

# <T en="Measure each component" es="Mide cada componente" />

<En>

| Component | Example measures |
|---|---|
| Retrieval | Recall@k, Precision@k, MRR, nDCG |
| Generated answer | Correctness, completeness, groundedness |
| Citations | Do the sources support the answer? |
| Agent steps | Tool selection, valid arguments, safe completion |
| Full task | Did the user get the result? |

- Save traces: inputs, outputs, tool calls, errors, time, tokens, cost

**One global score hides where the system fails.**

</En>
<Es>

| Componente | Medidas de ejemplo |
|---|---|
| Recuperación | Recall@k, Precision@k, MRR, nDCG |
| Respuesta generada | Corrección, completitud, fundamentación |
| Citas | ¿Las fuentes apoyan la respuesta? |
| Pasos del agente | Elección de herramienta, argumentos válidos, fin seguro |
| Tarea completa | ¿Obtuvo el usuario el resultado? |

- Guarda trazas: entradas, salidas, llamadas a herramientas, errores, tiempo, *tokens*, coste

**Una puntuación global oculta dónde falla el sistema.**

</Es>

---

# <T en="Select the evaluator" es="Elige el evaluador" />

<En>

| Method | Good for | Limitation |
|---|---|---|
| Code checks | Schemas, permissions, exact rules | No open-ended quality |
| Reference answers | Known facts | Cost to create and maintain |
| LLM as a judge | Language quality, rubrics | Bias, inconsistency |
| Human review | Ambiguous or high-impact cases | Slow and expensive |
| User feedback | Real usefulness | Little data, bias |

- Use clear rubrics
- Compare LLM judges with human labels

</En>
<Es>

| Método | Adecuado para | Limitación |
|---|---|---|
| Comprobaciones con código | Esquemas, permisos, reglas exactas | No mide calidad abierta |
| Respuestas de referencia | Hechos conocidos | Coste de crearlas y mantenerlas |
| LLM como juez | Calidad del lenguaje, rúbricas | Sesgo, inconsistencia |
| Revisión humana | Casos ambiguos o de alto impacto | Lenta y cara |
| Opinión del usuario | Utilidad real | Pocos datos, sesgo |

- Usa rúbricas claras
- Compara los jueces LLM con etiquetas humanas

</Es>

---

# <T en="Evals in CI/CD and production" es="Evals en CI/CD y producción" />

<En>

- Evaluation datasets, rubrics and prompts are versioned assets
- Block the release if quality or safety is below the threshold
- Monitor for drift: models, data, users

</En>
<Es>

- Conjuntos de evaluación, rúbricas y *prompts* son artefactos versionados
- Bloquea la versión si la calidad o la seguridad no llegan al umbral
- Vigila los cambios: modelos, datos, usuarios

</Es>

```mermaid {scale: 0.6}
flowchart LR
    A[<T en="Code, prompt or model change" es="Cambio de código, prompt o modelo" />] --> B[<T en="Tests" es="Pruebas" />]
    B --> C[<T en="Offline evals" es="Evals offline" />]
    C --> D{<T en="Thresholds met?" es="¿Umbrales alcanzados?" />}
    D -->|<T en="no" es="no" />| E[<T en="Block release" es="Bloquear versión" />]
    D -->|<T en="yes" es="sí" />| F[<T en="Gradual deployment" es="Despliegue gradual" />]
    F --> G[<T en="Monitor traces" es="Monitorizar trazas" />]
    G --> H[<T en="Update eval set" es="Actualizar evals" />]
    H --> C
```

---

# <T en="Improve the system, not only the prompt" es="Mejora el sistema, no solo el prompt" />

<En>

- Find the cause of a failure before you change something
- Possible changes
  - Prompt or output schema
  - Chunking, retrieval or reranking
  - Deterministic validation
  - Workflow or tool interface
  - Human approval
  - A smaller model for simple tasks
  - Less context, fewer agent steps
- Run the same evals again after each change

</En>
<Es>

- Busca la causa de un fallo antes de cambiar algo
- Cambios posibles
  - *Prompt* o esquema de salida
  - Fragmentación, recuperación o reordenación
  - Validación determinista
  - Flujo de trabajo o interfaz de herramientas
  - Aprobación humana
  - Un modelo más pequeño para tareas sencillas
  - Menos contexto, menos pasos del agente
- Ejecuta las mismas *evals* tras cada cambio

</Es>

---
layout: section
---

# <T en="Quality, security and evolution" es="Calidad, seguridad y evolución" />

---

# <T en="Security is an architecture concern" es="La seguridad es un aspecto de arquitectura" />

<En>

- Risks
  - Prompt injection, also from documents and tool results
  - Private data leaks
  - Unauthorised tool calls and too many permissions
  - Insecure use of model output
  - Secrets in prompts or logs
- Controls
  - Access control outside the model
  - Retrieved content is untrusted data
  - Least-privilege credentials
  - Approval for sensitive actions

**A prompt is not a security boundary.**

</En>
<Es>

- Riesgos
  - Inyección de *prompts*, también desde documentos y resultados de herramientas
  - Filtración de datos privados
  - Llamadas no autorizadas y exceso de permisos
  - Uso inseguro de la salida del modelo
  - Secretos en *prompts* o registros
- Controles
  - Control de acceso fuera del modelo
  - El contenido recuperado son datos no fiables
  - Credenciales con privilegios mínimos
  - Aprobación para acciones sensibles

**Un *prompt* no es una frontera de seguridad.**

</Es>

---

# <T en="Operate and evolve the system" es="Opera y evoluciona el sistema" />

<En>

- Record
  - Model, prompt and index versions
  - Tool calls and failures
  - Tokens, cost and latency
  - User feedback and eval results
- Plan for
  - Provider outages and rate limits
  - Model deprecation
  - Data and index updates
  - Rollback to a known version

**An LLM application needs the same release and operation process as other software.**

</En>
<Es>

- Registra
  - Versiones del modelo, de los *prompts* y del índice
  - Llamadas y fallos de herramientas
  - *Tokens*, coste y latencia
  - Opiniones de usuarios y resultados de *evals*
- Planifica
  - Caídas del proveedor y límites de uso
  - Retirada de modelos
  - Cambios en datos e índices
  - Vuelta a una versión conocida

**Una aplicación con LLM necesita el mismo proceso de publicación y operación que otro software.**

</Es>

---

# <T en="Architecture methods for AI design" es="Métodos de arquitectura para diseñar con IA" />

<En>

- Attribute-Driven Design (ADD) with LLM support
  1. Identify functional requirements
  2. Identify quality attributes and constraints
  3. Select architectural strategies
  4. Document decisions and trade-offs
  5. Evaluate the design with people and evidence
- LLMs help to explore options and write documentation
- The architect is responsible for the decisions

</En>
<Es>

- Diseño guiado por atributos (ADD) con ayuda de LLM
  1. Identificar requisitos funcionales
  2. Identificar atributos de calidad y restricciones
  3. Elegir estrategias arquitectónicas
  4. Documentar decisiones y compromisos
  5. Evaluar el diseño con personas y evidencias
- Los LLM ayudan a explorar opciones y a escribir documentación
- El arquitecto es responsable de las decisiones

</Es>

---

# <T en="Architecture decisions need evidence" es="Las decisiones de arquitectura necesitan evidencias" />

<En>

- An Architecture Decision Record (ADR) contains
  - **Context:** the problem
  - **Decision:** the selected option
  - **Alternatives:** the other options
  - **Consequences:** what is better, what is more difficult
  - **Evidence:** how we evaluated the decision
- LLMs can write a draft or recover the rationale
  - Review it before you accept it

</En>
<Es>

- Un registro de decisión arquitectónica (ADR) contiene
  - **Contexto:** el problema
  - **Decisión:** la opción elegida
  - **Alternativas:** las otras opciones
  - **Consecuencias:** qué mejora y qué se complica
  - **Evidencias:** cómo evaluamos la decisión
- Los LLM pueden redactar un borrador o recuperar la justificación
  - Revísalo antes de aceptarlo

</Es>

---
layout: section
---

# <T en="AI and the work of the software engineer" es="La IA y el trabajo del ingeniero de software" />

---

# <T en="From writing code to judging code" es="De escribir código a juzgar código" />

<En>

- Coding agents run the **inner loop**
  - Investigate → implement → verify → repeat
- Engineers own the **outer loop**
  - **Intent:** what to build and why
  - **Design:** architecture and constraints
  - **Quality bar:** tests, checks, review
  - **Verdict:** ship, block or change
  - **Answerability:** explain why a change is safe
- Encode your quality bar in the harness
  - Types, tests, linters, architecture rules

</En>
<Es>

- Los agentes de programación ejecutan el **bucle interno**
  - Investigar → implementar → verificar → repetir
- Los ingenieros son dueños del **bucle externo**
  - **Intención:** qué construir y por qué
  - **Diseño:** arquitectura y restricciones
  - **Nivel de calidad:** pruebas, comprobaciones, revisión
  - **Veredicto:** publicar, bloquear o cambiar
  - **Responsabilidad:** explicar por qué un cambio es seguro
- Codifica tu nivel de calidad en el arnés
  - Tipos, pruebas, *linters*, reglas de arquitectura

</Es>

```mermaid {scale: 0.7}
flowchart LR
    I[<T en="Intent and specification" es="Intención y especificación" />] --> AG
    subgraph AG [<T en="Inner loop: agent" es="Bucle interno: agente" />]
      direction LR
      A[<T en="Investigate" es="Investigar" />] --> B[<T en="Implement" es="Implementar" />]
      B --> C[<T en="Verify" es="Verificar" />]
      C --> A
    end
    AG -->|<T en="evidence" es="evidencias" />| H{<T en="Engineer: verdict" es="Ingeniero: veredicto" />}
    H -->|<T en="ship" es="publicar" />| P[<T en="Production" es="Producción" />]
    H -->|<T en="redirect" es="redirigir" />| I
```

---

# <T en="New skills and new risks" es="Nuevas habilidades y nuevos riesgos" />

<En>

<div class="grid grid-cols-2 gap-8">
<div>

**Skills that matter more**

- Find the right problem
- Write clear specifications
- Design systems and boundaries
- Verify and review code
- Taste and judgment

</div>
<div>

**Risks**

- **Cognitive surrender:** accept AI output without checking it
- **Comprehension debt:** nobody understands the code
- **Intent debt:** the rationale is not written down
- **Skill decay:** less practice, less judgment

</div>
</div>

**Use AI to work faster, but continue to learn the skills yourself.**

</En>
<Es>

<div class="grid grid-cols-2 gap-8">
<div>

**Habilidades más importantes**

- Encontrar el problema correcto
- Escribir especificaciones claras
- Diseñar sistemas y sus límites
- Verificar y revisar código
- Criterio y buen juicio

</div>
<div>

**Riesgos**

- **Rendición cognitiva:** aceptar la salida de la IA sin comprobarla
- **Deuda de comprensión:** nadie entiende el código
- **Deuda de intención:** la justificación no está escrita
- **Pérdida de habilidades:** menos práctica, peor criterio

</div>
</div>

**Usa la IA para trabajar más rápido, pero sigue aprendiendo tú mismo.**

</Es>

---

# <T en="Open questions about the future" es="Preguntas abiertas sobre el futuro" />

<div class="text-sm">

<En>

| Idea | Meaning | Current view |
|---|---|---|
| Scaling laws | More data and compute give better models | Limits of cost, energy and data |
| Data wall | Not enough new human-written text | Synthetic data, new sources |
| Model collapse | Models trained on generated data lose quality | Keep human data, record the origin of data |
| AGI (artificial general intelligence) | AI with general abilities at human level | No agreed definition |
| Singularity | AI improves itself faster than humans can follow | Speculation, no evidence |

**Separate evidence from speculation.**

</En>
<Es>

| Idea | Significado | Visión actual |
|---|---|---|
| Leyes de escalado | Más datos y cómputo dan mejores modelos | Límites de coste, energía y datos |
| Muro de datos | No hay suficiente texto humano nuevo | Datos sintéticos, fuentes nuevas |
| Colapso del modelo | Los modelos entrenados con datos generados pierden calidad | Conservar datos humanos, registrar el origen de los datos |
| IA general (AGI) | IA con capacidades generales de nivel humano | No hay una definición aceptada |
| Singularidad | La IA se mejora a sí misma más rápido de lo que las personas pueden seguir | Especulación, sin evidencias |

**Separa las evidencias de la especulación.**

</Es>

</div>

---
layout: section
---

# <T en="Case study" es="Caso práctico" />

---

# <T en="Case study: a university course assistant" es="Caso práctico: asistente de una asignatura" />

<En>

- Requirements
  - Answer from course material, with citations
  - Respect student access rights
  - Accept document updates
  - Escalate uncertain questions
  - Meet cost and latency targets
- Possible first design
  - Web UI and API, access control, RAG, model gateway, output validation, monitoring
- Do not start with many agents
  - First test if this design meets the requirements

</En>
<Es>

- Requisitos
  - Responder con el material de la asignatura, con citas
  - Respetar los permisos del alumnado
  - Admitir cambios en los documentos
  - Escalar las preguntas dudosas
  - Cumplir objetivos de coste y latencia
- Posible diseño inicial
  - Interfaz web y API, control de acceso, RAG, pasarela de modelos, validación de salida, monitorización
- No empieces con muchos agentes
  - Primero comprueba si este diseño cumple los requisitos

</Es>

---

# <T en="Design exercise" es="Ejercicio de diseño" />

<En>

> New requirement: explain how topics in different courses are related, and create a study plan for each student.

1. Is vector RAG sufficient?
2. Is a knowledge graph useful?
3. Does the study plan need an agent?
4. Which actions need student approval?
5. Which tools would you give through MCP?
6. Which tests show that the system works?

**Select the simplest architecture that meets the requirements.**

</En>
<Es>

> Nuevo requisito: explicar cómo se relacionan temas de asignaturas distintas y crear un plan de estudio para cada estudiante.

1. ¿Es suficiente RAG vectorial?
2. ¿Es útil un grafo de conocimiento?
3. ¿Necesita un agente el plan de estudio?
4. ¿Qué acciones necesitan aprobación del estudiante?
5. ¿Qué herramientas daríais mediante MCP?
6. ¿Qué pruebas demuestran que el sistema funciona?

**Elegid la arquitectura más sencilla que cumpla los requisitos.**

</Es>

---

# <T en="Key ideas" es="Ideas clave" />

<En>

- An LLM is one component of a software system
- Requirements and quality attributes drive the architecture
- Ground the answers: RAG, GraphRAG, tools, citations
- Workflows are easier to control than agents
- An agent is a model plus a harness: rules, tools, MCP, skills
- Evals make quality measurable
- Security, observability and versions are essential
- Engineers own intent, design and the final decision

**Good AI products need good software engineering.**

</En>
<Es>

- Un LLM es un componente de un sistema software
- Los requisitos y atributos de calidad guían la arquitectura
- Fundamenta las respuestas: RAG, GraphRAG, herramientas, citas
- Los flujos de trabajo son más fáciles de controlar que los agentes
- Un agente es un modelo más un arnés: reglas, herramientas, MCP, *skills*
- Las *evals* hacen medible la calidad
- Seguridad, observabilidad y versiones son esenciales
- Los ingenieros son dueños de la intención, el diseño y la decisión final

**Los buenos productos de IA necesitan buena ingeniería del software.**

</Es>

---

# <T en="Discussion" es="Debate" />

<En>

- Where must the engineer put the boundary?
  - Deterministic software
  - Model-driven steps
  - Agent-controlled steps
  - Human review
- There is no universal answer
  - The architecture must make the boundary explicit and testable

</En>
<Es>

- ¿Dónde debe poner el límite el ingeniero?
  - Software determinista
  - Pasos dirigidos por un modelo
  - Pasos controlados por agentes
  - Revisión humana
- No hay una respuesta universal
  - La arquitectura debe hacer el límite explícito y comprobable

</Es>

---

# <T en="Selected research: software architecture" es="Investigación seleccionada: arquitectura del software" />

<div class="text-sm">

- Esposito et al. (2026). [Generative AI for Software Architecture: Applications, Challenges, and Future Directions](https://doi.org/10.1016/j.jss.2025.112607). *Journal of Systems and Software*.
- Cervantes, Kazman & Cai (2026). [Better Together: An LLM-Assisted Approach to Designing Software Architectures Using Attribute-Driven Design](https://doi.org/10.1109/TSE.2026.3706446). *IEEE Transactions on Software Engineering*.
- Calamo et al. (2026). [From User Stories to Architectures: Using LLM-Powered Agents to Design and Improve Microservice-Based Software](https://doi.org/10.1109/MS.2026.3668669). *IEEE Software*.
- Zhou et al. (2026). [Using LLMs in Generating Design Rationale for Software Architecture Decisions](https://doi.org/10.1145/3785010). *ACM TOSEM*.
- Su et al. (2026). [Evaluating Large Language Models for Detecting Architectural Decision Violations](https://doi.org/10.1109/ICSA66085.2026.00007). *IEEE ICSA*.

</div>

---

# <T en="Selected research: RAG, agents and engineering" es="Investigación seleccionada: RAG, agentes e ingeniería" />

<div class="text-sm">

- Peng et al. (2025). [Graph Retrieval-Augmented Generation: A Survey](https://doi.org/10.1145/3777378). *ACM Transactions on Information Systems*.
- He, Treude & Lo (2025). [LLM-Based Multi-Agent Systems for Software Engineering: Literature Review, Vision, and the Road Ahead](https://doi.org/10.1145/3712003). *ACM TOSEM*.
- De Oliveira et al. (2026). [Developing LLM-Based Multi-Agent Systems in Software Engineering: A Mixed-Method Experience Report](https://doi.org/10.1007/s10664-026-10955-8). *Empirical Software Engineering*.
- Hu et al. (2026). [Assessing and Advancing Benchmarks for Evaluating Large Language Models in Software Engineering Tasks](https://doi.org/10.1145/3786771). *ACM TOSEM*.
- Zhao et al. (2026). [MaCTG: Multi-Agent Collaborative Thought Graph for Automatic Programming](https://doi.org/10.1145/3744916.3773221). *ICSE 2026*.

</div>

---

# <T en="Further reading" es="Lecturas recomendadas" />

<div class="text-sm">

- Antonio Gullí (2025). *[Agentic Design Patterns: A Hands-On Guide to Building Intelligent Systems](https://doi.org/10.1007/978-3-032-01402-3)*. Springer.
- Shreya Shankar & Hamel Husain (2026). *[Evals for AI Engineers: Systematically Measuring and Improving AI Applications](https://www.oreilly.com/library/view/evals-for-ai/9798341660717/)*. O'Reilly.
- Model Context Protocol. [Specification and documentation](https://modelcontextprotocol.io).
- Peter Naur (1985). [Programming as Theory Building](https://doi.org/10.1016/0165-6074(85)90032-8). *Microprocessing and Microprogramming*, 15(5).
- Edsger W. Dijkstra (1978). [On the foolishness of "natural language programming"](https://www.cs.utexas.edu/~EWD/transcriptions/EWD06xx/EWD667.html). EWD 667.
- Ouyang et al. (2022). [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155). *NeurIPS*.
- Shumailov et al. (2024). [AI models collapse when trained on recursively generated data](https://doi.org/10.1038/s41586-024-07566-y). *Nature*.
- Steve Yegge (2025). [Revenge of the junior developer](https://sourcegraph.com/blog/revenge-of-the-junior-developer). Sourcegraph blog.
- Addy Osmani (2026). Blog posts:
  [The New Software Lifecycle](https://addyosmani.com/blog/new-sdlc-vibe-coding/) ·
  [Own the Outer Loop](https://addyosmani.com/blog/own-the-outer-loop/) ·
  [Agent Skills](https://addyosmani.com/blog/agent-skills/) ·
  [The Intent Debt](https://addyosmani.com/blog/intent-debt/) ·
  [Cognitive Surrender](https://addyosmani.com/blog/cognitive-surrender/) ·
  [The Agent-Era Career](https://addyosmani.com/blog/career-advice-age-of-agents/)

</div>

---

# <T en="Appendix: key terms" es="Apéndice: términos clave" />

<div class="text-xs">

<En>

| Term | Meaning |
|---|---|
| Grounding | Connect answers to trusted sources |
| RAG / GraphRAG | Retrieval-Augmented Generation / with a graph |
| RLHF | Reinforcement Learning from Human Feedback |
| Alignment | Make a model behave as people intend |
| Context engineering | Select what goes in the model context |
| Harness | Everything around the model in an agent |
| MCP | Model Context Protocol: connects agents to tools and data |
| Skill | Procedure that an agent loads on demand |
| A2A | Agent2Agent: protocol between agents |

</En>
<Es>

| Término | Significado |
|---|---|
| Fundamentación | Conectar respuestas con fuentes fiables |
| RAG / GraphRAG | Generación aumentada por recuperación / con grafo |
| RLHF | Aprendizaje por refuerzo a partir de opiniones humanas |
| Alineamiento | Conseguir que un modelo se comporte como las personas quieren |
| Ingeniería del contexto | Elegir qué entra en el contexto del modelo |
| Arnés (*harness*) | Todo lo que rodea al modelo en un agente |
| MCP | *Model Context Protocol*: conecta agentes con herramientas y datos |
| *Skill* | Procedimiento que un agente carga bajo demanda |
| A2A | *Agent2Agent*: protocolo entre agentes |

</Es>

</div>

---
layout: section
---

# <T en="End of presentation" es="Fin" />
