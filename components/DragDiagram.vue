<script setup lang="ts">
// Box-and-arrow diagram drawn with D3. The viewer can drag the boxes and the
// groups. Double-click the background to put the boxes back.
//
//   <DragDiagram :height="240" :nodes="[
//     { id: 'a', en: 'Training data', es: 'Datos de entrenamiento', x: 90, y: 60, kind: 'data' },
//     { id: 'b', en: 'Model', es: 'Modelo', x: 300, y: 60, kind: 'model' },
//   ]" :links="[{ from: 'a', to: 'b', en: 'train', es: 'entrenar' }]" />
//
// Nodes
//   x, y: centre of a box, in diagram units (the diagram is `width` units wide)
//   w:    optional box width (default `box-width`)
//   kind: the colour and the icon of the box. One kind for one concept:
//         step (default, no icon): a component, module or process step
//         model, agent, prompt, context: AI concepts
//         data (documents, databases, stores), human, tool, decision, result
//         connector (pipe, bus, channel, broker), interface (port, stub,
//         adapter, API), network, device (client), server, code (a program),
//         start (start or end of a flow)
//   focus: true: highlight the box (the topic of the slide)
// Links
//   from, to: node ids; en, es: optional label
//   both: arrow heads at the two ends; dashed: dashed line
//   connector: draw the link as a thick connector (a pipe, a bus)
//   arrow: false: a line with no arrow head
//   tree: a curve from the side of one box to the facing side of the other (mind maps, trees)
//   curve: bend the line (positive or negative distance, in diagram units)
// Groups (optional)
//   { id, en, es, nodes: ['a', 'b'] }: a frame with a title around the nodes
//   `nodes` can also contain the id of another group: the frame then goes
//   around that group (nested groups, for example a system and its subsystems)
// A legend shows the kinds in the diagram. Use :legend="false" to hide it.
// Keep the markdown attribute without blank lines.
import { useNav } from '@slidev/client'
import { drag, select } from 'd3'
import { computed, onMounted, ref, watch } from 'vue'
import { lang, t } from '../composables/useLang'

interface DiagramNode { id: string, en: string, es: string, x: number, y: number, w?: number, kind?: string, focus?: boolean }
interface DiagramLink { from: string, to: string, en?: string, es?: string, both?: boolean, dashed?: boolean, curve?: number, connector?: boolean, arrow?: boolean, tree?: boolean }
interface DiagramGroup { id: string, en: string, es: string, nodes: string[] }
interface Box extends DiagramNode { w: number, h: number, lines: string[], kind: string }
interface Point { x: number, y: number }

const props = withDefaults(defineProps<{
  nodes: DiagramNode[]
  links?: DiagramLink[]
  groups?: DiagramGroup[]
  width?: number
  height?: number
  boxWidth?: number
  legend?: boolean
}>(), { links: () => [], groups: () => [], width: 900, height: 260, boxWidth: 140, legend: true })

