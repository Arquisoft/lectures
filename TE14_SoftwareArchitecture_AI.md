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
- Explain how an LLM is built and how a reasoning model works
- Select a model and read a reference architecture for an LLM application
- Select RAG, GraphRAG, workflows or agents
- Connect agents to tools with MCP and skills
- Recognise agentic design patterns
- Design evaluations for AI applications
- Discuss how AI changes the work of software engineers, from coding agents to software factories

</En>
<Es>

- Describir cómo evolucionan los enfoques de desarrollo de software
- Explicar cómo se construye un LLM y cómo funciona un modelo de razonamiento
- Elegir un modelo e interpretar una arquitectura de referencia para una aplicación con LLM
- Elegir entre RAG, GraphRAG, flujos de trabajo o agentes
- Conectar agentes con herramientas mediante MCP y *skills*
- Reconocer patrones de diseño agéntico
- Diseñar evaluaciones para aplicaciones de IA
- Debatir cómo cambia la IA el trabajo de los ingenieros de software, de los agentes de programación a las factorías de software

</Es>

---

# <T en="Two relations between AI and software engineering" es="Dos relaciones entre IA e ingeniería del software" />

<En>

- **AI for software engineering**
  - AI helps engineers to do their work
  - Requirements, design, code, tests, review, maintenance
- **Software engineering for AI systems**
  - Engineers build products that contain AI components
  - Language models, retrieval, tools, agents, evaluations
- This lecture is about both relations
  - Coding agents are also AI systems: the same architecture ideas apply

</En>
<Es>

- **IA para la ingeniería del software**
  - La IA ayuda a los ingenieros en su trabajo
  - Requisitos, diseño, código, pruebas, revisión, mantenimiento
- **Ingeniería del software para sistemas de IA**
  - Los ingenieros construyen productos con componentes de IA
  - Modelos de lenguaje, recuperación, herramientas, agentes, evaluaciones
- Esta clase trata las dos relaciones
  - Los agentes de programación también son sistemas de IA: se aplican las mismas ideas de arquitectura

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
| 1980s–1990s | Object orientation, CASE (Computer-Aided Software Engineering) tools, UML | Model the problem domain |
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
| Años 80–90 | Orientación a objetos, herramientas CASE (asistidas por ordenador), UML | Modelar el dominio del problema |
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
| Spec-driven development | 2025– | AI generates code from specifications | Open question |

**Each attempt moves the problem: we still need a precise specification.**

</En>
<Es>

| Enfoque | Periodo | Promesa | Resultado |
|---|---|---|---|
| COBOL | 1959 | Código parecido al inglés, para usuarios de negocio | Los programadores siguen escribiendo el código |
| 4GL (lenguajes de cuarta generación) | Años 70–80 | Programas sin programadores (SQL, generadores de informes) | Útiles en dominios concretos |
| MDA (*Model-Driven Architecture*) | 2001 | Generar código a partir de modelos | Los modelos son tan complejos como el código |
| *Low-code* / *no-code* | Años 2010 | Aplicaciones sin código | Aplicaciones sencillas, dependencia del proveedor |
| Desarrollo guiado por especificaciones (*spec-driven*) | 2025– | La IA genera código desde especificaciones | Pregunta abierta |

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
- With AI: code that nobody understands gives *comprehension debt*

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
- Con IA: código que nadie entiende produce *deuda de comprensión*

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
- **2023–today:** LLMs that use documents and tools; AI agents
- Key change for engineers
  - General-purpose models are available through APIs

</En>
<Es>

- **1950–1980:** IA simbólica y primeras redes neuronales
- **1990–2010:** aprendizaje automático estadístico
- **2012:** el aprendizaje profundo mejora el reconocimiento de imágenes
- **2017:** arquitectura *Transformer*
- **2020–2022:** los grandes modelos de lenguaje (LLM) se pueden usar
- **2023–hoy:** LLM que usan documentos y herramientas; agentes de IA
- Cambio clave para los ingenieros
  - Hay modelos de propósito general disponibles mediante API

</Es>

---

# <T en="Evolution of AI coding strategies" es="Evolución de las estrategias de programación con IA" />

<div class="grid grid-cols-[1fr_1.4fr] gap-6 items-center text-sm">
<div>

<En>

- **Completions:** the AI suggests the next lines
- **Chat:** ask for code in a conversation
- **Vibe coding:** accept generated code without reading it
- **Coding agents:** the AI edits, runs and tests the code
- **Clusters and fleets:** many agents work in parallel
- Traditional programming decreases

</En>
<Es>

- **Completado:** la IA sugiere las líneas siguientes
- **Chat:** pedir código en una conversación
- ***Vibe coding*:** aceptar código generado sin leerlo
- **Agentes de programación:** la IA edita, ejecuta y prueba el código
- **Grupos y flotas** (*clusters*, *fleets*): muchos agentes trabajan en paralelo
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
level: 2
toc: { en: "How an LLM works", es: "Cómo funciona un LLM" }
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

<DragDiagram :width="980" :height="125" :box-width="140" :nodes="[
  { id: 'in', en: 'Input text', es: 'Texto de entrada', x: 90, y: 95, kind: 'prompt' },
  { id: 'tok', en: 'Tokenizer', es: 'Tokenizador', x: 290, y: 95 },
  { id: 'llm', en: 'LLM (Transformer)', es: 'LLM (Transformer)', x: 490, y: 95, kind: 'model' },
  { id: 'next', en: 'Next token', es: 'Siguiente token', x: 690, y: 95 },
  { id: 'out', en: 'Output text', es: 'Texto de salida', x: 890, y: 95, kind: 'result' },
]" :links="[
  { from: 'in', to: 'tok' }, { from: 'tok', to: 'llm' }, { from: 'llm', to: 'next' },
  { from: 'next', to: 'llm', en: 'add the token and repeat', es: 'añadir el token y repetir', curve: 110 }, { from: 'next', to: 'out' },
]" />

---

# <T en="Prompt and context" es="Prompt y contexto" />

<div class="grid grid-cols-[1.15fr_1fr] gap-6 items-center">
<div>

<En>

- **Prompt:** the text that we send to the model
  - **System prompt:** fixed instructions from the application
  - **User prompt:** the request of the user
- **Context:** all the tokens that the model receives in one call
  - Prompts, conversation history, documents
- **Context window:** the maximum number of tokens in the context
- The model has no memory between calls
  - It knows only its training data and its context

</En>
<Es>

- ***Prompt*:** el texto que enviamos al modelo
  - ***Prompt* del sistema:** instrucciones fijas de la aplicación
  - ***Prompt* del usuario:** la petición del usuario
- **Contexto:** todos los *tokens* que recibe el modelo en una llamada
  - *Prompts*, historial de la conversación, documentos
- **Ventana de contexto:** el número máximo de *tokens* del contexto
- El modelo no tiene memoria entre llamadas
  - Solo conoce sus datos de entrenamiento y su contexto

</Es>

</div>
<div>

<DragDiagram :width="440" :height="330" :box-width="180" :nodes="[
  { id: 'sys', en: 'System prompt', es: 'Prompt del sistema', x: 110, y: 30, kind: 'prompt' },
  { id: 'user', en: 'User prompt', es: 'Prompt del usuario', x: 330, y: 30, kind: 'prompt' },
  { id: 'hist', en: 'Conversation history', es: 'Historial de la conversación', x: 110, y: 95, kind: 'data' },
  { id: 'docs', en: 'Documents', es: 'Documentos', x: 330, y: 95, kind: 'data' },
  { id: 'ctx', en: 'Context', es: 'Contexto', x: 220, y: 175, kind: 'context' },
  { id: 'llm', en: 'LLM', es: 'LLM', x: 220, y: 240, kind: 'model' },
  { id: 'ans', en: 'Answer', es: 'Respuesta', x: 220, y: 305, kind: 'result' },
]" :links="[
  { from: 'sys', to: 'ctx' }, { from: 'user', to: 'ctx' }, { from: 'hist', to: 'ctx' }, { from: 'docs', to: 'ctx' },
  { from: 'ctx', to: 'llm' }, { from: 'llm', to: 'ans' },
]" />

</div>
</div>

---

# <T en="Transformer: what an engineer must know" es="Transformer: qué debe saber un ingeniero" />

<En>

- **Transformer:** the neural network architecture of most LLMs (2017)
- **Attention** combines information from all tokens in the context
- Cost increases with the size of the context
  - More tokens → more latency and more cost
- You do not need to implement a Transformer
  - You must know its limits and costs

</En>
<Es>

- ***Transformer*:** la arquitectura de red neuronal de la mayoría de los LLM (2017)
- La **atención** combina información de todos los *tokens* del contexto
- El coste aumenta con el tamaño del contexto
  - Más *tokens* → más latencia y más coste
- No es necesario implementar un *Transformer*
  - Es necesario conocer sus límites y costes

</Es>

---
level: 2
toc: { en: "Training", es: "Entrenamiento" }
---

# <T en="How a model is trained" es="Cómo se entrena un modelo" />

<En>

- **Parameters:** the numbers inside the neural network
  - Large models have billions of parameters
- **Training:** adjust the parameters to reduce the prediction errors
- **Pre-training:** predict the next token in very large amounts of text
  - Thousands of GPUs (graphics processors) for weeks or months
- The result of pre-training is a **base model**

</En>
<Es>

