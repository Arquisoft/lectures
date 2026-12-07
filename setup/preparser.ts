import { definePreparserSetup } from '@slidev/types'
import { splitMermaid } from './mermaid-lang.mjs'

// Make Mermaid diagrams bilingual: see setup/mermaid-lang.mjs.
export default definePreparserSetup(() => [
  {
    name: 'bilingual-mermaid',
    async transformSlide(content) {
      return splitMermaid(content)
    },
  },
])
