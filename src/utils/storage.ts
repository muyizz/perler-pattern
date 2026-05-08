import type { SavedPattern, BeadColor } from '@/types'

const KEY_PATTERNS = 'perler_patterns'
const KEY_CUSTOM_COLORS = 'perler_custom_colors'
const KEY_ACTIVE_PALETTE = 'perler_active_palette'

export function savePattern(pattern: SavedPattern): void {
  const patterns = loadPatterns()
  const idx = patterns.findIndex((p) => p.id === pattern.id)
  if (idx >= 0) {
    patterns[idx] = pattern
  } else {
    patterns.unshift(pattern)
  }
  uni.setStorageSync(KEY_PATTERNS, JSON.stringify(patterns))
}

export function loadPatterns(): SavedPattern[] {
  try {
    const raw = uni.getStorageSync(KEY_PATTERNS)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function loadPatternById(id: string): SavedPattern | null {
  const patterns = loadPatterns()
  return patterns.find((p) => p.id === id) || null
}

export function deletePattern(id: string): void {
  const patterns = loadPatterns().filter((p) => p.id !== id)
  uni.setStorageSync(KEY_PATTERNS, JSON.stringify(patterns))
}

export function saveCustomColors(colors: BeadColor[]): void {
  uni.setStorageSync(KEY_CUSTOM_COLORS, JSON.stringify(colors))
}

export function loadCustomColors(): BeadColor[] {
  try {
    const raw = uni.getStorageSync(KEY_CUSTOM_COLORS)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveActivePaletteId(id: string): void {
  uni.setStorageSync(KEY_ACTIVE_PALETTE, id)
}

export function loadActivePaletteId(): string | null {
  try {
    return uni.getStorageSync(KEY_ACTIVE_PALETTE) || null
  } catch {
    return null
  }
}
