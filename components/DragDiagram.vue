<script setup lang="ts">
// Simple box-and-arrow diagram drawn with D3. The viewer can drag the boxes.
// Double-click the background to put the boxes back.
//
//   <DragDiagram :height="240" :nodes="[
//     { id: 'a', en: 'Training data', es: 'Datos de entrenamiento', x: 90, y: 60, kind: 'data' },
//     { id: 'b', en: 'Model', es: 'Modelo', x: 300, y: 60, kind: 'model' },
//   ]" :links="[{ from: 'a', to: 'b', en: 'train', es: 'entrenar' }]" />
//
// x, y: centre of a box, in diagram units (the diagram is `width` units wide).
// kind: 'step' (default), 'data', 'model' or 'human'. Only the colour changes.
// Keep the markdown attribute without blank lines.
import { drag, select } from 'd3'
import { onMounted, ref, watch } from 'vue'
import { lang, t } from '../composables/useLang'

interface DiagramNode { id: string, en: string, es: string, x: number, y: number, kind?: string }
interface DiagramLink { from: string, to: string, en?: string, es?: string }
interface Box extends DiagramNode { w: number, h: number, lines: string[] }

const props = withDefaults(defineProps<{
  nodes: DiagramNode[]
  links?: DiagramLink[]
  width?: number
  height?: number
  boxWidth?: number
}>(), { links: () => [], width: 900, height: 260, boxWidth: 140 })

const svg = ref<SVGSVGElement>()
const marker = `dd-arrow-${Math.random().toString(36).slice(2, 8)}`
const LINE = 16
const PAD = 10
const CHAR = 7.2 // average width of a character at 13px

// Current positions. They survive a language change, not a page reload.
const pos = new Map<string, { x: number, y: number }>()
function resetPositions() {
  for (const n of props.nodes)
    pos.set(n.id, { x: n.x, y: n.y })
}
resetPositions()

/** Split a label into lines that fit in the box. */
function wrap(text: string): string[] {
  const max = Math.max(6, Math.floor((props.boxWidth - 2 * PAD) / CHAR))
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

/** Point where the line from the centre of `a` to the centre of `b` leaves box `a`. */
function border(a: Box, b: Box, gap = 0) {
  const pa = pos.get(a.id)!
  const pb = pos.get(b.id)!
  const dx = pb.x - pa.x
  const dy = pb.y - pa.y
  if (!dx && !dy)
    return { x: pa.x, y: pa.y }
  const s = Math.min(
    dx ? (a.w / 2 + gap) / Math.abs(dx) : Number.POSITIVE_INFINITY,
    dy ? (a.h / 2 + gap) / Math.abs(dy) : Number.POSITIVE_INFINITY,
  )
  return { x: pa.x + dx * s, y: pa.y + dy * s }
}

function draw() {
  if (!svg.value)
    return
  const boxes = new Map<string, Box>(props.nodes.map((n) => {
    const lines = wrap(t(n.en, n.es))
    return [n.id, { ...n, lines, w: props.boxWidth, h: lines.length * LINE + 2 * PAD }]
  }))
  const links = props.links.filter(l => boxes.has(l.from) && boxes.has(l.to))

  const root = select(svg.value)
  root.selectAll('*').remove()
  root.append('defs').append('marker')
    .attr('id', marker).attr('viewBox', '0 0 10 10').attr('refX', 9).attr('refY', 5)
    .attr('markerWidth', 7).attr('markerHeight', 7).attr('orient', 'auto-start-reverse')
    .append('path').attr('d', 'M0 0 L10 5 L0 10z').attr('class', 'dd-head')

  const linkGroup = root.append('g')
  const paths = linkGroup.selectAll('line').data(links).join('line')
    .attr('class', 'dd-link').attr('marker-end', `url(#${marker})`)
  const labels = linkGroup.selectAll('text').data(links.filter(l => l.en)).join('text')
    .attr('class', 'dd-link-label').attr('text-anchor', 'middle').attr('dy', -4)
    .text(l => t(l.en!, l.es ?? l.en!))

  function update() {
    paths.each(function (l) {
      const a = boxes.get(l.from)!
      const b = boxes.get(l.to)!
      const p = border(a, b)
      const q = border(b, a, 2)
      select(this).attr('x1', p.x).attr('y1', p.y).attr('x2', q.x).attr('y2', q.y)
    })
    labels.attr('x', l => (pos.get(l.from)!.x + pos.get(l.to)!.x) / 2)
      .attr('y', l => (pos.get(l.from)!.y + pos.get(l.to)!.y) / 2)
    nodes.attr('transform', b => `translate(${pos.get(b.id)!.x},${pos.get(b.id)!.y})`)
  }

  const nodes = root.append('g').selectAll('g').data([...boxes.values()]).join('g')
    .attr('class', b => `dd-node dd-${b.kind ?? 'step'}`)
    .attr('data-node', b => b.id)
  nodes.append('rect')
    .attr('x', b => -b.w / 2).attr('y', b => -b.h / 2)
    .attr('width', b => b.w).attr('height', b => b.h).attr('rx', 6)
  nodes.append('text').attr('text-anchor', 'middle')
    .selectAll('tspan').data(b => b.lines.map((line, i) => ({ line, y: (i - (b.lines.length - 1) / 2) * LINE + 4.5 })))
    .join('tspan').attr('x', 0).attr('y', d => d.y).text(d => d.line)

  nodes.call(drag<SVGGElement, Box>()
    .subject((_, b) => pos.get(b.id)!)
    .on('start', function () { select(this).raise().classed('dd-dragging', true) })
    .on('drag', (event, b) => {
      pos.set(b.id, {
        x: Math.max(b.w / 2, Math.min(props.width - b.w / 2, event.x)),
        y: Math.max(b.h / 2, Math.min(props.height - b.h / 2, event.y)),
      })
      update()
    })
    .on('end', function () { select(this).classed('dd-dragging', false) }))

  root.on('dblclick', (event) => {
    if (event.target === svg.value) {
      resetPositions()
      update()
    }
  })
  update()
}

onMounted(draw)
watch(lang, draw)
watch(() => [props.nodes, props.links], () => { resetPositions(); draw() }, { deep: true })
</script>

<template>
  <svg
    ref="svg" class="drag-diagram" data-drag-diagram data-no-zoom-pan
    :viewBox="`0 0 ${width} ${height}`" :style="{ aspectRatio: `${width} / ${height}` }"
  />
</template>

<style>
.drag-diagram { width: 100%; height: auto; font-size: 13px; user-select: none; }
.drag-diagram .dd-node { cursor: grab; }
.drag-diagram .dd-node.dd-dragging { cursor: grabbing; }
.drag-diagram .dd-node rect { stroke-width: 1.2; filter: drop-shadow(1px 2px 2px rgba(0, 0, 0, 0.15)); }
.drag-diagram .dd-node text { fill: #333; }
.drag-diagram .dd-step rect { fill: #ececff; stroke: #9370db; }
.drag-diagram .dd-data rect { fill: #ffffde; stroke: #aaaa33; }
.drag-diagram .dd-model rect { fill: #dcf0f4; stroke: #31849b; stroke-width: 2; }
.drag-diagram .dd-human rect { fill: #fde9d9; stroke: #d0782a; }
.drag-diagram .dd-link { stroke: #555; stroke-width: 1.3; }
.drag-diagram .dd-head { fill: #555; }
.drag-diagram .dd-link-label { font-size: 11px; fill: #555; paint-order: stroke; stroke: white; stroke-width: 4px; }
</style>
