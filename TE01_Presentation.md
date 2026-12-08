---
# ── Deck configuration (shared by both languages) ─────────────────────────────
theme: default
title: ASW · 01 · Presentation / Presentación
info: Software Architecture – Course presentation (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
# ── Cover (layouts/lecture-cover.vue) ────────────────────────────────────────
layout: lecture-cover
lecture: 1
year: 2025-26
authors:
  - Jose E. Labra
  - Pablo González
  - Diego Martín
  - Celia Melendi
---

# <T en="Presentation" es="Presentación" />

---
layout: section
---

# <T en="The course" es="La asignatura" />

---

# <T en="Software Architecture" es="Arquitectura del Software" />

<div class="grid grid-cols-2 gap-8 mt-4">
<div>

<En>

- **Degree**: Computer Science - Software Engineering
- **Type**: Mandatory, third year
- **Credits**: 6
- **Period**: 2nd Semester
- **Language**: English/Spanish

</En>
<Es>

- **Grado**: Ingeniería Informática del Software
- **Tipo**: Obligatoria, tercer año
- **Créditos ECTS**: 6
- **Periodo**: 2º Semestre
- **Idioma**: Inglés/Español

</Es>

</div>
<div class="border-2 border-teal-700 p-4 rounded">

**<T en="Resources" es="Recursos" />:**

- <T en="Web page of course" es="Página web del curso" />: <https://arquisoft.github.io/>
  - <T en="Slides and public content" es="Transparencias y contenido público" />
- Campus virtual: <https://www.campusvirtual.uniovi.es/>
  - <T en="Mostly for internal communications" es="Comunicaciones internas (notas y similares)" />

</div>
</div>

---

# <T en="Lecturers" es="Profesores" />

| | | |
|---|---|---|
| Celia Melendi Lavandera | <melendicelia@uniovi.es> | |
| Diego Martín Fernández | <martinfdiego@uniovi.es> | |
| Pablo González González | <gonzalezgpablo@uniovi.es> | |
| Jose Emilio Labra Gayo | <labra@uniovi.es> | (<T en="Coordinator" es="Coordinador" />) |

---

# <T en="Time dedication" es="Dedicación temporal" />

<En>

- 6 ECTS credits ≈ 150 working hours
  - 60 on-campus hours, 90 self-study
- Organization (*by week*)
  - 2h lectures (21h total)
  - 1h seminars (7h total)
  - 2h laboratory practice (28h total)
  - 2h group tutories on demand
  - 7,5h self-study (90h total)

</En>
<Es>

- 6 créditos ECTS ≈ 150 horas de trabajo
  - 60 horas presenciales, 90 horas no presenciales
- Organización (*por semana*)
  - 2h clases de teoría (21h total)
  - 1h seminarios (7h total)
  - 2h prácticas de laboratorio (28h total)
  - 2h tutorías grupales (bajo demanda)
  - 7,5h no presenciales (90h total)

</Es>

---
layout: section
---

# <T en="Competences & learning outcomes" es="Competencias y resultados de aprendizaje" />

---

# <T en="General competences" es="Competencias generales" />

<T en="Methodological skills" es="Habilidades metodológicas" />

<div class="asw-table mt-8">

| | |
|---|---|
| CG-1 | <T en="Ability to design solutions to human complex problems" es="Competencia para el diseño de soluciones a problemas complejos humanos" /> |

</div>

---

# <T en="Specific competences" es="Competencias específicas" />

<T en="Common to Computer Science" es="Comunes a la rama de informática" />

<div class="asw-table mt-6">

<En>

| | |
|---|---|
| Com.1 | Ability to design, develop, select and evaluate applications and systems, ensuring their reliability, safety and quality, according to ethical principles, laws and regulations. |
| Com.8 | Ability to analyse, design, build and maintain applications in a robust, secure and efficient way, and choosing the most suitable paradigms and programming languages. |
| Com.11 | Knowledge and application of features, functionality and structure of distributed systems, computer networks and the Internet, and to design and implement applications based on them. |

</En>
<Es>

| | |
|---|---|
| Com.1 | Capacidad para diseñar, desarrollar, seleccionar y evaluar aplicaciones y sistemas informáticos, asegurando su fiabilidad, seguridad y calidad, conforme a principios éticos y a la legislación y normativa vigente. |
| Com.8 | Capacidad para analizar, diseñar, construir y mantener aplicaciones de forma robusta, segura y eficiente, eligiendo el paradigma y los lenguajes de programación más adecuados. |
| Com.11 | Conocimiento y aplicación de las características, funcionalidades y estructura de los Sistemas Distribuidos, las Redes de Computadores e Internet y diseñar e implementar aplicaciones basadas en ellas. |

</Es>

</div>

---

# <T en="Specific competences" es="Competencias específicas" />

<T en="Software Engineering" es="Ingeniería del Software" />

<div class="asw-table mt-6">

<En>

| | |
|---|---|
| ISW.1 | Ability to develop, maintain and evaluate software systems and services that match all user requirements and behave reliably and efficiently, being affordable to develop and maintain and accomplishing quality standards, applying the theories, principles, methods and Software Engineering good practices. |
| ISW.3 | Ability to solve integration problems in terms of strategies, standards and available technologies. |
| ISW.4 | Ability to identify and analyse problems and to design, develop, implement, verify and document software solutions based on adequate knowledge of the theories, models and techniques. |

</En>
<Es>

| | |
|---|---|
| ISW.1 | Capacidad para desarrollar, mantener y evaluar servicios y sistemas software que satisfagan todos los requisitos del usuario y se comporten de forma fiable y eficiente, sean asequibles de desarrollar y mantener y cumplan normas de calidad, aplicando las teorías, principios, métodos y prácticas de la Ingeniería del Software. |
| ISW.3 | Capacidad de dar solución a problemas de integración en función de las estrategias, estándares y tecnologías disponibles. |
| ISW.4 | Capacidad de identificar y analizar problemas y diseñar, desarrollar, implementar, verificar y documentar soluciones software sobre la base de un conocimiento adecuado de las teorías, modelos y técnicas actuales. |

</Es>

</div>

---

# <T en="Learning outcomes" es="Resultados de aprendizaje" />

<div class="asw-table">

<En>

| | |
|---|---|
| RA.IS-1 | Making complex Software Engineering Projects that provide solutions to complex problems and to solve them using techniques and technologies related to manufacturing processes, including software frameworks, architectural patterns, design and integration patterns, pursuing quality software development |
| RA.IS-3 | To apply different construction techniques in designing low level software |
| RA.IS-4 | Develop design and object-oriented programming with a high level of competence |
| RA.IS-5 | To evolve and refactor existing designs to afford changing requirements |
| RA.IS-6 | Determining the degree of maintainability, reliability and efficiency of software designs |
| RA.IS-7 | To design and implement software using different middleware technologies |
| RA.IS-9 | To design and to carry out checks and efficient and effective inspections about validation, verification, quality and test plans |
| RA.IS-10 | Statistically analysing the density of defects and failure probability |
| RA.IS-11 | Evaluating the quality of a software process from the point of view of product quality |

</En>
<Es>

| | |
|---|---|
| RA.IS-1 | Realizar Proyectos de Ingeniería del Software complejos que den solución a problemas reales y solucionarlos mediante técnicas y tecnologías relacionadas con los procesos de fabricación de software incluyendo frameworks, patrones arquitectónicos, patrones de diseño y de integración persiguiendo el desarrollo de software de calidad |
| RA.IS-3 | Aplicar distintas técnicas de construcción de software en el diseño de bajo nivel |
| RA.IS-4 | Desarrollar diseños y programación orientados a objetos con un elevado nivel de competencia |
| RA.IS-5 | Evolucionar y refactorizar diseños existentes ante cambios en los requisitos |
| RA.IS-6 | Determinar el grado de mantenibilidad, fiabilidad y eficiencia de diseños software |
| RA.IS-7 | Diseñar e implementar software aplicando diferentes tecnologías middleware |
| RA.IS-9 | Diseñar y llevar a cabo controles e inspecciones eficientes y efectivas de validación, verificación y calidad, planes de pruebas |
| RA.IS-10 | Analizar estadísticamente la densidad de defectos y probabilidad de fallos |
| RA.IS-11 | Evaluar la calidad de un proceso de software desde el punto de vista de la calidad del producto |

</Es>

</div>

---
layout: section
---

# <T en="Evaluation & grading" es="Evaluación" />

---

# <T en="3 possibilities" es="3 posibilidades" />

- <T en="Continuous evaluation" es="Evaluación continua" />
- <T en="Differentiated assessment" es="Evaluación diferenciada" />
- <T en="Extraordinary evaluation" es="Evaluación extraordinaria" />

---

# <T en="Continuous evaluation" es="Evaluación continua" />

<En>

$$
\begin{aligned}
\textit{Final} &= \textit{Theory} \times 40\% + \textit{Practice} \times 60\% \\[0.6em]
\text{where: } \quad \textit{Theory} &= \textit{Exam} \times 70\% + \textit{Intermediate exercises} \times 30\% \\
\textit{Practice} &= \textit{Team} \times 70\% + \textit{Individual} \times 30\%
\end{aligned}
$$

- Requirements:
  - Minimum assistance (80%)
  - Minimum mark (theory & seminar): 5
  - Minimum mark (lab): 5

</En>
<Es>

$$
\begin{aligned}
\textit{Final} &= \textit{Teoría} \times 40\% + \textit{Práctica} \times 60\% \\[0.6em]
\text{donde: } \quad \textit{Teoría} &= \textit{Examen} \times 70\% + \textit{Ejercicios intermedios} \times 30\% \\
\textit{Práctica} &= \textit{Grupo} \times 70\% + \textit{Individual} \times 30\%
\end{aligned}
$$

- Requisitos:
  - Asistencia mínima (80%)
  - Nota mínima (teoría y seminario): 5
  - Nota mínima (laboratorio): 5

</Es>

---

# <T en="Differentiated evaluation" es="Evaluación diferenciada" />

<En>

- Theory: Same as previous
- Practice (2 possibilities)
  - 1) Working in a team (minimal assistance 20%)
    - <span class="mandatory">Mandatory:</span> Participate in public presentation session
    - The mark will be: 70% team + 30% individual.
  - 2) Working individually
    - During the first month the student will be assigned a project similar to the teams projects
    - Individual public presentation

