<!-- Small running header shown on every slide except the cover (also in PDFs). -->
<script setup lang="ts">
import { t } from './composables/useLang'
</script>

<template>
  <div
    v-if="$nav.currentLayout !== 'lecture-cover'"
    class="asw-running-header"
  >
    {{ t('Software architecture', 'Arquitectura del software') }}
  </div>
  <SlideZoom />
  <TocPanel />
</template>

<style>
.asw-running-header {
  position: absolute;
  top: 0.4rem;
  left: 0.9rem;
  font-size: 0.55rem;
  font-weight: 700;
  opacity: 0.75;
}
</style>
