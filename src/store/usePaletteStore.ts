import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { BeadColor, ColorCategory } from '@/types'
import { DEFAULT_PALETTE } from '@/utils/default-palette'
import { saveCustomColors, loadCustomColors } from '@/utils/storage'

export const usePaletteStore = defineStore('palette', () => {
  const builtInColors = ref<BeadColor[]>([...DEFAULT_PALETTE])
  const customColors = ref<BeadColor[]>(loadCustomColors())

  const allColors = computed(() => [...builtInColors.value, ...customColors.value])

  const colorsByCategory = computed(() => {
    const map = new Map<ColorCategory, BeadColor[]>()
    for (const color of allColors.value) {
      const cat = color.category
      if (!map.has(cat)) map.set(cat, [])
      map.get(cat)!.push(color)
    }
    return map
  })

  function findColorById(id: string): BeadColor | undefined {
    return allColors.value.find((c) => c.id === id)
  }

  function addCustomColor(color: BeadColor): void {
    color.isCustom = true
    color.category = 'custom'
    customColors.value.push(color)
    persist()
  }

  function removeCustomColor(id: string): void {
    customColors.value = customColors.value.filter((c) => c.id !== id)
    persist()
  }

  function updateCustomColor(id: string, updates: Partial<BeadColor>): void {
    const idx = customColors.value.findIndex((c) => c.id === id)
    if (idx >= 0) {
      customColors.value[idx] = { ...customColors.value[idx], ...updates }
      persist()
    }
  }

  function persist(): void {
    saveCustomColors(customColors.value)
  }

  return {
    builtInColors,
    customColors,
    allColors,
    colorsByCategory,
    findColorById,
    addCustomColor,
    removeCustomColor,
    updateCustomColor,
  }
})