- **Parámetros:** los números dentro de la red neuronal
  - Los modelos grandes tienen miles de millones de parámetros
- **Entrenamiento:** ajustar los parámetros para reducir los errores de predicción
- **Preentrenamiento:** predecir el siguiente *token* en cantidades muy grandes de texto
  - Miles de GPU (procesadores gráficos) durante semanas o meses
- El resultado del preentrenamiento es un **modelo base**

</Es>

<DragDiagram :width="980" :height="110" :box-width="190" :nodes="[
  { id: 'data', en: 'Data sources: web, books, code', es: 'Fuentes de datos: web, libros, código', x: 110, y: 50, kind: 'data' },
  { id: 'clean', en: 'Filter and clean the data', es: 'Filtrar y limpiar los datos', x: 365, y: 50 },
  { id: 'pre', en: 'Pre-training: predict the next token', es: 'Preentrenamiento: predecir el siguiente token', x: 620, y: 50 },
  { id: 'base', en: 'Base model', es: 'Modelo base', x: 870, y: 50, kind: 'model' },
]" :links="[
  { from: 'data', to: 'clean' }, { from: 'clean', to: 'pre' }, { from: 'pre', to: 'base' },
]" />

---

# <T en="Training data" es="Datos de entrenamiento" />

<En>

- Sources
  - Public web pages (for example, Common Crawl, a public copy of the web)
  - Books, articles, source code
  - Licensed data and data from users
  - Examples written by human annotators
  - Synthetic data, generated by other models
- Quality is more important than quantity
  - Remove duplicates, spam, toxic text and personal data
- Problems
  - Bias, copyright and licences
  - Test data in the training data (*contamination*)
  - Training cut-off date: the model knows nothing after it

**The model learns what is in the data, also its errors and its biases.**

</En>
<Es>

- Fuentes
  - Páginas web públicas (por ejemplo, Common Crawl, una copia pública de la web)
  - Libros, artículos, código fuente
  - Datos con licencia y datos de usuarios
  - Ejemplos escritos por anotadores humanos
  - Datos sintéticos, generados por otros modelos
- La calidad es más importante que la cantidad
  - Eliminar duplicados, *spam*, texto tóxico y datos personales
- Problemas
  - Sesgos, derechos de autor y licencias
  - Datos de prueba dentro de los datos de entrenamiento (*contaminación*)
  - Fecha de corte del entrenamiento: el modelo no sabe nada posterior

**El modelo aprende lo que hay en los datos, también sus errores y sus sesgos.**

</Es>

---

# <T en="Base model and assistant model" es="Modelo base y modelo asistente" />

<En>

- **Base model:** the result of pre-training
  - It continues a text, as in a document from the web
  - It does not follow instructions
- **Fine-tuning:** more training with a small dataset for one purpose
  - **Supervised fine-tuning (SFT):** examples of instructions and good answers, written by people
- **Assistant model** (also *chat* or *instruct* model): it follows instructions and answers questions
  - Chat products and coding agents use assistant models

</En>
<Es>

- **Modelo base:** el resultado del preentrenamiento
  - Continúa un texto, como en un documento de la web
  - No sigue instrucciones
- **Ajuste fino** (*fine-tuning*): más entrenamiento con un conjunto pequeño de datos para un fin
  - **Ajuste fino supervisado (SFT):** ejemplos de instrucciones y buenas respuestas, escritos por personas
- **Modelo asistente** (o modelo *chat* o *instruct*): sigue instrucciones y responde preguntas
  - Los productos de chat y los agentes de programación usan modelos asistentes

</Es>

<div class="text-sm">

<En>

| Prompt | Base model | Assistant model |
|---|---|---|
| What is the capital of France? | What is the capital of Germany? What is the capital of Italy? … | The capital of France is Paris. |

</En>
<Es>

| *Prompt* | Modelo base | Modelo asistente |
|---|---|---|
| ¿Cuál es la capital de Francia? | ¿Cuál es la capital de Alemania? ¿Cuál es la capital de Italia? … | La capital de Francia es París. |

</Es>

</div>

---

# <T en="RLHF: learning from human feedback" es="RLHF: aprender de la opinión humana" />

<div class="grid grid-cols-[1.2fr_1fr] gap-6 items-center">
<div>

<En>

- **RLHF:** Reinforcement Learning from Human Feedback
  - It makes the assistant model more useful and safe
- Steps
  1. The model writes two answers to a prompt
  2. People select the better answer
  3. A **reward model** learns these preferences
  4. Reinforcement learning changes the model to get a high reward
- Variants
  - **DPO** (Direct Preference Optimization): no reward model
  - **RLAIF** (RL from AI Feedback): an AI gives the feedback

</En>
<Es>

- **RLHF:** aprendizaje por refuerzo a partir de opiniones humanas (*Reinforcement Learning from Human Feedback*)
  - Hace el modelo asistente más útil y seguro
- Pasos
  1. El modelo escribe dos respuestas a un *prompt*
  2. Las personas eligen la mejor respuesta
  3. Un **modelo de recompensa** aprende esas preferencias
  4. El aprendizaje por refuerzo cambia el modelo para obtener una recompensa alta
- Variantes
  - **DPO** (*Direct Preference Optimization*): sin modelo de recompensa
  - **RLAIF** (RL a partir de opiniones de una IA): una IA da las opiniones

</Es>

</div>
<div>

<DragDiagram :width="440" :height="300" :box-width="165" :nodes="[
  { id: 'prompt', en: 'Prompt', es: 'Prompt', x: 110, y: 30, kind: 'prompt' },
  { id: 'model', en: 'Model writes answers A and B', es: 'El modelo escribe las respuestas A y B', x: 110, y: 130, kind: 'model' },
  { id: 'human', en: 'A person selects the better answer', es: 'Una persona elige la mejor respuesta', x: 330, y: 130, kind: 'human' },
  { id: 'reward', en: 'Reward model', es: 'Modelo de recompensa', x: 330, y: 260, kind: 'model' },
  { id: 'rl', en: 'Reinforcement learning', es: 'Aprendizaje por refuerzo', x: 110, y: 260 },
]" :links="[
  { from: 'prompt', to: 'model' }, { from: 'model', to: 'human' },
  { from: 'human', to: 'reward', en: 'preferences', es: 'preferencias' },
  { from: 'reward', to: 'rl', en: 'score', es: 'puntuación' },
  { from: 'rl', to: 'model', en: 'update', es: 'actualizar' },
]" />

</div>
</div>

---

# <T en="Alignment" es="Alineamiento" />

<En>

- **Alignment:** make the model behave as people intend
  - Helpful, honest and harmless
- Techniques
  - Fine-tuning and RLHF
  - Constitutional AI: the model learns from written principles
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
  - Ajuste fino y RLHF
  - IA constitucional: el modelo aprende de principios escritos
  - *Red teaming*: personas que intentan hacer fallar al modelo
- Problemas
  - ***Reward hacking*:** el modelo optimiza la recompensa, no el objetivo real
  - **Complacencia** (*sycophancy*): el modelo da la razón al usuario para obtener su aprobación
  - ***Jailbreaks*:** *prompts* que evitan las reglas de seguridad

**El alineamiento de un modelo no es un control de seguridad: mantén la validación en la aplicación.**

</Es>

---
level: 2
toc: { en: "Reasoning models", es: "Modelos de razonamiento" }
---

# <T en="Chain of thought and reasoning models" es="Cadena de pensamiento y modelos de razonamiento" />

<En>

- **Chain of thought (CoT):** the model writes intermediate steps before the answer
  - At first, a prompt technique: "think step by step"
- **Reasoning models:** trained to make a long chain of thought
  - Reinforcement learning on tasks that a program can check: maths, code, tests
- **Test-time compute:** more reasoning tokens give better answers to difficult tasks
  - Also more latency and more cost
- The chain of thought is not always a true explanation of the answer

**Set the reasoning effort for each task: it is a design decision.**

</En>
<Es>

- **Cadena de pensamiento** (*chain of thought*, CoT): el modelo escribe pasos intermedios antes de la respuesta
  - Al principio, una técnica de *prompt*: "piensa paso a paso"
- **Modelos de razonamiento:** entrenados para generar una cadena de pensamiento larga
  - Aprendizaje por refuerzo en tareas que un programa puede comprobar: matemáticas, código, pruebas
- **Cómputo en inferencia** (*test-time compute*): más *tokens* de razonamiento dan mejores respuestas a tareas difíciles
  - También más latencia y más coste
- La cadena de pensamiento no siempre es una explicación fiel de la respuesta

**Elige el esfuerzo de razonamiento de cada tarea: es una decisión de diseño.**

</Es>

<DragDiagram :width="980" :height="140" :box-width="150" :nodes="[
  { id: 'q', en: 'Question', es: 'Pregunta', x: 95, y: 75, kind: 'prompt' },
  { id: 'effort', en: 'Reasoning effort: low, medium, high', es: 'Esfuerzo de razonamiento: bajo, medio, alto', x: 330, y: 30, w: 250, kind: 'decision' },
  { id: 'm', en: 'Reasoning model', es: 'Modelo de razonamiento', x: 330, y: 95, kind: 'model' },
  { id: 'cot', en: 'Reasoning tokens (chain of thought)', es: 'Tokens de razonamiento (cadena de pensamiento)', x: 600, y: 95, w: 200, kind: 'context' },
  { id: 'a', en: 'Answer', es: 'Respuesta', x: 870, y: 95, kind: 'result' },
]" :links="[
  { from: 'q', to: 'm' }, { from: 'effort', to: 'm', dashed: true }, { from: 'm', to: 'cot' }, { from: 'cot', to: 'a' },
]" />

