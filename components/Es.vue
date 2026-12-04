<script setup lang="ts">
// Renders its content only when the current language is Spanish.
// Usage in markdown (keep the blank lines so the inner markdown is parsed):
//
//   <Es>
//
//   - Una viñeta en español
//
//   </Es>
import { lang } from '../composables/useLang'
</script>

<template>
  <slot v-if="lang === 'es'" />
</template>
