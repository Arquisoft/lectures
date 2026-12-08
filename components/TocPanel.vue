<!--
Table of contents of the deck. Press `C` (or the list button in the
navigation bar) to open it. Click an entry, or use ↑ ↓ and Enter, to go to
that section. `C` or Esc closes it. See composables/useToc.ts for the
frontmatter that makes the entries.
-->
<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { lang, t, toggleLang } from '../composables/useLang'
import { deckTitle as titleOf, tocEntries, tocOpen } from '../composables/useToc'

const { slides, currentSlideNo, go, isPrintMode } = useNav()

const entries = computed(() => tocEntries(slides.value as any))
const deckTitle = computed(() => titleOf((slides.value[0] as any)?.meta?.slide?.title ?? ''))

// The entry that contains the current slide.
const currentIndex = computed(() => {
  let idx = -1
  entries.value.forEach((e, i) => {
    if (e.no <= currentSlideNo.value)
      idx = i
  })
  return idx
})
// Its section (level 1 entry), highlighted too.
const currentSection = computed(() => {
  for (let i = currentIndex.value; i >= 0; i--) {
    if (entries.value[i].level === 1)
      return i
  }
  return -1
})

const selected = ref(0)
const list = ref<HTMLElement>()

function scrollToSelected() {
  nextTick(() => list.value?.querySelector('.toc-selected')?.scrollIntoView({ block: 'nearest' }))
}

watch(tocOpen, (open) => {
  if (open) {
    selected.value = Math.max(0, currentIndex.value)
    scrollToSelected()
  }
})

function open(no: number) {
  tocOpen.value = false
  go(no)
}

// While the table is open, it takes the keyboard: the slides do not move.
function onKey(e: KeyboardEvent) {
  if (!tocOpen.value || e.ctrlKey || e.metaKey || e.altKey)
    return
  const n = entries.value.length
  let handled = true
  switch (e.key) {
    case 'Escape':
    case 'c':
    case 'C':
      tocOpen.value = false
      break
    case 'ArrowDown':
    case 'ArrowRight':
      selected.value = Math.min(n - 1, selected.value + 1)
      scrollToSelected()
      break
    case 'ArrowUp':
    case 'ArrowLeft':
      selected.value = Math.max(0, selected.value - 1)
      scrollToSelected()
      break
    case 'Home':
      selected.value = 0
      scrollToSelected()
      break
    case 'End':
      selected.value = n - 1
      scrollToSelected()
      break
    case 'Enter':
    case ' ':
      if (entries.value[selected.value])
        open(entries.value[selected.value].no)
      break
    case 'l':
    case 'L':
      toggleLang()
      break
    default:
      handled = false
  }
  // Stop every key, so that Slidev's shortcuts do not run under the table.
  e.stopPropagation()
  if (handled)
    e.preventDefault()
}

if (typeof window !== 'undefined')
  window.addEventListener('keydown', onKey, true)
onBeforeUnmount(() => window.removeEventListener('keydown', onKey, true))

const label = (e: { en: string, es: string }) => (lang.value === 'es' ? e.es || e.en : e.en || e.es)
</script>

<template>
  <div v-if="tocOpen && !isPrintMode" class="toc-backdrop" data-toc @click.self="tocOpen = false">
    <div class="toc-panel" role="dialog" :aria-label="t('Table of contents', 'Índice')">
      <div class="toc-head">
        <button class="toc-deck" @click="open(1)">
          {{ label(deckTitle) }}
        </button>
        <span class="toc-help">{{ t('C or Esc: close · ↑ ↓ Enter: go', 'C o Esc: cerrar · ↑ ↓ Intro: ir') }}</span>
      </div>
      <p v-if="!entries.length" class="toc-empty">
        {{ t('This lecture has no sections.', 'Esta lección no tiene secciones.') }}
      </p>
      <ol ref="list" class="toc-list" :class="{ 'toc-two-cols': entries.length > 16 }">
        <li
          v-for="(e, i) in entries" :key="e.no"
          :class="[`toc-level-${Math.min(e.level, 3)}`, {
            'toc-current': i === currentIndex,
            'toc-current-section': i === currentSection,
            'toc-selected': i === selected,
          }]"
          :data-toc-entry="e.no"
          @click="open(e.no)"
          @mouseenter="selected = i"
        >
          <span class="toc-title">{{ label(e) }}</span>
          <span class="toc-no">{{ e.no }}</span>
        </li>
      </ol>
    </div>
  </div>
</template>

<style>
.toc-backdrop {
  position: fixed; inset: 0; z-index: 100;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0, 0, 0, 0.35);
}
.toc-panel {
  width: min(56rem, 92vw); max-height: 86vh;
  display: flex; flex-direction: column;
  background: #fff; color: #222; border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  padding: 1rem 1.25rem; font-size: 15px; line-height: 1.35;
}
.toc-head { display: flex; align-items: baseline; gap: 1rem; border-bottom: 2px solid #31849b; padding-bottom: 0.4rem; margin-bottom: 0.5rem; }
.toc-deck { font-size: 1.2rem; font-weight: 600; color: #31849b; text-align: left; }
.toc-help { margin-left: auto; font-size: 0.75rem; opacity: 0.6; white-space: nowrap; }
.toc-empty { opacity: 0.7; }
.toc-list { list-style: none; margin: 0; padding: 0; overflow-y: auto; }
.toc-list.toc-two-cols { columns: 2; column-gap: 2rem; }
.toc-list li {
  display: flex; gap: 0.5rem; align-items: baseline; break-inside: avoid;
  padding: 0.15rem 0.5rem; border-radius: 5px; cursor: pointer;
}
.toc-list li .toc-title { flex: 1; }
.toc-list li .toc-no { font-size: 0.75em; opacity: 0.5; font-variant-numeric: tabular-nums; }
.toc-list .toc-level-1 { font-weight: 600; margin-top: 0.35rem; }
.toc-list .toc-level-1:first-child { margin-top: 0; }
.toc-list .toc-level-2 { padding-left: 1.5rem; font-size: 0.9em; color: #444; }
.toc-list .toc-level-3 { padding-left: 2.75rem; font-size: 0.85em; color: #555; }
.toc-list li.toc-current-section { color: #31849b; }
.toc-list li.toc-current { background: rgba(49, 132, 155, 0.15); }
.toc-list li.toc-selected { outline: 2px solid #d97706; outline-offset: -2px; }
</style>