/** Icons: stroke-only paths in a 24 × 24 box. */
const ICONS: Record<string, string> = {
  model: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.6 7.4l3.3 3M6.6 16.6l3.3-3M17.4 7.4l-3.3 3M17.4 16.6l-3.3-3"/>',
  agent: '<rect x="4" y="8" width="16" height="12" rx="2.5"/><path d="M12 8V4.5"/><circle cx="12" cy="3.5" r="1.2"/><circle cx="9" cy="14" r="1.3"/><circle cx="15" cy="14" r="1.3"/>',
  prompt: '<path d="M4 4h16v12H10l-5 4.5V16H4z"/><path d="M8 8.5h8M8 12h5"/>',
  context: '<path d="M12 3l9 4.5-9 4.5-9-4.5z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16.5l9 4.5 9-4.5"/>',
  data: '<ellipse cx="12" cy="5" rx="8" ry="2.8"/><path d="M4 5v14c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8V5"/><path d="M4 12c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8"/>',
  human: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  decision: '<path d="M12 2l10 10-10 10L2 12z"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3 2.2c-.6.3-.8.7-.8 1.4M12 16.2v.3"/>',
  result: '<path d="M6 2.5h8.5L19 7v14.5H6z"/><path d="M14.5 2.5V7H19"/><path d="M9 14l2.2 2.2L15.5 12"/>',
  connector: '<path d="M2 9h20M2 15h20"/><path d="M6 6l-3 3 3 3M18 12l3 3-3 3"/>',
  interface: '<path d="M9 3v5M15 3v5"/><path d="M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v3"/>',
  network: '<path d="M7 19h10.5a4.5 4.5 0 0 0 .7-8.9A6 6 0 0 0 6.6 9.2 5 5 0 0 0 7 19z"/>',
  device: '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20M9 15l-1 4M15 15l1 4"/>',
  server: '<rect x="4" y="3" width="16" height="7" rx="1.5"/><rect x="4" y="14" width="16" height="7" rx="1.5"/><path d="M8 6.5h.01M8 17.5h.01M12 6.5h5M12 17.5h5"/>',
  code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
  start: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
}
const KIND_NAMES: Record<string, [string, string]> = {
  model: ['Model', 'Modelo'],
  agent: ['Agent', 'Agente'],
  prompt: ['Prompt', 'Prompt'],
  context: ['Context', 'Contexto'],
  data: ['Data', 'Datos'],
  human: ['Person', 'Persona'],
  tool: ['Tool', 'Herramienta'],
  decision: ['Decision', 'Decisión'],
  result: ['Result', 'Resultado'],
  connector: ['Connector', 'Conector'],
  interface: ['Interface', 'Interfaz'],
  network: ['Network', 'Red'],
  device: ['Client device', 'Dispositivo cliente'],
  server: ['Server', 'Servidor'],
  code: ['Program', 'Programa'],
  start: ['Start or end', 'Inicio o fin'],
  step: ['Component or step', 'Componente o paso'],
}
const ICON = 16 // icon size in the box
const ICON_GAP = 6
const LINE = 16
const PAD = 10
const CHAR = 7.1 // average width of a character at 13px
const GROUP_PAD = 12
const GROUP_TITLE = 18

// No drag hint in the PDF export.
const { isPrintMode } = useNav()
const svg = ref<SVGSVGElement>()
const uid = Math.random().toString(36).slice(2, 8)
const kindOf = (n: DiagramNode) => (n.kind && n.kind in KIND_NAMES ? n.kind : 'step')
const kinds = computed(() => Object.keys(KIND_NAMES).filter(k => props.nodes.some(n => kindOf(n) === k)
  || (k === 'connector' && props.links.some(l => l.connector))))

// Current positions. They survive a language change, not a page reload.
const pos = new Map<string, Point>()
function resetPositions() {
  for (const n of props.nodes)
    pos.set(n.id, { x: n.x, y: n.y })
}
resetPositions()

