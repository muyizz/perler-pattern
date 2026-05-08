export const PEGBOARD_SIZE = 29
export const MAX_GRID_SIZE = 100
export const MIN_GRID_SIZE = 10
export const DEFAULT_GRID_SIZE = 50
export const TILE_SIZE = 50
export const MAX_CANVAS_DIM = 1000

export const GRID_PRESETS = [
  { label: '小 (29×29)', width: 29, height: 29 },
  { label: '中 (50×50)', width: 50, height: 50 },
  { label: '大 (58×58)', width: 58, height: 58 },
  { label: '超大 (87×87)', width: 87, height: 87 },
]

export const COLOR_CATEGORY_LABELS: Record<string, string> = {
  black_white: '黑白灰',
  red_pink: '红粉色系',
  orange_peach: '橙桃色系',
  yellow_cream: '黄米色系',
  green: '绿色系',
  blue: '蓝色系',
  purple: '紫色系',
  brown_tan: '棕色系',
  custom: '自定义',
}