---

# <T en="How an LLM is built: the full process" es="Cómo se construye un LLM: el proceso completo" />

<En>

- Pre-training gives knowledge of language and facts
- Fine-tuning and RLHF give the behaviour of an assistant
- Reinforcement learning on tasks that a program can check gives reasoning
- Evaluation and red teaming check the model before deployment

</En>
<Es>

- El preentrenamiento aporta conocimiento del lenguaje y de los hechos
- El ajuste fino y RLHF aportan el comportamiento de un asistente
- El aprendizaje por refuerzo en tareas que un programa puede comprobar aporta el razonamiento
- La evaluación y el *red teaming* comprueban el modelo antes del despliegue

</Es>

<DragDiagram :width="980" :height="270" :box-width="130" :nodes="[
  { id: 'data', en: 'Data sources: web, books, code', es: 'Fuentes de datos: web, libros, código', x: 85, y: 50, kind: 'data' },
  { id: 'clean', en: 'Filter and clean the data', es: 'Filtrar y limpiar los datos', x: 287, y: 50 },
  { id: 'pre', en: 'Pre-training', es: 'Preentrenamiento', x: 490, y: 50 },
  { id: 'base', en: 'Base model', es: 'Modelo base', x: 693, y: 50, kind: 'model' },
  { id: 'sft', en: 'Supervised fine-tuning (SFT)', es: 'Ajuste fino supervisado (SFT)', x: 895, y: 50 },
  { id: 'humans', en: 'Human annotators', es: 'Anotadores humanos', x: 895, y: 215, kind: 'human' },
  { id: 'rlhf', en: 'RLHF and reasoning training', es: 'RLHF y entrenamiento del razonamiento', x: 693, y: 215 },
  { id: 'assistant', en: 'Assistant model', es: 'Modelo asistente', x: 490, y: 215, kind: 'model' },
  { id: 'eval', en: 'Evaluation and red teaming', es: 'Evaluación y red teaming', x: 287, y: 215 },
  { id: 'deploy', en: 'Deployment', es: 'Despliegue', x: 85, y: 215, kind: 'result' },
]" :links="[
  { from: 'data', to: 'clean' }, { from: 'clean', to: 'pre' }, { from: 'pre', to: 'base' }, { from: 'base', to: 'sft' },
  { from: 'humans', to: 'sft', en: 'examples', es: 'ejemplos' }, { from: 'sft', to: 'rlhf' },
  { from: 'humans', to: 'rlhf', en: 'preferences', es: 'preferencias' },
  { from: 'rlhf', to: 'assistant' }, { from: 'assistant', to: 'eval' }, { from: 'eval', to: 'deploy' },
]" />

---
level: 2
toc: { en: "Cost and model selection", es: "Coste y elección del modelo" }
---

# <T en="Tokens, cost and budget" es="Tokens, coste y presupuesto" />

<div class="grid grid-cols-[1.2fr_1fr] gap-6 items-center">
<div>

<En>

- Providers measure the use of a model in **tokens**
  - About 4 characters, or ¾ of a word, in English
  - Spanish and code usually need more tokens
- The price is per million tokens
  - Output tokens cost more than input tokens
  - Reasoning tokens are output tokens
  - Input tokens in a cache cost less
- **Rate limits:** tokens and requests per minute
- Set a **budget** for each request, user and month

</En>
<Es>

- Los proveedores miden el uso de un modelo en ***tokens***
  - Unos 4 caracteres, o ¾ de una palabra, en inglés
  - El español y el código suelen necesitar más *tokens*
- El precio es por millón de *tokens*
  - Los *tokens* de salida cuestan más que los de entrada
  - Los *tokens* de razonamiento son *tokens* de salida
  - Los *tokens* de entrada en caché cuestan menos
- **Límites de uso** (*rate limits*): *tokens* y peticiones por minuto
- Fija un **presupuesto** por petición, por usuario y por mes

</Es>

</div>
<div class="text-sm">

<div class="border-2 border-[#31849b] rounded p-3">

<T en="Cost of one request" es="Coste de una petición" /> =<br>
&nbsp;&nbsp;<T en="input tokens × input price" es="tokens de entrada × precio de entrada" /><br>
&nbsp;&nbsp;+ <T en="output tokens × output price" es="tokens de salida × precio de salida" />

</div>

<div class="mt-4">

<T en="Example" es="Ejemplo" />: 10 000 <T en="requests per day" es="peticiones al día" /> × (2 000 + 500 <T en="tokens" es="tokens" />) = 25 M <T en="tokens per day" es="tokens al día" />

</div>

</div>
</div>

<div class="mt-4">

<En>

**Estimate the token cost before you select a model.**

</En>
<Es>

**Estima el coste en *tokens* antes de elegir un modelo.**

</Es>

</div>

---

# <T en="Select a model: frontier, open and local" es="Elegir un modelo: de frontera, abierto y local" />

<div class="text-sm">

<En>

- **Frontier models:** the most capable models at a given time
- **Closed-weight models:** you can use them only through the API of the provider
- **Open-weight models:** you can download the weights and run the model
  - Examples: Llama, Mistral, Qwen, DeepSeek, Gemma
  - Open weights is not open source: the training data and code are usually not public
- **Remote model:** runs on the servers of a provider. **Local model:** runs on your hardware

| Option | Advantages | Challenges |
|---|---|---|
| Frontier model through an API (remote) | Best quality, no hardware, quick start | Cost per token, data goes out of the organisation, dependency on the provider |
| Open-weight model on your servers | Control of data and versions, fine-tuning | GPUs (graphics processors), operation, usually lower quality |
| Small local model on the device | Privacy, works offline, no cost per token | Limited quality and context |

**Put the model behind a model gateway, so that you can change it.**

</En>
<Es>

- **Modelos de frontera** (*frontier models*): los modelos más capaces en cada momento
- **Modelos de pesos cerrados:** solo se pueden usar a través de la API del proveedor
- **Modelos de pesos abiertos** (*open-weight*): se pueden descargar los pesos y ejecutar el modelo
  - Ejemplos: Llama, Mistral, Qwen, DeepSeek, Gemma
  - Pesos abiertos no es código abierto: los datos y el código de entrenamiento no suelen ser públicos
- **Modelo remoto:** se ejecuta en los servidores de un proveedor. **Modelo local:** se ejecuta en tu *hardware*

| Opción | Ventajas | Retos |
|---|---|---|
| Modelo de frontera mediante una API (remoto) | Mejor calidad, sin *hardware*, inicio rápido | Coste por *token*, los datos salen de la organización, dependencia del proveedor |
| Modelo de pesos abiertos en tus servidores | Control de datos y versiones, ajuste fino | GPU (procesadores gráficos), operación, normalmente menor calidad |
| Modelo local pequeño en el dispositivo | Privacidad, funciona sin conexión, sin coste por *token* | Calidad y contexto limitados |

**Pon el modelo detrás de una pasarela de modelos, para poder cambiarlo.**

</Es>

</div>

---
level: 2
toc: { en: "Limits and grounding", es: "Límites y fundamentación" }
---

# <T en="Model limits are system constraints" es="Los límites del modelo son restricciones del sistema" />

<En>

| Model property | Impact on the system |
|---|---|
| Context window | Limits input and history |
| Output length | Latency and cost |
| Model size | Hosting and hardware |
| Non-deterministic output: the same prompt can give different answers | Validation and tests |
| Training cut-off date | No recent or private data |
| Hallucinations: false text that looks correct | Answers can be false |
| Provider API | External dependency |

**The model is not a deterministic business rule.**

</En>
<Es>

| Propiedad del modelo | Impacto en el sistema |
|---|---|
| Ventana de contexto | Limita la entrada y el historial |
| Longitud de salida | Latencia y coste |
| Tamaño del modelo | Alojamiento y *hardware* |
| Salida no determinista: el mismo *prompt* puede dar respuestas distintas | Validación y pruebas |
| Fecha de corte del entrenamiento | Sin datos recientes ni privados |
| Alucinaciones: texto falso que parece correcto | Las respuestas pueden ser falsas |
| API del proveedor | Dependencia externa |

**El modelo no es una regla de negocio determinista.**

</Es>

---

# <T en="Grounding" es="Fundamentación (grounding)" />

<En>

- **Grounding:** connect the answer to trusted sources of facts
  - It reduces hallucinations
- Ways to ground an answer
  - Add documents to the context (RAG, in the next part)
  - Get data from databases, APIs or a search engine
  - Show citations to the sources
- Check that each claim has support in a source
  - Give no answer when there is no source

</En>
<Es>

- **Fundamentación** (*grounding*): conectar la respuesta con fuentes de hechos fiables
  - Reduce las alucinaciones
- Formas de fundamentar una respuesta
  - Añadir documentos al contexto (RAG, en la parte siguiente)
  - Obtener datos de bases de datos, API o un buscador
  - Mostrar citas a las fuentes
- Comprobar que cada afirmación tiene apoyo en una fuente
  - No responder si no hay fuente

</Es>

