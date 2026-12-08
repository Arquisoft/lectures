// Browser tests of the built site (dist/). Run `npm run build` first, with the
// same BASE as the deployment, then `npm run test:e2e`.
//
// The tests only check structure and behaviour, never the text of the slides:
// every slide of every deck renders in both languages without errors, all its
// images load, the cover, header and page number are in place, deep links and
// the language switch work, the zoom controls respond, and the boxes of
// draggable diagrams (<DragDiagram>) move with the mouse, also when zoomed, and
// do not overlap in either language. New slides and new decks are picked up
// automatically from lectures.json.
//
// To avoid flakiness, nothing waits for a fixed time: every step waits for a
// condition (slide number, image loaded, attribute set) with a generous timeout.
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { after, before, describe, test } from 'node:test'
import { chromium } from 'playwright-chromium'
import { lectures, LANGS, readDeck, root, slides } from '../lib/decks.mjs'
import { serve } from '../lib/server.mjs'

const BASE = (process.env.BASE ?? '/').replace(/\/?$/, '/')
const DIST = join(root, 'dist')
const ONLY = (process.env.DECKS ?? '').split(/[\s,]+/).filter(Boolean).map(s => s.padStart(2, '0'))
const decks = lectures.filter(l => !ONLY.length || ONLY.includes(l.id))
const TIMEOUT = 20_000
// Browser messages that are not errors of the slides themselves.
const IGNORED = [/Wake Lock/i, /favicon/i]

let server
let browser

before(async () => {
  assert.ok(existsSync(join(DIST, 'index.html')), 'dist/ not found: run `npm run build` first')
  server = await serve(DIST, BASE)
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
})

after(async () => {
  await browser?.close()
  await server?.close()
})

/** Open a deck in a fresh page; collect errors; wait for the test hooks. */
async function openDeck(lecture, query) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } })
  // Never depend on the network: anything outside the local server (CDN
  // favicon, external images, fonts…) gets an empty answer.
  const origin = new URL(server.url).origin
  await context.route(url => url.origin !== origin, route => route.fulfill({ status: 204, body: '' }))
  // Slidev asks to keep the screen awake (Wake Lock). Whether a headless
  // browser grants it depends on the machine (CI denies it), so always grant it.
  await context.addInitScript(() => {
    const sentinel = { released: false, type: 'screen', release: async () => {}, addEventListener() {}, removeEventListener() {}, onrelease: null }
    Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => sentinel } })
  })
  const page = await context.newPage()
  page.setDefaultTimeout(TIMEOUT)
  const errors = []
  page.on('pageerror', (e) => {
    if (!IGNORED.some(r => r.test(e.message)))
      errors.push(`pageerror: ${e.message}`)
  })
  page.on('console', (m) => {
    if (m.type() === 'error' && !IGNORED.some(r => r.test(m.text())))
      errors.push(`console: ${m.text()}`)
  })
  page.on('requestfailed', (r) => {
    // ERR_ABORTED = the page cancelled the request itself (e.g. the language
    // changed while an image was loading). Missing files show up as HTTP 404.
    if (new URL(r.url()).origin === origin && r.failure()?.errorText !== 'net::ERR_ABORTED')
      errors.push(`request failed: ${r.url()} (${r.failure()?.errorText})`)
  })
  page.on('response', (r) => {
    if (r.status() >= 400 && !IGNORED.some(x => x.test(r.url())))
      errors.push(`HTTP ${r.status()}: ${r.url()}`)
  })
  await page.goto(`${server.url}${lecture.id}/${query}`)
  await page.waitForFunction(() => window.__aswDeck && window.__aswDeck.total() > 0)
  return { page, errors, close: () => context.close() }
}