<p class="small mt-6"><b>General remark</b>: <i>Assignments that are not done or not delivered on time will count as 0</i></p>

</En>
<Es>

- Teoría: Igual que la anterior
- Práctica (2 posibilidades)
  - 1) Integrarse en grupos (asistencia mínima 20%)
    - <span class="mandatory">Obligatorio:</span> Participar en sesión de presentación pública
    - La nota será: 70% grupo + 30% individual.
  - 2) Trabajo individual
    - Durante el primer mes el estudiante será asignado un proyecto similar a los proyectos en grupo
    - Presentación pública individual

<p class="small mt-6"><b>Nota general</b>: <i>Las tareas no realizadas o no entregadas a tiempo contarán como 0</i></p>

</Es>

---

# <T en="Extraordinary evaluation" es="Evaluación extraordinaria" />

<En>

- IF continuous evaluation fails
- Final mark

$$
\textit{Final} = \textit{Theory} \times 40\% + \textit{Practice} \times 60\%
$$

- where
  - *Theory = Exam × 70% + Individual work (seminar) × 30%*
  - *Practice = Individual project*
- Both theory and practice marks must be ≥ 5
- Public presentation of Individual Project
  - Usually after the final exam

</En>
<Es>

- SI no se supera la evaluación continua
- Nota final

