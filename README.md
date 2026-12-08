# lectures

Lecture notes of the Software Architecture course, written with [Slidev](https://sli.dev/).

Every lecture is **one markdown file containing both English and Spanish**
(`TE01_Presentation.md` … `TE14_SoftwareArchitecture_AI.md`, named after the original PowerPoint decks). Layouts, diagrams, images and code blocks are
written once; only the text is translated. PDFs are generated for each language.

## Quick start

```bash
npm install
npm run dev                        # lecture 01 at http://localhost:3030
npx slidev TE05_QualityAttributes.md   # any other lecture
```

Switch language while presenting with the **EN/ES** button in the navigation
bar, the **`L`** key, or a deep link such as `http://localhost:3030/3?lang=es`.
The choice is remembered by the browser and kept in the URL.

### Table of contents

Press **`C`** (or the list button in the navigation bar) to see the sections
and subsections of the lecture. Click an entry, or use ↑ ↓ and Enter, to go
to it. `C` or Esc closes the table. A `layout: section` slide starts a
section, and `level: 2` in the frontmatter of a slide starts a subsection
(see `composables/useToc.ts`).

### Zooming while presenting

| Action | Effect |
|---|---|
| Click an image | show it full-screen; click again or press Esc to close |
| Alt + click | zoom in ×2 around that point (up to ×6) |
| Alt + Shift + click | zoom out |
| Alt + mouse wheel | zoom in/out around the pointer |
| `Z`, then click | same as Alt + click (handy with a trackpad or remote) |
| Drag | pan while zoomed |
| Esc or `0` | back to normal size (also resets when changing slide) |

Zoom is only available while presenting; PDF exports are not affected.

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

The PDFs are not kept in the repository (`pdf/` is ignored). The CI makes them
for the published site.

## Web version and GitHub Pages

`npm run build` builds every lecture into `dist/` (one site per lecture, plus an
index page with links to both languages and to the PDFs in `pdf/`). Set
`BASE=/repo-name/` to build for a GitHub Pages project site. Decks use hash
URLs (`…/05/#/12?lang=es`), so links to a slide work on any static host.

`.github/workflows/pages.yml` runs the tests on every push and pull request. On
`main` it also makes the PDFs (one job for each lecture, in parallel) and
publishes the site with the PDFs only if every test passes. One-time setup: Settings
→ Pages → Source: **GitHub Actions**. The **Export PDFs** workflow (Actions tab →
Run workflow) regenerates PDFs as a downloadable artifact.

## Tests

```bash
npm test                 # structural checks (seconds, no browser)
npm run build            # build the site...
npm run test:e2e         # ...then test it in Chromium (about 1–2 minutes)
npm run test:all         # all of the above
DECKS=03,05 npm run test:e2e   # only some decks (after building them)
```

The tests check structure, never what the slides say, so adding or editing
slides doesn't require changing them. New decks are picked up from
`lectures.json`.

- **Structural** (`tests/structure.test.mjs`):
  - `lectures.json` ids, file names and decks match.
  - Each deck has the lecture-cover headmatter.
  - Layouts and components exist.
  - `<En>`/`<Es>` blocks are balanced, not nested, come in pairs, and have the
    blank lines Markdown needs.
  - Every `<T>` has both texts.
  - Table of contents entries have valid levels and both texts, and each deck
    has sections and a hidden end slide.
  - Every referenced image exists. Images are in one flat folder, kebab-case,
    used, and not duplicated.
  - Every `<DragDiagram>` box has both texts and a known kind, and its links
    and groups refer to existing boxes.
  - No `.pptx` is tracked.
- **Browser** (`tests/e2e/decks.test.mjs`), run against the built `dist/`:
  - Every slide of every deck renders in EN and ES with no console errors or
    failed requests, all its images load, and it isn't empty.
  - The cover, running header and page number are in place.
  - Deep links and the `L` key keep or switch the language.
  - The `C` key opens the table of contents, and an entry goes to its slide.
  - The zoom controls respond.
  - The boxes of draggable diagrams (`<DragDiagram>`) move with the mouse, also
    when the slide is zoomed. They fit in the diagram and do not overlap, in
    both languages.

The browser tests wait for conditions, never for fixed times, and stub every
external request, so they don't depend on the network or on machine speed.

## Writing bilingual slides

| Need | Syntax |
|---|---|
| Short text (titles, labels, table cells) | `# <T en="Lecturers" es="Profesores" />` |
| Blocks of markdown (lists, paragraphs, tables) | `<En>` … `</En>` and `<Es>` … `</Es>` |
| Shared content (code, diagrams, images, math, layout) | write it once, outside `<En>`/`<Es>` |
| Text in Mermaid diagrams | `A[<T en="Question" es="Pregunta" />]`, see below |
| Diagram with boxes that the audience can drag | `<DragDiagram :nodes="[…]" :links="[…]" />`, see `components/DragDiagram.vue` |
| Context window as a stacked bar | `<ContextBudget :segments="[…]" />`, see `components/ContextBudget.vue` |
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

In a Mermaid diagram, write each label with words as `<T en="…" es="…" />`.
`setup/preparser.ts` turns the diagram into an English copy inside `<En>` and
a Spanish copy inside `<Es>`, so the diagram is written only once:

````md
```mermaid
flowchart LR
  Q[<T en="Question" es="Pregunta" />] -->|<T en="sends" es="envía" />| M[LLM]
```
````

Leave a blank line between `</Es>` and a following code block, or the code
block shows as plain text.

Write the text in Simplified Technical English and plain Spanish, and keep
the slide style of the other lectures. AGENTS.md gives the rules.

Speaker notes (HTML comments at the end of a slide) are plain text. Write both
languages in them if you need notes.

## Project structure

```
TE01_Presentation.md … TE14_…_AI.md      one bilingual deck per lecture
lectures.json               lecture ids + EN/ES names used for the PDF filenames
composables/useLang.ts      shared reactive `lang` ref, toggleLang(), t(), ?lang= sync
components/En.vue, Es.vue   show their content only in that language
components/T.vue            inline translation <T en="…" es="…" />
components/LangToggle.vue   EN/ES button (custom-nav-controls.vue puts it in the nav bar)
layouts/lecture-cover.vue   common cover (logos, lecture number, authors, year)
global-top.vue / global-bottom.vue  running header and slide number
components/SlideZoom.vue    image lightbox and zoom while presenting
components/DragDiagram.vue  bilingual box-and-arrow diagram drawn with D3; boxes can be dragged;
                            one colour and icon for each kind of box, with a legend
components/ContextBudget.vue  bilingual stacked bar of a context window, drawn with D3
setup/shortcuts.ts          `L` key toggles the language, `C` opens the table of contents
setup/main.ts               keeps ?lang= in the URL in sync with the router
setup/preparser.ts          bilingual Mermaid diagrams (logic in setup/mermaid-lang.mjs)
style.css                   shared styling
public/images/              all images (one flat folder, shared between lectures;
                            -en/-es suffix for language-specific versions)
scripts/export.mjs          PDF export (EN + ES) for all/selected lectures
scripts/build.mjs           static web build for all lectures (dist/)
tests/                      structural tests and browser tests (see "Tests")
components/AutomationHooks.vue  read-only deck handle used by the browser tests
pdf/EN, pdf/ES              generated PDFs (not in the repository)
```

Lectures 1–13 have been ported from the original PowerPoint decks. The
original `.pptx` files are not kept in the repository (`ppts/` is ignored).
