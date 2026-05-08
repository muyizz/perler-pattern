<template>
  <view class="grid-container">
    <view class="grid-toolbar">
      <view class="zoom-controls">
        <view class="zoom-btn" @tap="zoomOut">−</view>
        <text class="zoom-level">{{ zoomPercent }}%</text>
        <view class="zoom-btn" @tap="zoomIn">+</view>
      </view>
    </view>

    <scroll-view class="grid-scroll" scroll-x scroll-y>
      <image
        v-if="gridImagePath"
        :src="gridImagePath"
        mode="widthFix"
        :style="{ width: displayWidth + 'px' }"
      />
    </scroll-view>

    <view class="legend">
      <scroll-view scroll-x class="legend-scroll">
        <view class="legend-list">
          <view v-for="item in legendItems" :key="item.id" class="legend-item">
            <view class="legend-dot" :style="{ backgroundColor: item.hex }" />
            <text class="legend-label">{{ item.name }}</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { usePaletteStore } from '@/store/usePaletteStore'
import { pollCanvasReady } from '@/utils/image-process'

const props = defineProps<{
  gridWidth: number
  gridHeight: number
  colorIds: string[]
  pegboardCols: number
  pegboardRows: number
  cellSize: number
}>()

const emit = defineEmits<{
  'update:cellSize': [size: number]
}>()

const paletteStore = usePaletteStore()
const gridImagePath = ref('')

const zoomPercent = computed(() => Math.round((props.cellSize / 14) * 100))
const displayWidth = computed(() => props.gridWidth * props.cellSize)

const legendItems = computed(() => {
  const seen = new Set<string>()
  const items: { id: string; hex: string; name: string }[] = []
  for (const id of props.colorIds) {
    if (!seen.has(id)) {
      seen.add(id)
      const c = paletteStore.findColorById(id)
      items.push({ id, hex: c?.hex || '#CCC', name: c?.nameZh || id })
    }
  }
  return items
})

function render(): void {
  // 使用页面级的 canvas（通过 canvas-id 全局查找）
  const ctx = uni.createCanvasContext('gridCanvas')
  const cs = props.cellSize
  const gw = props.gridWidth
  const gh = props.gridHeight

  ctx.setFillStyle('#FFFFFF')
  ctx.fillRect(0, 0, gw * cs, gh * cs)

  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      const idx = r * gw + c
      const colorId = props.colorIds[idx]
      const hex = colorId ? (paletteStore.findColorById(colorId)?.hex || '#CCC') : '#FFF'
      ctx.setFillStyle(hex)
      ctx.fillRect(c * cs, r * cs, cs - 0.5, cs - 0.5)
    }
  }

  if (props.pegboardCols > 1 || props.pegboardRows > 1) {
    ctx.setStrokeStyle('#FF0000')
    ctx.setLineWidth(1)
    ctx.setGlobalAlpha(0.3)
    for (let pc = 1; pc < props.pegboardCols; pc++) {
      const x = pc * 29 * cs
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, gh * cs)
      ctx.stroke()
    }
    for (let pr = 1; pr < props.pegboardRows; pr++) {
      const y = pr * 29 * cs
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(gw * cs, y)
      ctx.stroke()
    }
    ctx.setGlobalAlpha(1)
  }

  ctx.draw(false, () => {
    pollCanvasReady('gridCanvas', gw * cs, gh * cs).then(() => {
      uni.canvasToTempFilePath({
        canvasId: 'gridCanvas',
        success: (res) => {
          const fs = uni.getFileSystemManager()
          fs.readFile({
            filePath: res.tempFilePath,
            encoding: 'base64',
            success: (readRes) => {
              gridImagePath.value = 'data:image/png;base64,' + (readRes.data as string)
            },
            fail: () => {
              gridImagePath.value = res.tempFilePath
            },
          })
        },
        fail: (err) => {
          console.error('[ColorGrid] canvasToTempFilePath failed:', err)
        },
      })
    })
  })
}

function zoomIn(): void {
  if (props.cellSize < 40) {
    emit('update:cellSize', props.cellSize + 4)
    nextTick(() => { setTimeout(() => render(), 100) })
  }
}

function zoomOut(): void {
  if (props.cellSize > 4) {
    emit('update:cellSize', props.cellSize - 4)
    nextTick(() => { setTimeout(() => render(), 100) })
  }
}

onMounted(() => {
  nextTick(() => { setTimeout(() => render(), 100) })
})

watch(() => props.colorIds, () => {
  nextTick(() => { setTimeout(() => render(), 100) })
})
</script>

<style scoped>
.grid-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
.grid-toolbar {
  display: flex;
  justify-content: center;
  padding: 12rpx 0;
  flex-shrink: 0;
}
.zoom-controls {
  display: flex;
  align-items: center;
  gap: 16rpx;
  background: #fff;
  border-radius: 20rpx;
  padding: 8rpx 24rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}
.zoom-btn {
  width: 56rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 36rpx;
  color: #333;
  font-weight: bold;
  line-height: 1;
}
.zoom-level {
  font-size: 24rpx;
  color: #666;
  min-width: 80rpx;
  text-align: center;
}
.grid-scroll {
  flex: 1;
  width: 100%;
  overflow: auto;
}
.legend {
  padding: 16rpx 0;
  border-top: 1rpx solid #f0f0f0;
  flex-shrink: 0;
}
.legend-scroll {
  width: 100%;
  white-space: nowrap;
}
.legend-list {
  display: inline-flex;
  gap: 16rpx;
  padding: 0 16rpx;
}
.legend-item {
  display: flex;
  align-items: center;
  gap: 6rpx;
  flex-shrink: 0;
}
.legend-dot {
  width: 24rpx;
  height: 24rpx;
  border-radius: 50%;
  border: 1rpx solid #ddd;
}
.legend-label {
  font-size: 20rpx;
  color: #666;
}
</style>