/** Split a label into lines that fit in a box of width `w`. */
function wrap(text: string, w: number, icon: boolean): string[] {
  const room = w - 2 * PAD - (icon ? ICON + ICON_GAP : 0)
  const max = Math.max(5, Math.floor(room / CHAR))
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

/** Point where the line from the centre `c` of box `b` towards `p` leaves the box. */
function clip(b: Box, c: Point, p: Point, gap = 0): Point {
  const dx = p.x - c.x
  const dy = p.y - c.y
  if (!dx && !dy)
    return c
  const s = Math.min(
    dx ? (b.w / 2 + gap) / Math.abs(dx) : Number.POSITIVE_INFINITY,
    dy ? (b.h / 2 + gap) / Math.abs(dy) : Number.POSITIVE_INFINITY,
  )
  return { x: c.x + dx * s, y: c.y + dy * s }
}

function draw() {
  if (!svg.value)
    return
  const boxes = new Map<string, Box>(props.nodes.map((n) => {
    const kind = kindOf(n)
    const w = n.w ?? props.boxWidth
    const lines = wrap(t(n.en, n.es), w, kind !== 'step')
    return [n.id, { ...n, kind, lines, w, h: Math.max(36, lines.length * LINE + 2 * PAD) }]
  }))
  const links = props.links.filter(l => boxes.has(l.from) && boxes.has(l.to))
  const groupIds = new Set(props.groups.map(g => g.id))
  const byId = new Map(props.groups.map(g => [g.id, g]))
  // All the boxes inside a group, also the boxes of its nested groups.
  const boxesOf = (g: DiagramGroup, seen = new Set<string>()): string[] => {
    seen.add(g.id)
    return g.nodes.flatMap(id => (groupIds.has(id) && !seen.has(id) ? boxesOf(byId.get(id)!, seen) : boxes.has(id) ? [id] : []))
  }
  const depthOf = (g: DiagramGroup): number => {
    const parent = props.groups.find(p => p.id !== g.id && p.nodes.includes(g.id))
    return parent ? 1 + depthOf(parent) : 0
  }
  // Outer frames first, so that the inner frames are drawn on top of them.
  const groups = props.groups
    .map(g => ({ ...g, members: boxesOf(g), subgroups: g.nodes.filter(id => groupIds.has(id) && id !== g.id), depth: depthOf(g) }))
    .filter(g => g.members.length)
    .sort((a, b) => a.depth - b.depth)
  const frameBox = new Map<string, { x0: number, y0: number, x1: number, y1: number }>()

  const root = select(svg.value)
  root.selectAll('*').remove()
  root.append('defs').append('marker')
    .attr('id', `dd-arrow-${uid}`).attr('viewBox', '0 0 10 10').attr('refX', 9).attr('refY', 5)
    .attr('markerUnits', 'userSpaceOnUse').attr('markerWidth', 10).attr('markerHeight', 10)
    .attr('orient', 'auto-start-reverse')
    .append('path').attr('d', 'M0 0 L10 5 L0 10z').attr('class', 'dd-head')

  // Groups: a frame around their nodes, under the links and the boxes.
  const frames = root.append('g').selectAll('g').data(groups).join('g').attr('class', 'dd-group')
    .attr('data-group', g => g.id)
  frames.append('rect').attr('rx', 10)
  frames.append('text').attr('class', 'dd-group-title').text(g => t(g.en, g.es))

  const linkGroup = root.append('g')
  const paths = linkGroup.selectAll('path').data(links).join('path')
    .attr('class', l => `dd-link${l.dashed ? ' dd-dashed' : ''}${l.connector ? ' dd-connector-link' : ''}`)
    .attr('marker-end', l => (l.arrow === false ? null : `url(#dd-arrow-${uid})`))
    .attr('marker-start', l => (l.both ? `url(#dd-arrow-${uid})` : null))
  const labelled = links.filter(l => l.en)
  const labels = linkGroup.selectAll('text').data(labelled).join('text')
    .attr('class', 'dd-link-label').attr('text-anchor', 'middle').attr('dy', 4)
    .text(l => t(l.en!, l.es ?? l.en!))
  const labelPos = new Map<DiagramLink, Point>()

  const nodes = root.append('g').selectAll('g').data([...boxes.values()]).join('g')
    .attr('class', b => `dd-node dd-${b.kind}${b.focus ? ' dd-focus' : ''}`)
    .attr('data-node', b => b.id)
  nodes.append('rect')
    .attr('x', b => -b.w / 2).attr('y', b => -b.h / 2)
    .attr('width', b => b.w).attr('height', b => b.h).attr('rx', b => (b.kind === 'decision' || b.kind === 'start' ? Math.min(18, b.h / 2) : 6))
  nodes.filter(b => b.kind in ICONS).append('g').attr('class', 'dd-icon')
    .attr('transform', b => `translate(${-b.w / 2 + PAD - 2},${-ICON / 2}) scale(${ICON / 24})`)
    .html(b => ICONS[b.kind])
  nodes.append('text').attr('text-anchor', 'middle')
    .selectAll('tspan').data(b => b.lines.map((line, i) => ({
      line,
      x: b.kind in ICONS ? (ICON + ICON_GAP - 4) / 2 : 0,
      y: (i - (b.lines.length - 1) / 2) * LINE + 4.5,
    })))
    .join('tspan').attr('x', d => d.x).attr('y', d => d.y).text(d => d.line)

  function update() {
    paths.attr('d', (l) => {
      const a = boxes.get(l.from)!
      const b = boxes.get(l.to)!
      const pa = pos.get(l.from)!
      const pb = pos.get(l.to)!
      const gapStart = l.both ? 2 : 0
      if (l.tree) {
        const dir = pb.x >= pa.x ? 1 : -1
        const p = { x: pa.x + dir * (a.w / 2 + gapStart), y: pa.y }
        const q = { x: pb.x - dir * (b.w / 2 + (l.arrow === false ? 0 : 2)), y: pb.y }
        const mx = (p.x + q.x) / 2
        labelPos.set(l, { x: mx, y: (p.y + q.y) / 2 })
        return `M${p.x},${p.y} C${mx},${p.y} ${mx},${q.y} ${q.x},${q.y}`
      }
      if (l.curve) {
        const dx = pb.x - pa.x
        const dy = pb.y - pa.y
        const len = Math.hypot(dx, dy) || 1
        const c = { x: (pa.x + pb.x) / 2 - dy / len * l.curve, y: (pa.y + pb.y) / 2 + dx / len * l.curve }
        const p = clip(a, pa, c, gapStart)
        const q = clip(b, pb, c, 2)
        labelPos.set(l, { x: 0.25 * p.x + 0.5 * c.x + 0.25 * q.x, y: 0.25 * p.y + 0.5 * c.y + 0.25 * q.y })
        return `M${p.x},${p.y} Q${c.x},${c.y} ${q.x},${q.y}`
      }
      const p = clip(a, pa, pb, gapStart)
      const q = clip(b, pb, pa, 2)
      labelPos.set(l, { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 })
      return `M${p.x},${p.y} L${q.x},${q.y}`
    })
    labels.attr('x', l => labelPos.get(l)!.x).attr('y', l => labelPos.get(l)!.y)
    nodes.attr('transform', b => `translate(${pos.get(b.id)!.x},${pos.get(b.id)!.y})`)
    // Inner frames first, because an outer frame goes around them.
    frameBox.clear()
    for (const g of [...groups].reverse()) {
      const parts = [
        ...g.nodes.filter(id => boxes.has(id)).map((id) => {
          const b = boxes.get(id)!
          const p = pos.get(id)!
          return { x0: p.x - b.w / 2, y0: p.y - b.h / 2, x1: p.x + b.w / 2, y1: p.y + b.h / 2 }
        }),
        ...g.subgroups.map(id => frameBox.get(id)).filter(f => f !== undefined),
      ]
      frameBox.set(g.id, {
        x0: Math.min(...parts.map(f => f.x0)) - GROUP_PAD,
        x1: Math.max(...parts.map(f => f.x1)) + GROUP_PAD,
        y0: Math.min(...parts.map(f => f.y0)) - GROUP_PAD - GROUP_TITLE,
        y1: Math.max(...parts.map(f => f.y1)) + GROUP_PAD,
      })
    }
    frames.each(function (g) {
      const { x0, x1, y0, y1 } = frameBox.get(g.id)!
      const frame = select(this)
      frame.select('rect').attr('x', x0).attr('y', y0).attr('width', x1 - x0).attr('height', y1 - y0)
      frame.select('text').attr('x', x0 + 10).attr('y', y0 + 15)
    })
  }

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

  // Drag a group: move all its boxes, and keep them in the diagram.
  frames.call(drag<SVGGElement, (typeof groups)[number]>()
    .on('drag', (event, g) => {
      const bs = g.members.map(id => ({ id, b: boxes.get(id)!, p: pos.get(id)! }))
      const dx = Math.max(...bs.map(({ b, p }) => b.w / 2 - p.x), Math.min(...bs.map(({ b, p }) => props.width - b.w / 2 - p.x), event.dx))
      const dy = Math.max(...bs.map(({ b, p }) => b.h / 2 - p.y), Math.min(...bs.map(({ b, p }) => props.height - b.h / 2 - p.y), event.dy))
      for (const { id, p } of bs)
        pos.set(id, { x: p.x + dx, y: p.y + dy })
      update()
    }))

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
watch(() => [props.nodes, props.links, props.groups], () => { resetPositions(); draw() }, { deep: true })
</script>

<template>
  <div class="drag-diagram-box" data-no-zoom-pan>
    <svg
      ref="svg" class="drag-diagram" data-drag-diagram
      :viewBox="`0 0 ${width} ${height}`" :style="{ aspectRatio: `${width} / ${height}` }"
    />
    <div class="dd-footer">
      <div v-if="legend" class="dd-legend">
        <span v-for="k in kinds" :key="k" :class="`dd-legend-item dd-${k}`">
          <svg v-if="ICONS[k]" viewBox="0 0 24 24" class="dd-icon" v-html="ICONS[k]" />
          <span v-else class="dd-swatch" />
          {{ t(KIND_NAMES[k][0], KIND_NAMES[k][1]) }}
        </span>
      </div>
      <div v-if="!isPrintMode" class="dd-hint">
        {{ t('Drag the boxes to move them', 'Arrastra las cajas para moverlas') }}
      </div>
    </div>
  </div>
</template>

<style>
.drag-diagram { display: block; width: 100%; height: auto; font-size: 13px; user-select: none; }
.drag-diagram .dd-node { cursor: grab; }
.drag-diagram .dd-node.dd-dragging { cursor: grabbing; }
.drag-diagram .dd-node rect { stroke-width: 1.3; filter: drop-shadow(1px 2px 2px rgba(0, 0, 0, 0.15)); }
.drag-diagram .dd-node text { fill: #222; }
.drag-diagram .dd-icon, .dd-legend .dd-icon { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

/* One colour for each kind of box. Keep these in step with the legend. */
.dd-step { --dd-fill: #ede9fe; --dd-stroke: #7c3aed; }
.dd-model { --dd-fill: #dbeafe; --dd-stroke: #1d4ed8; }
.dd-agent { --dd-fill: #e0e7ff; --dd-stroke: #4338ca; }
.dd-prompt { --dd-fill: #dcfce7; --dd-stroke: #15803d; }
.dd-context { --dd-fill: #cffafe; --dd-stroke: #0e7490; }
.dd-data { --dd-fill: #fef9c3; --dd-stroke: #a16207; }
.dd-human { --dd-fill: #ffedd5; --dd-stroke: #c2410c; }
.dd-tool { --dd-fill: #fce7f3; --dd-stroke: #be185d; }
.dd-decision { --dd-fill: #f1f5f9; --dd-stroke: #475569; }
.dd-result { --dd-fill: #ccfbf1; --dd-stroke: #0f766e; }
.dd-connector { --dd-fill: #f3e8dc; --dd-stroke: #92400e; }
.dd-interface { --dd-fill: #ecfccb; --dd-stroke: #4d7c0f; }
.dd-network { --dd-fill: #ffe4e6; --dd-stroke: #be123c; }
.dd-device { --dd-fill: #fae8ff; --dd-stroke: #a21caf; }
.dd-server { --dd-fill: #e7e5e4; --dd-stroke: #44403c; }
.dd-code { --dd-fill: #f9fafb; --dd-stroke: #1f2937; }
.dd-start { --dd-fill: #e5e7eb; --dd-stroke: #374151; }
.drag-diagram .dd-node rect { fill: var(--dd-fill); stroke: var(--dd-stroke); }
.drag-diagram .dd-model rect, .drag-diagram .dd-agent rect { stroke-width: 2.2; }
.drag-diagram .dd-decision rect { stroke-dasharray: 5 3; }
.drag-diagram .dd-focus rect { stroke: #d97706; stroke-width: 3.5; filter: drop-shadow(0 0 6px rgba(245, 158, 11, 0.8)); }
.drag-diagram .dd-icon { stroke: var(--dd-stroke); }

.drag-diagram .dd-group { cursor: move; }
.drag-diagram .dd-group rect { fill: #f8fafc; stroke: #94a3b8; stroke-width: 1.2; stroke-dasharray: 6 4; }
.drag-diagram .dd-group-title { font-size: 12px; font-weight: bold; fill: #475569; }
.drag-diagram .dd-link { fill: none; stroke: #555; stroke-width: 1.4; }
.drag-diagram .dd-link.dd-dashed { stroke-dasharray: 5 4; }
.drag-diagram .dd-link.dd-connector-link { stroke: #92400e; stroke-width: 5; stroke-opacity: 0.75; }
.drag-diagram .dd-code text { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; }
.drag-diagram .dd-head { fill: #555; }
.drag-diagram .dd-link-label { font-size: 11.5px; fill: #444; paint-order: stroke; stroke: white; stroke-width: 4px; stroke-linejoin: round; }

.dd-footer { display: flex; justify-content: space-between; align-items: center; gap: 1rem; font-size: 11px; color: #555; margin-top: 2px; }
.dd-legend { display: flex; flex-wrap: wrap; gap: 0.2rem 0.9rem; }
.dd-legend-item { display: inline-flex; align-items: center; gap: 0.25rem; }
.dd-legend .dd-icon { width: 14px; height: 14px; stroke: var(--dd-stroke); }
.dd-swatch { display: inline-block; width: 12px; height: 10px; border-radius: 2px; background: var(--dd-fill); border: 1.3px solid var(--dd-stroke); }
.dd-hint { margin-left: auto; opacity: 0.7; white-space: nowrap; }
</style>
