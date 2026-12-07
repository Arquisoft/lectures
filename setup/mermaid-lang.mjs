/**
 * Bilingual Mermaid diagrams.
 *
 * Mermaid code is plain text, so the <T> component cannot run inside it.
 * Write each label once with <T> in the diagram:
 *
 *   ```mermaid
 *   flowchart LR
 *     A[<T en="Question" es="Pregunta" />] --> B[<T en="Answer" es="Respuesta" />]
 *   ```
 *
 * Before Slidev parses a slide, `splitMermaid` replaces such a block with two
 * blocks: an English one inside <En> and a Spanish one inside <Es>. Blocks
 * without <T> do not change. Used by setup/preparser.ts and by the tests.
 */

const FENCE = /^```mermaid[^\n]*\n[\s\S]*?^```[ \t]*$/gm
const LABEL = /<T\s+en="([^"]*)"\s+es="([^"]*)"\s*\/>/g

/** Text of one language: replace each <T en="…" es="…" /> with its text. */
export function mermaidFor(block, lang) {
  return block.replace(LABEL, (_, en, es) => (lang === 'es' ? es : en))
}

/** Replace each bilingual Mermaid block with an <En> block and an <Es> block. */
export function splitMermaid(content) {
  return content.replace(FENCE, (block) => {
    if (!/<T\s/.test(block))
      return block
    return [
      '<En>', '', mermaidFor(block, 'en'), '', '</En>',
      '<Es>', '', mermaidFor(block, 'es'), '', '</Es>',
    ].join('\n')
  })
}
