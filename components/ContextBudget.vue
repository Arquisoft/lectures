<script setup lang="ts">
// Stacked bar that shows how the parts of a context share the context window.
//
//   <ContextBudget :segments="[
//     { en: 'Tool outputs', es: 'Resultados de herramientas', size: 35 },
//     { en: 'User prompt', es: 'Prompt del usuario', size: 3, highlight: true },
//   ]" note-en="under 5% of the budget" note-es="menos del 5 % del presupuesto" />
//
// size: relative size of the part. The bar always fills the full width.
// highlight: draw the part in orange, with the note above it.
// Keep the markdown attribute without blank lines.
import { select } from 'd3'
import { onMounted, ref, watch } from 'vue'
import { lang, t } from '../composables/useLang'

interface Segment { en: string, es: string, size: number, highlight?: boolean }

const props = withDefaults(defineProps<{
  segments: Segment[]
  noteEn?: string
  noteEs?: string
  width?: number
  height?: number
}>(), { noteEn: '', noteEs: '', width: 900, height: 175 })

const svg = ref<SVGSVGElement>()
const uid = Math.random().toString(36).slice(2, 8)
const BLUES = ['#1e3a8a', '#1d4ed8', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe']
const ORANGE = '#f97316'
const BAR_Y = 62
const BAR_H = 72
const CHAR = 6.6 // average width of a character at 12px

function wrap(text: string, width: number): string[] {
  const max = Math.max(4, Math.floor((width - 10) / CHAR))
  const lines: string[] = []
  for (const word of text.split(/\s+/)) {
    const last = lines.at(-1)
    if (last !== undefined && (`${last} ${word}`).length <= max)
      lines[lines.length - 1] = `${last} ${word}`
    else
      lines.push(word)
  }
  return lines
}

function draw() {
  if (!svg.value)
    return
  const total = props.segments.reduce((s, x) => s + x.size, 0) || 1
  const x0 = 10
  const barW = props.width - 2 * x0
  let x = x0
  let blue = 0
  const parts = props.segments.map((s) => {
    const w = s.size / total * barW
    const fill = s.highlight ? ORANGE : BLUES[Math.min(blue++, BLUES.length - 1)]
    const part = { ...s, x, w, fill, dark: s.highlight || BLUES.indexOf(fill) < 3 }
    x += w
    return part
  })

  const root = select(svg.value)
  root.selectAll('*').remove()
  root.append('defs').append('marker')
    .attr('id', `cb-arrow-${uid}`).attr('viewBox', '0 0 10 10').attr('refX', 9).attr('refY', 5)
    .attr('markerWidth', 7).attr('markerHeight', 7).attr('orient', 'auto')
    .append('path').attr('d', 'M0 0 L10 5 L0 10z').attr('fill', ORANGE)

  root.append('text').attr('class', 'cb-title').attr('x', x0).attr('y', 18)
    .text(t('Context window (fixed budget)', 'Ventana de contexto (presupuesto fijo)'))

  const g = root.append('g').selectAll('g').data(parts).join('g').attr('class', 'cb-part')
  g.append('rect').attr('x', p => p.x).attr('y', BAR_Y).attr('width', p => p.w).attr('height', BAR_H)
    .attr('fill', p => p.fill).attr('stroke', 'white').attr('stroke-width', 2)
  g.append('title').text(p => `${t(p.en, p.es)}: ${Math.round(p.size / total * 100)} %`)
  g.filter(p => !p.highlight).append('text').attr('text-anchor', 'middle')
    .attr('fill', p => (p.dark ? 'white' : '#1e293b'))
    .selectAll('tspan').data((p) => {
      const lines = wrap(t(p.en, p.es), p.w)
      return lines.map((line, i) => ({ line, x: p.x + p.w / 2, y: BAR_Y + BAR_H / 2 + (i - (lines.length - 1) / 2) * 15 + 4 }))
    }).join('tspan').attr('x', d => d.x).attr('y', d => d.y).text(d => d.line)

  // Frame around the full window, and the scale below it.
  root.append('rect').attr('x', x0).attr('y', BAR_Y).attr('width', barW).attr('height', BAR_H)
    .attr('rx', 4).attr('fill', 'none').attr('stroke', '#334155').attr('stroke-width', 1.5)
  root.append('text').attr('class', 'cb-scale').attr('x', x0).attr('y', BAR_Y + BAR_H + 18).text('0')
  root.append('text').attr('class', 'cb-scale').attr('x', x0 + barW).attr('y', BAR_Y + BAR_H + 18)
    .attr('text-anchor', 'end').text(t('maximum number of tokens', 'número máximo de tokens'))

  // The highlighted part: its name and the note above the bar, with an arrow.
  const hi = parts.find(p => p.highlight)
  if (hi) {
    const cx = hi.x + hi.w / 2
    const tx = Math.max(x0 + 150, cx - 40)
    const label = root.append('text').attr('class', 'cb-note').attr('x', tx).attr('y', 36).attr('text-anchor', 'end')
    label.append('tspan').attr('font-weight', 'bold').text(t(hi.en, hi.es))
    if (props.noteEn)
      label.append('tspan').text(`: ${t(props.noteEn, props.noteEs || props.noteEn)}`)
    root.append('path').attr('class', 'cb-arrow')
      .attr('d', `M${tx + 4},${32} Q${cx},${32} ${cx},${BAR_Y - 3}`)
      .attr('marker-end', `url(#cb-arrow-${uid})`)
  }
}

onMounted(draw)
watch(lang, draw)
watch(() => props.segments, draw, { deep: true })
</script>

<template>
  <svg
    ref="svg" class="context-budget" data-context-budget
    :viewBox="`0 0 ${width} ${height}`" :style="{ aspectRatio: `${width} / ${height}` }"
  />
</template>

<style>
.context-budget { display: block; width: 100%; height: auto; font-size: 12px; }
.context-budget .cb-title { font-size: 14px; font-weight: bold; fill: #1e293b; }
.context-budget .cb-scale { font-size: 11px; fill: #64748b; }
.context-budget .cb-note { font-size: 13px; fill: #c2410c; }
.context-budget .cb-arrow { fill: none; stroke: #f97316; stroke-width: 1.6; stroke-dasharray: 5 4; }
.context-budget .cb-part:hover rect { opacity: 0.85; }
</style>