$$
\textit{Final} = \textit{Teoría} \times 40\% + \textit{Práctica} \times 60\%
$$

- donde
  - *Teoría = Examen × 70% + Trabajo individual (seminario) × 30%*
  - *Práctica = Proyecto individual*
- Las notas de teoría y práctica deben ser ≥ 5
- Presentación pública del proyecto individual
  - Normalmente después del examen final

</Es>

---
layout: section
---

# <T en="Teaching activities" es="Actividades de enseñanza" />

<div class="text-left inline-block">

- <T en="Lectures" es="Clases de teoría" />
- <T en="Conferences" es="Conferencias" />
- <T en="Seminars" es="Seminarios" />
- <T en="Laboratory sessions" es="Clases de laboratorio" />

</div>

---

# <T en="Lectures" es="Clases de teoría" />

<En>

- Semi-*flipped classroom* methodology
  - All lessons recorded are available:
    - <https://arquisoft.github.io/course2223.html>
  - I expect/hope you watch the lessons before each session
- During the class:
  - 1st half: Overview of the main concepts
  - 2nd half: Kahoot!/Quizziz/Wooclap (scores will be part of the mark)

</En>
<Es>

- Metodología de *clase invertida* mixta
  - Las clases ya han sido grabadas y están disponibles:
    - <https://arquisoft.github.io/course2425.html>
  - Espero/deseo que veáis los vídeos antes de cada clase
