<template>
  <view class="material-list">
    <view class="summary">
      <view class="summary-card">
        <text class="summary-num">{{ totalBeads }}</text>
        <text class="summary-label">总豆子数</text>
      </view>
      <view class="summary-card">
        <text class="summary-num">{{ materials.length }}</text>
        <text class="summary-label">颜色种类</text>
      </view>
      <view class="summary-card">
        <text class="summary-num">{{ pegboardCount }}</text>
        <text class="summary-label">拼豆板数</text>
      </view>
    </view>

    <view class="list-header">
      <text class="list-title">材料清单</text>
      <text class="copy-btn" @tap="copyList">复制清单</text>
    </view>

    <view class="list">
      <view
        v-for="(item, idx) in materials"
        :key="item.colorId"
        class="material-item"
      >
        <view class="item-left">
          <text class="item-idx">{{ idx + 1 }}</text>
          <view
            class="item-dot"
            :style="{ backgroundColor: item.colorHex }"
          />
          <view class="item-info">
            <text class="item-name">{{ item.colorName }}</text>
            <text
              v-if="item.perPegboard.length > 1"
              class="item-per-board"
            >
              板分布: {{ item.perPegboard.map((c, i) => `板${i + 1}:${c}`).join(', ') }}
            </text>
          </view>
        </view>
        <text class="item-count">×{{ item.totalCount }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MaterialEntry } from '@/types'

const props = defineProps<{
  materials: MaterialEntry[]
  totalBeads: number
  pegboardCount: number
}>()

function copyList(): void {
  const text = props.materials
    .map((m) => `${m.colorName}: ${m.totalCount}颗`)
    .join('\n')
  uni.setClipboardData({
    data: text,
    success: () => uni.showToast({ title: '已复制', icon: 'success' }),
  })
}
</script>

<style scoped>
.material-list {
  padding: 16rpx;
}
.summary {
  display: flex;
  gap: 12rpx;
  margin-bottom: 24rpx;
}
.summary-card {
  flex: 1;
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  text-align: center;
}
.summary-num {
  font-size: 48rpx;
  font-weight: bold;
  color: #ff6b6b;
  display: block;
}
.summary-label {
  font-size: 22rpx;
  color: #999;
  margin-top: 4rpx;
}
.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}
.list-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}
.copy-btn {
  font-size: 26rpx;
  color: #ff6b6b;
}
.list {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}
.material-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 16rpx 20rpx;
  border-radius: 12rpx;
}
.item-left {
  display: flex;
  align-items: center;
  gap: 12rpx;
}
.item-idx {
  font-size: 24rpx;
  color: #ccc;
  min-width: 40rpx;
}
.item-dot {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  border: 2rpx solid #e0e0e0;
}
.item-info {
  display: flex;
  flex-direction: column;
}
.item-name {
  font-size: 28rpx;
  color: #333;
}
.item-per-board {
  font-size: 20rpx;
  color: #aaa;
}
.item-count {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}
</style>
