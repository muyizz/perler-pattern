<template>
  <view v-if="visible" class="overlay">
    <view class="modal">
      <text class="modal-title">处理中...</text>
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progress + '%' }" />
      </view>
      <text class="progress-text">{{ progress }}%</text>
      <text class="status-text">{{ statusText }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  visible: boolean
  progress: number
}>()

const statusText = computed(() => {
  if (props.progress < 30) return '正在加载图片...'
  if (props.progress < 60) return '正在提取像素...'
  if (props.progress < 90) return '正在匹配颜色...'
  if (props.progress < 100) return '正在生成图案...'
  return '完成!'
})
</script>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal {
  background: #fff;
  border-radius: 24rpx;
  padding: 48rpx;
  width: 560rpx;
  text-align: center;
}
.modal-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 32rpx;
}
.progress-bar {
  width: 100%;
  height: 12rpx;
  background: #f0f0f0;
  border-radius: 6rpx;
  overflow: hidden;
  margin-bottom: 16rpx;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff6b6b, #ff8e8e);
  border-radius: 6rpx;
  transition: width 0.3s ease;
}
.progress-text {
  font-size: 28rpx;
  color: #ff6b6b;
  font-weight: bold;
}
.status-text {
  font-size: 24rpx;
  color: #999;
  display: block;
  margin-top: 12rpx;
}
</style>
