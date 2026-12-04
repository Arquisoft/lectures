<script setup lang="ts">
// Small dependency graph used to explain the CCD metric.
// With `cycle`, an extra edge E → A closes a cycle (highlighted in red).
withDefaults(defineProps<{ cycle?: boolean }>(), { cycle: false })

const pos: Record<string, [number, number]> = {
  A: [110, 15], B: [60, 60], C: [160, 60], D: [30, 105], E: [90, 105], F: [140, 105], G: [190, 105],
}
const edges: [string, string][] = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F'], ['C', 'G'], ['C', 'E']]
</script>

<template>
  <svg viewBox="0 0 220 125" class="dep">
    <defs>
      <marker id="dep-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#333" /></marker>
      <marker id="dep-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#d22" /></marker>
    </defs>
    <path v-for="[u, v] in edges" :key="u + v" :d="`M${pos[u][0]} ${pos[u][1] + 8} L${pos[v][0]} ${pos[v][1] - 9}`" class="e" marker-end="url(#dep-a)" />
    <path v-if="cycle" d="M86 96 C 60 60, 80 20, 101 15" class="e cyc" marker-end="url(#dep-r)" />
    <g v-for="(p, k) in pos" :key="k">
      <rect :x="p[0] - 9" :y="p[1] - 8" width="18" height="16" />
      <text :x="p[0]" :y="p[1] + 4" text-anchor="middle">{{ k }}</text>
    </g>
  </svg>
</template>

<style scoped>
.dep { font-family: Georgia, serif; }
.e { stroke: #333; stroke-width: 1; fill: none; }
.e.cyc { stroke: #d22; stroke-width: 1.5; }
rect { fill: #6e6aaa; stroke: #444; }
text { font-size: 9px; fill: white; }
</style>
