// Structural checks of the decks. They never look at what a slide says, only
// at how the repository and the markup are put together, so adding or editing
// slides does not require touching these tests.
//
//   npm test
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { describe, test } from 'node:test'
import { mermaidFor, splitMermaid } from '../setup/mermaid-lang.mjs'
import { headmatter, lectures, listFiles, readDeck, root, slides } from './lib/decks.mjs'

const IMAGE_DIR = join(root, 'public', 'images')
const IMAGE_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*\.(?:png|jpe?g|gif|svg|webp)$/

describe('lectures.json', () => {
  test('ids are two digits, unique and consecutive from 01', () => {
    lectures.forEach((l, i) => assert.equal(l.id, String(i + 1).padStart(2, '0'), `entry ${i}`))
  })

  test('every entry has a deck file and file-safe EN/ES names', () => {
    for (const l of lectures) {
      assert.match(l.en, /^\w+$/, `en name of ${l.id}`)
      assert.match(l.es, /^\w+$/, `es name of ${l.id}`)
      assert.equal(l.file, `TE${l.id}_${l.en}.md`, `file name of lecture ${l.id}`)
      assert.ok(existsSync(join(root, l.file)), `${l.file} exists`)
    }
  })

  test('every TEnn_*.md deck is listed', () => {
    const listed = new Set(lectures.map(l => l.file))
    for (const f of listFiles(root, n => /^TE\d\d_.*\.md$/.test(n)))
      assert.ok(listed.has(f), `${f} is missing from lectures.json`)
  })
})

// Names Vue components can resolve to.
const knownComponents = new Set([
  ...listFiles(join(root, 'components'), n => n.endsWith('.vue')).map(n => basename(n, '.vue')),
  ...listFiles(join(root, 'node_modules/@slidev/client/builtin'), n => /\.(vue|ts)$/.test(n) && !n.includes('.test.'))
    .map(n => n.replace(/\.(vue|ts)$/, '')),
  'Transition', 'TransitionGroup', 'KeepAlive', 'Teleport', 'Suspense', 'RouterLink',
])
const knownLayouts = new Set([
  ...listFiles(join(root, 'layouts'), n => n.endsWith('.vue')),
  ...listFiles(join(root, 'node_modules/@slidev/client/layouts'), n => n.endsWith('.vue')),
  ...listFiles(join(root, 'node_modules/@slidev/theme-default/layouts'), n => n.endsWith('.vue')),
].map(n => basename(n, '.vue')))

