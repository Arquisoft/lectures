<!--
  Zoom while presenting (never active in PDF exports).

  1. Click any image on a slide to see it full-screen. Click again or press Esc to close.
  2. Zoom into any point of a slide:
       Alt + click            zoom in ×2 around that point (up to ×6)
       Alt + Shift + click    zoom out
       Alt + mouse wheel      zoom in/out smoothly around the pointer
       Z, then click          same as Alt + click (handy with a presenter remote/trackpad)
       drag                   pan while zoomed
       Esc or 0               back to normal size (also on slide change)
-->
<script setup lang="ts">
import { useDrawings, useNav } from '@slidev/client'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const { isPrintMode, currentPage } = useNav()
const { drawingEnabled } = useDrawings()
const active = computed(() => !isPrintMode.value)

const lightbox = ref<string | null>(null)
const scale = ref(1)
const tx = ref(0)
const ty = ref(0)
const picking = ref(false)
const MAX = 6

function slideshow(): HTMLElement | null {
  return document.querySelector('#slide-content #slideshow')
}

function apply() {
  const el = slideshow()
  if (!el)
    return
  if (scale.value === 1) {
    el.style.transform = ''
    el.style.transformOrigin = ''
    el.classList.remove('asw-zoomed')
  }
  else {
    el.style.transformOrigin = '0 0'
    el.style.transform = `translate(${tx.value}px, ${ty.value}px) scale(${scale.value})`
    el.classList.add('asw-zoomed')
  }
}

function reset() {
  scale.value = 1
  tx.value = 0
  ty.value = 0
  picking.value = false
  apply()
}

/** Pointer position in slide pixels (canvas coordinates, before our zoom). */
function slidePoint(e: MouseEvent) {
  const box = document.getElementById('slide-content')!
  const r = box.getBoundingClientRect()
  const k = r.width / box.offsetWidth
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, w: box.offsetWidth, h: box.offsetHeight }
}

function clamp() {
  const box = document.getElementById('slide-content')!
  const w = box.offsetWidth
  const h = box.offsetHeight
  tx.value = Math.min(0, Math.max(w - w * scale.value, tx.value))
  ty.value = Math.min(0, Math.max(h - h * scale.value, ty.value))
}

function zoomAt(e: MouseEvent, next: number) {
  const p = slidePoint(e)
  next = Math.min(MAX, Math.max(1, next))
  // keep the content under the pointer fixed
  const cx = (p.x - tx.value) / scale.value
  const cy = (p.y - ty.value) / scale.value
  scale.value = next
  tx.value = p.x - cx * next
  ty.value = p.y - cy * next
  clamp()
  apply()
}

function inSlide(e: Event) {
  return !!(e.target as HTMLElement | null)?.closest?.('#slide-content #slideshow')
}

function onClick(e: MouseEvent) {
  if (!active.value || drawingEnabled.value || !inSlide(e))
    return
  if (e.altKey || picking.value) {
    e.preventDefault()
    e.stopPropagation()
    picking.value = false
    zoomAt(e, e.shiftKey ? scale.value / 2 : scale.value * 2)
    return
  }
  if (dragged)
    return
  const img = (e.target as HTMLElement).closest('img') as HTMLImageElement | null
  if (img && !img.closest('.slidev-icon')) {
    e.stopPropagation()
    lightbox.value = img.currentSrc || img.src
  }
}

function onWheel(e: WheelEvent) {
  if (!active.value || !e.altKey || !inSlide(e))
    return
  e.preventDefault()
  zoomAt(e, scale.value * Math.exp(-e.deltaY * 0.002))
}

let drag: { x: number, y: number, tx: number, ty: number } | null = null
let dragged = false
function onDown(e: MouseEvent) {
  dragged = false
  if (!active.value || scale.value === 1 || e.altKey || drawingEnabled.value || !inSlide(e))
    return
  // Elements with their own drag (e.g. <DragDiagram>) do not pan the slide.
  if ((e.target as Element | null)?.closest?.('[data-no-zoom-pan]'))
    return
  const p = slidePoint(e)
  drag = { x: p.x, y: p.y, tx: tx.value, ty: ty.value }
  e.preventDefault()
}
function onMove(e: MouseEvent) {
  if (!drag)
    return
  const p = slidePoint(e)
  if (Math.abs(p.x - drag.x) + Math.abs(p.y - drag.y) > 3)
    dragged = true
  tx.value = drag.tx + p.x - drag.x
  ty.value = drag.ty + p.y - drag.y
  clamp()
  apply()
}
function onUp() {
  drag = null
}

function onKey(e: KeyboardEvent) {
  if (!active.value)
    return
  const t = e.target as HTMLElement | null
  if (t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)))
    return
  if (e.key === 'Escape' && (lightbox.value || scale.value !== 1 || picking.value)) {
    lightbox.value = null
    reset()
    e.stopPropagation()
  }
  else if (e.key === '0' && !e.ctrlKey && !e.metaKey && scale.value !== 1) {
    reset()
  }
  else if ((e.key === 'z' || e.key === 'Z') && !e.ctrlKey && !e.metaKey && !e.altKey) {
    picking.value = !picking.value
  }
}

watch(currentPage, () => {
  lightbox.value = null
  reset()
})
watch(picking, v => document.documentElement.classList.toggle('asw-zoom-picking', v))

onMounted(() => {
  window.addEventListener('click', onClick, true)
  window.addEventListener('wheel', onWheel, { capture: true, passive: false })
  window.addEventListener('mousedown', onDown, true)
  window.addEventListener('mousemove', onMove, true)
  window.addEventListener('mouseup', onUp, true)
  window.addEventListener('keydown', onKey, true)
})
onBeforeUnmount(() => {
  window.removeEventListener('click', onClick, true)
  window.removeEventListener('wheel', onWheel, true)
  window.removeEventListener('mousedown', onDown, true)
  window.removeEventListener('mousemove', onMove, true)
  window.removeEventListener('mouseup', onUp, true)
  window.removeEventListener('keydown', onKey, true)
  reset()
})
</script>

<template>
  <Teleport to="body">
    <div v-if="lightbox" class="asw-lightbox" @click="lightbox = null">
      <img :src="lightbox" alt="">
    </div>
  </Teleport>
</template>

<style>
#slide-content #slideshow img:not(.slidev-icon) { cursor: zoom-in; }
#slide-content #slideshow.asw-zoomed { cursor: grab; }
#slide-content #slideshow.asw-zoomed img { cursor: inherit; }
.asw-zoom-picking #slide-content #slideshow,
.asw-zoom-picking #slide-content #slideshow img { cursor: crosshair !important; }

.asw-lightbox {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(20, 20, 30, 0.75);
  cursor: zoom-out;
}
.asw-lightbox img {
  max-width: 94vw;
  max-height: 94vh;
  min-width: min(60vw, calc(94vh * 1.6));
  object-fit: contain;
  background: white;
  padding: 1rem;
  border-radius: 0.4rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}
</style>
