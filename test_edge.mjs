// 边缘情况测试 - 覆盖边界值和异常输入

function linearize(c) {
  const channel = c / 255
  return channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4)
}

function rgbToXyz([r, g, b]) {
  const rl = linearize(r), gl = linearize(g), bl = linearize(b)
  return [
    (rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375) * 100,
    (rl * 0.2126729 + gl * 0.7151522 + bl * 0.072175) * 100,
    (rl * 0.0193339 + gl * 0.119192 + bl * 0.9503041) * 100,
  ]
}

function labF(t) {
  const delta = 6 / 29
  return t > delta * delta * delta ? Math.cbrt(t) : t / (3 * delta * delta) + 4 / 29
}

function xyzToLab([x, y, z]) {
  const D65_X = 95.047, D65_Y = 100.0, D65_Z = 108.883
  const fy = labF(y / D65_Y)
  return [116 * fy - 16, 500 * (labF(x / D65_X) - fy), 200 * (fy - labF(z / D65_Z))]
}

function rgbToLab(rgb) { return xyzToLab(rgbToXyz(rgb)) }

function deltaE76(lab1, lab2) {
  return Math.sqrt((lab1[0]-lab2[0])**2 + (lab1[1]-lab2[1])**2 + (lab1[2]-lab2[2])**2)
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const full = clean.length === 3 ? clean[0]+clean[0]+clean[1]+clean[1]+clean[2]+clean[2] : clean
  return [parseInt(full.substring(0,2),16), parseInt(full.substring(2,4),16), parseInt(full.substring(4,6),16)]
}

function rgbToHex([r, g, b]) {
  return '#' + [r,g,b].map(c => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, '0')).join('')
}

const PEGBOARD_SIZE = 29

function calculatePegboardLayout(gw, gh) {
  const pc = Math.ceil(gw / PEGBOARD_SIZE), pr = Math.ceil(gh / PEGBOARD_SIZE)
  return { pegboardCols: pc, pegboardRows: pr, totalPegboards: pc * pr, pegboardSize: PEGBOARD_SIZE }
}

function createGridCells(gw, gh, colorIds, layout) {
  const cells = []
  for (let r = 0; r < gh; r++)
    for (let c = 0; c < gw; c++) {
      const idx = r * gw + c
      cells.push({ row: r, col: c, colorId: colorIds[idx],
        pegboardIndex: Math.floor(r/PEGBOARD_SIZE)*layout.pegboardCols + Math.floor(c/PEGBOARD_SIZE),
        pegboardLocalRow: r % PEGBOARD_SIZE, pegboardLocalCol: c % PEGBOARD_SIZE })
    }
  return cells
}

function compressRuns(colorIds, paletteMap) {
  const rows = []
  for (let r = 0; r < colorIds.length; r++) {
    const row = colorIds[r]
    const parts = []
    let i = 0
    while (i < row.length) {
      const id = row[i]
      let count = 1
      while (i + count < row.length && row[i + count] === id) count++
      parts.push({ count, name: paletteMap.get(id)?.name || id })
      i += count
    }
    rows.push(parts)
  }
  return rows
}

// ====== 测试 ======

let passed = 0, failed = 0
function assert(cond, msg) { cond ? passed++ : (failed++, console.error(`  FAIL: ${msg}`)) }

console.log('=== 边缘情况测试 ===\n')

// 1. 最小网格 (10×10)
console.log('1. 最小网格 10×10')
{
  const layout = calculatePegboardLayout(10, 10)
  assert(layout.totalPegboards === 1, '10×10 应在1块板内')
  assert(layout.pegboardCols === 1 && layout.pegboardRows === 1, '行列各1块板')

  const ids = new Array(100).fill('test_color')
  const cells = createGridCells(10, 10, ids, layout)
  assert(cells.length === 100, '应生成100个单元格')
  // 验证 pegboardLocal 坐标
  assert(cells[0].pegboardLocalRow === 0 && cells[0].pegboardLocalCol === 0, '第一个单元格局部坐标(0,0)')
  assert(cells[99].pegboardLocalRow === 9 && cells[99].pegboardLocalCol === 9, '最后一个单元格局部坐标(9,9)')
  console.log('   10×10 网格验证通过')
}

// 2. 最大网格 (100×100)
console.log('\n2. 最大网格 100×100')
{
  const layout = calculatePegboardLayout(100, 100)
  assert(layout.pegboardCols === 4 && layout.pegboardRows === 4, '100×100 = 4×4拼豆板')
  assert(layout.totalPegboards === 16, '共16块板')
  console.log(`   100×100 → ${layout.totalPegboards}块板`)

  const ids = new Array(10000).fill('test')
  const cells = createGridCells(100, 100, ids, layout)
  assert(cells.length === 10000, '10000个单元格')
  console.log('   100×100 网格验证通过')
}

