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

- One markdown file per lecture: `TE01_Presentation.md` … `TE13_Business.md`.
  The list, with the PDF names, is in `lectures.json`.
- Every lecture file contains both languages.
  - Short text uses `<T en="…" es="…" />`.
  - Blocks of markdown go inside `<En>` … `</En>` and `<Es>` … `</Es>`, with
    blank lines inside the tags.
  - Shared content (layout, diagrams, code, images) is written once.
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

After changing a lecture, re-export its PDFs. Check both languages before
committing.
