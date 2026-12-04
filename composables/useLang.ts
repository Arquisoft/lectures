import { computed, ref, watch } from 'vue'

/**
 * Bilingual (English / Spanish) support for the Slidev decks.
 *
 * There is a single, module-level `lang` ref, so every component that imports
 * this file shares the same state: toggling the language anywhere re-renders
 * every <En>, <Es> and <T> on every slide.
 *
 * The initial language is resolved in this order:
 *   1. `?lang=es` / `?lang=en` query parameter (deep links)
 *   2. `VITE_SLIDES_LANG` environment variable (used by the PDF export script)
 *   3. the last language chosen in this browser (localStorage)
 *   4. 'en'
 */

export type Lang = 'en' | 'es'

export const LANGS: readonly Lang[] = ['en', 'es'] as const

const STORAGE_KEY = 'slides-lang'

function normalize(value: unknown): Lang | undefined {
  if (typeof value !== 'string')
    return undefined
  const v = value.trim().toLowerCase()
  return (LANGS as readonly string[]).includes(v) ? (v as Lang) : undefined
}

function fromQuery(): Lang | undefined {
  if (typeof window === 'undefined')
    return undefined
  // Works both for history mode (`/3?lang=es`) and hash mode (`/#/3?lang=es`).
  const search = new URLSearchParams(window.location.search)
  const hashQuery = window.location.hash.split('?')[1] ?? ''
  return normalize(search.get('lang')) ?? normalize(new URLSearchParams(hashQuery).get('lang'))
}

function fromEnv(): Lang | undefined {
  return normalize(import.meta.env.VITE_SLIDES_LANG)
}

function fromStorage(): Lang | undefined {
  try {
    return normalize(window.localStorage.getItem(STORAGE_KEY))
  }
  catch {
    return undefined
  }
}

function initialLang(): Lang {
  return fromQuery() ?? fromEnv() ?? fromStorage() ?? 'en'
}

export const lang = ref<Lang>(initialLang())

export const isEn = computed(() => lang.value === 'en')
export const isEs = computed(() => lang.value === 'es')

export function setLang(value: Lang) {
  lang.value = value
}

export function toggleLang() {
  lang.value = lang.value === 'en' ? 'es' : 'en'
}

/** Pick the string for the current language: `t('Lecturers', 'Profesores')`. */
export function t(en: string, es: string): string {
  return lang.value === 'es' ? es : en
}

type MinimalRouter = {
  currentRoute: { value: { query: Record<string, unknown> } }
  replace: (to: { query: Record<string, unknown> }) => unknown
}
let router: MinimalRouter | undefined

/**
 * Called from setup/main.ts. Slidev keeps the query string in vue-router's
 * state when changing slides, so the URL has to be updated through the router
 * (otherwise the old `?lang=` comes back on the next slide).
 */
export function attachRouter(r: MinimalRouter) {
  router = r
  syncUrl(lang.value)
}

/** Keep `?lang=` in the address bar so the current URL can be shared/bookmarked. */
function syncUrl(value: Lang) {
  if (typeof window === 'undefined')
    return
  if (router) {
    const query = router.currentRoute.value.query
    if (query.lang !== value)
      router.replace({ query: { ...query, lang: value } })
    return
  }
  try {
    const url = new URL(window.location.href)
    if (url.searchParams.get('lang') === value)
      return
    url.searchParams.set('lang', value)
    // Keep vue-router's history state so navigation keeps working.
    window.history.replaceState(window.history.state, '', url)
  }
  catch {}
}

function syncDocument(value: Lang) {
  if (typeof document !== 'undefined')
    document.documentElement.lang = value
}

if (typeof window !== 'undefined') {
  watch(lang, (value) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    }
    catch {}
    syncUrl(value)
    syncDocument(value)
  }, { immediate: true })
}

export function useLang() {
  return { lang, isEn, isEs, setLang, toggleLang, t, LANGS }
}
