# lectures

Lecture notes of the Software Architecture course, written with [Slidev](https://sli.dev/).

Every lecture is **one markdown file containing both English and Spanish**
(`TE01_Presentation.md` … `TE13_Business.md`, named after the original PowerPoint decks). Layouts, diagrams, images and code blocks are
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
TE01_Presentation.md … TE13_Business.md   one bilingual deck per lecture
lectures.json               lecture ids + EN/ES names used for the PDF filenames
composables/useLang.ts      shared reactive `lang` ref, toggleLang(), t(), ?lang= sync
components/En.vue, Es.vue   show their content only in that language
components/T.vue            inline translation <T en="…" es="…" />
components/LangToggle.vue   EN/ES button (custom-nav-controls.vue puts it in the nav bar)
layouts/lecture-cover.vue   common cover (logos, lecture number, authors, year)
global-top.vue / global-bottom.vue  running header and slide number
components/SlideZoom.vue    image lightbox and zoom while presenting
setup/shortcuts.ts          `L` key toggles the language
setup/main.ts               keeps ?lang= in the URL in sync with the router
style.css                   shared styling
public/images/              all images (one flat folder, shared between lectures;
                            -en/-es suffix for language-specific versions)
scripts/export.mjs          PDF export (EN + ES) for all/selected lectures
scripts/build.mjs           static web build for all lectures
pdf/EN, pdf/ES              generated PDFs
```

All 13 lectures have been ported from the original PowerPoint decks. The
original `.pptx` files are not kept in the repository (`ppts/` is ignored).
