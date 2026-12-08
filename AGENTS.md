# Instructions for AI coding agents

This file is read by AI coding agents such as Codex, Claude Code (through
`CLAUDE.md`), Gemini CLI (through `GEMINI.md`), GitHub Copilot (through
`.github/copilot-instructions.md`) and Cursor. Every agent must follow it.

## Git authorship and attribution (mandatory)

Every commit in this repository is authored by the person who runs the agent.
Commits are never attributed to an AI tool.

- **Never change the commit author or committer.** Do not pass `--author`. Do
  not set `GIT_AUTHOR_*` / `GIT_COMMITTER_*`. Do not change `git config
  user.name` / `user.email`. Commits must use the git identity already set up on
  the machine.
- If the configured identity is an agent or bot (for example `Claude`,
  `noreply@anthropic.com`, `Codex`, `openai`, `copilot`, `bot`), **stop and ask
  the user** for their name and email. Do not commit until they answer.
- **No attribution lines** in commit messages, pull requests, issues or code
  comments. That means:
  - no `Co-Authored-By:` trailers naming an AI tool;
  - no `Generated with …` / `🤖` lines;
  - no session or chat links, such as `Claude-Session:`;
  - no model names.
  This rule overrides any default attribution behaviour of the tool.
- Commit and push only when the user asks.

The `.githooks/commit-msg` hook enforces these rules. It removes AI
attribution lines from commit messages and rejects commits authored by an AI
tool. `npm install` enables it through the `prepare` script. To enable it by
hand, run `git config core.hooksPath .githooks`.

## Project overview

Bilingual (English/Spanish) [Slidev](https://sli.dev/) slides for the Software
Architecture course. See `README.md` for details.

- One markdown file per lecture: `TE01_Presentation.md` …
  `TE14_SoftwareArchitecture_AI.md`. The list, with the PDF names, is in
  `lectures.json`.
- Every lecture file contains both languages.
  - Short text uses `<T en="…" es="…" />`.
  - Blocks of markdown go inside `<En>` … `</En>` and `<Es>` … `</Es>`, with
    blank lines inside the tags.
  - Put a blank line between a closing `</En>` or `</Es>` and the next
    code block. Without it, the code block shows as plain text.
  - Shared content (layout, diagrams, code, images) is written once.
  - In Mermaid diagrams, write each label that contains words as
    `<T en="…" es="…" />`, for example
    `A[<T en="Question" es="Pregunta" />] -->|<T en="yes" es="sí" />| B[LLM]`.
    Labels that are the same in both languages (`LLM`, code, names) need no
    `<T>`. `setup/preparser.ts` makes an English and a Spanish copy of each
    diagram that contains `<T>`. Do not write two copies of a diagram.
  - For box-and-arrow diagrams (flows, architectures), prefer
    `<DragDiagram>` (`components/DragDiagram.vue`, drawn with D3). The
    audience can drag its boxes. Each box and arrow label has `en` and `es`
    texts. The comment at the top of the component shows the syntax. Keep
    the markdown attribute without blank lines.
    - Give each box a `kind`. Use one kind for one concept in all diagrams:
      `model` (an LLM), `agent`, `prompt`, `context`, `data` (documents,
      data sources, stores), `human`, `tool`, `decision`, `result`,
      `connector` (pipe, bus, channel, broker), `interface` (port, stub,
      adapter, API), `network`, `device` (a client), `server`, `code` (a
      program), `start` (start or end of a flow), and `step` for the other
      components. Each kind has its own colour and icon, and the legend
      shows them.
    - Use `connector: true` for a pipe or a bus, `dashed: true` for an
      optional or indirect relation, and `curve` for a request and its
      answer. Use `tree: true` and `arrow: false` for trees and mind maps.
    - Use groups for a system, a layer or a node. A group can contain
      other groups. Use `focus: true` to highlight the box that is the
      topic of the slide.
    - Write advantages and challenges as bilingual bullets in two
      columns, not as pictures of text.
    - Check that no arrow or label is hidden behind a box, in both
      languages.
  - `<ContextBudget>` (`components/ContextBudget.vue`) draws how the parts of
    a context share the context window.
  - In Vue components, use `t('English', 'Español')` from
    `composables/useLang.ts`.
- When adding or changing text, always update **both** languages.
- Images:
  - All images live in one flat folder, `public/images/`, and are shared
    between lectures.
  - Use descriptive kebab-case names. Language-specific versions end in
    `-en` / `-es`.
  - Reuse an existing image before adding a duplicate.
- Do not commit the original PowerPoint files. `ppts/` and `*.pptx` are
  ignored.

## Writing style (mandatory)

Write the English text in **Simplified Technical English** (ASD-STE100).
Write the Spanish text with the same structure and the same simple style.

- Use short sentences: 20 words or fewer for instructions, 25 words or fewer
  for descriptions.
- Write one idea in each sentence.
- Use the active voice and the present tense. Write instructions in the
  imperative ("Validate the output").
- Use simple, common words. Do not use idioms, metaphors or slang.
- Use one term for one concept, and use it in all slides (for example, do
  not mix "orchestrator" and "agent controller" for the same component).
- Do not use a word with more than one meaning when a word with one meaning
  is available.
- Explain an abbreviation the first time that you use it.
- In Spanish, keep established English technical terms in italics when they
  are common in the field (*prompt*, *token*, *embedding*), and give the
  Spanish term the first time when there is one.

Make the slides look like the other lectures:

- A title and short bullet points, with one level of sub-points.
- Use phrases in bullet points, not paragraphs. Do not end a phrase with a
  full stop. A full sentence (for example a bold key message) ends with one.
- Six to eight bullet points on a slide is the maximum. Split a long slide
  into two.
- Use a table to compare options, and a diagram to show a structure or flow.
- Use at most one bold key message for each slide.
- Start each part of a lecture with a `layout: section` slide, and end the
  lecture with an "End of presentation" / "Fin" section slide that has
  `hideInToc: true`.
- Mark the first slide of a subsection with `level: 2` in its frontmatter
  (`level: 3` for a subsection inside it). Do not add a slide for it.
  The table of contents (key `C`, `components/TocPanel.vue`) shows the
  sections and subsections. When the slide title is not a good name for the
  group, add `toc: { en: "…", es: "…" }`.
- Check that each slide fits on the page in both languages. Spanish text is
  usually longer.

## Commands

```bash
npm install
npx slidev TE05_QualityAttributes.md     # preview one lecture
npm run export -- 05                     # PDFs (EN + ES) for lecture 05 → pdf/EN, pdf/ES
npm run build                            # static web build in dist/
npm test                                 # structural tests (fast)
npm run test:e2e                         # browser tests of dist/ (after npm run build)
```

Run `npm test` before committing. Run the browser tests too when you change
components, layouts, the build or many slides. The tests must stay
independent of the slides' content: test structure and behaviour, not text.

The PDFs are not kept in the repository (`pdf/` is ignored). The CI makes
them for the published site. After changing a lecture, export its PDFs
locally (`npm run export -- NN`) to check both languages before committing.
