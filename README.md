# lectures

Lecture notes of the Software Architecture course, written with [Slidev](https://sli.dev/).

Every lecture is **one markdown file containing both English and Spanish**
(`slides01.md` … `slides13.md`). Layouts, diagrams, images and code blocks are
written once; only the text is translated. PDFs are generated for each language.

## Quick start

```bash
npm install
npm run dev                        # lecture 01 at http://localhost:3030
npx slidev slides05.md             # any other lecture
```

Switch language while presenting with the **EN/ES** button in the navigation
bar, the **`L`** key, or a deep link such as `http://localhost:3030/3?lang=es`.
The choice is remembered by the browser and kept in the URL.

## Generating the PDFs

```bash
npm run export                 # all lectures, both languages
npm run export -- 01 03        # only lectures 01 and 03
npm run export:es -- 01        # only the Spanish PDF of lecture 01
```

Output (same naming as the old PowerPoint files):

```
pdf/EN/EN.ASW.TE01_Presentation.pdf
pdf/ES/ES.ASW.TE01_Presentacion.pdf
```

The export needs Chromium (`npx playwright install chromium`). To use a Chromium
you already have, set `CHROMIUM_PATH=/path/to/chrome`.
PDF names come from `lectures.json`. Edit it when you give a lecture its real title.

`npm run build` builds the web version of every lecture into `dist/` (set
`BASE=/repo-name/` for GitHub Pages). The GitHub Actions workflow in
`.github/workflows/slides.yml` exports all PDFs on every push to `main`.

## Writing bilingual slides

| Need | Syntax |
|---|---|
| Short text (titles, labels, table cells) | `# <T en="Lecturers" es="Profesores" />` |
| Blocks of markdown (lists, paragraphs, tables) | `<En>` … `</En>` and `<Es>` … `</Es>` |
| Shared content (code, diagrams, images, math, layout) | write it once, outside `<En>`/`<Es>` |
| Strings inside Vue components | `t('Lecture', 'Tema')` from `composables/useLang.ts` |

Leave **blank lines** inside `<En>`/`<Es>` so Slidev parses the markdown:

````md
---
layout: two-cols
---

# <T en="Layered architecture" es="Arquitectura en capas" />

<En>

- Each layer only depends on the layer below

</En>
<Es>

- Cada capa solo depende de la capa inferior

</Es>

::right::

```mermaid
flowchart TB
  UI --> Logic --> Data
```
````

Speaker notes (HTML comments at the end of a slide) are plain text. Write both
languages in them if you need notes.

## Project structure

```
slides01.md … slides13.md   one bilingual deck per lecture
lectures.json               lecture ids + EN/ES names used for the PDF filenames
composables/useLang.ts      shared reactive `lang` ref, toggleLang(), t(), ?lang= sync
components/En.vue, Es.vue   show their content only in that language
components/T.vue            inline translation <T en="…" es="…" />
components/LangToggle.vue   EN/ES button (custom-nav-controls.vue puts it in the nav bar)
layouts/lecture-cover.vue   common cover (logos, lecture number, authors, year)
global-top.vue / global-bottom.vue  running header and slide number
setup/shortcuts.ts          `L` key toggles the language
setup/main.ts               keeps ?lang= in the URL in sync with the router
style.css                   shared styling
public/images/              images used by the slides
scripts/export.mjs          PDF export (EN + ES) for all/selected lectures
scripts/build.mjs           static web build for all lectures
ppts/                       original PowerPoint slides
pdf/EN, pdf/ES              generated PDFs
```

Lecture 01 has been ported from the original PowerPoint. Lectures 02–13 are
stubs that show the patterns (shared diagram, shared code block). Replace their
content and update `lectures.json` with the real titles.
