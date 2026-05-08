<template>
  <view />
</template>

<script setup lang="ts">
import { onLaunch, onError } from '@dcloudio/uni-app'

onLaunch(() => {
  console.log('拼豆图案生成器启动')
})

onError((err) => {
  console.error('应用错误:', err)
})
</script>

<style>
page {
  background-color: #f5f5f5;
}
</style>