<DragDiagram :width="980" :height="175" :box-width="160" :nodes="[
  { id: 'q', en: 'Question', es: 'Pregunta', x: 90, y: 40, kind: 'prompt' },
  { id: 'src', en: 'Trusted sources', es: 'Fuentes fiables', x: 90, y: 135, kind: 'data' },
  { id: 'find', en: 'Find sources', es: 'Buscar fuentes', x: 300, y: 135 },
  { id: 'llm', en: 'LLM', es: 'LLM', x: 480, y: 85, kind: 'model' },
  { id: 'check', en: 'Claims supported?', es: '¿Afirmaciones con apoyo?', x: 680, y: 85, kind: 'decision' },
  { id: 'ok', en: 'Answer with citations', es: 'Respuesta con citas', x: 885, y: 40, kind: 'result' },
  { id: 'no', en: 'No answer or ask a person', es: 'Sin respuesta o consultar a una persona', x: 885, y: 135, kind: 'human' },
]" :links="[
  { from: 'q', to: 'llm' }, { from: 'q', to: 'find' }, { from: 'src', to: 'find' },
  { from: 'find', to: 'llm', en: 'documents', es: 'documentos' }, { from: 'llm', to: 'check' },
  { from: 'check', to: 'ok', en: 'yes', es: 'sí' }, { from: 'check', to: 'no', en: 'no', es: 'no' },
]" />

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
| Availability | The provider can fail | Timeouts and an alternative model |
| Modifiability | Models change | Isolate the model provider |
| Cost | Usage has a budget | Token limits, small models for simple tasks |

</En>
<Es>

| Factor | Ejemplo | Decisión de diseño |
|---|---|---|
| Corrección | Respuestas basadas en fuentes | Recuperación y citas |
| Seguridad | Cada alumno ve solo contenido permitido | Control de acceso |
| Rendimiento | Respuesta en segundos | Caché y selección de modelo |
| Disponibilidad | El proveedor puede fallar | Tiempos límite y un modelo alternativo |
| Modificabilidad | Los modelos cambian | Aislar el proveedor del modelo |
| Coste | El uso tiene un presupuesto | Límites de *tokens*, modelos pequeños para tareas sencillas |

</Es>

---

# <T en="Components of an LLM application" es="Componentes de una aplicación con LLM" />

<div class="text-xs">

<En>

| Component | Responsibility |
|---|---|
| API | Receives requests and sends responses |
| Identity and access control | Identifies the user and checks the permissions |
| **Orchestrator** | Controls the flow of each request |
| Retrieval service | Finds relevant documents |
| **Context builder** | Puts instructions, documents and history in the context |
| Model gateway | Hides the model provider |
| **Tools** | Functions that the model can ask the application to call |
| Output validation | Checks outputs and actions |
| Observability | Records logs, metrics and traces |

</En>
<Es>

| Componente | Responsabilidad |
|---|---|
| API | Recibe peticiones y envía respuestas |
| Identidad y control de acceso | Identifica al usuario y comprueba los permisos |
| **Orquestador** | Controla el flujo de cada petición |
| Servicio de recuperación | Busca documentos relevantes |
| **Constructor de contexto** | Pone instrucciones, documentos e historial en el contexto |
| Pasarela de modelos | Oculta el proveedor del modelo |
| **Herramientas** | Funciones que el modelo puede pedir a la aplicación que llame |
| Validación de salida | Comprueba salidas y acciones |
| Observabilidad | Registra *logs*, métricas y trazas |

</Es>

</div>

---

# <T en="Reference architecture for an LLM application" es="Arquitectura de referencia para una aplicación con LLM" />

<En>

- Separation of concerns: the orchestrator controls the flow
- Security and business rules are **outside** the model

</En>
<Es>

- Separación de responsabilidades: el orquestador controla el flujo
- La seguridad y las reglas de negocio están **fuera** del modelo

</Es>

<DragDiagram :width="980" :height="300" :box-width="160" :nodes="[
  { id: 'user', en: 'User', es: 'Usuario', x: 90, y: 40, kind: 'human' },
  { id: 'api', en: 'Application API', es: 'API de la aplicación', x: 90, y: 150 },
  { id: 'auth', en: 'Identity and access control', es: 'Identidad y control de acceso', x: 285, y: 150 },
  { id: 'val', en: 'Output validation', es: 'Validación de salida', x: 285, y: 40 },
  { id: 'orch', en: 'Orchestrator', es: 'Orquestador', x: 485, y: 150 },
  { id: 'obs', en: 'Logs, metrics, traces', es: 'Logs, métricas, trazas', x: 485, y: 260 },
  { id: 'ret', en: 'Retrieval service', es: 'Servicio de recuperación', x: 690, y: 40 },
  { id: 'docs', en: 'Documents and index', es: 'Documentos e índice', x: 890, y: 40, kind: 'data' },
  { id: 'ctx', en: 'Context builder', es: 'Constructor de contexto', x: 690, y: 150, kind: 'context' },
  { id: 'gw', en: 'Model gateway', es: 'Pasarela de modelos', x: 890, y: 150 },
  { id: 'llm', en: 'LLM', es: 'LLM', x: 890, y: 260, kind: 'model' },
  { id: 'tools', en: 'Approved tools', es: 'Herramientas autorizadas', x: 690, y: 260, kind: 'tool' },
]" :links="[
  { from: 'user', to: 'api', both: true }, { from: 'api', to: 'auth' }, { from: 'auth', to: 'orch' },
  { from: 'orch', to: 'ret' }, { from: 'ret', to: 'docs' }, { from: 'ret', to: 'ctx', en: 'documents', es: 'documentos' },
  { from: 'orch', to: 'ctx' }, { from: 'ctx', to: 'gw' }, { from: 'gw', to: 'llm' },
  { from: 'orch', to: 'tools' }, { from: 'orch', to: 'obs', dashed: true },
  { from: 'orch', to: 'val' }, { from: 'val', to: 'api', en: 'response', es: 'respuesta' },
]" />

---

# <T en="Model gateway" es="Pasarela de modelos" />

<En>

- The application calls a gateway, not the provider
- Responsibilities
  - One interface for different models
  - **Routing:** send each request to a suitable model
  - **Fallback:** use another model when one fails
  - Timeouts, retries and cost tracking
- Benefit: low coupling to one provider
- Cost: one more component to deploy and monitor
  - A simple adapter can be sufficient

</En>
<Es>

- La aplicación llama a la pasarela, no al proveedor
- Responsabilidades
  - Una interfaz para modelos diferentes
  - **Enrutamiento:** enviar cada petición a un modelo adecuado
  - **Alternativa** (*fallback*): usar otro modelo cuando uno falla
  - Tiempos límite, reintentos y control de costes
- Ventaja: bajo acoplamiento a un proveedor
- Coste: un componente más que desplegar y monitorizar
  - Un adaptador sencillo puede ser suficiente

</Es>

---
layout: section
---

# <T en="Retrieval: RAG and GraphRAG" es="Recuperación: RAG y GraphRAG" />

---
level: 2
toc: { en: "RAG", es: "RAG" }
---

# <T en="RAG: connect the model to your data" es="RAG: conecta el modelo con tus datos" />

<En>

- **Retrieval-Augmented Generation (RAG)**
  - Add relevant external information to the context
- **Chunk:** a small part of a document, for example a paragraph
- **Embedding:** a vector of numbers that represents the meaning of a text
  - Texts with a similar meaning have near vectors
- Two flows
  - **Indexing:** split the documents, create embeddings, store them
  - **Query:** find the chunks that are near to the question
- Use RAG for private, specific or changing data

</En>
<Es>

- **Generación aumentada por recuperación (RAG)**
  - Añadir información externa relevante al contexto
- **Fragmento** (*chunk*): una parte pequeña de un documento, por ejemplo un párrafo
- ***Embedding*:** un vector de números que representa el significado de un texto
  - Textos con significado parecido tienen vectores cercanos
- Dos flujos
  - **Indexación:** dividir los documentos, crear *embeddings*, guardarlos
  - **Consulta:** buscar los fragmentos cercanos a la pregunta
- Útil para datos privados, específicos o cambiantes

</Es>

---

# <T en="RAG architecture" es="Arquitectura RAG" />

<En>

- The retrieval pipeline is a software subsystem: it needs tests and monitoring

</En>
<Es>

- La canalización de recuperación es un subsistema software: necesita pruebas y monitorización

</Es>

