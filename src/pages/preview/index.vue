<template>
  <view v-if="pattern" class="preview-page">
    <view class="tabs">
      <view class="tab" :class="{ active: activeTab === 0 }" @tap="showGrid">
        <text>图案网格</text>
      </view>
      <view class="tab" :class="{ active: activeTab === 1 }" @tap="showMaterials">
        <text>材料清单</text>
      </view>
      <view class="tab" :class="{ active: activeTab === 2 }" @tap="showSteps">
        <text>拼装步骤</text>
      </view>
    </view>

    <!-- CSS class 控制显隐，不用 v-show/v-if -->
    <view :class="activeTab === 0 ? '' : 'hide'">
      <view class="zoom-bar">
        <view class="zoom-btn" @tap="zoomOut">−</view>
        <text class="zoom-label">{{ zoomPercent }}%</text>
        <view class="zoom-btn" @tap="zoomIn">+</view>
      </view>
      <scroll-view class="grid-scroll" scroll-x scroll-y>
        <image v-if="gridImagePath" :src="gridImagePath" mode="widthFix" :style="{ width: displayWidth + 'px' }" />
      </scroll-view>
      <view class="legend">
        <scroll-view scroll-x>
          <view class="legend-list">
            <view v-for="item in legendItems" :key="item.id" class="legend-item">
              <view class="legend-dot" :style="{ backgroundColor: item.hex }" />
              <text class="legend-label">{{ item.name }}</text>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>

    <view :class="activeTab === 1 ? '' : 'hide'">
      <MaterialList
        :materials="pattern.materialList"
        :total-beads="pattern.gridWidth * pattern.gridHeight"
        :pegboard-count="pattern.pegboardLayout.totalPegboards"
      />
    </view>

    <view :class="activeTab === 2 ? '' : 'hide'">
      <StepGuide :guide="pattern.stepGuide" />
    </view>

    <view class="toolbar">
      <view class="tool-btn" @tap="goBack">
        <text class="tool-icon">🔄</text>
        <text class="tool-label">重新生成</text>
      </view>
      <button class="tool-btn share-btn" open-type="share">
        <text class="tool-icon">📤</text>
        <text class="tool-label">分享</text>
      </button>
      <view class="tool-btn" @tap="saveToAlbum">
        <text class="tool-icon">💾</text>
        <text class="tool-label">保存图片</text>
      </view>
    </view>

    <canvas
      canvas-id="gridCanvas"
      :style="{
        position: 'fixed',
        left: '0',
        top: '0',
        width: (pattern ? pattern.gridWidth * cellSize : 200) + 'px',
        height: (pattern ? pattern.gridHeight * cellSize : 200) + 'px',
        opacity: '0',
        pointerEvents: 'none',
      }"
    />
  </view>

  <view v-else class="empty">
    <text>加载中...</text>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { onLoad, onShareAppMessage } from '@dcloudio/uni-app'
import MaterialList from '@/components/MaterialList.vue'
import StepGuide from '@/components/StepGuide.vue'
import { useProjectStore } from '@/store/useProjectStore'
import { usePaletteStore } from '@/store/usePaletteStore'
import { pollCanvasReady } from '@/utils/image-process'
import type { SavedPattern } from '@/types'

const projectStore = useProjectStore()
const paletteStore = usePaletteStore()
const activeTab = ref(0)
const pattern = ref<SavedPattern | null>(null)
const colorIds = ref<string[]>([])
const cellSize = ref(14)
const gridImagePath = ref('')
const thumbnailSaved = ref(false)

const zoomPercent = computed(() => Math.round((cellSize.value / 14) * 100))
const displayWidth = computed(() => (pattern.value ? pattern.value.gridWidth * cellSize.value : 0))

const legendItems = computed(() => {
  const seen = new Set<string>()
  const items: { id: string; hex: string; name: string }[] = []
  for (const id of colorIds.value) {
    if (!seen.has(id)) {
      seen.add(id)
      const c = paletteStore.findColorById(id)
      items.push({ id, hex: c?.hex || '#CCC', name: c?.nameZh || id })
    }
  }
  return items
})

function showGrid(): void { activeTab.value = 0 }
function showMaterials(): void { activeTab.value = 1 }
function showSteps(): void { activeTab.value = 2 }

onLoad((query?: any) => {
  if (query?.id) {
    const p = projectStore.loadById(query.id)
    if (p) {
      pattern.value = p
      const ids: string[] = []
      for (const cell of p.cells) {
        ids[cell.row * p.gridWidth + cell.col] = cell.colorId
      }
      colorIds.value = ids
      nextTick(() => { setTimeout(() => renderGrid(), 100) })
    }
  }
})

