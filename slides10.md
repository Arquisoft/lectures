---
theme: default
title: ASW · 10 · Lecture 10 / Tema 10
info: Software Architecture – Lecture 10 (EN/ES)
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
transition: fade
mdc: true
fonts:
  sans: Arial
layout: lecture-cover
lecture: 10
year: 2025-26
authors:
  - Jose E. Labra
  - Pablo González
  - Diego Martín
  - Celia Melendi
---

<!-- TODO: replace this stub with the content of lecture 10 -->

# <T en="Lecture 10 title" es="Título del tema 10" />

---

# <T en="Contents" es="Contenidos" />

<En>

- First topic
- Second topic
- Third topic

</En>
<Es>

- Primer apartado
- Segundo apartado
- Tercer apartado

</Es>

---
layout: two-cols
---

# <T en="Example: shared diagram" es="Ejemplo: diagrama compartido" />

<En>

The diagram on the right is written **once** and shown in both languages.

</En>
<Es>

El diagrama de la derecha se escribe **una sola vez** y se muestra en ambos idiomas.

</Es>

::right::

```mermaid
flowchart LR
  UI[Web UI] --> API[REST API]
  API --> DB[(Database)]
  API --> Q[[Message broker]]
```

---

# <T en="Example: shared code block" es="Ejemplo: bloque de código compartido" />

<T en="Only the surrounding text is translated; the code is not duplicated." es="Solo se traduce el texto que lo rodea; el código no se duplica." />

```ts {2-4}
interface Repository<T> {
  findById(id: string): Promise<T | undefined>
  save(entity: T): Promise<void>
  delete(id: string): Promise<void>
}
```
