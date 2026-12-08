<!-- Button in the navigation bar that opens the table of contents (key `C`). -->
<script setup lang="ts">
import { t } from '../composables/useLang'
import { toggleToc } from '../composables/useToc'
</script>

<template>
  <button class="slidev-icon-btn" data-toc-button :title="t('Table of contents (C)', 'Índice (C)')" @click="toggleToc">
    <svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <path d="M4 6h1M9 6h11M4 12h1M9 12h11M4 18h1M9 18h11" />
    </svg>
  </button>
</template>
