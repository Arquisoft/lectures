// Helpers shared by the tests: where things are and how to read a deck.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import YAML from 'yaml'

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
export const lectures = JSON.parse(readFileSync(join(root, 'lectures.json'), 'utf8'))
export const LANGS = ['en', 'es']

/** Markdown of a lecture with code blocks blanked out (line numbers kept). */
export function readDeck(lecture) {
  const raw = readFileSync(join(root, lecture.file), 'utf8')
  return { raw, text: stripCode(raw) }
}

export function stripCode(md) {
  // fenced blocks ``` / ```` and inline `code`
  return md
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm, m => m.replace(/[^\n]/g, ' '))
    .replace(/`[^`\n]*`/g, m => ' '.repeat(m.length))
}

/** The deck's headmatter (first frontmatter block) as an object. */
export function headmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  return m ? YAML.parse(m[1]) : null
}

/**
 * Split a deck into slides. Each slide: { index (1-based), line, frontmatter, body }.
 * Mirrors Slidev: `---` on its own line separates slides; a slide may start
 * with a YAML block closed by another `---`.
 */
export function slides(text) {
  const lines = text.split('\n')
  const out = []
  let i = 0
  // headmatter belongs to slide 1
  let current = { line: 1, fm: [], body: [] }
  if (lines[0] === '---') {
    i = 1
    while (i < lines.length && lines[i] !== '---') current.fm.push(lines[i++])
    i++
  }
  for (; i < lines.length; i++) {
    if (lines[i] === '---') {
      out.push(current)
      current = { line: i + 2, fm: [], body: [] }
      // per-slide frontmatter: `---\nkey: value\n---`
      let j = i + 1
      const fm = []
      while (j < lines.length && /^[\w-]+:/.test(lines[j]) || (fm.length && j < lines.length && /^\s+\S/.test(lines[j]) && lines[j] !== '---')) {
        fm.push(lines[j])
        j++
      }
      if (fm.length && lines[j] === '---') {
        current.fm = fm
        current.line = j + 2
        i = j
      }
      continue
    }
    current.body.push(lines[i])
  }
  out.push(current)
  return out.map((s, k) => ({
    index: k + 1,
    line: s.line,
    frontmatter: s.fm.length ? YAML.parse(s.fm.join('\n')) ?? {} : {},
    body: s.body.join('\n'),
  }))
}

export function listFiles(dir, filter = () => true) {
  if (!existsSync(dir))
    return []
  return readdirSync(dir, { withFileTypes: true })
    .filter(e => e.isFile() && filter(e.name))
    .map(e => e.name)
}
