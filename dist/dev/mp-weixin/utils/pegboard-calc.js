"use strict";
const utils_constants = require("./constants.js");
function calculatePegboardLayout(gridWidth, gridHeight) {
  const pegboardCols = Math.ceil(gridWidth / utils_constants.PEGBOARD_SIZE);
  const pegboardRows = Math.ceil(gridHeight / utils_constants.PEGBOARD_SIZE);
  return {
    pegboardCols,
    pegboardRows,
    totalPegboards: pegboardCols * pegboardRows,
    pegboardSize: utils_constants.PEGBOARD_SIZE
  };
}
function getCellPegboardInfo(row, col, layout) {
  const pbCol = Math.floor(col / utils_constants.PEGBOARD_SIZE);
  const pbRow = Math.floor(row / utils_constants.PEGBOARD_SIZE);
  return {
    pegboardIndex: pbRow * layout.pegboardCols + pbCol,
    localRow: row % utils_constants.PEGBOARD_SIZE,
    localCol: col % utils_constants.PEGBOARD_SIZE
  };
}
function createGridCells(gridWidth, gridHeight, colorIds, layout) {
  const cells = [];
  for (let row = 0; row < gridHeight; row++) {
    for (let col = 0; col < gridWidth; col++) {
      const idx = row * gridWidth + col;
      const info = getCellPegboardInfo(row, col, layout);
      cells.push({
        row,
        col,
        colorId: colorIds[idx],
        pegboardIndex: info.pegboardIndex,
        pegboardLocalRow: info.localRow,
        pegboardLocalCol: info.localCol
      });
    }
  }
  return cells;
}
exports.calculatePegboardLayout = calculatePegboardLayout;
exports.createGridCells = createGridCells;