// 3. 十六进制颜色转换
console.log('\n3. HEX ↔ RGB 转换')
{
  const rgb1 = hexToRgb('#FF0000')
  assert(rgb1[0]===255 && rgb1[1]===0 && rgb1[2]===0, '#FF0000 → (255,0,0)')

  const rgb2 = hexToRgb('#0F0')
  assert(rgb2[0]===0 && rgb2[1]===255 && rgb2[2]===0, '简写 #0F0 → (0,255,0)')

  const hex1 = rgbToHex([0, 128, 255])
  assert(hex1 === '#0080ff', `(0,128,255) → #0080ff, 实际: ${hex1}`)

  const hex2 = rgbToHex([0, 0, 0])
  assert(hex2 === '#000000', '(0,0,0) → #000000')

  const hex3 = rgbToHex([255, 255, 255])
  assert(hex3 === '#ffffff', '(255,255,255) → #ffffff')
  console.log('   HEX↔RGB 转换正确')
}

// 4. 极端色差
console.log('\n4. 极端色差值')
{
  const d1 = deltaE76(rgbToLab([0,0,0]), rgbToLab([0,0,0]))
  assert(d1 === 0, '相同颜色 ΔE = 0')
  assert(d1 < 0.001, 'ΔE 对于相同颜色为 0')

  const d2 = deltaE76(rgbToLab([0,0,0]), rgbToLab([255,255,255]))
  assert(d2 > 99, '黑白 ΔE 应接近 100')
  console.log(`   黑白ΔE: ${d2.toFixed(2)} (期望≈100)`)
}

// 5. 跨边界拼豆板布局
console.log('\n5. 跨边界拼豆板')
{
  const layout = calculatePegboardLayout(30, 28)
  assert(layout.pegboardCols === 2, '宽度30需要2块板')
  assert(layout.pegboardRows === 1, '高度28只需1块板')

  const ids = new Array(30 * 28).fill('')
  for (let i = 0; i < ids.length; i++) ids[i] = 'c' + i
  const cells = createGridCells(30, 28, ids, layout)

  // 检查第28列(索引28)和第29列(索引29)的拼豆板归属
  const cell28 = cells.find(c => c.row === 0 && c.col === 28)
  const cell29 = cells.find(c => c.row === 0 && c.col === 29)
  assert(cell28.pegboardIndex === 0, '第28列(0-based)应在第0块板')
  assert(cell29.pegboardIndex === 1, '第29列(0-based)应在第1块板')
  assert(cell29.pegboardLocalCol === 0, '第29列在第1块板的局部列为0')
  console.log('   跨板边界坐标正确')
}

// 6. 行程压缩
console.log('\n6. 行程压缩')
{
  const map = new Map([['r', { name: '红' }], ['b', { name: '蓝' }]])
  const rows = [
    ['r','r','r','b','b'],
    ['r','b','r','b','r'],
  ]
  const compressed = compressRuns(rows, map)

  assert(compressed[0].length === 2, '第1行压缩后应有2段')
  assert(compressed[0][0].count === 3 && compressed[0][0].name === '红', '红×3')
  assert(compressed[0][1].count === 2 && compressed[0][1].name === '蓝', '蓝×2')
  assert(compressed[1].length === 5, '第2行交替5段(每段1个)')
  console.log('   行程压缩正确')
}

// 7. 大尺寸性能
console.log('\n7. 100×100 网格性能')
{
  const layout = calculatePegboardLayout(100, 100)
  const ids = new Array(10000)
  for (let i = 0; i < 10000; i++) ids[i] = 'c' + (i % 24)
  const start = Date.now()
  const cells = createGridCells(100, 100, ids, layout)
  const elapsed = Date.now() - start
  console.log(`   10000个单元格构建耗时: ${elapsed}ms`)
  assert(elapsed < 200, '10000单元格应在200ms内构建完成')
  assert(cells.length === 10000, '单元格数量正确')
}

// 8. 无边界的拼豆板 (精确匹配)
console.log('\n8. 精确拼豆板边界')
{
  const l1 = calculatePegboardLayout(29, 29)
  assert(l1.totalPegboards === 1, '29x29 = 正好1块板')

  const l2 = calculatePegboardLayout(58, 58)
  assert(l2.totalPegboards === 4, '58x58 = 正好4块板')
  assert(l2.pegboardCols === 2 && l2.pegboardRows === 2, '2x2排列')

  const l3 = calculatePegboardLayout(87, 87)
  assert(l3.totalPegboards === 9, '87x87 = 9块板')
  console.log('   精确边界验证通过')
}

console.log(`\n=== 边缘测试结果: ${passed} 通过, ${failed} 失败 ===`)
process.exit(failed > 0 ? 1 : 0)
