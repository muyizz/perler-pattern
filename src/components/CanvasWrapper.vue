<template>
  <canvas
    :canvas-id="canvasId"
    :style="{
      position: 'fixed',
      left: '-9999px',
      top: '0',
      width: canvasWidth + 'px',
      height: canvasHeight + 'px',
    }"
  />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    canvasId?: string
    canvasWidth?: number
    canvasHeight?: number
  }>(),
  {
    canvasId: 'processor',
    canvasWidth: 100,
    canvasHeight: 100,
  }
)
</script>
