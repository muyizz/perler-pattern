<template>
  <view class="home">
    <view class="hero">
      <text class="hero-icon">🧩</text>
      <text class="hero-title">拼豆图案生成器</text>
      <text class="hero-desc">上传照片，自动生成拼豆图纸</text>
    </view>

    <view class="actions">
      <view class="btn-primary" @tap="goEditor">
        <text>✨ 新建图案</text>
      </view>
    </view>

    <view class="quick-start">
      <text class="section-title">快速开始</text>
      <view class="preset-grid">
        <view
          v-for="preset in quickPresets"
          :key="preset.label"
          class="preset-card"
          @tap="goWithPreset(preset)"
        >
          <text class="preset-size">{{ preset.width }}×{{ preset.height }}</text>
          <text class="preset-label">{{ preset.label }}</text>
        </view>
      </view>
    </view>

    <view class="nav-links">
      <view class="nav-card" @tap="goMyPatterns">
        <text class="nav-icon">📁</text>
        <text class="nav-text">我的图案</text>
        <text class="nav-hint">{{ patternCount }} 个已保存</text>
        <text class="nav-arrow">→</text>
      </view>
      <view class="nav-card" @tap="goPalette">
        <text class="nav-icon">🎨</text>
        <text class="nav-text">色板管理</text>
        <text class="nav-hint">{{ colorCount }} 种颜色</text>
        <text class="nav-arrow">→</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore } from '@/store/useProjectStore'
import { usePaletteStore } from '@/store/usePaletteStore'

const projectStore = useProjectStore()
const paletteStore = usePaletteStore()

const patternCount = computed(() => projectStore.savedPatterns.length)
const colorCount = computed(() => paletteStore.allColors.length)

const quickPresets = [
  { label: '1块板', width: 29, height: 29 },
  { label: '2块板', width: 58, height: 29 },
  { label: '4块板', width: 58, height: 58 },
  { label: '自定义', width: 0, height: 0 },
]

function goEditor(): void {
  uni.navigateTo({ url: '/pages/editor/index' })
}

function goWithPreset(preset: { width: number; height: number }): void {
  const params = preset.width > 0 ? `?width=${preset.width}&height=${preset.height}` : ''
  uni.navigateTo({ url: `/pages/editor/index${params}` })
}

function goMyPatterns(): void {
  uni.navigateTo({ url: '/pages/my-patterns/index' })
}

function goPalette(): void {
  uni.navigateTo({ url: '/pages/palette/index' })
}
</script>

<style scoped>
.home {
  padding: 32rpx;
  min-height: 100vh;
}
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48rpx 0 32rpx;
}
.hero-icon {
  font-size: 96rpx;
  margin-bottom: 16rpx;
}
.hero-title {
  font-size: 44rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}
.hero-desc {
  font-size: 28rpx;
  color: #999;
}
.actions {
  padding: 16rpx 0 32rpx;
}
.btn-primary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
  color: #fff;
  padding: 28rpx;
  border-radius: 20rpx;
  font-size: 34rpx;
  font-weight: bold;
  box-shadow: 0 8rpx 24rpx rgba(255, 107, 107, 0.3);
}
.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 16rpx;
}
.quick-start {
  margin-bottom: 32rpx;
}
.preset-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}
.preset-card {
  flex: 1;
  min-width: 140rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx 12rpx;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6rpx;
}
.preset-size {
  font-size: 28rpx;
  font-weight: bold;
  color: #ff6b6b;
}
.preset-label {
  font-size: 22rpx;
  color: #999;
}
.nav-links {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}
.nav-card {
  display: flex;
  align-items: center;
  gap: 16rpx;
  background: #fff;
  padding: 28rpx 24rpx;
  border-radius: 16rpx;
}
.nav-icon {
  font-size: 40rpx;
}
.nav-text {
  font-size: 30rpx;
  color: #333;
  font-weight: 500;
}
.nav-hint {
  flex: 1;
  font-size: 24rpx;
  color: #bbb;
  text-align: right;
}
.nav-arrow {
  font-size: 28rpx;
  color: #ccc;
}
</style>
