// 端到端测试：模拟完整的 图片上传 → 像素提取 → 颜色匹配 → 图案生成 流程
// 使用真实图片的模拟像素数据

// ====== 从源码移植的核心函数 ======

function linearize(c) {
  c = c / 255
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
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

function deltaE76(l1, l2) {
  const dL = l1[0] - l2[0], da = l1[1] - l2[1], db = l1[2] - l2[2]
  return Math.sqrt(dL * dL + da * da + db * db)
}

// ====== 模拟 48 色板 ======
const PALETTE = [
  { id:'bw_01', nameZh:'白色', hex:'#FFFFFF', rgb:[255,255,255] },
  { id:'bw_02', nameZh:'奶油色', hex:'#FFFDD0', rgb:[255,253,208] },
  { id:'bw_03', nameZh:'浅灰', hex:'#C0C0C0', rgb:[192,192,192] },
  { id:'bw_04', nameZh:'灰色', hex:'#808080', rgb:[128,128,128] },
  { id:'bw_05', nameZh:'深灰', hex:'#4A4A4A', rgb:[74,74,74] },
  { id:'bw_06', nameZh:'炭灰色', hex:'#333333', rgb:[51,51,51] },
  { id:'bw_07', nameZh:'黑色', hex:'#1A1A1A', rgb:[26,26,26] },
  { id:'rp_01', nameZh:'腮红', hex:'#F4C2C2', rgb:[244,194,194] },
  { id:'rp_02', nameZh:'浅粉', hex:'#FFB6C1', rgb:[255,182,193] },
  { id:'rp_03', nameZh:'粉色', hex:'#FF69B4', rgb:[255,105,180] },
  { id:'rp_04', nameZh:'亮粉', hex:'#FF1493', rgb:[255,20,147] },
  { id:'rp_05', nameZh:'红色', hex:'#E60000', rgb:[230,0,0] },
  { id:'rp_06', nameZh:'蔓越莓红', hex:'#A81000', rgb:[168,16,0] },
  { id:'rp_07', nameZh:'砖红', hex:'#B22222', rgb:[178,34,34] },
  { id:'rp_08', nameZh:'铁锈红', hex:'#B7410E', rgb:[183,65,14] },
  { id:'op_01', nameZh:'蜜桃色', hex:'#FFCBA4', rgb:[255,203,164] },
  { id:'op_02', nameZh:'奶油糖色', hex:'#E6A860', rgb:[230,168,96] },
  { id:'op_03', nameZh:'橙色', hex:'#FF8C00', rgb:[255,140,0] },
  { id:'op_04', nameZh:'柑橘橙', hex:'#F28500', rgb:[242,133,0] },
  { id:'op_05', nameZh:'芝士黄', hex:'#FFBF00', rgb:[255,191,0] },
  { id:'yc_01', nameZh:'柔黄', hex:'#FDFD96', rgb:[253,253,150] },
  { id:'yc_02', nameZh:'黄色', hex:'#FFD700', rgb:[255,215,0] },
  { id:'yc_03', nameZh:'蜂蜜色', hex:'#DAA520', rgb:[218,165,32] },
  { id:'yc_04', nameZh:'浅驼色', hex:'#C4A882', rgb:[196,168,130] },
  { id:'yc_05', nameZh:'沙色', hex:'#D2B48C', rgb:[210,180,140] },
  { id:'gn_01', nameZh:'薄荷绿', hex:'#98FF98', rgb:[152,255,152] },
  { id:'gn_02', nameZh:'柔绿', hex:'#90EE90', rgb:[144,238,144] },
  { id:'gn_03', nameZh:'浅绿', hex:'#32CD32', rgb:[50,205,50] },
  { id:'gn_04', nameZh:'亮绿', hex:'#00B300', rgb:[0,179,0] },
  { id:'gn_05', nameZh:'奇异果绿', hex:'#8BC34A', rgb:[139,195,74] },
  { id:'gn_06', nameZh:'深绿', hex:'#006600', rgb:[0,102,0] },
  { id:'gn_07', nameZh:'鸭绿', hex:'#008080', rgb:[0,128,128] },
  { id:'gn_08', nameZh:'橄榄绿', hex:'#6B8E23', rgb:[107,142,35] },
  { id:'bl_01', nameZh:'柔蓝', hex:'#AEC6CF', rgb:[174,198,207] },
  { id:'bl_02', nameZh:'浅蓝', hex:'#87CEEB', rgb:[135,206,235] },
  { id:'bl_03', nameZh:'牙膏蓝', hex:'#66CDAA', rgb:[102,205,170] },
  { id:'bl_04', nameZh:'天蓝', hex:'#4682B4', rgb:[70,130,180] },
  { id:'bl_05', nameZh:'钴蓝', hex:'#0047AB', rgb:[0,71,171] },
  { id:'bl_06', nameZh:'深蓝', hex:'#00008B', rgb:[0,0,139] },
  { id:'bl_07', nameZh:'青蓝', hex:'#40E0D0', rgb:[64,224,208] },
  { id:'bl_08', nameZh:'午夜蓝', hex:'#191970', rgb:[25,25,112] },
  { id:'pu_01', nameZh:'薰衣草紫', hex:'#E6E6FA', rgb:[230,230,250] },
  { id:'pu_02', nameZh:'柔紫', hex:'#CBAACB', rgb:[203,170,203] },
  { id:'pu_03', nameZh:'紫色', hex:'#800080', rgb:[128,0,128] },
  { id:'pu_04', nameZh:'梅子紫', hex:'#673147', rgb:[103,49,71] },
  { id:'pu_05', nameZh:'茄子紫', hex:'#3A1A3A', rgb:[58,26,58] },
  { id:'bt_01', nameZh:'棕褐', hex:'#8B5A2B', rgb:[139,90,43] },
  { id:'bt_02', nameZh:'棕色', hex:'#654321', rgb:[101,67,33] },
]
PALETTE.forEach(c => c.lab = rgbToLab(c.rgb))

function findNearestColor(pixelRgb, palette) {
  const pixelLab = rgbToLab(pixelRgb)
  let best = palette[0], bestDist = Infinity
  for (const c of palette) {
    const d = deltaE76(pixelLab, c.lab)
    if (d < bestDist) { bestDist = d; best = c }
  }
  return best
}

function matchPixels(pixels, palette) {
  const cache = new Map()
  return pixels.map(p => {
    const key = p.join(',')
    if (!cache.has(key)) cache.set(key, findNearestColor(p, palette).id)
    return cache.get(key)
  })
}

const PEGBOARD = 29
function calcLayout(gw, gh) {
  const pc = Math.ceil(gw / PEGBOARD), pr = Math.ceil(gh / PEGBOARD)
  return { pegboardCols: pc, pegboardRows: pr, totalPegboards: pc * pr }
}

function createGridCells(gw, gh, colorIds, layout) {
  const cells = []
  for (let r = 0; r < gh; r++) for (let c = 0; c < gw; c++) {
    const idx = r * gw + c
    const pbc = Math.floor(c / PEGBOARD), pbr = Math.floor(r / PEGBOARD)
    cells.push({ row: r, col: c, colorId: colorIds[idx],
      pegboardIndex: pbr * layout.pegboardCols + pbc,
      pegboardLocalRow: r % PEGBOARD, pegboardLocalCol: c % PEGBOARD })
  }
  return cells
}

function genMaterialList(cells, colorMap, layout) {
  const map = new Map()
  for (const cell of cells) {
    const info = colorMap.get(cell.colorId); if (!info) continue
    let e = map.get(cell.colorId)
    if (!e) { e = { name: info.name, hex: info.hex, byBoard: Array(layout.totalPegboards).fill(0) }; map.set(cell.colorId, e) }
    e.byBoard[cell.pegboardIndex]++
  }
  return [...map.entries()].map(([id, e]) => ({
    colorId: id, colorName: e.name, colorHex: e.hex,
    totalCount: e.byBoard.reduce((a, b) => a + b, 0), perPegboard: e.byBoard
  })).sort((a, b) => b.totalCount - a.totalCount)
}

function genStepGuide(cells, layout, colorMap) {
  const steps = []
  steps.push({ type: 'preparation', title: '准备工作', items: [
    `准备 ${layout.totalPegboards} 块拼豆板`, `按照材料清单准备各色拼豆`, `准备熨烫纸和熨斗`, `准备镊子`
  ]})
  for (let pi = 0; pi < layout.totalPegboards; pi++) {
    const boardCells = cells.filter(c => c.pegboardIndex === pi)
      .sort((a, b) => a.pegboardLocalRow - b.pegboardLocalRow || a.pegboardLocalCol - b.pegboardLocalCol)
    const rows = new Map()
    for (const c of boardCells) { if (!rows.has(c.pegboardLocalRow)) rows.set(c.pegboardLocalRow, []); rows.get(c.pegboardLocalRow).push(c) }
    const ri = []
    for (const [r, rcs] of rows) {
      let line = `第${r+1}行: `, i = 0
      const parts = []
      while (i < rcs.length) {
        let cnt = 1; const cid = rcs[i].colorId
        while (i + cnt < rcs.length && rcs[i + cnt].colorId === cid) cnt++
        const name = colorMap.get(cid)?.name || cid
        parts.push(cnt > 1 ? `${name}(${cnt})` : name)
        i += cnt
      }
      ri.push(line + parts.join(' → '))
    }
    steps.push({ type: 'pegboard', title: `板 ${pi+1}`, rows: ri })
  }
  steps.push({ type: 'ironing', title: '熨烫固定', items: [
    `将熨烫纸覆盖在拼豆板上`, `熨斗调至中温(约160°C)均匀加热`, `冷却5分钟后取下熨烫纸`, `翻面重复熨烫(可选)`
  ]})
  return steps
}

// ====== 测试场景 ======

let passed = 0, failed = 0
function assert(c, msg) { if (c) passed++; else { failed++; console.error(`  ❌ ${msg}`) } }
function report(name) { console.log(`\n📋 ${name}`) }

// ====== 场景1: 模拟真实照片的渐变像素数据 ======
report('场景1: 模拟天空风景照 (50×50网格)')
{
  const W = 50, H = 50
  const pixels = []
  // 上半部分模拟蓝天渐变，下半部分模拟绿色草地
  for (let r = 0; r < H; r++) {
    for (let c = 0; c < W; c++) {
      if (r < 25) {
        // 天空：蓝色渐变 (顶部深蓝，逐渐变浅)
        const b = Math.floor(200 - r * 3)
        pixels.push([100 + r * 3, 150 + r * 2, Math.max(100, b)])
      } else if (r < 30) {
        // 地平线：浅色过渡
        pixels.push([200, 220, 180])
      } else {
        // 草地：绿色调
        const g = Math.floor(180 - (r - 30) * 4)
        pixels.push([30 + (r - 30) * 5, Math.max(50, g), 20])
      }
    }
  }

  const start = Date.now()
  const colorIds = matchPixels(pixels, PALETTE)
  const elapsed = Date.now() - start
  console.log(`   像素匹配耗时: ${elapsed}ms (${W*H}个像素)`)
  assert(elapsed < 500, `匹配应在500ms内完成(实际${elapsed}ms)`)

  const uniqueColors = new Set(colorIds)
  console.log(`   使用颜色数: ${uniqueColors.size}/${PALETTE.length}`)
  assert(uniqueColors.size >= 3, `应使用至少3种颜色(实际${uniqueColors.size})`)

  const layout = calcLayout(W, H)
  assert(layout.totalPegboards === 4, `50×50需要4块板(实际${layout.totalPegboards})`)
  console.log(`   需要板数: ${layout.totalPegboards}塊 (${layout.pegboardCols}×${layout.pegboardRows})`)

  const cells = createGridCells(W, H, colorIds, layout)
  const colorMap = new Map()
  for (const c of PALETTE) colorMap.set(c.id, { name: c.nameZh, hex: c.hex })

  const materials = genMaterialList(cells, colorMap, layout)
  const totalBeads = materials.reduce((s, m) => s + m.totalCount, 0)
  assert(totalBeads === W * H, `总数=${W*H}, 实际=${totalBeads}`)
  console.log(`   总豆子数: ${totalBeads}颗`)
  console.log(`   材料清单前5项:`)
  for (const m of materials.slice(0, 5)) {
    console.log(`     ${m.colorName}: ${m.totalCount}颗 [${m.perPegboard.join(', ')}]`)
  }

  const guide = genStepGuide(cells, layout, colorMap)
  assert(guide.length === layout.totalPegboards + 2, `步骤数=${layout.totalPegboards+2}, 实际=${guide.length}`)
  assert(guide[0].type === 'preparation', '第一步应为准备')
  assert(guide[guide.length - 1].type === 'ironing', '最后一步应为熨烫')

  // 验证步骤指南中每板的行数
  for (let pi = 0; pi < layout.totalPegboards; pi++) {
    const step = guide[pi + 1]
    assert(step.type === 'pegboard', `步骤${pi+2}应为板${pi+1}`)
    const boardCells = cells.filter(c => c.pegboardIndex === pi)
    const maxRow = Math.max(...boardCells.map(c => c.pegboardLocalRow))
    assert(step.rows.length === maxRow + 1, `板${pi+1}应有${maxRow+1}行, 实际${step.rows.length}`)
  }

  // 验证步骤指南内容可读性
  console.log(`\n   📝 步骤指南示例:`)
  console.log(`   [${guide[0].title}] ${guide[0].items.length}项`)
  if (guide[1].rows && guide[1].rows.length > 0) {
    console.log(`   [${guide[1].title}] 第1行: ${guide[1].rows[0].substring(0, 60)}...`)
  }
  console.log(`   [${guide[guide.length-1].title}] ${guide[guide.length-1].items.length}项`)
}

// ====== 场景2: 纯色块测试(验证颜色匹配准确性) ======
report('场景2: 颜色匹配准确性')
{
  const testCases = [
    { name: '纯白色→白色', rgb: [255, 255, 255], expected: '白色' },
    { name: '纯黑色→黑色', rgb: [0, 0, 0], expected: '黑色' },
    { name: '信号红→红色', rgb: [255, 0, 0], expected: '红色' },
    { name: '天蓝→天蓝', rgb: [70, 130, 180], expected: '天蓝' },
    { name: '深绿→深绿', rgb: [0, 100, 0], expected: '深绿' },
    { name: '深蓝→深蓝', rgb: [0, 0, 150], expected: '深蓝' },
    { name: '紫色→紫色', rgb: [130, 0, 130], expected: '紫色' },
    { name: '灰色→灰色', rgb: [128, 128, 128], expected: '灰色' },
    { name: '棕色→棕褐', rgb: [140, 90, 45], expected: '棕褐' },
  ]
  for (const tc of testCases) {
    const result = findNearestColor(tc.rgb, PALETTE)
    const ok = result.nameZh === tc.expected
    assert(ok, `${tc.name}: 期望${tc.expected} → 实际${result.nameZh}`)
    if (ok) console.log(`   ✅ ${tc.name}`)
  }
}

// ====== 场景3: 大网格性能测试 ======
report('场景3: 大网格性能 (100×100 = 10,000像素)')
{
  const W = 100, H = 100
  const pixels = []
  for (let i = 0; i < W * H; i++) {
    pixels.push([Math.random() * 255 | 0, Math.random() * 255 | 0, Math.random() * 255 | 0])
  }
  const start = Date.now()
  const colorIds = matchPixels(pixels, PALETTE)
  const elapsed = Date.now() - start
  console.log(`   10,000像素匹配: ${elapsed}ms`)
  assert(elapsed < 2000, `10000像素应在2秒内完成(实际${elapsed}ms)`)

  const layout = calcLayout(W, H)
  assert(layout.totalPegboards === 16, `100×100需要16块板(实际${layout.totalPegboards})`)
  console.log(`   需要: ${layout.totalPegboards}块板 (${layout.pegboardCols}×${layout.pegboardRows})`)

  const cells = createGridCells(W, H, colorIds, layout)
  assert(cells.length === W * H, `格子数=${W*H}`)
  console.log(`   网格构建完成: ${cells.length}个格子`)
}

// ====== 场景4: 极端场景 ======
report('场景4: 边界条件')
{
  // 最小网格
  const layout1 = calcLayout(10, 10)
  assert(layout1.totalPegboards === 1, '10×10=1块板')

  // 刚好一块板
  const layout2 = calcLayout(29, 29)
  assert(layout2.totalPegboards === 1, '29×29=1块板')

  // 大尺寸
  const layout3 = calcLayout(100, 100)
  assert(layout3.pegboardCols === 4, '100宽=4列板')
  assert(layout3.pegboardRows === 4, '100高=4行板')

  // 验证每个格子的板归属
  const cells = createGridCells(58, 58, Array(58 * 58).fill('bw_01'), calcLayout(58, 58))
  const byPegboard = {}
  for (const c of cells) { byPegboard[c.pegboardIndex] = (byPegboard[c.pegboardIndex] || 0) + 1 }
  // 4块板: 左上29×29, 右上29×29, 左下29×29, 右下29×29
  for (const [pb, cnt] of Object.entries(byPegboard)) {
    assert(cnt === 841, `板${+pb+1}应有841个格子(实际${cnt})`) // 29*29 = 841
  }
  console.log(`   58×58均匀分布在4块板上: 每板841个格子 ✅`)
}

// ====== 场景5: 材料清单完整性验证 ======
report('场景5: 材料清单一致性')
{
  const W = 30, H = 30
  const pixels = []
  for (let r = 0; r < H; r++) {
    for (let c = 0; c < W; c++) {
      if (c < 10) pixels.push([230, 0, 0])
      else if (c < 20) pixels.push([0, 0, 230])
      else pixels.push([0, 180, 0])
    }
  }
  const colorIds = matchPixels(pixels, PALETTE)
  const layout = calcLayout(W, H)
  const cells = createGridCells(W, H, colorIds, layout)
  const colorMap = new Map()
  for (const c of PALETTE) colorMap.set(c.id, { name: c.nameZh, hex: c.hex })
  const materials = genMaterialList(cells, colorMap, layout)

  // 验证: 红色 10×30=300, 蓝色 10×30=300, 绿色 10×30=300, 总计 900
  const total = materials.reduce((s, m) => s + m.totalCount, 0)
  assert(total === 900, `总数=900, 实际=${total}`)
  assert(materials.length === 3, `3种颜色, 实际${materials.length}`)

  for (const m of materials) {
    assert(m.totalCount === 300, `${m.colorName}=300, 实际=${m.totalCount}`)
  }
  console.log(`   三色均分30×30网格: 每种300颗 ✅`)
}

console.log(`\n${'='.repeat(50)}`)
console.log(`🏆 端到端测试结果: ${passed} 通过, ${failed} 失败`)
console.log(`${'='.repeat(50)}`)
process.exit(failed > 0 ? 1 : 0)