function renderGrid(): void {
  if (!pattern.value) return
  const p = pattern.value
  const cs = cellSize.value
  const gw = p.gridWidth
  const gh = p.gridHeight
  const totalW = gw * cs
  const totalH = gh * cs

  const ctx = uni.createCanvasContext('gridCanvas')
  ctx.setFillStyle('#FFFFFF')
  ctx.fillRect(0, 0, totalW, totalH)

  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      const idx = r * gw + c
      const colorId = colorIds.value[idx]
      const hex = colorId ? (paletteStore.findColorById(colorId)?.hex || '#CCC') : '#FFF'
      ctx.setFillStyle(hex)
      ctx.fillRect(c * cs, r * cs, cs - 0.5, cs - 0.5)
    }
  }

  if (p.pegboardLayout.pegboardCols > 1 || p.pegboardLayout.pegboardRows > 1) {
    ctx.setStrokeStyle('#FF0000')
    ctx.setLineWidth(1)
    ctx.setGlobalAlpha(0.3)
    for (let pc = 1; pc < p.pegboardLayout.pegboardCols; pc++) {
      const x = pc * 29 * cs
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, totalH)
      ctx.stroke()
    }
    for (let pr = 1; pr < p.pegboardLayout.pegboardRows; pr++) {
      const y = pr * 29 * cs
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(totalW, y)
      ctx.stroke()
    }
    ctx.setGlobalAlpha(1)
  }

  ctx.draw(false, () => {
    pollCanvasReady('gridCanvas', totalW, totalH).then(() => {
      uni.canvasToTempFilePath({
        canvasId: 'gridCanvas',
        success: (res) => {
          // 尝试用 base64 绕过 dev server 的 500 问题
          const fs = uni.getFileSystemManager()
          fs.readFile({
            filePath: res.tempFilePath,
            encoding: 'base64',
            success: (readRes) => {
              gridImagePath.value = 'data:image/png;base64,' + (readRes.data as string)
            },
            fail: () => {
              // 回退到直接使用 tempFilePath
              gridImagePath.value = res.tempFilePath
            },
          })
          if (!thumbnailSaved.value && pattern.value) {
            thumbnailSaved.value = true
            try {
              fs.saveFile({
                tempFilePath: res.tempFilePath,
                success: (saveRes) => {
                  pattern.value!.thumbnailDataUrl = saveRes.savedFilePath
                  projectStore.persist(pattern.value!)
                },
              })
            } catch (_) { /* 缩略图保存失败不影响主流程 */ }
          }
        },
      })
    })
  })
}

function zoomIn(): void {
  if (cellSize.value < 40) {
    cellSize.value += 4
    nextTick(() => { setTimeout(() => renderGrid(), 100) })
  }
}

function zoomOut(): void {
  if (cellSize.value > 4) {
    cellSize.value -= 4
    nextTick(() => { setTimeout(() => renderGrid(), 100) })
  }
}

function goBack(): void {
  uni.navigateBack()
}

function saveToAlbum(): void {
  if (!gridImagePath.value) {
    uni.showToast({ title: '图片尚未生成', icon: 'none' })
    return
  }
  uni.saveImageToPhotosAlbum({
    filePath: gridImagePath.value,
    success: () => uni.showToast({ title: '已保存到相册', icon: 'success' }),
    fail: () => uni.showToast({ title: '保存失败，请检查相册权限', icon: 'none' }),
  })
}

onShareAppMessage(() => {
  return {
    title: pattern.value?.name || '拼豆图案',
    imageUrl: gridImagePath.value || '',
  }
})
</script>

<style scoped>
.preview-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding-bottom: 120rpx;
}
.tabs {
  display: flex;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
  flex-shrink: 0;
}
.tab {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  font-size: 28rpx;
  color: #999;
  border-bottom: 4rpx solid transparent;
}
.tab.active {
  color: #ff6b6b;
  border-bottom-color: #ff6b6b;
  font-weight: 500;
}
.hide { display: none; }
.zoom-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16rpx;
  padding: 12rpx 0;
  flex-shrink: 0;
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
.zoom-label {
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
  padding: 12rpx 0;
  border-top: 1rpx solid #f0f0f0;
  flex-shrink: 0;
  background: #fff;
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
.toolbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: #fff;
  border-top: 1rpx solid #f0f0f0;
  padding: 12rpx 0;
  padding-bottom: calc(12rpx + env(safe-area-inset-bottom));
}
.tool-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rpx;
  padding: 8rpx 0;
}
.share-btn {
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  line-height: inherit;
  font-size: inherit;
}
.share-btn::after {
  border: none;
}
.tool-icon { font-size: 40rpx; }
.tool-label { font-size: 20rpx; color: #666; }
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  color: #999;
  font-size: 30rpx;
}
</style>
