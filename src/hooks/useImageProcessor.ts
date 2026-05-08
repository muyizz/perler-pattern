import { ref } from 'vue'
import { drawImageToCanvas, extractPixelsTiled } from '@/utils/image-process'

type RGB = [number, number, number]

export function useImageProcessor() {
  const isProcessing = ref(false)
  const progress = ref(0)
  const error = ref<string | null>(null)

  async function extractPixels(
    canvasId: string,
    imagePath: string,
    targetWidth: number,
    targetHeight: number,
    imageInfo?: { width: number; height: number }
  ): Promise<RGB[]> {
    isProcessing.value = true
    progress.value = 0
    error.value = null

    try {
      progress.value = 30
      await drawImageToCanvas(canvasId, imagePath, targetWidth, targetHeight, imageInfo)

      progress.value = 60
      const pixels = await extractPixelsTiled(canvasId, targetWidth, targetHeight)

      progress.value = 100
      return pixels
    } catch (e: any) {
      error.value = e.message || '图片处理失败'
      throw e
    } finally {
      isProcessing.value = false
    }
  }

  return {
    isProcessing,
    progress,
    error,
    extractPixels,
  }
}
