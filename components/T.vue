<script setup lang="ts">
// Inline translation for short strings (titles, labels, table cells…):
//
//   # <T en="Lecturers" es="Profesores" />
//
import { lang } from '../composables/useLang'

defineProps<{ en: string, es: string }>()
</script>

<template>
  <span>{{ lang === 'es' ? es : en }}</span>
</template>
