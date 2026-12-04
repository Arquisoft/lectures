import { defineAppSetup } from '@slidev/types'
import { attachRouter } from '../composables/useLang'

export default defineAppSetup(({ router }) => {
  // Let the language composable keep `?lang=` in sync through vue-router.
  router.isReady().then(() => attachRouter(router))
})
