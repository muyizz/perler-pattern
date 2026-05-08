<template>
  <view class="card" @tap="openDetail">
    <view class="card-preview">
      <image
        v-if="thumbnail"
        :src="thumbnail"
        mode="aspectFit"
        class="card-thumb"
      />
      <view v-else class="card-placeholder">
        <text class="placeholder-text">{{ pattern.gridWidth }}×{{ pattern.gridHeight }}</text>
      </view>
    </view>
    <view class="card-info">
      <text class="card-name">{{ pattern.name }}</text>
      <text class="card-meta">
        {{ pattern.gridWidth }}×{{ pattern.gridHeight }} ·
        {{ pattern.pegboardLayout.totalPegboards }}板 ·
        {{ formatDate(pattern.createdAt) }}
      </text>
    </view>
    <view class="card-delete" @tap.stop="onDelete">
      <text>删除</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { SavedPattern } from '@/types'

const props = defineProps<{
  pattern: SavedPattern
  thumbnail?: string
}>()

const emit = defineEmits<{
  open: [id: string]
  delete: [id: string]
}>()

function openDetail(): void {
  emit('open', props.pattern.id)
}

function onDelete(): void {
  uni.showModal({
    title: '确认删除',
    content: '删除后无法恢复',
    success: (res) => {
      if (res.confirm) {
        emit('delete', props.pattern.id)
      }
    },
  })
}

function formatDate(ts: number): string {
  const d = new Date(ts)
  return `${d.getMonth() + 1}/${d.getDate()}`
}
</script>

<style scoped>
.card {
  display: flex;
  align-items: center;
  gap: 16rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 16rpx;
  margin-bottom: 12rpx;
}
.card-preview {
  width: 120rpx;
  height: 120rpx;
  border-radius: 12rpx;
  overflow: hidden;
  background: #f5f5f5;
  flex-shrink: 0;
}
.card-thumb {
  width: 100%;
  height: 100%;
}
.card-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.placeholder-text {
  font-size: 22rpx;
  color: #999;
  text-align: center;
}
.card-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}
.card-name {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
}
.card-meta {
  font-size: 22rpx;
  color: #999;
}
.card-delete {
  padding: 12rpx;
  flex-shrink: 0;
}
.card-delete text {
  font-size: 22rpx;
  color: #ff5252;
}
</style>