- Durante la clase:
  - 1ª parte: Repaso de conceptos principales
  - 2ª parte: Kahoot!/Quizizz/Wooclap (las puntuaciones serán parte de la nota)

</Es>

---

# <T en="Conferences" es="Conferencias" />

<En>

- We will organize several conferences during the course
- Software architecture experts
- Conferences from past years are available at:
  - <https://arquisoft.github.io/#Conferences>
- Attendance is mandatory
- The content from conferences is part of the course
  - We can include questions from conferences in the exams

</En>
<Es>

- Se organizarán varias conferencias durante el curso
- Arquitectos de software o expertos de empresas
- Las conferencias de otros años están disponibles en:
  - <https://arquisoft.github.io/#Conferences>
- Asistencia obligatoria
- El material de las conferencias forma parte del contenido del curso
  - Se pueden incluir preguntas de conferencias en los exámenes

</Es>

---

# <T en="Seminars" es="Seminarios" />

<En>

- Team work
  - Teams of 2-4 people
- Subjects proposed by teachers
- The work consists of
  - A small report about the subject (like a blog post)
  - A presentation of the topic to the class
- Public presentations during the seminars
  - At least 2 questions posed by other teams
- Assessment:
  - Report delivered + Presentation + Questions

</En>
<Es>

- Trabajo en equipo
  - Equipos de 2 a 4 personas
- Temas propuestos por los profesores
- El trabajo consistirá en:
  - Pequeño informe sobre el tema (tipo blog post)
  - Presentación del tema a la clase
- Presentación pública durante las clases de seminario
  - Al menos 2 preguntas del resto de equipos
- Nota:
  - Informe + presentación + preguntas

</Es>

---
layout: image-right
image: /images/lab-team.jpg
backgroundSize: contain
---

# <T en="Laboratory sessions" es="Clases de laboratorio" />

<T en="Project based learning + team work" es="Aprendizaje basado en proyectos + trabajo en equipo" />

1. <T en="Design and document a software architecture" es="Diseñar y documentar una arquitectura de software" />
2. <T en="Implement prototype" es="Implementar prototipo" />
3. <T en="Public presentation" es="Presentación pública" />

---

# <T en="Assessment" es="Evaluación" />

<En>

- 70% team mark + 30% individual mark
  - Team mark: Presentation + prototype + docs + github repo
    - Participation in final presentation is mandatory (like an exam)
    - Teachers select the person(s) that do the presentation
    - Other team members can participate
  - Individual mark: github contributions
    - Project management tool: github.com