<DragDiagram :width="980" :height="330" :box-width="136" :groups="[
  { id: 'idx', en: 'Indexing', es: 'Indexación', nodes: ['docs', 'parse', 'split', 'emb'] },
  { id: 'qry', en: 'Query', es: 'Consulta', nodes: ['q', 'qe', 'find', 'ctx', 'llm', 'ans'] },
]" :nodes="[
  { id: 'docs', en: 'Documents', es: 'Documentos', x: 90, y: 65, kind: 'data' },
  { id: 'parse', en: 'Parse and clean', es: 'Analizar y limpiar', x: 248, y: 65 },
  { id: 'split', en: 'Split into chunks', es: 'Dividir en fragmentos', x: 406, y: 65 },
  { id: 'emb', en: 'Create embeddings', es: 'Crear embeddings', x: 564, y: 65 },
  { id: 'vec', en: 'Vector index', es: 'Índice vectorial', x: 800, y: 65, kind: 'data' },
  { id: 'q', en: 'User question', es: 'Pregunta del usuario', x: 90, y: 245, kind: 'prompt' },
  { id: 'qe', en: 'Question embedding', es: 'Embedding de la pregunta', x: 248, y: 245 },
  { id: 'find', en: 'Find near chunks', es: 'Buscar fragmentos cercanos', x: 406, y: 245 },
  { id: 'ctx', en: 'Context builder', es: 'Constructor de contexto', x: 564, y: 245, kind: 'context' },
  { id: 'llm', en: 'LLM', es: 'LLM', x: 722, y: 245, kind: 'model' },
  { id: 'ans', en: 'Answer with sources', es: 'Respuesta con fuentes', x: 880, y: 245, kind: 'result' },
]" :links="[
  { from: 'docs', to: 'parse' }, { from: 'parse', to: 'split' }, { from: 'split', to: 'emb' }, { from: 'emb', to: 'vec', en: 'store', es: 'guardar' },
  { from: 'q', to: 'qe' }, { from: 'qe', to: 'find' }, { from: 'vec', to: 'find', en: 'search', es: 'buscar' },
  { from: 'find', to: 'ctx' }, { from: 'q', to: 'ctx', curve: 80 },
  { from: 'ctx', to: 'llm' }, { from: 'llm', to: 'ans' },
]" />

---

# <T en="RAG: design decisions" es="RAG: decisiones de diseño" />

<div class="text-sm">

<En>

| Decision | Benefit | Risk or cost |
|---|---|---|
| Chunk size | Retrieval precision | Loss of context |
| Embedding model | Search by meaning | Re-index after a change |
| Vector database | Fast similarity search | Infrastructure |
| Hybrid search: keywords + embeddings | Finds names and codes too | More tuning |
| Reranking: sort again with a second model | Better order | Latency and cost |
| Citations | Answers you can verify | Source tracking |

**RAG quality depends on the data and the retrieval, not only on the LLM.**

</En>
<Es>

| Decisión | Ventaja | Riesgo o coste |
|---|---|---|
| Tamaño de fragmento | Precisión de la recuperación | Pérdida de contexto |
| Modelo de *embeddings* | Búsqueda por significado | Reindexar tras un cambio |
| Base de datos vectorial | Búsqueda rápida por similitud | Infraestructura |
| Búsqueda híbrida: palabras clave + *embeddings* | Encuentra también nombres y códigos | Más ajuste |
| Reordenación (*reranking*): reordenar con un segundo modelo | Mejor orden | Latencia y coste |
| Citas | Respuestas verificables | Seguimiento de fuentes |

**La calidad de RAG depende de los datos y de la recuperación, no solo del LLM.**

</Es>

</div>

---
level: 2
toc: { en: "GraphRAG", es: "GraphRAG" }
---

# <T en="GraphRAG: when relationships are important" es="GraphRAG: cuando importan las relaciones" />

<En>

- Basic RAG finds similar text chunks
- GraphRAG also uses a **knowledge graph**
  - Nodes are entities: people, courses, assignments
  - Edges are relationships between entities
  - Example: a lecturer *teaches* a course
  - Example: an assignment *belongs to* a course
- Use it for questions that connect many documents
  - *Multi-hop* questions: the answer needs several steps

</En>
<Es>

- RAG básico busca fragmentos de texto similares
- GraphRAG también usa un **grafo de conocimiento**
  - Los nodos son entidades: personas, asignaturas, prácticas
  - Las aristas son relaciones entre entidades
  - Ejemplo: un profesor *imparte* una asignatura
  - Ejemplo: una práctica *pertenece a* una asignatura
- Útil para preguntas que conectan muchos documentos
  - Preguntas de varios saltos (*multi-hop*): la respuesta necesita varios pasos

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

<DragDiagram :width="980" :height="205" :box-width="140" :nodes="[
  { id: 'docs', en: 'Documents', es: 'Documentos', x: 80, y: 105, kind: 'data' },
  { id: 'x', en: 'Extract entities and relations', es: 'Extraer entidades y relaciones', x: 240, y: 40 },
  { id: 'kg', en: 'Knowledge graph', es: 'Grafo de conocimiento', x: 400, y: 40, kind: 'data' },
  { id: 'c', en: 'Text chunks', es: 'Fragmentos de texto', x: 240, y: 170 },
  { id: 'v', en: 'Vector index', es: 'Índice vectorial', x: 400, y: 170, kind: 'data' },
  { id: 'q', en: 'Question', es: 'Pregunta', x: 565, y: 40, kind: 'prompt' },
  { id: 'r', en: 'Graph and text retrieval', es: 'Recuperación de grafo y texto', x: 565, y: 140 },
  { id: 'llm', en: 'LLM', es: 'LLM', x: 730, y: 140, kind: 'model' },
  { id: 'a', en: 'Answer', es: 'Respuesta', x: 895, y: 140, kind: 'result' },
]" :links="[
  { from: 'docs', to: 'x' }, { from: 'x', to: 'kg' }, { from: 'docs', to: 'c' }, { from: 'c', to: 'v' },
  { from: 'q', to: 'r' }, { from: 'kg', to: 'r' }, { from: 'v', to: 'r' }, { from: 'r', to: 'llm' }, { from: 'llm', to: 'a' },
]" />

---

# <T en="Select the retrieval from the question" es="Elige la recuperación según la pregunta" />

<En>

| Question | Possible approach |
|---|---|
| What is the deadline? | Keyword or vector RAG |
| What topics are in this document? | RAG |
| How are these concepts related? | GraphRAG |
| What are the themes in all the feedback? | Global GraphRAG, or summarise each part and then combine |
| Find the rule and check if I can apply | RAG + rule or tool |

**The question determines the retrieval strategy.**

</En>
<Es>

| Pregunta | Enfoque posible |
|---|---|
| ¿Cuál es la fecha límite? | RAG vectorial o por palabras clave |
| ¿Qué temas hay en este documento? | RAG |
| ¿Cómo se relacionan estos conceptos? | GraphRAG |
| ¿Qué temas hay en todas las opiniones? | GraphRAG global, o resumir cada parte y después combinar |
| Busca la norma y comprueba si puedo solicitarlo | RAG + regla o herramienta |

**La pregunta determina la estrategia de recuperación.**

</Es>

---
layout: section
---

# <T en="Workflows, agents and tools" es="Flujos de trabajo, agentes y herramientas" />

---
level: 2
---

# <T en="Workflow or agent?" es="¿Flujo de trabajo o agente?" />

<En>

- **Workflow:** the developer defines the steps
  - Easier to test and control
- **Agent:** the model selects the next step, in a loop
  - It calls tools and observes the results
  - Useful when the next step depends on runtime data
- Use normal code for deterministic steps
  - Use an LLM only where language adds value

</En>
<Es>

- **Flujo de trabajo:** el desarrollador define los pasos
  - Más fácil de probar y controlar
- **Agente:** el modelo elige el paso siguiente, en un bucle
  - Llama a herramientas y observa los resultados
  - Útil cuando el siguiente paso depende de datos en ejecución
- Usa código normal para los pasos deterministas
  - Usa un LLM solo donde el lenguaje aporta valor

</Es>

<DragDiagram :width="980" :height="215" :box-width="130" :groups="[
  { id: 'wf', en: 'Workflow', es: 'Flujo de trabajo', nodes: ['s1', 's2', 's3'] },
  { id: 'ag', en: 'Agent', es: 'Agente', nodes: ['goal', 'sel', 'tool', 'obs'] },
]" :nodes="[
  { id: 's1', en: 'Step 1', es: 'Paso 1', x: 90, y: 115 },
  { id: 's2', en: 'Step 2', es: 'Paso 2', x: 250, y: 115 },
  { id: 's3', en: 'Step 3', es: 'Paso 3', x: 410, y: 115 },
  { id: 'goal', en: 'Goal', es: 'Objetivo', x: 585, y: 115, kind: 'prompt' },
  { id: 'sel', en: 'Model selects action', es: 'El modelo elige acción', x: 745, y: 60, kind: 'model' },
  { id: 'tool', en: 'Tool', es: 'Herramienta', x: 895, y: 115, kind: 'tool' },
  { id: 'obs', en: 'Observe result', es: 'Observar resultado', x: 745, y: 170 },
]" :links="[
  { from: 's1', to: 's2' }, { from: 's2', to: 's3' },
  { from: 'goal', to: 'sel' }, { from: 'sel', to: 'tool' }, { from: 'tool', to: 'obs' }, { from: 'obs', to: 'sel' },
]" />

---

# <T en="A controlled agent" es="Un agente controlado" />

<En>

- The model **proposes** an action
- The orchestrator checks permissions and validates the action
- Then the orchestrator executes it

**Do not give an agent unlimited access to tools or data.**

</En>
<Es>

- El modelo **propone** una acción
- El orquestador comprueba permisos y valida la acción
- Después el orquestador la ejecuta

**No des a un agente acceso ilimitado a herramientas o datos.**

</Es>

