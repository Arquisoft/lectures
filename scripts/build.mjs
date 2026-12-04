#!/usr/bin/env node
/**
 * Build every lecture as a static web site (one SPA per lecture) under dist/.
 * Each built deck contains both languages: use the EN/ES button, the `L` key,
 * or deep-link with `?lang=es`.
 *
 *   npm run build                 # all lectures, base "/"
 *   BASE=/lectures/ npm run build # e.g. for GitHub Pages project sites
 *
 * Result: dist/01/index.html, dist/02/index.html, … plus dist/index.html.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const lectures = JSON.parse(readFileSync(join(root, 'lectures.json'), 'utf8'))
const base = (process.env.BASE ?? '/').replace(/\/?$/, '/')
const slidev = join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'slidev.cmd' : 'slidev')

mkdirSync(join(root, 'dist'), { recursive: true })
let failures = 0
const built = []

for (const lecture of lectures) {
  if (!existsSync(join(root, lecture.file)))
    continue
  console.log(`\n▶ building ${lecture.file}`)
  const res = spawnSync(slidev, [
    'build', lecture.file,
    '--out', join('dist', lecture.id),
    '--base', `${base}${lecture.id}/`,
  ], { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' })
  if (res.status === 0)
    built.push(lecture)
  else
    failures++
}

const rows = built.map(l => `<li><b>${l.id}</b> ${l.en.replace(/(\d+)$/, ' $1')} — `
  + `<a href="${base}${l.id}/?lang=en">EN</a> · <a href="${base}${l.id}/?lang=es">ES</a></li>`).join('\n')
writeFileSync(join(root, 'dist', 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Software Architecture · Lectures</title>
<style>body{font-family:system-ui,sans-serif;max-width:40rem;margin:2rem auto;padding:0 1rem;line-height:1.7}a{color:#31849b}</style>
</head><body><h1>Software Architecture / Arquitectura del Software</h1><ul>
${rows}
</ul></body></html>
`)

process.exit(failures ? 1 : 0)
