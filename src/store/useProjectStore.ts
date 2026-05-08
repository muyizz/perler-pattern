import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { SavedPattern } from '@/types'
import {
  savePattern,
  loadPatterns,
  loadPatternById,
  deletePattern as removePattern,
} from '@/utils/storage'

export const useProjectStore = defineStore('project', () => {
  const currentPattern = ref<SavedPattern | null>(null)
  const savedPatterns = ref<SavedPattern[]>(loadPatterns())

  function setCurrentPattern(pattern: SavedPattern): void {
    currentPattern.value = pattern
  }

  function persist(pattern: SavedPattern): void {
    pattern.updatedAt = Date.now()
    savePattern(pattern)
    savedPatterns.value = loadPatterns()
  }

  function saveCurrent(): void {
    if (currentPattern.value) {
      persist(currentPattern.value)
    }
  }

  function loadById(id: string): SavedPattern | null {
    const p = loadPatternById(id)
    if (p) currentPattern.value = p
    return p
  }

  function deleteById(id: string): void {
    removePattern(id)
    savedPatterns.value = loadPatterns()
    if (currentPattern.value?.id === id) {
      currentPattern.value = null
    }
  }

  function refreshList(): void {
    savedPatterns.value = loadPatterns()
  }

  return {
    currentPattern,
    savedPatterns,
    setCurrentPattern,
    persist,
    saveCurrent,
    loadById,
    deleteById,
    refreshList,
  }
})
