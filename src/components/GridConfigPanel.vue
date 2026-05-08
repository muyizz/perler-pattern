<template>
  <view class="config-panel">
    <view class="config-header">
      <text class="config-title">网格设置</text>
      <text class="pegboard-info">
        需要 {{ pegboardCount }} 块拼豆板 (29×29)
      </text>
    </view>

    <view class="config-row">
      <text class="label">网格宽度</text>
      <view class="slider-row">
        <slider
          :value="width"
          :min="min"
          :max="max"
          :step="1"
          show-value
          @change="onWidthChange"
        />
      </view>
    </view>

    <view class="config-row">
      <text class="label">网格高度</text>
      <view class="slider-row">
        <slider
          :value="height"
          :min="min"
          :max="max"
          :step="1"
          show-value
          @change="onHeightChange"
        />
      </view>
    </view>

    <view class="config-row">
      <text class="label">锁定宽高比</text>
      <switch :checked="lockRatio" @change="onLockToggle" color="#FF6B6B" />
    </view>

    <view class="presets">
      <text class="label">预设尺寸</text>
      <view class="preset-tags">
        <view
          v-for="p in presets"
          :key="p.label"
          class="preset-tag"
          :class="{ active: width === p.width && height === p.height }"
          @tap="selectPreset(p)"
        >
          {{ p.label }}
        </view>
      </view>
    </view>

    <view class="info-row">
      <text class="info-text">
        总豆子数: {{ width * height }} 颗 | 预计耗时:
        {{ estimatedTime }}
      </text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { MIN_GRID_SIZE, MAX_GRID_SIZE, GRID_PRESETS } from '@/utils/constants'
import { calculatePegboardLayout } from '@/utils/pegboard-calc'

const props = defineProps<{
  width: number
  height: number
  lockRatio: boolean
}>()

const emit = defineEmits<{
  'update:width': [v: number]
  'update:height': [v: number]
  'update:lockRatio': [v: boolean]
}>()

const min = MIN_GRID_SIZE
const max = MAX_GRID_SIZE
const presets = GRID_PRESETS

const pegboardCount = computed(() => {
  const layout = calculatePegboardLayout(props.width, props.height)
  return layout.totalPegboards
})

const estimatedTime = computed(() => {
  const total = props.width * props.height
  if (total <= 841) return '约30-60分钟'
  if (total <= 2500) return '约1-3小时'
  if (total <= 5000) return '约3-6小时'
  return '约6-10小时'
})

let aspectRatio = 1

function onWidthChange(e: any): void {
  const w = e.detail.value
  emit('update:width', w)
  if (props.lockRatio) {
    emit('update:height', Math.round(w / aspectRatio))
  }
}

function onHeightChange(e: any): void {
  const h = e.detail.value
  emit('update:height', h)
  if (props.lockRatio) {
    emit('update:width', Math.round(h * aspectRatio))
  }
}

function onLockToggle(e: any): void {
  emit('update:lockRatio', e.detail.value)
  if (e.detail.value) {
    aspectRatio = props.width / props.height
  }
}

function selectPreset(p: (typeof presets)[0]): void {
  emit('update:width', p.width)
  emit('update:height', p.height)
}
</script>

<style scoped>
.config-panel {
  padding: 24rpx;
}
.config-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}
.config-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}
.pegboard-info {
  font-size: 24rpx;
  color: #ff6b6b;
  background: #fff0f0;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}
.config-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 16rpx;
}
.label {
  width: 160rpx;
  font-size: 28rpx;
  color: #666;
  flex-shrink: 0;
}
.slider-row {
  flex: 1;
}
.slider-row slider {
  width: 100%;
}
.presets {
  margin-top: 8rpx;
}
.preset-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-top: 12rpx;
}
.preset-tag {
  padding: 10rpx 24rpx;
  background: #f0f0f0;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: #666;
}
.preset-tag.active {
  background: #ff6b6b;
  color: #fff;
}
.info-row {
  margin-top: 16rpx;
  padding: 16rpx;
  background: #f9f9f9;
  border-radius: 12rpx;
}
.info-text {
  font-size: 24rpx;
  color: #999;
}
</style>
