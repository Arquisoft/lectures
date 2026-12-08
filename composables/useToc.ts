import { ref } from 'vue'

/**
 * Table of contents of a deck (press `C`, or use the button in the
 * navigation bar).
 *
 * The entries come from the slides' frontmatter:
 *   - a `layout: section` slide starts a section (level 1);
 *   - `level: 2` on any slide starts a subsection (no extra slide is needed);
 *   - `level` on a section slide changes its level;
 *   - `hideInToc: true` keeps a slide out of the table (for example the
 *     "End of presentation" slide);
 *   - `toc: { en: '…', es: '…' }` gives a shorter title for the table.
 * The title is the slide's first heading. `<T en="…" es="…" />` is read in
 * the current language.
 */

export const tocOpen = ref(false)

export function toggleToc() {
  tocOpen.value = !tocOpen.value
}

export interface TocEntry {
  no: number
  level: number
  en: string
  es: string
}

interface SlideLike {
  no: number
  meta?: { slide?: { title?: string, frontmatter?: Record<string, any> } }
}

function attr(src: string, name: string): string | undefined {
  const m = src.match(new RegExp(`\\b${name}=("([^"]*)"|'([^']*)')`))
  return m ? (m[2] ?? m[3]) : undefined
}

/** Plain text of a heading: no HTML tags, no bare URLs, no markdown marks. */
function plain(src: string): string {
  return src
    .replace(/\(?<https?:[^>]*>\)?/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<br\s*\/?>/g, ' · ')
    .replace(/<[^>]+>/g, '')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** English and Spanish text of a heading. */
export function headingText(src: string): { en: string, es: string } {
  const withT = (lang: 'en' | 'es') => src.replace(/<T\s[^>]*?\/>/g, tag => attr(tag, lang) ?? '')
  return { en: plain(withT('en')), es: plain(withT('es')) }
}

/**
 * Deck title from the headmatter, for example
 * "ASW · 10 · Runtime styles / Estilos en tiempo de ejecución".
 */
export function deckTitle(title: string): { en: string, es: string } {
  const m = title.match(/^(.*·\s*)?(.+?)\s+\/\s+(.+)$/)
  if (!m)
    return headingText(title)
  const prefix = (m[1] ?? '').replace(/^ASW\s*·\s*/, '')
  return { en: prefix + m[2], es: prefix + m[3] }
}

export function tocEntries(slides: SlideLike[]): TocEntry[] {
  const entries: TocEntry[] = []
  for (const s of slides) {
    const fm = s.meta?.slide?.frontmatter ?? {}
    if (fm.hideInToc)
      continue
    const level = typeof fm.level === 'number' ? fm.level : fm.layout === 'section' ? 1 : 0
    if (!level)
      continue
    const toc = fm.toc
    const text = toc && typeof toc === 'object'
      ? { en: String(toc.en ?? ''), es: String(toc.es ?? toc.en ?? '') }
      : typeof toc === 'string' ? { en: toc, es: toc } : headingText(s.meta?.slide?.title ?? '')
    if (text.en || text.es)
      entries.push({ no: s.no, level, ...text })
  }
  return entries
}
