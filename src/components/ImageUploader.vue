<template>
  <view class="uploader">
    <view v-if="previewPath" class="preview" @tap="chooseImage">
      <image :src="previewPath" mode="aspectFit" class="preview-img" />
      <view class="preview-mask">
        <text class="preview-hint">点击更换图片</text>
      </view>
    </view>
    <view v-else class="placeholder" @tap="chooseImage">
      <text class="placeholder-icon">📷</text>
      <text class="placeholder-text">点击上传图片</text>
      <text class="placeholder-sub">支持相册选取或拍照</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  'update:imagePath': [path: string]
}>()

const previewPath = ref('')

function chooseImage(): void {
  uni.showActionSheet({
    itemList: ['从相册选择', '拍照'],
    success: (res) => {
      const sourceType: 'album' | 'camera' =
        res.tapIndex === 0 ? 'album' : 'camera'
      uni.chooseImage({
        count: 1,
        sizeType: ['original', 'compressed'],
        sourceType: [sourceType],
        success: (result) => {
          const path = result.tempFilePaths[0]
          previewPath.value = path
          emit('update:imagePath', path)
        },
        fail: (err) => {
          if (err.errMsg !== 'chooseImage:fail cancel') {
            uni.showToast({ title: '选择图片失败', icon: 'none' })
          }
        },
      })
    },
  })
}
</script>

<style scoped>
.uploader {
  width: 100%;
}
.preview {
  position: relative;
  width: 100%;
  height: 400rpx;
  border-radius: 16rpx;
  overflow: hidden;
}
.preview-img {
  width: 100%;
  height: 100%;
}
.preview-mask {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  padding: 16rpx;
  text-align: center;
}
.preview-hint {
  color: #fff;
  font-size: 26rpx;
}
.placeholder {
  width: 100%;
  height: 400rpx;
  border: 3rpx dashed #ccc;
  border-radius: 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #fafafa;
  gap: 12rpx;
}
.placeholder-icon {
  font-size: 72rpx;
}
.placeholder-text {
  font-size: 30rpx;
  color: #666;
}
.placeholder-sub {
  font-size: 24rpx;
  color: #999;
}
</style>