/** Go to slide `no` and wait until it is shown with all its images loaded. */
async function showSlide(page, no) {
  await page.evaluate(n => window.__aswDeck.go(n), no)
  // shown = it is the current slide and the page transition has made it visible
  await page.waitForFunction((n) => {
    const el = document.querySelector(`#slide-content .slidev-page-active[data-slidev-no="${n}"]`)
    return window.__aswDeck.current() === n && !!el && el.getClientRects().length > 0
      && getComputedStyle(el).display !== 'none'
      && !!el.querySelector('.slidev-layout') // the slide's (lazy-loaded) content is mounted
  }, no)
  // wait for every image to finish loading (decode() settles on load or error)
  await page.evaluate(n => Promise.all(
    [...document.querySelectorAll(`#slide-content .slidev-page-active[data-slidev-no="${n}"] img`)]
      .map(i => i.decode().catch(() => {})),
  ), no)
  return page.evaluate((n) => {
    const el = document.querySelector(`#slide-content .slidev-page-active[data-slidev-no="${n}"]`)
    const imgs = [...el.querySelectorAll('img')]
    return {
      text: el.textContent.trim().length,
      media: el.querySelectorAll('img, svg, canvas, video, iframe').length,
      // only images served by the site; external ones are stubbed (see openDeck)
      broken: imgs.filter(i => i.naturalWidth === 0 && new URL(i.currentSrc || i.src, location.href).origin === location.origin)
        .map(i => i.getAttribute('src')),
      cover: !!el.querySelector('.lecture-cover'),
      pageNumber: document.querySelector('#slide-content .asw-page-number')?.textContent.trim() ?? null,
      header: !!document.querySelector('#slide-content .asw-running-header'),
      lang: document.documentElement.lang,
    }
  }, no)
}

describe('site', () => {
  test('index page links every deck in both languages', async () => {
    const page = await browser.newPage()
    await page.goto(server.url)
    const hrefs = await page.$$eval('a', as => as.map(a => a.getAttribute('href')))
    for (const l of decks) {
      for (const lang of LANGS)
        assert.ok(hrefs.includes(`${BASE}${l.id}/?lang=${lang}`), `link to ${l.id} (${lang})`)
    }
    await page.close()
  })
})

