<template>
  <view class="my-patterns">
    <view v-if="patterns.length > 0" class="list">
      <PatternCard
        v-for="p in patterns"
        :key="p.id"
        :pattern="p"
        :thumbnail="p.thumbnailDataUrl"
        @open="openPattern"
        @delete="deletePattern"
      />
    </view>

    <view v-else class="empty">
      <text class="empty-icon">📭</text>
      <text class="empty-text">还没有保存的图案</text>
      <view class="empty-btn" @tap="goCreate">
        <text>创建第一个图案</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import PatternCard from '@/components/PatternCard.vue'
import { useProjectStore } from '@/store/useProjectStore'

const projectStore = useProjectStore()

const patterns = computed(() => projectStore.savedPatterns)

onShow(() => {
  projectStore.refreshList()
})

function openPattern(id: string): void {
  uni.navigateTo({ url: `/pages/preview/index?id=${id}` })
}

function deletePattern(id: string): void {
  projectStore.deleteById(id)
}

function goCreate(): void {
  uni.navigateTo({ url: '/pages/editor/index' })
}
</script>

<style scoped>
.my-patterns {
  padding: 24rpx;
  min-height: 100vh;
}
.list {
  display: flex;
  flex-direction: column;
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  gap: 16rpx;
}
.empty-icon {
  font-size: 80rpx;
}
.empty-text {
  font-size: 28rpx;
  color: #999;
}
.empty-btn {
  margin-top: 16rpx;
  padding: 16rpx 48rpx;
  background: #ff6b6b;
  color: #fff;
  border-radius: 20rpx;
  font-size: 28rpx;
}
</style>
