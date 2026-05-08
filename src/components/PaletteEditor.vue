<template>
  <view v-if="visible" class="overlay" @tap.self="close">
    <view class="modal">
      <text class="modal-title">{{ isEdit ? '编辑颜色' : '添加颜色' }}</text>

      <view class="field">
        <text class="field-label">颜色名称</text>
        <input
          v-model="form.name"
          class="field-input"
          placeholder="例如：浅粉红"
        />
      </view>

      <view class="field">
        <text class="field-label">颜色代码 (HEX)</text>
        <view class="hex-row">
          <view
            class="color-preview"
            :style="{ backgroundColor: form.hex }"
          />
          <input
            v-model="form.hex"
            class="field-input flex-1"
            placeholder="#FF0000"
          />
        </view>
      </view>

      <view class="preset-colors">
        <text class="field-label">快速选择</text>
        <view class="color-grid">
          <view
            v-for="c in quickColors"
            :key="c"
            class="quick-color"
            :class="{ active: form.hex === c }"
            :style="{ backgroundColor: c }"
            @tap="form.hex = c"
          />
        </view>
      </view>

      <view class="modal-actions">
        <view class="btn btn-cancel" @tap="close">
          <text>取消</text>
        </view>
        <view class="btn btn-save" @tap="onSave">
          <text>保存</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const emit = defineEmits<{
  save: [data: { name: string; hex: string }]
  close: []
}>()

const props = defineProps<{
  visible: boolean
  isEdit?: boolean
  initialName?: string
  initialHex?: string
}>()

const form = ref({
  name: '',
  hex: '#FF0000',
})

watch(
  () => props.visible,
  (v) => {
    if (v) {
      form.value.name = props.initialName || ''
      form.value.hex = props.initialHex || '#FF0000'
    }
  }
)

const quickColors = [
  '#FFFFFF', '#C0C0C0', '#808080', '#333333', '#1A1A1A',
  '#FFB6C1', '#FF69B4', '#E60000', '#B22222', '#FF8C00',
  '#FFD700', '#DAA520', '#D2B48C', '#90EE90', '#32CD32',
  '#006600', '#008080', '#87CEEB', '#4682B4', '#0047AB',
  '#800080', '#673147', '#8B5A2B', '#654321',
]

function close(): void {
  emit('close')
}

function onSave(): void {
  if (!form.value.name.trim()) {
    uni.showToast({ title: '请输入颜色名称', icon: 'none' })
    return
  }
  if (!/^#[0-9a-fA-F]{6}$/.test(form.value.hex)) {
    uni.showToast({ title: '请输入有效的HEX颜色代码', icon: 'none' })
    return
  }
  emit('save', { name: form.value.name.trim(), hex: form.value.hex.toUpperCase() })
}
</script>

<style scoped>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1001;
}
.modal {
  background: #fff;
  border-radius: 24rpx;
  padding: 40rpx;
  width: 600rpx;
  max-height: 80vh;
  overflow-y: auto;
}
.modal-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 32rpx;
  text-align: center;
}
.field {
  margin-bottom: 24rpx;
}
.field-label {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 8rpx;
  display: block;
}
.field-input {
  background: #f5f5f5;
  border-radius: 12rpx;
  padding: 16rpx;
  font-size: 28rpx;
  width: 100%;
  box-sizing: border-box;
}
.hex-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
}
.color-preview {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  border: 2rpx solid #ddd;
  flex-shrink: 0;
}
.flex-1 {
  flex: 1;
}
.preset-colors {
  margin-bottom: 32rpx;
}
.color-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
  margin-top: 8rpx;
}
.quick-color {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  border: 2rpx solid transparent;
}
.quick-color.active {
  border-color: #ff6b6b;
  transform: scale(1.2);
}
.modal-actions {
  display: flex;
  gap: 16rpx;
}
.btn {
  flex: 1;
  padding: 20rpx;
  border-radius: 16rpx;
  text-align: center;
  font-size: 30rpx;
}
.btn-cancel {
  background: #f5f5f5;
  color: #666;
}
.btn-save {
  background: #ff6b6b;
  color: #fff;
}
</style>
