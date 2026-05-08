import { ref } from 'vue'
import type { SavedPattern, PatternConfig } from '@/types'
import { usePaletteStore } from '@/store/usePaletteStore'
import { useImageProcessor } from './useImageProcessor'
import { useColorMatcher } from './useColorMatcher'
import { calculatePegboardLayout, createGridCells } from '@/utils/pegboard-calc'
import { generateMaterialList, generateStepGuide } from '@/utils/step-generator'
import { MIN_GRID_SIZE, MAX_GRID_SIZE } from '@/utils/constants'

export function usePatternGenerator() {
  const paletteStore = usePaletteStore()
  const { isProcessing, progress, error, extractPixels } = useImageProcessor()
  const { isMatching, matchProgress, match } = useColorMatcher()

  const isGenerating = ref(false)
  const totalProgress = ref(0)

  function validateConfig(config: PatternConfig): void {
    if (!config.imagePath) {
      throw new Error('请先选择图片')
    }
    if (config.gridWidth < MIN_GRID_SIZE || config.gridWidth > MAX_GRID_SIZE) {
      throw new Error(`网格宽度需在 ${MIN_GRID_SIZE}-${MAX_GRID_SIZE} 之间`)
    }
    if (config.gridHeight < MIN_GRID_SIZE || config.gridHeight > MAX_GRID_SIZE) {
      throw new Error(`网格高度需在 ${MIN_GRID_SIZE}-${MAX_GRID_SIZE} 之间`)
    }
    if (paletteStore.allColors.length === 0) {
      throw new Error('色板为空，请先添加颜色')
    }
  }

  async function generate(
    canvasId: string,
    config: PatternConfig
  ): Promise<SavedPattern> {
    isGenerating.value = true
    totalProgress.value = 0
    error.value = null

    try {
      validateConfig(config)

      const { gridWidth, gridHeight, imagePath } = config

      // Step 1: Extract pixels
      totalProgress.value = 10
      const imageInfo = config.imageWidth && config.imageHeight
        ? { width: config.imageWidth, height: config.imageHeight }
        : undefined
      const pixels = await extractPixels(canvasId, imagePath, gridWidth, gridHeight, imageInfo)

      // Step 2: Match colors
      totalProgress.value = 40
      const colorIds = await match(pixels, paletteStore.allColors)

      // Step 3: Build grid cells
      totalProgress.value = 75
      const layout = calculatePegboardLayout(gridWidth, gridHeight)
      const cells = createGridCells(gridWidth, gridHeight, colorIds, layout)

      // Step 4: Build color info map
      const colorMap = new Map<string, { name: string; hex: string }>()
      for (const color of paletteStore.allColors) {
        colorMap.set(color.id, { name: color.nameZh || color.name, hex: color.hex })
      }

      // Step 5: Generate material list and step guide
      const materialList = generateMaterialList(cells, colorMap, layout)
      const stepGuide = generateStepGuide(cells, layout, colorMap)

      totalProgress.value = 95

      const now = Date.now()
      const pattern: SavedPattern = {
        id: `pattern_${now}`,
        name: `图案_${new Date().toLocaleDateString('zh-CN')}`,
        gridWidth,
        gridHeight,
        cells,
        paletteId: 'active',
        originalImagePath: imagePath,
        pegboardLayout: layout,
        materialList,
        stepGuide,
        createdAt: now,
        updatedAt: now,
      }

      totalProgress.value = 100
      return pattern
    } finally {
      isGenerating.value = false
    }
  }

  return {
    isGenerating,
    totalProgress,
    error,
    generate,
  }
}