<div class="sticky-note" style="right: 3rem; bottom: 3rem; transform: rotate(-4deg)">
<b>Important</b>: Create your github account<br>
If possible, use a login name that resembles your first name/last name...
</div>

</En>
<Es>

- 70% nota grupo + 30% nota individual
  - Nota grupo: Presentación + prototipo + docs + github repo
    - La presentación final es obligatoria (igual que un examen)
    - Los profesores eligen la(s) persona(s) que presenta(n)
    - Los otros miembros del grupo pueden participar
  - Nota individual: contribuciones en github
    - Herramienta de gestión del proyecto: github.com

<div class="sticky-note" style="right: 3rem; bottom: 3rem; transform: rotate(-4deg)">
<b>Importante</b>: Cread cuenta en github<br>
Si es posible, utilizad un nombre que recuerde vuestro nombre/apellido…
</div>

</Es>

---
layout: section
---

# <T en="Laboratory assignment" es="Prácticas de laboratorio" />

---

# <T en="About the teams" es="Sobre los equipos" />

<div class="text-sm">

<En>

- Teams created initially by the teachers
  - Size: 5-8 people
  - Teams will work together during the whole course
  - Being able to work within a team is a very important skill
    - Members that abandon will fail continuous evaluation
    - In case of problems within a team:
      - Try to understand & solve the problem
      - If unsolvable communicate to the teachers as soon as possible
      - Possible actions:
        - A problematic person is removed from the team and will fail continuous evaluation
        - All the team members fail continuous evaluation
        - The team is split

</En>
<Es>

- Equipos creados inicialmente por los profesores
  - Tamaño: 5-8 personas
  - Los equipos trabajarán juntos todo el curso
  - Trabajo en equipo = ¡habilidad fundamental!
    - Los miembros que abandonen suspenden la evaluación continua
    - Protocolo en caso de problemas dentro de un equipo:
      - Intentar comprender y resolver el problema
      - Si no es posible resolverlo, comunicarlo a los profesores tan pronto como sea posible
      - Acciones posibles que ya se han tomado:
        - La persona problemática es expulsada del equipo y suspende la evaluación continua
        - Todos los miembros del equipo suspenden la evaluación continua
        - El equipo es dividido por los profesores en sub-equipos

</Es>

</div>

---

# <T en="Lab sessions" es="Sesiones de laboratorio" />

<En>

- 13 lab sessions
  - During the lab sessions (2 hours)
    1. A teacher will explain some concept (1 hour approx.)
    2. The team will work on the project
       - That hour counts as a team meeting
       - Teams can do more extra meetings if they want

</En>
<Es>

- 13 sesiones de laboratorio
  - Durante las sesiones de laboratorio (2 horas)
    1. Un profesor explicará algún concepto (1h aprox.)
    2. El equipo trabajará en la práctica
       - Esa hora cuenta como una reunión del grupo
       - Se pueden hacer todas las reuniones extra que se quieran (guardando registro de las mismas)

</Es>

---

# <T en="Team meetings" es="Reuniones de los grupos" />

<div class="text-sm">

<En>

- Mandatory: Keep record notes of all team meetings
  - One person must write the minutes
    - Advice: Rotate the role of scribe
  - Minutes must be maintained in the project wiki
  - General structure of minutes:
    - Date/time/place of meeting
    - Participants
    - Register
      - Tasks done (closed github issues)
      - Actions to do (open github issues assigned to someone)
      - Agreements/decisions (maintain *Architecture decision records*)

</En>
<Es>

- Obligatorio: Registrar actas de todas las reuniones
  - Una persona debe escribir las actas
    - Consejo: Rotar la persona que toma actas
  - Las actas deberán mantenerse en la wiki del proyecto
  - Estructura general:
    - Fecha/hora/lugar de la reunión
    - Participantes
    - Registrar
      - Tareas realizadas (issues en github cerrados)
      - Acciones a realizar (issues en github abiertos y asignados a alguien)
      - Acuerdos/decisiones tomadas (mantener *registro de decisiones arquitectónicas*)

