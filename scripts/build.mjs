#!/usr/bin/env node
/**
 * Build every lecture as a static web site (one SPA per lecture) under dist/.
 * Each built deck contains both languages: use the EN/ES button, the `L` key,
 * or deep-link with `?lang=es`.
 *
 *   npm run build                 # all lectures, base "/"
 *   npm run build -- 01 03        # only lectures 01 and 03
 *   BASE=/lectures/ npm run build # e.g. for GitHub Pages project sites
 *   node scripts/build.mjs --index-only   # only copy pdf/ and write dist/index.html
 *
 * Result: dist/01/index.html, dist/02/index.html, … plus dist/index.html, and
 * dist/pdf/ with the PDFs from pdf/ (if present). The PDFs are not kept in the
 * repository: `npm run export` makes them, and the CI makes them for the site.
 *
 * Decks are built with hash routing (…/05/#/12?lang=es), so deep links work
 * on static hosts such as GitHub Pages without any server-side rewrites.
 */
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const lectures = JSON.parse(readFileSync(join(root, 'lectures.json'), 'utf8'))
const base = (process.env.BASE ?? '/').replace(/\/?$/, '/')
const slidev = join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'slidev.cmd' : 'slidev')

const args = process.argv.slice(2)
const indexOnly = args.includes('--index-only')
const ids = args.filter(a => !a.startsWith('--')).map(a => a.padStart(2, '0'))
const selected = indexOnly ? [] : ids.length ? lectures.filter(l => ids.includes(l.id)) : lectures

mkdirSync(join(root, 'dist'), { recursive: true })
let failures = 0

for (const lecture of selected) {
  if (!existsSync(join(root, lecture.file))) {
    console.error(`✖ ${lecture.file} not found`)
    failures++
    continue
  }
  console.log(`\n▶ building ${lecture.file}`)
  rmSync(join(root, 'dist', lecture.id), { recursive: true, force: true })
  const res = spawnSync(slidev, [
    'build', lecture.file,
    '--out', join('dist', lecture.id),
    '--base', `${base}${lecture.id}/`,
    '--router-mode', 'hash',
  ], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' })
  if (res.status !== 0) {
    console.error(`✖ build failed for ${lecture.file}`)
    failures++
    continue
  }
  pruneImages(join(root, 'dist', lecture.id))
}

/**
 * Slidev copies the whole public/ folder into every deck. Keep only the images
 * a deck references, so the site does not contain 13 copies of every image.
 * A file is kept if its name appears in the built code, or if its name without
 * the -en/-es suffix does (for paths built at runtime, e.g. `logo-${lang}.png`).
 */
function pruneImages(deckDir) {
  const imgDir = join(deckDir, 'images')
  if (!existsSync(imgDir))
    return
  const code = []
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name)
      if (e.isDirectory() && p !== imgDir)
        walk(p)
      else if (/\.(js|mjs|css|html)$/.test(e.name))
        code.push(readFileSync(p, 'utf8'))
    }
  }
  walk(deckDir)
  const all = code.join('\n')
  let removed = 0
  for (const name of readdirSync(imgDir)) {
    const stem = name.replace(/-(en|es)\.[^.]+$/, '-')
    const used = all.includes(name) || (stem !== name && all.includes(stem))
    if (!used) {
      rmSync(join(imgDir, name))
      removed++
    }
  }
  console.log(`  pruned ${removed} unused images`)
}

// PDFs (made with `npm run export`; not kept in the repository)
const pdfDir = join(root, 'pdf')
const hasPdf = existsSync(pdfDir)
if (hasPdf)
  cpSync(pdfDir, join(root, 'dist', 'pdf'), { recursive: true })

const pdfName = (l, lang) => `${lang.toUpperCase()}.ASW.TE${l.id}_${l[lang]}.pdf`
const pdfLink = (l, lang) => hasPdf && existsSync(join(pdfDir, lang.toUpperCase(), pdfName(l, lang)))
  ? ` <a class="pdf" href="${base}pdf/${lang.toUpperCase()}/${pdfName(l, lang)}">PDF</a>`
  : ''

const built = lectures.filter(l => existsSync(join(root, 'dist', l.id, 'index.html')))
const title = l => l.en.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2')
const rows = built.map(l => `<tr><td>${l.id}</td><td>${title(l)}</td>`
  + `<td><a href="${base}${l.id}/?lang=en">English</a>${pdfLink(l, 'en')}</td>`
  + `<td><a href="${base}${l.id}/?lang=es">Español</a>${pdfLink(l, 'es')}</td></tr>`).join('\n')

writeFileSync(join(root, 'dist', 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Software Architecture · Lectures</title>
<style>
body{font-family:system-ui,sans-serif;max-width:52rem;margin:2rem auto;padding:0 1rem;line-height:1.6;color:#222}
h1{font-weight:500}table{border-collapse:collapse;width:100%}td{padding:.35rem .5rem;border-bottom:1px solid #ddd}
td:first-child{color:#888;width:2rem}a{color:#31849b}a.pdf{font-size:.8em;margin-left:.4rem;color:#a04040}
</style>
</head><body>
<h1>Software Architecture / Arquitectura del Software</h1>
<table>
${rows}
</table>
</body></html>
`)

process.exit(failures ? 1 : 0)
