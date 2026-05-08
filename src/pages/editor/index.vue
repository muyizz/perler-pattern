<template>
  <view class="editor">
    <view class="section">
      <text class="section-title">1. 选择图片</text>
      <ImageUploader @update:image-path="onImageSelected" />
    </view>

    <view v-if="imagePath" class="section">
      <text class="section-title">2. 设置网格尺寸</text>
      <GridConfigPanel
        :width="gridWidth"
        :height="gridHeight"
        :lock-ratio="lockRatio"
        @update:width="gridWidth = $event"
        @update:height="gridHeight = $event"
        @update:lock-ratio="lockRatio = $event"
      />
    </view>

    <!-- 固定在底部的生成按钮 -->
    <view v-if="imagePath" class="bottom-bar">
      <view class="btn-generate" @tap="onGenerate">
        <text>🎨 生成拼豆图案</text>
      </view>
    </view>

    <ProcessingModal
      :visible="isGenerating"
      :progress="totalProgress"
    />

    <canvas
      canvas-id="processor"
      :style="{
        position: 'fixed',
        left: '0',
        top: '0',
        width: Math.max(gridWidth, 100) + 'px',
        height: Math.max(gridHeight, 100) + 'px',
        opacity: '0',
        pointerEvents: 'none',
      }"
    />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import ImageUploader from '@/components/ImageUploader.vue'
import GridConfigPanel from '@/components/GridConfigPanel.vue'
import ProcessingModal from '@/components/ProcessingModal.vue'
import { usePatternGenerator } from '@/hooks/usePatternGenerator'
import { useProjectStore } from '@/store/useProjectStore'
import { DEFAULT_GRID_SIZE } from '@/utils/constants'

const imagePath = ref('')
const imageWidth = ref(0)
const imageHeight = ref(0)
const gridWidth = ref(DEFAULT_GRID_SIZE)
const gridHeight = ref(DEFAULT_GRID_SIZE)
const lockRatio = ref(false)

const { isGenerating, totalProgress, error, generate } = usePatternGenerator()
const projectStore = useProjectStore()

onLoad((query?: any) => {
  if (query?.width) gridWidth.value = Number(query.width)
  if (query?.height) gridHeight.value = Number(query.height)
})

function onImageSelected(path: string): void {
  imagePath.value = path

  uni.getImageInfo({
    src: path,
    success: (info) => {
      imageWidth.value = info.width
      imageHeight.value = info.height
      const imgW = info.width
      const imgH = info.height
      const MAX = 40
      let w: number, h: number
      if (imgW >= imgH) {
        w = Math.min(imgW, MAX)
        h = Math.round(w * (imgH / imgW)) || 1
      } else {
        h = Math.min(imgH, MAX)
        w = Math.round(h * (imgW / imgH)) || 1
      }
      gridWidth.value = Math.max(w, 10)
      gridHeight.value = Math.max(h, 10)
      lockRatio.value = true
      uni.showToast({ title: `已适配 ${gridWidth.value}×${gridHeight.value}`, icon: 'success', duration: 1500 })
    },
    fail: () => {
      uni.showToast({ title: '图片已选择', icon: 'success', duration: 1000 })
    },
  })
}

const generating = ref(false)

async function onGenerate(): void {
  if (!imagePath.value) {
    uni.showToast({ title: '请先上传图片', icon: 'none' })
    return
  }
  if (generating.value) return
  generating.value = true

  console.log('[onGenerate] 开始生成...', { gridWidth: gridWidth.value, gridHeight: gridHeight.value, imagePath: imagePath.value })

  try {
    const pattern = await generate('processor', {
      gridWidth: gridWidth.value,
      gridHeight: gridHeight.value,
      lockAspectRatio: lockRatio.value,
      imagePath: imagePath.value,
      imageWidth: imageWidth.value || undefined,
      imageHeight: imageHeight.value || undefined,
    })

    console.log('[onGenerate] 生成完成, 保存并跳转...', pattern.id)
    projectStore.persist(pattern)
    uni.navigateTo({ url: `/pages/preview/index?id=${pattern.id}` })
  } catch (e: any) {
    console.error('[onGenerate] 生成失败:', e)
    uni.showToast({ title: error.value || '生成失败', icon: 'none' })
  } finally {
    generating.value = false
  }
}
</script>

<style scoped>
.editor {
  padding: 24rpx;
  padding-bottom: 180rpx;
}
.section {
  margin-bottom: 32rpx;
}
.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 16rpx;
}
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16rpx 24rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  background: #fff;
  border-top: 1rpx solid #f0f0f0;
  z-index: 100;
}
.btn-generate {
  background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
  color: #fff;
  padding: 24rpx;
  border-radius: 16rpx;
  text-align: center;
  font-size: 32rpx;
  font-weight: bold;
  box-shadow: 0 4rpx 16rpx rgba(255, 107, 107, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
}
</style>
