<script setup lang="ts">
// Version-control history: baseline, trunk, branches, merge and tags.
// Language-neutral apart from the labels, which follow the current language.
import { t } from '../composables/useLang'

const nodes: [string, number, number, string?][] = [
  ['1', 40, 22], ['2', 72, 50], ['3', 72, 78], ['4', 40, 104], ['5', 104, 128],
  ['6', 72, 150], ['7', 72, 172], ['8', 104, 196], ['9', 40, 222], ['10', 104, 240, 'end'],
]
</script>

<template>
  <svg viewBox="-20 0 170 262" class="vcs">
    <defs>
      <marker id="vcs-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#333" /></marker>
    </defs>
    <g class="edges">
      <path d="M40 28 V98 M40 110 V216" />
      <path d="M44 26 L68 45 M72 56 V72 M68 82 L44 100" />
      <path d="M44 108 L100 124 M100 133 L76 146 M72 156 V166 M76 177 L100 191 M104 202 V234" />
      <path d="M44 226 L60 232" class="dash" />
      <path d="M68 176 L44 218" />
    </g>
    <g v-for="[id, x, y, kind] in nodes" :key="id" :class="['node', kind]">
      <rect :x="x - 6" :y="y - 6" width="12" height="12" />
      <text :x="x" :y="y + 3" text-anchor="middle">{{ id }}</text>
    </g>
    <g class="tag"><rect x="-2" y="108" width="14" height="11" /><text x="5" y="116.5" text-anchor="middle">T1</text></g>
    <g class="tag"><rect x="-2" y="236" width="14" height="11" /><text x="5" y="244.5" text-anchor="middle">T2</text></g>
    <text x="40" y="10" text-anchor="middle" class="lbl">Baseline</text>
    <text x="34" y="62" text-anchor="end" class="lbl">Trunk</text>
    <text x="84" y="62" class="lbl">{{ t('Branches', 'Ramas') }}</text>
    <text x="-2" y="102" class="lbl">Tags</text>
    <text x="50" y="104" class="lbl">merge</text>
  </svg>
</template>

<style scoped>
.vcs { font-family: Georgia, serif; }
.edges path { stroke: #333; stroke-width: 1.2; fill: none; }
.node rect { fill: white; stroke: #2a7f8f; stroke-width: 1.2; }
.node:first-of-type rect { stroke: #000; }
.node text { font-size: 7px; fill: #333; }
.node.end rect { fill: #f08040; stroke: #c05a20; }
.node.end text { fill: white; }
.tag rect { fill: #6e6aaa; }
.tag text { font-size: 6px; fill: white; }
.lbl { font-size: 7.5px; fill: #333; }
</style>
