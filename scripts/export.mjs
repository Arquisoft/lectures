#!/usr/bin/env node
/**
 * Export every lecture to PDF in both languages.
 *
 *   npm run export                      # all lectures, EN + ES
 *   npm run export -- 01 03             # only lectures 01 and 03
 *   npm run export -- --lang es 01      # only Spanish, lecture 01
 *
 * Output (mirrors the old PowerPoint naming):
 *   pdf/EN/EN.ASW.TE01_Presentation.pdf
 *   pdf/ES/ES.ASW.TE01_Presentacion.pdf
 *
 * The language is passed to the slides through the VITE_SLIDES_LANG
 * environment variable, which composables/useLang.ts reads at start-up.
 * Set CHROMIUM_PATH to use an already-installed Chromium binary.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const lectures = JSON.parse(readFileSync(join(root, 'lectures.json'), 'utf8'))

const args = process.argv.slice(2)
let langs = ['en', 'es']
const ids = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--lang')
    langs = [args[++i]]
  else
    ids.push(args[i].padStart(2, '0'))
}

const selected = ids.length ? lectures.filter(l => ids.includes(l.id)) : lectures
if (!selected.length) {
  console.error(`No lectures match: ${ids.join(', ')}`)
  process.exit(1)
}

const slidev = join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'slidev.cmd' : 'slidev')
let failures = 0

for (const lecture of selected) {
  if (!existsSync(join(root, lecture.file))) {
    console.warn(`⚠  ${lecture.file} not found, skipping`)
    continue
  }
  for (const lang of langs) {
    const LANG = lang.toUpperCase()
    const outDir = join(root, 'pdf', LANG)
    mkdirSync(outDir, { recursive: true })
    const output = join(outDir, `${LANG}.ASW.TE${lecture.id}_${lecture[lang]}.pdf`)

    const cmd = ['export', lecture.file, '--output', output, '--timeout', '120000']
    if (process.env.CHROMIUM_PATH)
      cmd.push('--executable-path', process.env.CHROMIUM_PATH)

    console.log(`\n▶ ${lecture.file} [${LANG}] → ${output.replace(`${root}/`, '')}`)
    const res = spawnSync(slidev, cmd, {
      cwd: root,
      stdio: 'inherit',
      env: { ...process.env, VITE_SLIDES_LANG: lang },
      shell: process.platform === 'win32',
    })
    if (res.status !== 0) {
      failures++
      console.error(`✖ export failed for ${lecture.file} [${LANG}]`)
    }
  }
}

process.exit(failures ? 1 : 0)