</Es>

</div>

---

# <T en="4 Deliverables" es="4 Entregables" />

<div class="text-sm">

<En>

- Checkpoint at every deliverable
  - 1<sup>st</sup> deliverable - Week 4
    - Documentation 0.1 + 1<sup>st</sup> Deployment
  - 2<sup>nd</sup> deliverable - Week 7
    - Prototype version 0.1 + 2<sup>nd</sup> Deployment
  - 3<sup>rd</sup> deliverable - Week 10
    - Prototype version 1.0 + Documentation 1.0 + Final Deployment
  - 4<sup>th</sup> deliverable - Week 13
    - Prototype version 1.1 + Documentation 1.1 (Continuous deployment)
    - Public presentation

<div class="sticky-note" style="right: 2rem; top: 4rem; transform: rotate(8deg)">
Before each deliverable<br>
- Each student will write a self-report<br>
- Including a short overview of the tasks done<br>
- Linking it to github issues<br>
- The rest of the team must say if they agree or not
</div>

</En>
<Es>

- Chequeo en cada entregable
  - 1<sup>er</sup> entregable - Semana 4
    - Documentación 0.1 + despliegue inicial
  - 2º entregable - Semana 7
    - Prototipo versión 0.1 + 2º despliegue
  - 3<sup>er</sup> entregable - Semana 10
    - Prototipo versión 1.0 + Documentación 1.0 + despliegue final
  - 4º entregable - Semana 13
    - Prototipo versión 1.1 + Documentación 1.1 (despliegue continuo)
    - Presentación pública

<div class="sticky-note" style="right: 2rem; top: 4rem; transform: rotate(8deg)">
Antes de cada entregable<br>
- Cada estudiante creará un autoinforme<br>
- Breve resumen de actividades realizadas<br>
- Enlazado a issues en github<br>
- Los compañeros deberán indicar si están o no de acuerdo
</div>

</Es>

</div>

---

# <T en="Public presentation" es="Presentación pública" />

<En>

- Last laboratory session
- It acts as a Practical Exam
  - Participation is mandatory
- Each group will present their project to the teachers
  - The teachers select the presenter(s)

</En>
<Es>

- Última sesión de laboratorio
- Es igual que un examen
  - Participación obligatoria
- Cada grupo presentará su proyecto
  - Los profesores eligen la(s) persona(s) que presenta(n)

</Es>

<div class="flex justify-around mt-4">
  <img src="/images/presentation-1.jpg" class="h-36 shadow-lg">
  <img src="/images/presentation-2.jpg" class="h-36 shadow-lg">
</div>

---
layout: section
---

# <T en="Resources and dates" es="Recursos y fechas" />

---

# <T en="Material to follow the course" es="Material para seguir el curso" />

<En>

- Web page: Slides and public information
  - <https://arquisoft.github.io/>
- Virtual campus (internal information)
  - Forum
  - Marks
  - Other material
    - Manuals, Tutorials, Videos, etc…

</En>
<Es>

- Página web: Información pública y transparencias
  - <https://arquisoft.github.io/>
- Campus virtual (información interna)
  - Foro
  - Notas
  - Otro material
    - Manuales, Tutoriales, Vídeos, etc…

</Es>

---

# <T en="If you have questions…" es="Si tenéis preguntas…" />

<div class="text-sm">

<En>

- About the course…
  - Deadlines, exams, mandatory tasks, etc.
  - Issues at <https://github.com/Arquisoft/faq/issues> or CampusVirtual forum
    - The message will arrive to the rest of the students
    - Everyone can see the question and the answer
    - Everyone can even answer (answers can be counted as individual contributions)
- About technical matters…
  - Use public places
    - StackOverflow (general): <https://stackoverflow.com/>
    - Virtual campus forum
    - …external sources
- About personal problems or similar questions
  - Send an email to the teacher or in person

</En>
<Es>

