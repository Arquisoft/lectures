import type { NavOperations, ShortcutOptions } from '@slidev/types'
import { defineShortcutsSetup } from '@slidev/types'
import { toggleLang } from '../composables/useLang'

// Press `L` to switch between English and Spanish while presenting.
export default defineShortcutsSetup((_nav: NavOperations, base: ShortcutOptions[]) => {
  return [
    ...base,
    {
      key: 'l',
      fn: () => toggleLang(),
      autoRepeat: false,
    },
  ]
})
