<script setup lang="ts">
// ISO/IEC 25010 quality model as a two-part tree (product quality + quality in use).
// Shared by several lectures; labels follow the current language.
import { t } from '../composables/useLang'

const product = [
  ['Functional suitability', 'Adecuación funcional'],
  ['Performance efficiency', 'Eficiencia de desempeño'],
  ['Compatibility', 'Compatibilidad'],
  ['Usability', 'Usabilidad'],
  ['Reliability', 'Fiabilidad'],
  ['Security', 'Seguridad'],
  ['Maintainability', 'Mantenibilidad'],
  ['Portability', 'Portabilidad'],
] as const
const inUse = [
  ['Effectiveness', 'Efectividad'],
  ['Efficiency', 'Eficiencia'],
  ['Satisfaction', 'Satisfacción'],
  ['Freedom from risk', 'Ausencia de riesgo'],
  ['Context coverage', 'Cobertura de contexto'],
] as const
</script>

<template>
  <div class="iso-tree">
    <div class="root">{{ t('Product Quality', 'Calidad del producto') }}</div>
    <div class="leaves">
      <div v-for="[en, es] in product" :key="en">{{ t(en, es) }}</div>
    </div>
    <div class="root second">{{ t('Quality in use', 'Calidad en uso') }}</div>
    <div class="leaves">
      <div v-for="[en, es] in inUse" :key="en">{{ t(en, es) }}</div>
    </div>
  </div>
</template>

<style scoped>
.iso-tree { display: flex; flex-direction: column; align-items: center; font-family: Georgia, serif; font-size: 0.65rem; margin-top: 0.5rem; }
.root, .leaves > div { background: #5c5a9c; color: white; text-align: center; padding: 0.25rem 0.4rem; border: 1px solid #333; }
.root { font-size: 0.75rem; margin-bottom: 1.1rem; position: relative; }
.root.second { margin-top: 1.5rem; }
.root::after { content: ''; position: absolute; left: 50%; top: 100%; height: 1.1rem; border-left: 1px solid #333; }
.leaves { display: flex; gap: 0.5rem; border-top: 1px solid #333; padding-top: 0.6rem; }
.leaves > div { width: 5.6rem; display: flex; align-items: center; justify-content: center; }
</style>
