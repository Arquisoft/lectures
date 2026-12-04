<script setup lang="ts">
// Git local areas (working directory → index → history) and, with `remote`,
// the remote repository with clone/fetch/pull/push.
import { t } from '../composables/useLang'

withDefaults(defineProps<{ remote?: boolean }>(), { remote: false })
</script>

<template>
  <div class="git-areas" :class="{ remote }" style="position: relative">
    <div class="area wd">
      <svg viewBox="0 0 30 36"><path d="M2 6 H20 L28 14 V34 H2 Z" /><path d="M5 3 H22 L30 11" class="back" /></svg>
      <span>{{ t('Local working directory', 'Directorio de trabajo local') }}</span>
    </div>
    <div class="ops">
      <div>add →</div>
      <div>← rm</div>
    </div>
    <div class="area idx">
      <div class="circle" />
      <span>{{ t('Index / stage area', 'Index / stage') }}</span>
    </div>
    <div class="ops"><div>commit →</div></div>
    <div class="area hist">
      <div class="stack"><i /><i /><i /><b>HEAD</b></div>
      <span>{{ t('Project history (commits)', 'Historial del proyecto (commits)') }}</span>
    </div>
    <template v-if="remote">
      <div class="ops rem">
        <div>push →</div>
        <div>← clone<br>fetch<br>pull</div>
      </div>
      <div class="area repo">
        <svg viewBox="0 0 40 40"><ellipse cx="20" cy="6" rx="18" ry="5" /><path d="M2 6 V34 A18 5 0 0 0 38 34 V6" /></svg>
        <span>{{ t('Remote repository', 'Repositorio remoto') }}<br><code>origin</code></span>
      </div>
      <div class="machine">{{ t('Local machine', 'Máquina local') }}</div>
    </template>
  </div>
</template>

<style scoped>
.git-areas { display: flex; align-items: flex-start; gap: 0.4rem; font-family: Georgia, serif; font-size: 0.62rem; text-align: center; padding-bottom: 1.4rem; }
.area { display: flex; flex-direction: column; align-items: center; width: 5.5rem; }
.area svg { width: 2.6rem; height: 3rem; }
.wd svg path { fill: #eee; stroke: #777; }
.wd svg .back { fill: none; }
.circle { width: 2.4rem; height: 2.4rem; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #bfe8f8, #39b4e2); margin: 0.3rem 0; }
.stack { border: 1.5px solid #888; border-radius: 0.4rem; padding: 0.2rem 0.3rem; display: flex; flex-direction: column; align-items: center; gap: 0.25rem; background: #f4f4f4; }
.stack i { width: 0.9rem; height: 0.9rem; border-radius: 50%; background: #7fd0ef; display: block; }
.stack b { font-size: 0.45rem; border: 1px solid #555; padding: 0 0.1rem; }
.ops { display: flex; flex-direction: column; gap: 0.4rem; padding-top: 1rem; font-family: monospace; font-size: 0.6rem; }
.ops.rem { padding-top: 0.2rem; }
.repo svg ellipse, .repo svg path { fill: #4cc3f0; stroke: #2a8fbf; }
.repo code { font-size: 0.6rem; }
.machine { position: absolute; left: 0; bottom: 0; width: 23.5rem; border-top: 1px solid #555; padding-top: 0.1rem; }
</style>
