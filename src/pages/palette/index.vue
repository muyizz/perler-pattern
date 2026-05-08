<template>
  <view class="palette-page">
    <view class="header">
      <text class="header-title">色板管理</text>
      <text class="header-count">共 {{ paletteStore.allColors.length }} 种颜色</text>
      <view class="add-btn" @tap="showEditor = true">
        <text>+ 添加颜色</text>
      </view>
    </view>

    <view
      v-for="[category, colors] in paletteStore.colorsByCategory"
      :key="category"
      class="category-section"
    >
      <text class="category-title">{{ categoryLabel(category) }}</text>
      <view class="color-list">
        <view
          v-for="color in colors"
          :key="color.id"
          class="color-item"
          :class="{ builtin: !color.isCustom }"
        >
          <view class="color-dot" :style="{ backgroundColor: color.hex }" />
          <view class="color-info">
            <text class="color-name">{{ color.nameZh || color.name }}</text>
            <text class="color-hex">{{ color.hex }}</text>
          </view>
          <view v-if="color.isCustom" class="color-actions">
            <text class="action-edit" @tap="editColor(color)">编辑</text>
            <text class="action-delete" @tap="onDelete(color.id)">删除</text>
          </view>
        </view>
      </view>
    </view>

    <PaletteEditor
      :visible="showEditor"
      :is-edit="!!editingColor"
      :initial-name="editingColor?.nameZh || editingColor?.name || ''"
      :initial-hex="editingColor?.hex"
      @save="onSave"
      @close="closeEditor"
    />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { BeadColor } from '@/types'
import { usePaletteStore } from '@/store/usePaletteStore'
import { COLOR_CATEGORY_LABELS } from '@/utils/constants'
import { rgbToHex } from '@/utils/color-convert'
import PaletteEditor from '@/components/PaletteEditor.vue'

const paletteStore = usePaletteStore()

const showEditor = ref(false)
const editingColor = ref<BeadColor | null>(null)

function categoryLabel(cat: string): string {
  return COLOR_CATEGORY_LABELS[cat] || cat
}

function onSave(data: { name: string; hex: string }): void {
  const r = parseInt(data.hex.slice(1, 3), 16)
  const g = parseInt(data.hex.slice(3, 5), 16)
  const b = parseInt(data.hex.slice(5, 7), 16)

  if (editingColor.value) {
    paletteStore.updateCustomColor(editingColor.value.id, {
      name: data.name,
      nameZh: data.name,
      hex: data.hex,
      rgb: [r, g, b],
    })
  } else {
    paletteStore.addCustomColor({
      id: `custom_${Date.now()}`,
      name: data.name,
      nameZh: data.name,
      hex: data.hex,
      rgb: [r, g, b],
      category: 'custom',
      isCustom: true,
    })
  }

  closeEditor()
  uni.showToast({ title: '已保存', icon: 'success' })
}

function editColor(color: BeadColor): void {
  editingColor.value = color
  showEditor.value = true
}

function onDelete(id: string): void {
  uni.showModal({
    title: '确认删除',
    content: '删除后无法恢复',
    success: (res) => {
      if (res.confirm) {
        paletteStore.removeCustomColor(id)
      }
    },
  })
}

function closeEditor(): void {
  showEditor.value = false
  editingColor.value = null
}
</script>

<style scoped>
.palette-page {
  padding: 24rpx;
  padding-bottom: 48rpx;
}
.header {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 24rpx;
  flex-wrap: wrap;
}
.header-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
}
.header-count {
  font-size: 24rpx;
  color: #999;
}
.add-btn {
  margin-left: auto;
  background: #ff6b6b;
  color: #fff;
  padding: 10rpx 24rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
}
.category-section {
  margin-bottom: 24rpx;
}
.category-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
  padding-left: 4rpx;
}
.color-list {
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}
.color-item {
  display: flex;
  align-items: center;
  gap: 16rpx;
  background: #fff;
  padding: 14rpx 20rpx;
  border-radius: 12rpx;
}
.color-item.builtin .color-actions {
  visibility: hidden;
}
.color-dot {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  border: 2rpx solid #e0e0e0;
  flex-shrink: 0;
}
.color-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.color-name {
  font-size: 28rpx;
  color: #333;
}
.color-hex {
  font-size: 22rpx;
  color: #aaa;
}
.color-actions {
  display: flex;
  gap: 16rpx;
}
.action-edit {
  font-size: 24rpx;
  color: #4682b4;
}
.action-delete {
  font-size: 24rpx;
  color: #ff5252;
}
</style>
