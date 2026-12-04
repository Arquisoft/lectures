<script setup lang="ts">
import { lang, toggleLang } from '../composables/useLang'
</script>

<template>
  <button
    class="slidev-icon-btn lang-toggle"
    :title="lang === 'en' ? 'Cambiar a español (L)' : 'Switch to English (L)'"
    @click="toggleLang"
  >
    <span :class="{ active: lang === 'en' }">EN</span>
    <span class="sep">/</span>
    <span :class="{ active: lang === 'es' }">ES</span>
  </button>
</template>

<style scoped>
.lang-toggle {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  width: auto;
  padding: 0 0.4rem;
}
.lang-toggle span {
  opacity: 0.45;
}
.lang-toggle span.active {
  opacity: 1;
}
.lang-toggle .sep {
  margin: 0 0.15rem;
}
</style>
