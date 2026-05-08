// 核心算法测试 - 纯 JS，不依赖任何小程序 API

// ====== 颜色转换 (从 color-convert.ts 移植) ======

function linearize(channel) {
  const c = channel / 255
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

function rgbToXyz([r, g, b]) {
  const rl = linearize(r)
  const gl = linearize(g)
  const bl = linearize(b)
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
  return [
    116 * fy - 16,
    500 * (labF(x / D65_X) - fy),
    200 * (fy - labF(z / D65_Z)),
  ]
}

function rgbToLab(rgb) {
  return xyzToLab(rgbToXyz(rgb))
}

// ====== 色差计算 ======

function deltaE76(lab1, lab2) {
  const dL = lab1[0] - lab2[0]
  const da = lab1[1] - lab2[1]
  const db = lab1[2] - lab2[2]
  return Math.sqrt(dL * dL + da * da + db * db)
}

// ====== 48色板 (简化版) ======

const DEFAULT_PALETTE = [
  { id: 'bw_01', nameZh: '白色', hex: '#FFFFFF', rgb: [255,255,255] },
  { id: 'bw_03', nameZh: '浅灰', hex: '#C0C0C0', rgb: [192,192,192] },
  { id: 'bw_04', nameZh: '灰色', hex: '#808080', rgb: [128,128,128] },
  { id: 'bw_05', nameZh: '深灰', hex: '#4A4A4A', rgb: [74,74,74] },
  { id: 'bw_07', nameZh: '黑色', hex: '#1A1A1A', rgb: [26,26,26] },
  { id: 'rp_02', nameZh: '浅粉', hex: '#FFB6C1', rgb: [255,182,193] },
  { id: 'rp_03', nameZh: '粉色', hex: '#FF69B4', rgb: [255,105,180] },
  { id: 'rp_05', nameZh: '红色', hex: '#E60000', rgb: [230,0,0] },
  { id: 'rp_07', nameZh: '砖红', hex: '#B22222', rgb: [178,34,34] },
  { id: 'op_03', nameZh: '橙色', hex: '#FF8C00', rgb: [255,140,0] },
  { id: 'yc_02', nameZh: '黄色', hex: '#FFD700', rgb: [255,215,0] },
  { id: 'gn_03', nameZh: '浅绿', hex: '#32CD32', rgb: [50,205,50] },
  { id: 'gn_04', nameZh: '亮绿', hex: '#00B300', rgb: [0,179,0] },
  { id: 'gn_06', nameZh: '深绿', hex: '#006600', rgb: [0,102,0] },
  { id: 'gn_07', nameZh: '鸭绿', hex: '#008080', rgb: [0,128,128] },
  { id: 'bl_02', nameZh: '浅蓝', hex: '#87CEEB', rgb: [135,206,235] },
  { id: 'bl_04', nameZh: '天蓝', hex: '#4682B4', rgb: [70,130,180] },
  { id: 'bl_05', nameZh: '钴蓝', hex: '#0047AB', rgb: [0,71,171] },
  { id: 'bl_06', nameZh: '深蓝', hex: '#00008B', rgb: [0,0,139] },
  { id: 'pu_03', nameZh: '紫色', hex: '#800080', rgb: [128,0,128] },
  { id: 'pu_01', nameZh: '薰衣草紫', hex: '#E6E6FA', rgb: [230,230,250] },
  { id: 'bt_01', nameZh: '棕褐', hex: '#8B5A2B', rgb: [139,90,43] },
  { id: 'bt_02', nameZh: '棕色', hex: '#654321', rgb: [101,67,33] },
  { id: 'bw_02', nameZh: '奶油色', hex: '#FFFDD0', rgb: [255,253,208] },
]

// Pre-compute LAB values
for (const color of DEFAULT_PALETTE) {
  color.lab = rgbToLab(color.rgb)
}

// ====== 颜色匹配 ======

function findNearestColor(pixelRgb, palette) {
  const pixelLab = rgbToLab(pixelRgb)
  let bestColor = palette[0]
  let bestDist = Infinity
  for (const color of palette) {
    const d = deltaE76(pixelLab, color.lab)
    if (d < bestDist) {
      bestDist = d
      bestColor = color
    }
  }
  return bestColor
}

function matchPixels(pixels, palette) {
  const cache = new Map()
  const results = []
  for (const pixel of pixels) {
    const key = pixel.join(',')
    if (cache.has(key)) {
      results.push(cache.get(key))
    } else {
      const color = findNearestColor(pixel, palette)
      cache.set(key, color.id)
      results.push(color.id)
    }
  }
  return results
}

// ====== 拼豆板布局 ======

const PEGBOARD_SIZE = 29

function calculatePegboardLayout(gridWidth, gridHeight) {
  const pegboardCols = Math.ceil(gridWidth / PEGBOARD_SIZE)
  const pegboardRows = Math.ceil(gridHeight / PEGBOARD_SIZE)
  return { pegboardCols, pegboardRows, totalPegboards: pegboardCols * pegboardRows, pegboardSize: PEGBOARD_SIZE }
}

function createGridCells(gridWidth, gridHeight, colorIds, layout) {
  const cells = []
  for (let row = 0; row < gridHeight; row++) {
    for (let col = 0; col < gridWidth; col++) {
      const idx = row * gridWidth + col
      const pbCol = Math.floor(col / PEGBOARD_SIZE)
      const pbRow = Math.floor(row / PEGBOARD_SIZE)
      cells.push({
        row, col,
        colorId: colorIds[idx],
        pegboardIndex: pbRow * layout.pegboardCols + pbCol,
        pegboardLocalRow: row % PEGBOARD_SIZE,
        pegboardLocalCol: col % PEGBOARD_SIZE,
      })
    }
  }
  return cells
}

function generateMaterialList(cells, paletteMap, layout) {
  const map = new Map()
  for (const cell of cells) {
    const color = paletteMap.get(cell.colorId)
    if (!color) continue
    let entry = map.get(cell.colorId)
    if (!entry) {
      entry = { name: color.name, hex: color.hex, byBoard: new Array(layout.totalPegboards).fill(0) }
      map.set(cell.colorId, entry)
    }
    entry.byBoard[cell.pegboardIndex]++
  }
  const list = []
  for (const [colorId, entry] of map) {
    list.push({
      colorId, colorName: entry.name, colorHex: entry.hex,
      totalCount: entry.byBoard.reduce((a, b) => a + b, 0),
      perPegboard: entry.byBoard,
    })
  }
  list.sort((a, b) => b.totalCount - a.totalCount)
  return list
}

// ====== 测试 ======

let passed = 0
let failed = 0

function assert(condition, msg) {
  if (condition) {
    passed++
  } else {
    failed++
    console.error(`  ❌ FAIL: ${msg}`)
  }
}

console.log('=== 拼豆图案生成器 - 核心算法测试 ===\n')

// 测试1: 颜色转换 - 黑色
console.log('1. 颜色转换 RGB→LAB')
{
  const blackLab = rgbToLab([0, 0, 0])
  assert(Math.abs(blackLab[0] - 0) < 0.1, '黑色 L 值应接近 0')
  assert(Math.abs(blackLab[1]) < 0.1, '黑色 a 值应接近 0')
  assert(Math.abs(blackLab[2]) < 0.1, '黑色 b 值应接近 0')
  console.log(`   黑色 LAB: L=${blackLab[0].toFixed(2)} a=${blackLab[1].toFixed(2)} b=${blackLab[2].toFixed(2)}`)

  const whiteLab = rgbToLab([255, 255, 255])
  assert(whiteLab[0] > 99, '白色 L 值应接近 100')
  assert(Math.abs(whiteLab[1]) < 0.2, '白色 a 值应接近 0')
  assert(Math.abs(whiteLab[2]) < 0.2, '白色 b 值应接近 0')
  console.log(`   白色 LAB: L=${whiteLab[0].toFixed(2)} a=${whiteLab[1].toFixed(2)} b=${whiteLab[2].toFixed(2)}`)

  const redLab = rgbToLab([255, 0, 0])
  assert(redLab[0] > 50, '红色 L 值应 > 50')
  assert(redLab[1] > 50, '红色 a 值应为正数（偏红）')
  console.log(`   红色 LAB: L=${redLab[0].toFixed(2)} a=${redLab[1].toFixed(2)} b=${redLab[2].toFixed(2)}`)
}

// 测试2: 色差计算
console.log('\n2. 色差计算 (CIE76 Delta E)')
{
  const delta_black_white = deltaE76(rgbToLab([0, 0, 0]), rgbToLab([255, 255, 255]))
  assert(delta_black_white > 50, '黑白之间的色差应该很大 (>50)')
  console.log(`   黑白 ΔE: ${delta_black_white.toFixed(2)}`)

  const red1 = rgbToLab([255, 0, 0])
  const red2 = rgbToLab([250, 5, 5])
  const delta_red = deltaE76(red1, red2)
  assert(delta_red < 5, '相近红色的色差应该很小 (<5)')
  console.log(`   相近红色 ΔE: ${delta_red.toFixed(2)}`)
}

// 测试3: 颜色匹配
console.log('\n3. 颜色匹配')
{
  // 纯红色应该匹配到红色
  const match1 = findNearestColor([230, 0, 0], DEFAULT_PALETTE)
  assert(match1.nameZh === '红色', `纯红色应匹配到红色，实际: ${match1.nameZh}`)
  console.log(`   [230,0,0] → ${match1.nameZh} (${match1.hex})`)

  // 浅粉色应该匹配到浅粉
  const match2 = findNearestColor([255, 180, 195], DEFAULT_PALETTE)
  console.log(`   [255,180,195] → ${match2.nameZh} (${match2.hex})`)

  // 深蓝色应该匹配到深蓝
  const match3 = findNearestColor([10, 10, 130], DEFAULT_PALETTE)
  console.log(`   [10,10,130] → ${match3.nameZh} (${match3.hex})`)

  // 草绿色
  const match4 = findNearestColor([40, 200, 50], DEFAULT_PALETTE)
  console.log(`   [40,200,50] → ${match4.nameZh} (${match4.hex})`)
}

// 测试4: 批量像素匹配和缓存
console.log('\n4. 批量匹配 + 像素缓存')
{
  const pixels = [
    [255, 0, 0], [255, 0, 0], [255, 0, 0], // 重复3次红色
    [0, 0, 0], [0, 0, 0],                     // 重复2次黑色
    [255, 255, 255],
  ]
  const results = matchPixels(pixels, DEFAULT_PALETTE)
  assert(results.length === pixels.length, '结果数量应匹配')
  assert(results[0] === results[1], '相同颜色应返回相同ID (缓存生效)')
  assert(results[0] === results[2], '相同颜色应返回相同ID')
  assert(results[3] === results[4], '相同黑色应返回相同ID')
  console.log(`   ${pixels.length} 个像素 → ${results.length} 个颜色ID (缓存有效)`)
}

// 测试5: 拼豆板布局
console.log('\n5. 拼豆板布局计算')
{
  // 29x29 = 1块板
  const layout1 = calculatePegboardLayout(29, 29)
  assert(layout1.totalPegboards === 1, '29×29 = 1块板')
  console.log(`   29×29 → ${layout1.totalPegboards}块板 (${layout1.pegboardCols}×${layout1.pegboardRows})`)

  // 50x50 = 4块板 (2x2)
  const layout2 = calculatePegboardLayout(50, 50)
  assert(layout2.totalPegboards === 4, '50×50 = 4块板')
  console.log(`   50×50 → ${layout2.totalPegboards}块板 (${layout2.pegboardCols}×${layout2.pegboardRows})`)

  // 58x58 = 4块板 (2x2)
  const layout3 = calculatePegboardLayout(58, 58)
  assert(layout3.totalPegboards === 4, '58×58 = 4块板')
  console.log(`   58×58 → ${layout3.totalPegboards}块板 (${layout3.pegboardCols}×${layout3.pegboardRows})`)

  // 60x45 = 6块板 (3x2)
  const layout4 = calculatePegboardLayout(60, 45)
  assert(layout4.totalPegboards === 6, '60×45 = 6块板')
  console.log(`   60×45 → ${layout4.totalPegboards}块板 (${layout4.pegboardCols}×${layout4.pegboardRows})`)
}

// 测试6: 网格生成和材料清单
console.log('\n6. 模拟完整生成流程')
{
  const W = 29, H = 29
  // 模拟简单红蓝色块的像素
  const pixels = []
  for (let r = 0; r < H; r++) {
    for (let c = 0; c < W; c++) {
      if (c < 14) pixels.push([230, 0, 0])      // 左半红色
      else pixels.push([0, 0, 230])             // 右半蓝色
    }
  }

  const colorIds = matchPixels(pixels, DEFAULT_PALETTE)
  assert(colorIds.length === W * H, '像素数应正确')
  console.log(`   输入 ${W}×${H}=${W*H} 像素 → ${new Set(colorIds).size} 种颜色`)

  const layout = calculatePegboardLayout(W, H)
  const cells = createGridCells(W, H, colorIds, layout)
  assert(cells.length === W * H, '网格单元格数应正确')

  const paletteMap = new Map()
  for (const c of DEFAULT_PALETTE) paletteMap.set(c.id, { name: c.nameZh, hex: c.hex })

  const materials = generateMaterialList(cells, paletteMap, layout)
  console.log(`   材料清单:`)
  for (const m of materials) {
    const expected = m.colorName === '红色' ? 14 * 29 : 15 * 29
    if (m.colorName === '红色') {
      assert(m.totalCount === 406, `红色应406颗，实际${m.totalCount}`)
    }
    console.log(`     ${m.colorName}: ${m.totalCount}颗`)
  }
  const total = materials.reduce((s, m) => s + m.totalCount, 0)
  assert(total === W * H, `总数应=${W*H}，实际${total}`)
  console.log(`   总计: ${total}颗 ✅`)
}

// 测试7: 性能测试
console.log('\n7. 性能测试 (50×50 = 2500 像素)')
{
  const pixels = []
  for (let i = 0; i < 2500; i++) {
    pixels.push([Math.floor(Math.random() * 256), Math.floor(Math.random() * 256), Math.floor(Math.random() * 256)])
  }

  const start = Date.now()
  const results = matchPixels(pixels, DEFAULT_PALETTE)
  const elapsed = Date.now() - start
  console.log(`   2500像素匹配耗时: ${elapsed}ms`)
  assert(elapsed < 1000, '2500像素应在1秒内完成')
}

console.log(`\n=== 测试结果: ${passed} 通过, ${failed} 失败 ===`)
process.exit(failed > 0 ? 1 : 0)
