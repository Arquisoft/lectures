<!--
  Read-only handle on the deck for automated tests (tests/e2e). Slidev exposes
  `window.__slidev__` only in dev mode, while the tests run against the
  production build. Renders nothing.
-->
<script setup lang="ts">
import { useNav } from '@slidev/client'
import { onMounted } from 'vue'
import { lang, setLang } from '../composables/useLang'

const nav = useNav()

onMounted(() => {
  if (nav.isPrintMode.value)
    return
  ;(window as any).__aswDeck = {
    total: () => nav.total.value,
    current: () => nav.currentPage.value,
    go: (no: number) => nav.go(no),
    lang: () => lang.value,
    setLang,
  }
})
</script>

<template>
  <span v-if="false" />
</template>