// Kinds of box that <DragDiagram> knows: the keys of KIND_NAMES in the component.
const dragDiagramSource = readFileSync(join(root, 'components', 'DragDiagram.vue'), 'utf8')
const diagramKinds = new Set([...dragDiagramSource.match(/const KIND_NAMES[^{]*\{([\s\S]*?)\n\}/)[1]
  .matchAll(/^\s*(\w+):/gm)].map(m => m[1]))

/** The bound props of a <DragDiagram> tag (`:name="js expression"`), as values. */
function diagramProps(tag) {
  const props = {}
  for (const [, name, expr] of tag.matchAll(/\s:([\w-]+)="([^"]*)"/g))
    props[name.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = new Function(`return (${expr})`)()
  return props
}

const imageRefs = new Map() // image file name -> decks using it

for (const lecture of lectures) {
  describe(lecture.file, () => {
    const { raw, text } = readDeck(lecture)
    const deckSlides = slides(text)
    const where = s => `${lecture.file}:${s.line} (slide ${s.index})`

    test('headmatter: lecture cover with the right lecture number', () => {
      const hm = headmatter(raw)
      assert.ok(hm, 'starts with a --- headmatter block')
      assert.equal(hm.layout, 'lecture-cover')
      assert.equal(Number(hm.lecture), Number(lecture.id), 'lecture: matches lectures.json')
      assert.ok(typeof hm.title === 'string' && hm.title.trim(), 'has a title')
    })

    test('has a cover and at least one more slide', () => {
      assert.ok(deckSlides.length >= 2)
    })

    test('layouts exist', () => {
      for (const s of deckSlides) {
        const layout = s.frontmatter.layout
        if (layout)
          assert.ok(knownLayouts.has(layout), `${where(s)} uses unknown layout "${layout}"`)
      }
    })

    test('table of contents: valid levels and bilingual titles, and the deck has sections', () => {
      let entries = 0
      for (const s of deckSlides) {
        const fm = s.frontmatter
        if (fm.level !== undefined)
          assert.ok([1, 2, 3].includes(fm.level), `${where(s)}: level must be 1, 2 or 3`)
        if (fm.toc !== undefined)
          assert.ok(fm.toc && typeof fm.toc.en === 'string' && fm.toc.en && typeof fm.toc.es === 'string' && fm.toc.es, `${where(s)}: toc needs en and es`)
        if (fm.toc !== undefined || fm.level !== undefined || fm.layout === 'section')
          assert.match(s.body, /^#\s+\S/m, `${where(s)}: a table of contents entry needs a # title`)
        if (!fm.hideInToc && (fm.layout === 'section' || fm.level))
          entries++
      }
      assert.ok(entries >= 2, 'the table of contents has at least two entries')
      assert.ok(deckSlides.some(s => s.frontmatter.layout === 'section' && s.frontmatter.hideInToc), 'the end slide is a section with hideInToc: true')
    })

    test('components exist', () => {
      for (const s of deckSlides) {
        for (const [, name] of s.body.matchAll(/<([A-Z][A-Za-z0-9]*)[\s/>]/g))
          assert.ok(knownComponents.has(name), `${where(s)} uses unknown component <${name}>`)
      }
    })

    test('<En>/<Es> blocks are balanced, not nested, and come in pairs', () => {
      for (const s of deckSlides) {
        const stack = []
        const count = { En: 0, Es: 0 }
        for (const [tag, close, name] of s.body.matchAll(/<(\/?)(En|Es)>/g)) {
          if (!close) {
            assert.equal(stack.length, 0, `${where(s)}: <${name}> inside <${stack.at(-1)}>`)
            stack.push(name)
            count[name]++
          }
          else {
            assert.equal(stack.pop(), name, `${where(s)}: unexpected ${tag}`)
          }
        }
        assert.equal(stack.length, 0, `${where(s)}: <${stack[0]}> is not closed`)
        assert.ok((count.En > 0) === (count.Es > 0), `${where(s)}: has <En> without <Es> or the other way round`)
      }
    })

    test('a block <En>/<Es> on its own line is followed by a blank line', () => {
      // Without the blank line Slidev does not parse the markdown inside.
      const lines = text.split('\n')
      lines.forEach((l, i) => {
        if (/^\s*<(En|Es)>\s*$/.test(l))
          assert.equal(lines[i + 1]?.trim(), '', `${lecture.file}:${i + 1}: add a blank line after ${l.trim()}`)
        if (/^\s*<\/(En|Es)>\s*$/.test(l))
          assert.equal(lines[i - 1]?.trim(), '', `${lecture.file}:${i + 1}: add a blank line before ${l.trim()}`)
      })
    })

    test('<T> has both en and es texts', () => {
      for (const s of deckSlides) {
        for (const [tag] of s.body.matchAll(/<T\s[^>]*?\/>/g)) {
          // en="…", en='…' or a binding :en="expr"
          assert.match(tag, /\s:?en=("[^"]+"|'[^']+')/, `${where(s)}: ${tag} has no en text`)
          assert.match(tag, /\s:?es=("[^"]+"|'[^']+')/, `${where(s)}: ${tag} has no es text`)
        }
      }
    })

    test('<T> in a Mermaid diagram is <T en="…" es="…" />', () => {
      // setup/mermaid-lang.mjs only recognises this exact form.
      for (const m of raw.matchAll(/^```mermaid[^\n]*\n([\s\S]*?)^```/gm)) {
        const line = raw.slice(0, m.index).split('\n').length
        const rest = m[1].replace(/<T\s+en="[^"]+"\s+es="[^"]+"\s*\/>/g, '')
        assert.doesNotMatch(rest, /<T\s/, `${lecture.file}:${line}: write <T en="…" es="…" /> in diagrams`)
      }
    })

    test('<DragDiagram>: bilingual boxes inside the diagram, known kinds, valid links and groups', () => {
      for (const s of deckSlides) {
        for (const [tag] of s.body.matchAll(/<DragDiagram\s[\s\S]*?\/>/g)) {
          const at = `${where(s)}: <DragDiagram>`
          const { nodes = [], links = [], groups = [], width = 900, height = 260 } = diagramProps(tag)
          const ids = new Set()
          assert.ok(nodes.length, `${at} has no nodes`)
          for (const n of nodes) {
            assert.ok(n.id && !ids.has(n.id), `${at}: missing or repeated id "${n.id}"`)
            ids.add(n.id)
            assert.ok(n.en?.trim() && n.es?.trim(), `${at}: node "${n.id}" needs en and es`)
            assert.ok(n.x >= 0 && n.x <= width && n.y >= 0 && n.y <= height, `${at}: node "${n.id}" is outside the diagram`)
            assert.ok(!n.kind || diagramKinds.has(n.kind), `${at}: node "${n.id}" has unknown kind "${n.kind}"`)
          }
          for (const l of links) {
            assert.ok(ids.has(l.from) && ids.has(l.to), `${at}: link ${l.from} → ${l.to} refers to an unknown node`)
            assert.ok(!l.en === !l.es, `${at}: link ${l.from} → ${l.to} needs both en and es`)
          }
          const groupIds = new Set(groups.map(g => g.id))
          for (const g of groups) {
            assert.ok(g.en?.trim() && g.es?.trim(), `${at}: group "${g.id}" needs en and es`)
            assert.ok(g.nodes.length && g.nodes.every(id => ids.has(id) || (groupIds.has(id) && id !== g.id)), `${at}: group "${g.id}" refers to an unknown node or group`)
          }
        }
      }
    })

    test('referenced images exist', () => {
      for (const s of deckSlides) {
        for (const [, ref] of `${JSON.stringify(s.frontmatter)}\n${s.body}`.matchAll(/\/images\/([^"'`)\s>]+)/g)) {
          assert.ok(existsSync(join(IMAGE_DIR, ref)), `${where(s)}: /images/${ref} not found`)
          if (!imageRefs.has(ref))
            imageRefs.set(ref, new Set())
          imageRefs.get(ref).add(lecture.file)
        }
      }
    })
  })
}

describe('bilingual Mermaid diagrams (setup/mermaid-lang.mjs)', () => {
  const diagram = '```mermaid {scale: 0.8}\nflowchart LR\n  A[<T en="Question" es="Pregunta" />] -->|<T en="to" es="a" />| B[LLM]\n```'

  test('a diagram with <T> becomes an <En> block and an <Es> block', () => {
    const out = splitMermaid(`# Title\n\n${diagram}\n\nText`)
    assert.match(out, /<En>\n\n```mermaid \{scale: 0\.8\}\n[\s\S]*A\[Question\] -->\|to\| B\[LLM\]\n```\n\n<\/En>/)
    assert.match(out, /<Es>\n\n```mermaid \{scale: 0\.8\}\n[\s\S]*A\[Pregunta\] -->\|a\| B\[LLM\]\n```\n\n<\/Es>/)
    assert.ok(out.startsWith('# Title\n\n') && out.endsWith('\n\nText'), 'text around the diagram does not change')
    assert.doesNotMatch(out, /<T\s/)
  })

  test('a diagram without <T> does not change', () => {
    const plain = '```mermaid\nflowchart LR\n  A --> B\n```'
    assert.equal(splitMermaid(plain), plain)
  })

  test('<T> outside diagrams does not change', () => {
    const md = '# <T en="Title" es="Título" />\n\n```js\nconst x = \'<T en="a" es="b" />\'\n```'
    assert.equal(splitMermaid(md), md)
  })

  test('mermaidFor selects one language', () => {
    assert.equal(mermaidFor('A[<T en="Yes" es="Sí" />]', 'es'), 'A[Sí]')
    assert.equal(mermaidFor('A[<T en="Yes" es="Sí" />]', 'en'), 'A[Yes]')
  })
})

describe('public/images', () => {
  const files = readdirSync(IMAGE_DIR, { withFileTypes: true })

  test('is a single flat folder', () => {
    const dirs = files.filter(e => e.isDirectory()).map(e => e.name)
    assert.deepEqual(dirs, [], 'put images directly in public/images/')
  })

  test('file names are kebab-case', () => {
    for (const e of files.filter(e => e.isFile()))
      assert.match(e.name, IMAGE_NAME, `public/images/${e.name}`)
  })

  test('every image is used', () => {
    // images referenced from Vue components / layouts count as used too
    const vue = ['components', 'layouts', '.']
      .flatMap(d => listFiles(join(root, d), n => n.endsWith('.vue')).map(n => readFileSync(join(root, d, n), 'utf8')))
      .join('\n')
    for (const e of files.filter(e => e.isFile())) {
      const stem = e.name.replace(/-(en|es)\.[^.]+$/, '-')
      const used = imageRefs.has(e.name) || vue.includes(`images/${e.name}`) || (stem !== e.name && vue.includes(`images/${stem}`))
      assert.ok(used, `public/images/${e.name} is not used by any deck`)
    }
  })

  test('no two images are identical', async () => {
    const { createHash } = await import('node:crypto')
    const seen = new Map()
    for (const e of files.filter(e => e.isFile())) {
      const h = createHash('md5').update(readFileSync(join(IMAGE_DIR, e.name))).digest('hex')
      assert.ok(!seen.has(h), `${e.name} is identical to ${seen.get(h)}: reuse the existing image`)
      seen.set(h, e.name)
    }
  })
})

describe('repository', () => {
  test('no PowerPoint files are tracked', async () => {
    const { execFileSync } = await import('node:child_process')
    let tracked = ''
    try {
      tracked = execFileSync('git', ['ls-files', '*.pptx', '*.ppt'], { cwd: root, encoding: 'utf8' })
    }
    catch { return } // not a git checkout
    assert.equal(tracked.trim(), '', 'original decks must not be committed (see .gitignore)')
  })
})
