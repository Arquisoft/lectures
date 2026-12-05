<!-- Slide number in the bottom-right corner, except on the cover. -->
<template>
  <div
    v-if="$nav.currentLayout !== 'lecture-cover'"
    class="asw-page-number"
  >
    {{ $nav.currentPage }}
  </div>
  <AutomationHooks />
</template>

<style>
.asw-page-number {
  position: absolute;
  bottom: 0.5rem;
  right: 0.9rem;
  font-size: 0.6rem;
  opacity: 0.6;
}
</style>
