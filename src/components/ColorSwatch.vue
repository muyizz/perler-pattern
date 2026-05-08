<template>
  <view class="swatch" :class="{ active: active }" @tap="$emit('tap')">
    <view class="swatch-color" :style="{ backgroundColor: color.hex }" />
    <view class="swatch-info">
      <text class="swatch-name">{{ color.nameZh || color.name }}</text>
      <text class="swatch-hex">{{ color.hex }}</text>
    </view>
    <slot name="actions" />
  </view>
</template>

<script setup lang="ts">
import type { BeadColor } from '@/types'

defineProps<{
  color: BeadColor
  active?: boolean
}>()

defineEmits<{
  tap: []
}>()
</script>

<style scoped>
.swatch {
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding: 12rpx 16rpx;
  border-radius: 12rpx;
  background: #fff;
}
.swatch.active {
  background: #fff0f0;
  border: 2rpx solid #ff6b6b;
}
.swatch-color {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  border: 2rpx solid #e0e0e0;
  flex-shrink: 0;
}
.swatch-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.swatch-name {
  font-size: 28rpx;
  color: #333;
}
.swatch-hex {
  font-size: 22rpx;
  color: #999;
}
</style>
