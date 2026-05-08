import { ref } from 'vue'
import type { BeadColor } from '@/types'
import { matchPixels } from '@/utils/color-distance'

type RGB = [number, number, number]

export function useColorMatcher() {
  const isMatching = ref(false)
  const matchProgress = ref(0)

  async function match(
    pixels: RGB[],
    palette: BeadColor[]
  ): Promise<string[]> {
    isMatching.value = true
    matchProgress.value = 0

    try {
      // Process in chunks to keep UI responsive
      const CHUNK = 1000
      const results: string[] = []

      for (let i = 0; i < pixels.length; i += CHUNK) {
        const chunk = pixels.slice(i, Math.min(i + CHUNK, pixels.length))
        const chunkResults = matchPixels(chunk, palette)
        results.push(...chunkResults)
        matchProgress.value = Math.round(((i + chunk.length) / pixels.length) * 100)
        // Yield to UI
        await new Promise((r) => setTimeout(r, 0))
      }

      return results
    } finally {
      isMatching.value = false
    }
  }

  return {
    isMatching,
    matchProgress,
    match,
  }
}
