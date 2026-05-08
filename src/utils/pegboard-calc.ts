import type { PegboardLayout, GridCell } from '@/types'
import { PEGBOARD_SIZE } from './constants'

export function calculatePegboardLayout(
  gridWidth: number,
  gridHeight: number
): PegboardLayout {
  const pegboardCols = Math.ceil(gridWidth / PEGBOARD_SIZE)
  const pegboardRows = Math.ceil(gridHeight / PEGBOARD_SIZE)

  return {
    pegboardCols,
    pegboardRows,
    totalPegboards: pegboardCols * pegboardRows,
    pegboardSize: PEGBOARD_SIZE,
  }
}

export function getCellPegboardInfo(
  row: number,
  col: number,
  layout: PegboardLayout
): { pegboardIndex: number; localRow: number; localCol: number } {
  const pbCol = Math.floor(col / PEGBOARD_SIZE)
  const pbRow = Math.floor(row / PEGBOARD_SIZE)
  return {
    pegboardIndex: pbRow * layout.pegboardCols + pbCol,
    localRow: row % PEGBOARD_SIZE,
    localCol: col % PEGBOARD_SIZE,
  }
}

export function createGridCells(
  gridWidth: number,
  gridHeight: number,
  colorIds: string[],
  layout: PegboardLayout
): GridCell[] {
  const cells: GridCell[] = []

  for (let row = 0; row < gridHeight; row++) {
    for (let col = 0; col < gridWidth; col++) {
      const idx = row * gridWidth + col
      const info = getCellPegboardInfo(row, col, layout)
      cells.push({
        row,
        col,
        colorId: colorIds[idx],
        pegboardIndex: info.pegboardIndex,
        pegboardLocalRow: info.localRow,
        pegboardLocalCol: info.localCol,
      })
    }
  }

  return cells
}
