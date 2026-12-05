<script setup lang="ts">
/**
 * Shared cover for every lecture. All decks use it, so the cover design lives
 * here once instead of being copied into 13 markdown files.
 *
 * Frontmatter (headmatter of the deck):
 *   layout: lecture-cover
 *   lecture: 1
 *   authors: [Jose E. Labra, ...]
 *   year: 2025-26
 *
 * The slot is the lecture title, e.g. `# <T en="Presentation" es="Presentación" />`
 */
import { computed } from 'vue'
import { lang, t } from '../composables/useLang'

// Paths built at runtime are not rewritten by Vite, so add the deploy base here.
const schoolLogo = computed(() => `${import.meta.env.BASE_URL}images/school-logo-${lang.value}.png`)

// Slidev passes the slide's frontmatter fields to the layout as props.
const props = defineProps<{
  lecture?: number | string
  year?: string
  authors?: string[] | string
}>()

const authors = computed<string[]>(() => {
  const a = props.authors
  return Array.isArray(a) ? a : a ? [String(a)] : []
})
</script>

<template>
  <div class="slidev-layout lecture-cover">
    <div class="logos">
      <img src="/images/uniovi-logo.png" alt="Universidad de Oviedo" class="uniovi">
      <img :src="schoolLogo" :alt="t('School of Computer Science', 'Escuela de Ingeniería Informática')" class="school">
    </div>

    <div class="center">
      <div class="course">
        {{ t('Software Architecture', 'Arquitectura del Software') }}
      </div>
      <div v-if="lecture" class="lecture-number">
        {{ t('Lecture', 'Tema') }} {{ String(lecture).padStart(2, '0') }}
      </div>
      <div class="title">
        <slot />
      </div>
      <img src="/images/asw-logo.png" alt="Software Architecture" class="asw">
    </div>

    <div class="bottom">
      <div class="year">
        {{ year }}
      </div>
      <div class="authors">
        <div v-for="a in authors" :key="a">
          {{ a }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lecture-cover {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 1.5rem 2.5rem;
}
.logos {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.logos .uniovi {
  height: 5rem;
}
.logos .school {
  height: 2.6rem;
}
.center {
  text-align: center;
}
.course {
  font-size: 1.1rem;
  color: var(--asw-accent);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.lecture-number {
  font-size: 0.9rem;
  opacity: 0.7;
  margin-top: 0.2rem;
}
.title :deep(h1) {
  font-size: 2.8rem;
  line-height: 1.2;
  margin: 0.4rem 0 0.6rem;
  color: var(--asw-title);
}
.asw {
  height: 8rem;
  margin: 0 auto;
}
.bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}
.year {
  font-size: 1.3rem;
  color: var(--asw-accent);
}
.authors {
  text-align: right;
  font-family: Georgia, serif;
  font-size: 0.8rem;
  line-height: 1.3;
}
</style>