<DragDiagram :width="980" :height="235" :box-width="135" :nodes="[
  { id: 'goal', en: 'User goal', es: 'Objetivo del usuario', x: 80, y: 100, kind: 'prompt' },
  { id: 'orch', en: 'Orchestrator', es: 'Orquestador', x: 245, y: 100 },
  { id: 'llm', en: 'LLM', es: 'LLM', x: 410, y: 100, kind: 'model' },
  { id: 'act', en: 'Proposed action', es: 'Acción propuesta', x: 580, y: 100, kind: 'decision' },
  { id: 'val', en: 'Validate answer', es: 'Validar respuesta', x: 750, y: 40 },
  { id: 'resp', en: 'Response', es: 'Respuesta', x: 900, y: 40, kind: 'result' },
  { id: 'perm', en: 'Check permission and schema', es: 'Comprobar permiso y esquema', x: 750, y: 160 },
  { id: 'tool', en: 'Tool', es: 'Herramienta', x: 900, y: 160, kind: 'tool' },
]" :links="[
  { from: 'goal', to: 'orch' }, { from: 'orch', to: 'llm' }, { from: 'llm', to: 'act' },
  { from: 'act', to: 'val', en: 'answer', es: 'responder' }, { from: 'val', to: 'resp' },
  { from: 'act', to: 'perm', en: 'call tool', es: 'usar herramienta' }, { from: 'perm', to: 'tool' },
  { from: 'tool', to: 'orch', en: 'result', es: 'resultado', curve: -150 },
]" />

---
level: 2
toc: { en: "MCP and skills", es: "MCP y skills" }
---

# <T en="Model Context Protocol (MCP)" es="Model Context Protocol (MCP)" />

<En>

- Open standard (2024) to connect AI applications to tools and data
- Elements
  - **Host:** the AI application (IDE, chat, agent)
  - **Client:** one connection from the host to a server
  - **Server:** gives access to a system
- A server offers **tools**, **resources** and **prompts**
- Messages use JSON-RPC (a standard format for remote calls), over `stdio` (standard input and output) or HTTP

</En>
<Es>

- Estándar abierto (2024) para conectar aplicaciones de IA con herramientas y datos
- Elementos
  - **Anfitrión** (*host*): la aplicación de IA (IDE, chat, agente)
  - **Cliente:** una conexión del anfitrión con un servidor
  - **Servidor:** da acceso a un sistema
- Un servidor ofrece **herramientas**, **recursos** y **prompts**
- Los mensajes usan JSON-RPC (un formato estándar de llamadas remotas), sobre `stdio` (entrada y salida estándar) o HTTP

</Es>

<DragDiagram :width="980" :height="200" :box-width="150" :groups="[
  { id: 'host', en: 'Host: AI application', es: 'Anfitrión: aplicación de IA', nodes: ['llm', 'c1', 'c2'] },
]" :nodes="[
  { id: 'llm', en: 'LLM', es: 'LLM', x: 100, y: 115, kind: 'model' },
  { id: 'c1', en: 'MCP client', es: 'Cliente MCP', x: 290, y: 65 },
  { id: 'c2', en: 'MCP client', es: 'Cliente MCP', x: 290, y: 165 },
  { id: 's1', en: 'MCP server: Git', es: 'Servidor MCP: Git', x: 560, y: 65, kind: 'tool' },
  { id: 's2', en: 'MCP server: database', es: 'Servidor MCP: base de datos', x: 560, y: 165, kind: 'tool' },
  { id: 'r1', en: 'Repository', es: 'Repositorio', x: 830, y: 65, kind: 'data' },
  { id: 'r2', en: 'Database', es: 'Base de datos', x: 830, y: 165, kind: 'data' },
]" :links="[
  { from: 'llm', to: 'c1', dashed: true }, { from: 'llm', to: 'c2', dashed: true },
  { from: 'c1', to: 's1', both: true, en: 'JSON-RPC', es: 'JSON-RPC' }, { from: 'c2', to: 's2', both: true, en: 'JSON-RPC', es: 'JSON-RPC' },
  { from: 's1', to: 'r1' }, { from: 's2', to: 'r2' },
]" />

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

- **Prompt injection:** text in tool results gives new instructions to the model
- Malicious tool descriptions
- Too many permissions
- Too many tools fill the context

</div>
</div>

- Controls
  - Use a list of approved servers
  - **Least privilege:** give each server only the permissions that it needs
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

- **Inyección de *prompts*:** texto en los resultados que da nuevas instrucciones al modelo
- Descripciones de herramientas maliciosas
- Demasiados permisos
- Demasiadas herramientas llenan el contexto

</div>
</div>

- Controles
  - Usa una lista de servidores autorizados
  - **Mínimo privilegio:** da a cada servidor solo los permisos que necesita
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
level: 2
---

# <T en="Context engineering" es="Ingeniería del contexto" />

<En>

- The model only knows its **context**
  - **Context engineering:** select what goes in the context, and when
- Types of context
  - Instructions, knowledge, memory, examples, tool descriptions, safety rules
- **Static context:** loaded on each call
  - System prompt, rule files (e.g. `AGENTS.md`)
  - Reliable but expensive
- **Dynamic context:** loaded when necessary
  - Retrieved documents, tool results, skills
- The boundary is an architecture decision
  - Review it and keep it in version control

</En>
<Es>

- El modelo solo conoce su **contexto**
  - **Ingeniería del contexto:** elegir qué entra en el contexto, y cuándo
- Tipos de contexto
  - Instrucciones, conocimiento, memoria, ejemplos, descripciones de herramientas, reglas de seguridad
- **Contexto estático:** se carga en cada llamada
  - *Prompt* del sistema, ficheros de reglas (p. ej. `AGENTS.md`)
  - Fiable pero caro
- **Contexto dinámico:** se carga cuando es necesario
  - Documentos recuperados, resultados de herramientas, *skills*
- El límite entre ambos es una decisión de arquitectura
  - Revísalo y guárdalo en el control de versiones

</Es>

---

# <T en="The context window is a budget" es="La ventana de contexto es un presupuesto" />

<En>

- A fixed number of tokens: everything that the model can see at once
- All parts of the context use the same budget
- More context is not always better
  - Higher cost and latency
  - The model can miss important information in a long context
- Load context only when the task needs it

</En>
<Es>

- Un número fijo de *tokens*: todo lo que el modelo puede ver a la vez
- Todas las partes del contexto usan el mismo presupuesto
- Más contexto no siempre es mejor
  - Más coste y latencia
  - El modelo puede no ver información importante en un contexto largo
- Carga contexto solo cuando la tarea lo necesita

</Es>

<ContextBudget :segments="[
  { en: 'Tool outputs', es: 'Resultados de herramientas', size: 35 },
  { en: 'Retrieved documents', es: 'Documentos recuperados', size: 17 },
  { en: 'AGENTS.md and rules', es: 'AGENTS.md y reglas', size: 14 },
  { en: 'Skills', es: 'Skills', size: 11 },
  { en: 'System prompt', es: 'Prompt del sistema', size: 10 },
  { en: 'User prompt', es: 'Prompt del usuario', size: 3, highlight: true },
]" note-en="under 5% of the budget" note-es="menos del 5 % del presupuesto" />

<div class="text-xs opacity-60"><T en="Example: a coding agent after some steps. The sizes are approximate." es="Ejemplo: un agente de programación tras varios pasos. Los tamaños son aproximados." /></div>

---

# <T en="Agent = model + harness" es="Agente = modelo + arnés" />

<En>

- The model is only one part of an agent
- The **harness** is everything around the model
  - System prompt and rule files
  - Tools and MCP servers
  - Skills
  - Memory
  - Sandboxes (isolated environments) and permissions
  - Hooks: deterministic code at fixed points
  - Observability
- Most agent failures are harness failures
  - Debug the harness first

</En>
<Es>

- El modelo es solo una parte del agente
- El **arnés** (*harness*) es todo lo que rodea al modelo
  - *Prompt* del sistema y ficheros de reglas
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

# <T en="Make the autonomy level explicit" es="Haz explícito el nivel de autonomía" />

<En>

| Level | Example | Control |
|---|---|---|
| Suggest | Propose a database query | The user executes it |
| Prepare | Write a draft email or code change | The user approves |
| Reversible action | Create a test branch | Logs and rollback |
| High-impact action | Change production data | Strict approval and policy |

- Least privilege for each tool
- Limits on steps, time, cost and tool calls

</En>
<Es>

| Nivel | Ejemplo | Control |
|---|---|---|
| Sugerir | Proponer una consulta a la base de datos | El usuario la ejecuta |
| Preparar | Redactar un correo o un cambio de código | El usuario aprueba |
| Acción reversible | Crear una rama de pruebas | Registros y vuelta atrás |
| Acción de alto impacto | Cambiar datos de producción | Aprobación y política estrictas |

- Mínimo privilegio para cada herramienta
- Límites de pasos, tiempo, coste y llamadas a herramientas

</Es>

---
level: 2
toc: { en: "Multi-agent systems", es: "Sistemas multiagente" }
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

<DragDiagram :width="980" :height="215" :box-width="150" :nodes="[
  { id: 'task', en: 'Task', es: 'Tarea', x: 110, y: 40, kind: 'prompt' },
  { id: 'mgr', en: 'Manager agent', es: 'Agente gestor', x: 380, y: 105, kind: 'agent' },
  { id: 'res', en: 'Research agent', es: 'Agente investigador', x: 760, y: 30, kind: 'agent' },
  { id: 'ana', en: 'Analysis agent', es: 'Agente analista', x: 760, y: 105, kind: 'agent' },
  { id: 'wri', en: 'Writer agent', es: 'Agente redactor', x: 760, y: 180, kind: 'agent' },
  { id: 'out', en: 'Final result', es: 'Resultado final', x: 110, y: 175, kind: 'result' },
]" :links="[
  { from: 'task', to: 'mgr' }, { from: 'mgr', to: 'res', both: true }, { from: 'mgr', to: 'ana', both: true },
  { from: 'mgr', to: 'wri', both: true }, { from: 'mgr', to: 'out' },
]" />