for (const lecture of decks) {
  describe(lecture.file, { concurrency: false }, () => {
    for (const lang of LANGS) {
      test(`every slide renders in ${lang.toUpperCase()}`, { timeout: 15 * 60_000 }, async () => {
        const deck = await openDeck(lecture, `?lang=${lang}`)
        try {
          const { page, errors } = deck
          const total = await page.evaluate(() => window.__aswDeck.total())
          assert.ok(total >= 2, 'deck has a cover and at least one slide')
          for (let no = 1; no <= total; no++) {
            const s = await showSlide(page, no)
            const at = `slide ${no}/${total} [${lang}]`
            assert.equal(s.lang, lang, `${at}: page language`)
            assert.ok(s.text > 0 || s.media > 0, `${at}: slide is empty`)
            assert.deepEqual(s.broken, [], `${at}: images failed to load`)
            if (no === 1) {
              assert.ok(s.cover, `${at}: first slide uses the lecture-cover layout`)
            }
            else {
              assert.equal(s.pageNumber, String(no), `${at}: page number`)
              assert.ok(s.header, `${at}: running header`)
            }
            assert.deepEqual(errors, [], `${at}: browser errors`)
          }
        }
        finally {
          await deck.close()
        }
      })
    }

    test('deep link to a slide keeps slide and language', async () => {
      const deck = await openDeck(lecture, '#/2?lang=es')
      try {
        await deck.page.waitForFunction(() => window.__aswDeck.current() === 2)
        assert.equal(await deck.page.evaluate(() => document.documentElement.lang), 'es')
        assert.deepEqual(deck.errors, [])
      }
      finally {
        await deck.close()
      }
    })

    test('the C key opens the table of contents, and an entry goes to its slide', async () => {
      const deck = await openDeck(lecture, '?lang=en')
      try {
        const { page } = deck
        await showSlide(page, 2)
        await page.keyboard.press('c')
        await page.waitForSelector('[data-toc] [data-toc-entry]')
        // While the table is open, the arrow keys do not change the slide.
        await page.keyboard.press('ArrowRight')
        assert.equal(await page.evaluate(() => window.__aswDeck.current()), 2)
        const entries = await page.$$eval('[data-toc-entry]', els => els.map(e => Number(e.dataset.tocEntry)))
        assert.ok(entries.length >= 2, 'the table has entries')
        const target = entries.at(-1)
        await page.click(`[data-toc-entry="${target}"]`)
        await page.waitForFunction(n => window.__aswDeck.current() === n, target)
        assert.equal(await page.$('[data-toc]'), null, 'the table closes')
        await page.keyboard.press('c')
        await page.waitForSelector('[data-toc]')
        await page.keyboard.press('Escape')
        await page.waitForFunction(() => !document.querySelector('[data-toc]'))
        assert.deepEqual(deck.errors, [])
      }
      finally {
        await deck.close()
      }
    })

    test('the L key switches the language and updates the URL', async () => {
      const deck = await openDeck(lecture, '?lang=en')
      try {
        const { page } = deck
        await showSlide(page, 2)
        await page.keyboard.press('l')
        await page.waitForFunction(() => document.documentElement.lang === 'es' && /lang=es/.test(location.href))
        await page.keyboard.press('l')
        await page.waitForFunction(() => document.documentElement.lang === 'en' && /lang=en/.test(location.href))
        assert.deepEqual(deck.errors, [])
      }
      finally {
        await deck.close()
      }
    })

    test('zoom: image lightbox and Alt+click zoom', async () => {
      const deck = await openDeck(lecture, '?lang=en')
      try {
        const { page } = deck
        const total = await page.evaluate(() => window.__aswDeck.total())
        const slideshow = '#slide-content #slideshow'
        const transform = () => page.evaluate(sel => document.querySelector(sel).style.transform, slideshow)

        // Alt+click anywhere on a slide zooms in; Esc resets.
        await showSlide(page, 2)
        await page.evaluate((sel) => {
          const el = document.querySelector(sel)
          const r = el.getBoundingClientRect()
          el.dispatchEvent(new MouseEvent('click', { bubbles: true, altKey: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }))
        }, slideshow)
        await page.waitForFunction(sel => /scale\(2\)/.test(document.querySelector(sel).style.transform), slideshow)
        await page.keyboard.press('Escape')
        await page.waitForFunction(sel => document.querySelector(sel).style.transform === '', slideshow)

        // Clicking an image (first slide after the cover that has one) opens the lightbox.
        let found = false
        for (let no = 2; no <= total && !found; no++) {
          await showSlide(page, no)
          found = await page.evaluate(n => !!document.querySelector(`#slide-content .slidev-page-active[data-slidev-no="${n}"] img`), no)
          if (!found)
            continue
          await page.evaluate(n => document.querySelector(`#slide-content .slidev-page-active[data-slidev-no="${n}"] img`)
            .dispatchEvent(new MouseEvent('click', { bubbles: true })), no)
          await page.waitForSelector('.asw-lightbox img')
          await page.keyboard.press('Escape')
          await page.waitForSelector('.asw-lightbox', { state: 'detached' })
        }
        assert.equal(await transform(), '')
        assert.deepEqual(deck.errors, [])
      }
      finally {
        await deck.close()
      }
    })
    // Slides that contain a draggable diagram (found from the markdown).
    const dragSlides = slides(readDeck(lecture).text).filter(s => /<DragDiagram[\s/>]/.test(s.body)).map(s => s.index)

    test('draggable diagrams: a box moves with the mouse, also when zoomed', { skip: !dragSlides.length && 'no draggable diagram' }, async () => {
      const deck = await openDeck(lecture, '?lang=en')
      try {
        const { page } = deck
        const slideshow = '#slide-content #slideshow'
        // The navigation bar shows at the bottom left on hover. It can cover a box of the zoomed slide.
        await page.addStyleTag({ content: 'div:has(> nav.flex-col) { visibility: hidden !important; }' })
        for (const no of dragSlides) {
          await showSlide(page, no)
          const svg = `#slide-content .slidev-page-active[data-slidev-no="${no}"] svg[data-drag-diagram]`
          await page.waitForSelector(`${svg} g[data-node]`)
          // A slide can show several diagrams: drag the first box of the first one.
          await page.evaluate(([sel, no]) => document.querySelector(`${sel} g[data-node]`).setAttribute('data-test-drag', no), [svg, String(no)])
          const box = `${svg} g[data-test-drag="${no}"]`
          const dragBy = async (dx, dy, step) => {
            const before = await page.getAttribute(box, 'transform')
            const r = await page.locator(box).boundingBox()
            await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2)
            await page.mouse.down()
            await page.mouse.move(r.x + r.width / 2 + dx, r.y + r.height / 2 + dy, { steps: 5 })
            await page.mouse.up()
            await page.waitForFunction(([sel, t]) => document.querySelector(sel).getAttribute('transform') !== t, [box, before], { timeout: 5000 })
              .catch(() => assert.fail(`slide ${no}: the box did not move (${step})`))
          }
          await dragBy(40, 30, 'not zoomed')

          // Zoomed in (around the box): dragging the box moves the box, not the slide.
          await page.evaluate(([sel, target]) => {
            const r = document.querySelector(target).getBoundingClientRect()
            document.querySelector(sel).dispatchEvent(new MouseEvent('click', { bubbles: true, altKey: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }))
          }, [slideshow, box])
          await page.waitForFunction(sel => /scale\(2\)/.test(document.querySelector(sel).style.transform), slideshow)
          const zoomed = await page.evaluate(sel => document.querySelector(sel).style.transform, slideshow)
          await dragBy(-20, -15, 'zoomed')
          assert.equal(await page.evaluate(sel => document.querySelector(sel).style.transform, slideshow), zoomed, `slide ${no}: the slide did not pan`)
          await page.keyboard.press('Escape')
          await page.waitForFunction(sel => document.querySelector(sel).style.transform === '', slideshow)
        }
        assert.deepEqual(deck.errors, [])
      }
      finally {
        await deck.close()
      }
    })

    test('draggable diagrams: boxes fit in the diagram and do not overlap, in EN and ES', { skip: !dragSlides.length && 'no draggable diagram' }, async () => {
      for (const lang of ['en', 'es']) {
        const deck = await openDeck(lecture, `?lang=${lang}`)
        try {
          const { page } = deck
          for (const no of dragSlides) {
            await showSlide(page, no)
            const svg = `#slide-content .slidev-page-active[data-slidev-no="${no}"] svg[data-drag-diagram]`
            await page.waitForSelector(`${svg} g[data-node]`)
            const problems = await page.evaluate((sel) => {
              const found = []
              for (const diagram of document.querySelectorAll(sel)) {
                const area = diagram.getBoundingClientRect()
                const boxes = [...diagram.querySelectorAll('g[data-node]')]
                  .map(g => ({ id: g.dataset.node, r: g.querySelector('rect').getBoundingClientRect() }))
                for (const { id, r } of boxes) {
                  if (r.left < area.left - 1 || r.right > area.right + 1 || r.top < area.top - 1 || r.bottom > area.bottom + 1)
                    found.push(`${id} is outside the diagram`)
                }
                boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => {
                  if (a.r.left < b.r.right && b.r.left < a.r.right && a.r.top < b.r.bottom && b.r.top < a.r.bottom)
                    found.push(`${a.id} overlaps ${b.id}`)
                }))
              }
              return found
            }, svg)
            assert.deepEqual(problems, [], `slide ${no} (${lang})`)
          }
          assert.deepEqual(deck.errors, [])
        }
        finally {
          await deck.close()
        }
      }
    })
  })
}
