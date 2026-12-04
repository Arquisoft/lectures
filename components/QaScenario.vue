<script setup lang="ts">
/**
 * Quality attribute scenario diagram:
 *   Source → Stimulus → Artifact (Environment) → Response → Response measure
 *
 * Box titles are translated automatically. Optional named slots add the
 * concrete values under each title (use <T> or <En>/<Es> inside them):
 *
 *   <QaScenario>
 *     <template #source><T en="Clients" es="Clientes" /></template>
 *     ...
 *   </QaScenario>
 *
 * Slots: source, stimulus, artifact, environment, response, measure
 */
import { t } from '../composables/useLang'

withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
</script>

<template>
  <div class="qa" :class="{ compact }">
    <div class="node source">
      <svg viewBox="0 0 40 44" class="person"><circle cx="20" cy="11" r="10" /><path d="M2 44 C2 26 38 26 38 44 Z" /></svg>
      <div class="title">{{ t('Source', 'Fuente') }}</div>
      <div class="value"><slot name="source" /></div>
    </div>
    <div class="edge">
      <div class="title">{{ t('Stimulus', 'Estímulo') }}</div>
      <div class="arrow" />
      <div class="value"><slot name="stimulus" /></div>
    </div>
    <div class="node">
      <div class="box">
        <div class="title">{{ t('Artifact', 'Artefacto') }}</div>
        <div class="value"><slot name="artifact" /></div>
      </div>
      <div class="title">{{ t('Environment', 'Entorno') }}</div>
      <div class="value"><slot name="environment" /></div>
    </div>
    <div class="edge">
      <div class="title">{{ t('Response', 'Respuesta') }}</div>
      <div class="arrow" />
      <div class="value"><slot name="response" /></div>
    </div>
    <div class="node">
      <div class="box rounded">
        <div class="title">{{ t('Response measure', 'Medida de la respuesta') }}</div>
        <div class="value"><slot name="measure" /></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.qa {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 0.3rem;
  font-family: Georgia, serif;
  font-size: 0.8rem;
  text-align: center;
}
.qa.compact { font-size: 0.62rem; }
.node { display: flex; flex-direction: column; align-items: center; min-width: 6rem; }
.person { width: 2.6rem; height: 2.8rem; fill: #eee; stroke: #555; stroke-width: 1.2; }
.box {
  border: 1.5px solid #555;
  background: linear-gradient(180deg, #fff, #ddd);
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  padding: 0.4rem 0.6rem;
  min-width: 6rem;
  margin-bottom: 0.2rem;
}
.box.rounded { border-radius: 0.7rem; }
.edge { display: flex; flex-direction: column; align-items: center; min-width: 6rem; padding-top: 1rem; }
.arrow {
  width: 100%; height: 0.9rem; background: #4f4c9f;
  clip-path: polygon(0 35%, 85% 35%, 85% 0, 100% 50%, 85% 100%, 85% 65%, 0 65%);
}
.value { font-style: italic; font-size: 0.85em; line-height: 1.25; }
.value :deep(ul) { list-style: none; margin: 0; padding: 0; color: inherit; }
</style>
