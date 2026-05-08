<template>
  <view class="step-guide">
    <view
      v-for="(section, si) in guide"
      :key="si"
      class="step-section"
    >
      <view class="section-header" @tap="toggleSection(si)">
        <view class="section-indicator" :class="section.type">
          <text>{{ sectionIcon(section.type) }}</text>
        </view>
        <view class="section-title-row">
          <text class="section-title">{{ section.title }}</text>
          <text v-if="section.subtitle" class="section-subtitle">
            {{ section.subtitle }}
          </text>
        </view>
        <text class="toggle-icon">{{ expanded[si] ? '▲' : '▼' }}</text>
      </view>

      <view v-if="expanded[si]" class="section-body">
        <view v-if="section.items" class="items-list">
          <view v-for="(item, ii) in section.items" :key="ii" class="item">
            <text class="item-bullet">{{ ii + 1 }}.</text>
            <text class="item-text">{{ item }}</text>
          </view>
        </view>

        <view v-if="section.rows" class="rows-list">
          <view v-for="(row, ri) in section.rows" :key="ri" class="row-item">
            <text class="row-text">{{ row }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { StepSection } from '@/types'

defineProps<{
  guide: StepSection[]
}>()

const expanded = ref<Record<number, boolean>>({ 0: true, 1: true })

function toggleSection(idx: number): void {
  expanded.value = {
    ...expanded.value,
    [idx]: !expanded.value[idx],
  }
}

function sectionIcon(type: StepSection['type']): string {
  switch (type) {
    case 'preparation':
      return '📋'
    case 'pegboard':
      return '🧩'
    case 'ironing':
      return '🔥'
    default:
      return '📝'
  }
}
</script>

<style scoped>
.step-guide {
  padding: 16rpx;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}
.step-section {
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
}
.section-header {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 20rpx;
}
.section-indicator {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  flex-shrink: 0;
}
.section-indicator.preparation {
  background: #e3f2fd;
}
.section-indicator.pegboard {
  background: #fff3e0;
}
.section-indicator.ironing {
  background: #fce4ec;
}
.section-title-row {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}
.section-subtitle {
  font-size: 22rpx;
  color: #999;
}
.toggle-icon {
  font-size: 22rpx;
  color: #ccc;
}
.section-body {
  padding: 0 20rpx 20rpx;
  border-top: 1rpx solid #f5f5f5;
  padding-top: 16rpx;
}
.items-list {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}
.item {
  display: flex;
  gap: 8rpx;
}
.item-bullet {
  font-size: 26rpx;
  color: #ff6b6b;
  font-weight: bold;
  min-width: 40rpx;
}
.item-text {
  font-size: 26rpx;
  color: #555;
  line-height: 1.6;
}
.rows-list {
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}
.row-item {
  padding: 8rpx 12rpx;
  background: #fafafa;
  border-radius: 8rpx;
}
.row-text {
  font-size: 24rpx;
  color: #555;
  line-height: 1.5;
  word-break: break-all;
}
</style>