---

# <T en="Blackboard pattern for multi-agent systems" es="Patrón Blackboard en sistemas multiagente" />

<div class="grid grid-cols-[1.2fr_1fr] gap-6 items-center">
<div>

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

</div>
<div>

<DragDiagram :width="440" :height="340" :box-width="120" :nodes="[
  { id: 'ctl', en: 'Control', es: 'Control', x: 62, y: 160 },
  { id: 'a1', en: 'Agent: search', es: 'Agente: búsqueda', x: 220, y: 45, kind: 'agent' },
  { id: 'a2', en: 'Agent: analysis', es: 'Agente: análisis', x: 220, y: 160, kind: 'agent' },
  { id: 'a3', en: 'Agent: review', es: 'Agente: revisión', x: 220, y: 270, kind: 'agent' },
  { id: 'bb', en: 'Blackboard: shared state', es: 'Blackboard: estado compartido', x: 380, y: 160, w: 110, kind: 'data' },
]" :links="[
  { from: 'ctl', to: 'a1' }, { from: 'ctl', to: 'a2' }, { from: 'ctl', to: 'a3' },
  { from: 'a1', to: 'bb', both: true }, { from: 'a2', to: 'bb', both: true }, { from: 'a3', to: 'bb', both: true },
  { from: 'bb', to: 'ctl', en: 'state', es: 'estado', curve: -310, dashed: true },
]" />

</div>
</div>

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
  - **Reliability:** reflection, recovery, guardrails (automatic checks of inputs and outputs), human review
  - **Efficiency:** resource-aware optimization

</En>
<Es>

- Antonio Gullí: *Agentic Design Patterns* (2025)
- Un patrón: un problema recurrente y una estructura para resolverlo
- Patrones con efecto en la arquitectura
  - **Flujo de control:** encadenamiento, enrutamiento, paralelización, planificación
  - **Capacidades:** uso de herramientas, recuperación, memoria
  - **Fiabilidad:** reflexión, recuperación ante fallos, barreras (*guardrails*: comprobaciones automáticas de entradas y salidas), revisión humana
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

<DragDiagram :width="980" :height="180" :box-width="150" :nodes="[
  { id: 'req', en: 'Request', es: 'Petición', x: 90, y: 90, kind: 'prompt' },
  { id: 'route', en: 'Route', es: 'Enrutar', x: 290, y: 90, kind: 'decision' },
  { id: 'ans', en: 'Answer flow', es: 'Flujo de respuesta', x: 520, y: 25 },
  { id: 's1', en: 'Search 1', es: 'Búsqueda 1', x: 520, y: 95, kind: 'tool' },
  { id: 's2', en: 'Search 2', es: 'Búsqueda 2', x: 520, y: 155, kind: 'tool' },
  { id: 'comb', en: 'Combine results', es: 'Combinar resultados', x: 720, y: 125 },
  { id: 'out', en: 'Response', es: 'Respuesta', x: 890, y: 70, kind: 'result' },
]" :links="[
  { from: 'req', to: 'route' }, { from: 'route', to: 'ans', en: 'question', es: 'pregunta' },
  { from: 'route', to: 's1', en: 'research', es: 'investigación' }, { from: 'route', to: 's2' },
  { from: 's1', to: 'comb' }, { from: 's2', to: 'comb' }, { from: 'ans', to: 'out' }, { from: 'comb', to: 'out' },
]" />

---

# <T en="Tool use and planning" es="Uso de herramientas y planificación" />

<En>

- **Tool use:** the model calls capabilities outside the model
  - Search, databases, APIs, calculations
- **Planning:** divide a goal into steps before execution
  - Reasoning models can plan in their chain of thought
- Keep planning and execution separate
  - The plan is data
  - Validate its schema, permissions and limits before execution

</En>
<Es>

- **Uso de herramientas:** el modelo llama a capacidades externas
  - Búsquedas, bases de datos, API, cálculos
- **Planificación:** dividir un objetivo en pasos antes de ejecutarlos
  - Los modelos de razonamiento pueden planificar en su cadena de pensamiento
- Separa planificación y ejecución
  - El plan son datos
  - Valida su esquema, permisos y límites antes de ejecutarlo

</Es>

<DragDiagram :width="980" :height="105" :box-width="135" :nodes="[
  { id: 'goal', en: 'Goal', es: 'Objetivo', x: 80, y: 45, kind: 'prompt' },
  { id: 'plan', en: 'Planner', es: 'Planificador', x: 240, y: 45, kind: 'model' },
  { id: 'val', en: 'Validate plan', es: 'Validar plan', x: 405, y: 45 },
  { id: 'exec', en: 'Execute approved tool calls', es: 'Ejecutar llamadas autorizadas', x: 570, y: 45, kind: 'tool' },
  { id: 'check', en: 'Check results', es: 'Comprobar resultados', x: 735, y: 45 },
  { id: 'out', en: 'Response', es: 'Respuesta', x: 895, y: 45, kind: 'result' },
]" :links="[
  { from: 'goal', to: 'plan' }, { from: 'plan', to: 'val' }, { from: 'val', to: 'exec' },
  { from: 'exec', to: 'check' }, { from: 'check', to: 'out' },
]" />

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

<DragDiagram :width="980" :height="210" :box-width="160" :nodes="[
  { id: 'gen', en: 'Generate', es: 'Generar', x: 100, y: 50, kind: 'model' },
  { id: 'check', en: 'Check against rules', es: 'Comprobar con reglas', x: 360, y: 50, kind: 'decision' },
  { id: 'ret', en: 'Return', es: 'Devolver', x: 700, y: 50, kind: 'result' },
  { id: 'lim', en: 'Retry limit reached?', es: '¿Límite de reintentos?', x: 360, y: 165, kind: 'decision' },
  { id: 'rev', en: 'Revise', es: 'Revisar', x: 100, y: 165, kind: 'model' },
  { id: 'esc', en: 'Escalate to a person', es: 'Escalar a una persona', x: 700, y: 165, kind: 'human' },
]" :links="[
  { from: 'gen', to: 'check' }, { from: 'check', to: 'ret', en: 'pass', es: 'correcto' },
  { from: 'check', to: 'lim', en: 'fail', es: 'falla' }, { from: 'lim', to: 'rev', en: 'no', es: 'no' },
  { from: 'rev', to: 'check' }, { from: 'lim', to: 'esc', en: 'yes', es: 'sí' },
]" />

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
  - Retry only idempotent operations: the same result if repeated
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
  - Reintenta solo operaciones idempotentes: mismo resultado si se repiten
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

<DragDiagram :width="980" :height="150" :box-width="170" :nodes="[
  { id: 'a', en: 'Analyse failures', es: 'Analizar fallos', x: 200, y: 40, kind: 'human' },
  { id: 'm', en: 'Measure behaviour', es: 'Medir comportamiento', x: 490, y: 40 },
  { id: 'i', en: 'Improve the system', es: 'Mejorar el sistema', x: 780, y: 40 },
]" :links="[
  { from: 'a', to: 'm' }, { from: 'm', to: 'i' }, { from: 'i', to: 'a', curve: -150 },
]" />

---

# <T en="Start with failure analysis" es="Empieza por el análisis de fallos" />

<En>

- Do not start with a metric
  - Start with *traces*: records of the steps of real interactions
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
  - Empieza por las *trazas*: registros de los pasos de interacciones reales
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
| Retrieval | Recall@k: relevant chunks in the first k results |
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
| Recuperación | Recall@k: fragmentos relevantes entre los k primeros resultados |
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

- Use clear rubrics: lists of criteria with a score for each one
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

- Usa rúbricas claras: listas de criterios con una puntuación para cada uno
- Compara los jueces LLM con etiquetas humanas

</Es>

---

# <T en="Evals in CI/CD and production" es="Evals en CI/CD y producción" />

<En>

- **CI/CD** (continuous integration and delivery): run the evals on each change
- Evaluation datasets, rubrics and prompts are versioned assets
- Block the release if quality or safety is below the threshold
- Monitor for **drift**: changes in models, data or users that reduce quality

</En>
<Es>

- **CI/CD** (integración y entrega continuas): ejecuta las *evals* en cada cambio
- Conjuntos de evaluación, rúbricas y *prompts* son artefactos versionados
- Bloquea la versión si la calidad o la seguridad no llegan al umbral
- Vigila la **deriva** (*drift*): cambios en modelos, datos o usuarios que reducen la calidad

</Es>

