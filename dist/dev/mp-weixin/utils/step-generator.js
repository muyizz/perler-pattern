"use strict";
function generateMaterialList(cells, paletteColors, layout) {
  const map = /* @__PURE__ */ new Map();
  for (const cell of cells) {
    const color = paletteColors.get(cell.colorId);
    if (!color)
      continue;
    let entry = map.get(cell.colorId);
    if (!entry) {
      entry = {
        name: color.name,
        hex: color.hex,
        byBoard: new Array(layout.totalPegboards).fill(0)
      };
      map.set(cell.colorId, entry);
    }
    entry.byBoard[cell.pegboardIndex]++;
  }
  const list = [];
  for (const [colorId, entry] of map) {
    list.push({
      colorId,
      colorName: entry.name,
      colorHex: entry.hex,
      totalCount: entry.byBoard.reduce((a, b) => a + b, 0),
      perPegboard: entry.byBoard
    });
  }
  list.sort((a, b) => b.totalCount - a.totalCount);
  return list;
}
function generateStepGuide(cells, layout, paletteColors) {
  const steps = [];
  steps.push({
    type: "preparation",
    title: "准备工作",
    items: [
      `准备 ${layout.totalPegboards} 块拼豆板（标准29×29方形板）`,
      `按照材料清单准备各色拼豆`,
      `准备熨烫纸和熨斗（中温约160°C）`,
      `准备镊子（方便夹取拼豆）`
    ]
  });
  for (let pi = 0; pi < layout.totalPegboards; pi++) {
    const boardCells = cells.filter((c) => c.pegboardIndex === pi).sort((a, b) => a.pegboardLocalRow - b.pegboardLocalRow || a.pegboardLocalCol - b.pegboardLocalCol);
    const rows = /* @__PURE__ */ new Map();
    for (const cell of boardCells) {
      const r = cell.pegboardLocalRow;
      if (!rows.has(r))
        rows.set(r, []);
      rows.get(r).push(cell);
    }
    const rowInstructions = [];
    for (const [rowIdx, rowCells] of rows) {
      const compressed = compressRuns(rowCells, paletteColors);
      rowInstructions.push(`第${rowIdx + 1}行: ${compressed}`);
    }
    steps.push({
      type: "pegboard",
      title: `板 ${pi + 1}`,
      subtitle: layout.totalPegboards > 1 ? `拼豆板左上起第${pi + 1}块` : void 0,
      rows: rowInstructions
    });
  }
  steps.push({
    type: "ironing",
    title: "熨烫固定",
    items: [
      `将熨烫纸覆盖在完成拼放的拼豆板上`,
      `熨斗调至中温（约160°C），在熨烫纸上均匀缓慢移动`,
      `观察拼豆表面开始融化并相互粘合即可停止`,
      `冷却约5分钟后取下熨烫纸`,
      `如需双面熨烫，将拼豆从板上取下翻面，重复上述步骤`
    ]
  });
  return steps;
}
function compressRuns(cells, paletteColors) {
  if (cells.length === 0)
    return "";
  const parts = [];
  let i = 0;
  while (i < cells.length) {
    let count = 1;
    const colorId = cells[i].colorId;
    while (i + count < cells.length && cells[i + count].colorId === colorId) {
      count++;
    }
    const color = paletteColors.get(colorId);
    const label = color ? color.name : colorId;
    parts.push(count > 1 ? `${label}(${count})` : label);
    i += count;
  }
  return parts.join(" → ");
}
exports.generateMaterialList = generateMaterialList;
exports.generateStepGuide = generateStepGuide;
