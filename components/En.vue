<script setup lang="ts">
// Renders its content only when the current language is English.
// Usage in markdown (keep the blank lines so the inner markdown is parsed):
//
//   <En>
//
//   - A bullet in English
//
//   </En>
import { lang } from '../composables/useLang'
</script>

<template>
  <slot v-if="lang === 'en'" />
</template>
