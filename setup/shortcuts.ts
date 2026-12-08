import type { NavOperations, ShortcutOptions } from '@slidev/types'
import { defineShortcutsSetup } from '@slidev/types'
import { toggleLang } from '../composables/useLang'
import { toggleToc } from '../composables/useToc'

// Press `L` to switch between English and Spanish while presenting.
// Press `C` to open the table of contents (components/TocPanel.vue).
export default defineShortcutsSetup((_nav: NavOperations, base: ShortcutOptions[]) => {
  return [
    ...base,
    {
      key: 'l',
      fn: () => toggleLang(),
      autoRepeat: false,
    },
    {
      key: 'c',
      fn: () => toggleToc(),
      autoRepeat: false,
    },
  ]
})