- Sobre el curso…
  - Fechas de entrega, exámenes, tareas, etc.
  - Issues en <https://github.com/Arquisoft/faq/issues> o foro del Campus Virtual
    - El mensaje llegará al resto de estudiantes
    - Todos pueden ver la pregunta y la respuesta
    - Todos pueden incluso responder
- Sobre temas técnicos…
  - Utilizar sitios públicos, por ejemplo:
    - StackOverflow (general): <https://stackoverflow.com/>
    - Foro de la asignatura
- Sobre problemas personales o similares
  - Enviad un correo al profesor o en persona

</Es>

</div>

---

# <T en="Important dates (approx)" es="Fechas importantes (aproximadas)" />

**<T en="Assignment deadlines" es="Entregas" />**

| | | |
|---|---|---|
| <T en="1st deliverable" es="1er entregable" /> | <T en="4th class" es="4ª clase de lab." /> | 17 - 23 <T en="Feb." es="Feb." /> |
| <T en="2nd deliverable" es="2º entregable" /> | <T en="7th class" es="7ª clase de lab." /> | 10 - 16 <T en="March" es="Marzo" /> |
| <T en="3rd deliverable" es="3er entregable" /> | <T en="10th class" es="10ª clase de lab." /> | 7 - 13 <T en="April" es="Abril" /> |
| <T en="4th deliverable" es="4º entregable" /> <span class="mandatory"><T en="MANDATORY" es="OBLIGATORIO" /></span> | <T en="13th class" es="13ª clase de lab." /> | 27 - 30 <T en="April" es="Abril" /> |

**<T en="Theory exams" es="Exámenes de teoría" />**

- <T en="Ordinary: 18th May, 13h" es="Ordinario: 18 de mayo, 13h" />
- <T en="Extraordinary (June-July): 19 June, 13h" es="Extraordinario (junio-julio): 19 de junio, 13h" />

---

# <T en="Lab assignment of this year" es="Práctica de este año: Juego Y" />

<T en="Description" es="Enunciado" />: <https://arquisoft.github.io/course2526.html#labs>

<img src="/images/game-y.jpg" class="h-88 mx-auto mt-2 shadow-lg">

---

# <T en="1st Kahoot!" es="¡Primer cuestionario!" />

<En>

- Important: Use your Student ID to login: UOxxx
- If you are disconnected, connect again with UOxxx_1, UOxxx_2,...
- Course attendance will be taken from Kahoot! reports

</En>
<Es>

- Importante: Conectarse con el usuario UOxxx
- Si se desconecta, conectarse de nuevo con UOxxx_1, UOxxx_2,...
- La asistencia a clase se toma de los informes

</Es>

---
layout: section
hideInToc: true
---

# <T en="End of presentation" es="Fin de la presentación" />

---

# <T en="Schedule" es="Planificación" />

<div class="text-xs mt-6">

| <T en="Subjects" es="Temas" /> | <T en="Total hours" es="Horas totales" /> | <T en="Lectures" es="Clase teoría" /> | <T en="Seminars" es="Seminarios" /> | <T en="Lab sessions" es="Prácticas de laboratorio" /> | <T en="Group tutories" es="Tutorías grupales" /> | <T en="Assessment sessions" es="Sesiones de evaluación" /> | <T en="Onsite total" es="Total presencial" /> | <T en="Work group" es="Trabajo grupo" /> | <T en="Individual work" es="Trabajo autónomo" /> | <T en="Offsite total" es="Total no presencial" /> |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 (<T en="Concepts" es="Conceptos" />) | 40 | 7 | 2 | 4 | 1 | 1 | **15** | 15 | 10 | **25** |
| 2 (<T en="Taxonomies" es="Taxonomías" />) | 110 | 14 | 5 | 24 | 1 | 1 | **45** | 45 | 20 | **65** |
| **Total** | **150** | **21** | **7** | **28** | **2** | **2** | **60** | **60** | **30** | **90** |

</div>
