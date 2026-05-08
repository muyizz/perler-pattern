export interface BeadColor {
  id: string
  name: string
  nameZh: string
  hex: string
  rgb: [number, number, number]
  lab?: [number, number, number]
  category: ColorCategory
  isCustom: boolean
}

export type ColorCategory =
  | 'black_white'
  | 'red_pink'
  | 'orange_peach'
  | 'yellow_cream'
  | 'green'
  | 'blue'
  | 'purple'
  | 'brown_tan'
  | 'custom'

export interface GridCell {
  row: number
  col: number
  colorId: string
  pegboardIndex: number
  pegboardLocalRow: number
  pegboardLocalCol: number
}

export interface MaterialEntry {
  colorId: string
  colorName: string
  colorHex: string
  totalCount: number
  perPegboard: number[]
}

export interface PegboardLayout {
  pegboardCols: number
  pegboardRows: number
  totalPegboards: number
  pegboardSize: number
}

export interface StepSection {
  type: 'preparation' | 'pegboard' | 'ironing'
  title: string
  subtitle?: string
  rows?: string[]
  items?: string[]
}

export interface SavedPattern {
  id: string
  name: string
  gridWidth: number
  gridHeight: number
  cells: GridCell[]
  paletteId: string
  thumbnailDataUrl?: string
  originalImagePath?: string
  pegboardLayout: PegboardLayout
  materialList: MaterialEntry[]
  stepGuide: StepSection[]
  createdAt: number
  updatedAt: number
}

export interface PatternConfig {
  gridWidth: number
  gridHeight: number
  lockAspectRatio: boolean
  imagePath: string
  imageWidth?: number
  imageHeight?: number
}
