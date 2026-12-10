<script setup lang="ts">
withDefaults(defineProps<{ width?: number, color?: string }>(), {
  width: 90,
  color: 'var(--wb-ink)',
})
</script>

<template>
  <svg :width="width" height="40" :viewBox="`0 0 ${width} 40`" fill="none" class="shrink-0">
    <path
      :d="`M 4 22 Q ${width / 2} 10 ${width - 6} 20`"
      :stroke="color" stroke-width="2.5" stroke-linecap="round"
    />
    <path
      :d="`M ${width - 18} 11 L ${width - 5} 20 L ${width - 19} 28`"
      :stroke="color" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"
    />
  </svg>
</template>