<DragDiagram :width="980" :height="205" :box-width="150" :nodes="[
  { id: 'chg', en: 'Code, prompt or model change', es: 'Cambio de código, prompt o modelo', x: 85, y: 45 },
  { id: 'tests', en: 'Tests', es: 'Pruebas', x: 265, y: 45 },
  { id: 'off', en: 'Evals on a fixed dataset', es: 'Evals con un conjunto fijo', x: 445, y: 45 },
  { id: 'thr', en: 'Thresholds met?', es: '¿Umbrales alcanzados?', x: 640, y: 45, kind: 'decision' },
  { id: 'block', en: 'Block release', es: 'Bloquear versión', x: 880, y: 45 },
  { id: 'dep', en: 'Gradual deployment', es: 'Despliegue gradual', x: 640, y: 165, kind: 'result' },
  { id: 'mon', en: 'Monitor traces', es: 'Monitorizar trazas', x: 445, y: 165 },
  { id: 'upd', en: 'Update the eval dataset', es: 'Actualizar el conjunto de evals', x: 265, y: 165, kind: 'data' },
]" :links="[
  { from: 'chg', to: 'tests' }, { from: 'tests', to: 'off' }, { from: 'off', to: 'thr' },
  { from: 'thr', to: 'block', en: 'no', es: 'no' }, { from: 'thr', to: 'dep', en: 'yes', es: 'sí' },
  { from: 'dep', to: 'mon' }, { from: 'mon', to: 'upd' }, { from: 'upd', to: 'off' },
]" />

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
level: 2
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
- Encode your quality bar in the harness: types, tests, linters, architecture rules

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
- Codifica tu nivel de calidad en el arnés: tipos, pruebas, *linters*, reglas de arquitectura

</Es>

<DragDiagram :width="980" :height="205" :box-width="140" :groups="[
  { id: 'loop', en: 'Inner loop: coding agent', es: 'Bucle interno: agente de programación', nodes: ['inv', 'imp', 'ver'] },
]" :nodes="[
  { id: 'intent', en: 'Intent and specification', es: 'Intención y especificación', x: 90, y: 85, kind: 'prompt' },
  { id: 'inv', en: 'Investigate', es: 'Investigar', x: 300, y: 52, kind: 'agent' },
  { id: 'imp', en: 'Implement', es: 'Implementar', x: 470, y: 52, kind: 'agent' },
  { id: 'ver', en: 'Verify', es: 'Verificar', x: 385, y: 125, kind: 'agent' },
  { id: 'eng', en: 'Engineer: verdict', es: 'Ingeniero: veredicto', x: 690, y: 85, kind: 'human' },
  { id: 'prod', en: 'Production', es: 'Producción', x: 890, y: 85, kind: 'result' },
]" :links="[
  { from: 'intent', to: 'inv' }, { from: 'inv', to: 'imp' }, { from: 'imp', to: 'ver' }, { from: 'ver', to: 'inv' },
  { from: 'ver', to: 'eng', en: 'evidence', es: 'evidencias' }, { from: 'eng', to: 'prod', en: 'ship', es: 'publicar' },
  { from: 'eng', to: 'intent', en: 'redirect', es: 'redirigir', curve: -190, dashed: true },
]" />

---
level: 2
---

# <T en="Software factories" es="Factorías de software" />

<En>

- **Software factory:** many coding agents build software in parallel
  - The next step after agent fleets
- Specifications and tasks go in, tested changes come out
- Engineers design the factory, not each line of code
  - Specifications, architecture rules, tests as contracts, quality gates
- Verification limits the speed of the factory
  - There is more code than people can review
  - An error can repeat in many changes

**The quality of a factory comes from its checks, not from its agents.**

</En>
<Es>

- **Factoría de software** (*software factory*): muchos agentes de programación construyen software en paralelo
  - El paso siguiente a las flotas de agentes
- Entran especificaciones y tareas, salen cambios probados
- Los ingenieros diseñan la factoría, no cada línea de código
  - Especificaciones, reglas de arquitectura, pruebas como contratos, puertas de calidad
- La verificación limita la velocidad de la factoría
  - Hay más código del que las personas pueden revisar
  - Un error se puede repetir en muchos cambios

**La calidad de una factoría viene de sus comprobaciones, no de sus agentes.**

</Es>

<DragDiagram :width="980" :height="225" :box-width="130" :groups="[
  { id: 'agents', en: 'Coding agents in sandboxes', es: 'Agentes de programación en entornos aislados', nodes: ['a1', 'a2', 'a3'] },
]" :nodes="[
  { id: 'spec', en: 'Specifications and tasks', es: 'Especificaciones y tareas', x: 80, y: 95, kind: 'prompt' },
  { id: 'orch', en: 'Orchestrator', es: 'Orquestador', x: 240, y: 95, kind: 'agent' },
  { id: 'a1', en: 'Agent 1', es: 'Agente 1', x: 420, y: 45, w: 110, kind: 'agent' },
  { id: 'a2', en: 'Agent 2', es: 'Agente 2', x: 420, y: 95, w: 110, kind: 'agent' },
  { id: 'a3', en: 'Agent 3', es: 'Agente 3', x: 420, y: 145, w: 110, kind: 'agent' },
  { id: 'gates', en: 'Quality gates: build, tests, evals, security', es: 'Puertas de calidad: compilación, pruebas, evals, seguridad', x: 610, y: 95, w: 160, kind: 'decision' },
  { id: 'rev', en: 'Engineer: review', es: 'Ingeniero: revisión', x: 775, y: 95, w: 120, kind: 'human' },
  { id: 'prod', en: 'Production', es: 'Producción', x: 912, y: 95, w: 110, kind: 'result' },
]" :links="[
  { from: 'spec', to: 'orch' }, { from: 'orch', to: 'a1' }, { from: 'orch', to: 'a2' }, { from: 'orch', to: 'a3' },
  { from: 'a1', to: 'gates' }, { from: 'a2', to: 'gates' }, { from: 'a3', to: 'gates' },
  { from: 'gates', to: 'a3', en: 'fail', es: 'fallo', dashed: true, curve: -45 },
  { from: 'gates', to: 'rev' }, { from: 'rev', to: 'prod' },
  { from: 'prod', to: 'spec', en: 'feedback', es: 'realimentación', dashed: true, curve: -190 },
]" />

---
level: 2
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
level: 2
---

# <T en="Open questions about the future" es="Preguntas abiertas sobre el futuro" />

<div class="text-sm">

<En>

| Idea | Meaning | Current view |
|---|---|---|
| Scaling laws | More data and computing power give better models | Limits of cost, energy and data |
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

- An LLM is one component: select it by quality, cost and control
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

- Un LLM es un componente: elígelo por calidad, coste y control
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
level: 2
toc: { en: "References", es: "Referencias" }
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
- Wei et al. (2022). [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://arxiv.org/abs/2201.11903). *NeurIPS*.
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

<div class="text-xs key-terms">

<En>

<div class="grid grid-cols-2 gap-4">
<div>

| Term | Meaning |
|---|---|
| Token | Word, part of a word or symbol |
| Context window | Maximum number of tokens in the context |
| Base model | Result of pre-training: it continues text |
| Assistant model | Fine-tuned model that follows instructions |
| RLHF | Reinforcement Learning from Human Feedback |
| Chain of thought | Intermediate steps that the model writes before the answer |
| Reasoning model | Model trained to make a long chain of thought |
| Alignment | Make a model behave as people intend |
| Grounding | Connect answers to trusted sources |
| Frontier model | One of the most capable models at a given time |
| Open-weight model | Model with weights that you can download |
| Embedding | Vector that represents the meaning of a text |

</div>
<div>

| Term | Meaning |
|---|---|
| RAG / GraphRAG | Retrieval-Augmented Generation / with a graph |
| Context engineering | Select what goes in the context |
| Agent | Model that selects the next step in a loop, with tools |
| Harness | Everything around the model in an agent |
| MCP | Model Context Protocol: connects agents to tools and data |
| Skill | Procedure that an agent loads on demand |
| A2A | Agent2Agent: protocol between agents |
| Eval | Repeatable measurement of a requirement |
| Software factory | Pipeline where many agents build software in parallel |

</div>
</div>

</En>
<Es>

<div class="grid grid-cols-2 gap-4">
<div>

| Término | Significado |
|---|---|
| *Token* | Palabra, parte de una palabra o símbolo |
| Ventana de contexto | Número máximo de *tokens* del contexto |
| Modelo base | Resultado del preentrenamiento: continúa textos |
| Modelo asistente | Modelo ajustado que sigue instrucciones |
| RLHF | Aprendizaje por refuerzo a partir de opiniones humanas |
| Cadena de pensamiento | Pasos intermedios que el modelo escribe antes de la respuesta |
| Modelo de razonamiento | Modelo entrenado para generar una cadena de pensamiento larga |
| Alineamiento | Conseguir que un modelo se comporte como las personas quieren |
| Fundamentación | Conectar respuestas con fuentes fiables |
| Modelo de frontera | Uno de los modelos más capaces en cada momento |
| Modelo de pesos abiertos | Modelo con pesos que se pueden descargar |
| *Embedding* | Vector que representa el significado de un texto |

</div>
<div>

| Término | Significado |
|---|---|
| RAG / GraphRAG | Generación aumentada por recuperación / con grafo |
| Ingeniería del contexto | Elegir qué entra en el contexto |
| Agente | Modelo que elige el paso siguiente en un bucle, con herramientas |
| Arnés (*harness*) | Todo lo que rodea al modelo en un agente |
| MCP | *Model Context Protocol*: conecta agentes con herramientas y datos |
| *Skill* | Procedimiento que un agente carga bajo demanda |
| A2A | *Agent2Agent*: protocolo entre agentes |
| *Eval* | Medida repetible de un requisito |
| Factoría de software | Cadena donde muchos agentes construyen software en paralelo |

</div>
</div>

</Es>

</div>

<style>
.key-terms th, .key-terms td { padding-top: 3px; padding-bottom: 3px; }
</style>

---
layout: section
hideInToc: true
---

# <T en="End of presentation" es="Fin" />
