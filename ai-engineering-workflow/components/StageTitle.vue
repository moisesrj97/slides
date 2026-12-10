<script setup lang="ts">
import { useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
</script>

<template>
  <div class="stage-title-slot">
    <h1 class="stage-title" :class="{ docked: $clicks >= 1 }">
      <slot />
    </h1>
  </div>
</template>

<style scoped>
.stage-title-slot {
  height: 2.3rem;
}
.stage-title {
  position: absolute;
  z-index: 10;
  left: 50%;
  top: 50%;
  margin: 0;
  white-space: nowrap;
  transform: translate(-50%, -50%) scale(1.75);
  transition: left 0.6s ease, top 0.6s ease, transform 0.6s ease;
}
.stage-title.docked {
  left: 2.5rem;
  top: 1.75rem;
  transform: translate(0, 0) scale(1);
}
</style>
