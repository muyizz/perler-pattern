import type { BeadColor } from '@/types'

export const DEFAULT_PALETTE: BeadColor[] = [
  // === 黑白灰 (7) ===
  { id: 'bw_01', name: 'White', nameZh: '白色', hex: '#FFFFFF', rgb: [255, 255, 255], category: 'black_white', isCustom: false },
  { id: 'bw_02', name: 'Cream', nameZh: '奶油色', hex: '#FFFDD0', rgb: [255, 253, 208], category: 'black_white', isCustom: false },
  { id: 'bw_03', name: 'Light Grey', nameZh: '浅灰', hex: '#C0C0C0', rgb: [192, 192, 192], category: 'black_white', isCustom: false },
  { id: 'bw_04', name: 'Grey', nameZh: '灰色', hex: '#808080', rgb: [128, 128, 128], category: 'black_white', isCustom: false },
  { id: 'bw_05', name: 'Dark Grey', nameZh: '深灰', hex: '#4A4A4A', rgb: [74, 74, 74], category: 'black_white', isCustom: false },
  { id: 'bw_06', name: 'Charcoal', nameZh: '炭灰色', hex: '#333333', rgb: [51, 51, 51], category: 'black_white', isCustom: false },
  { id: 'bw_07', name: 'Black', nameZh: '黑色', hex: '#1A1A1A', rgb: [26, 26, 26], category: 'black_white', isCustom: false },

  // === 红粉色系 (8) ===
  { id: 'rp_01', name: 'Blush', nameZh: '腮红', hex: '#F4C2C2', rgb: [244, 194, 194], category: 'red_pink', isCustom: false },
  { id: 'rp_02', name: 'Light Pink', nameZh: '浅粉', hex: '#FFB6C1', rgb: [255, 182, 193], category: 'red_pink', isCustom: false },
  { id: 'rp_03', name: 'Pink', nameZh: '粉色', hex: '#FF69B4', rgb: [255, 105, 180], category: 'red_pink', isCustom: false },
  { id: 'rp_04', name: 'Hot Pink', nameZh: '亮粉', hex: '#FF1493', rgb: [255, 20, 147], category: 'red_pink', isCustom: false },
  { id: 'rp_05', name: 'Red', nameZh: '红色', hex: '#E60000', rgb: [230, 0, 0], category: 'red_pink', isCustom: false },
  { id: 'rp_06', name: 'Cranapple', nameZh: '蔓越莓红', hex: '#A81000', rgb: [168, 16, 0], category: 'red_pink', isCustom: false },
  { id: 'rp_07', name: 'Brick', nameZh: '砖红', hex: '#B22222', rgb: [178, 34, 34], category: 'red_pink', isCustom: false },
  { id: 'rp_08', name: 'Rust', nameZh: '铁锈红', hex: '#B7410E', rgb: [183, 65, 14], category: 'red_pink', isCustom: false },

  // === 橙桃色系 (5) ===
  { id: 'op_01', name: 'Peach', nameZh: '蜜桃色', hex: '#FFCBA4', rgb: [255, 203, 164], category: 'orange_peach', isCustom: false },
  { id: 'op_02', name: 'Butterscotch', nameZh: '奶油糖色', hex: '#E6A860', rgb: [230, 168, 96], category: 'orange_peach', isCustom: false },
  { id: 'op_03', name: 'Orange', nameZh: '橙色', hex: '#FF8C00', rgb: [255, 140, 0], category: 'orange_peach', isCustom: false },
  { id: 'op_04', name: 'Tangerine', nameZh: '柑橘橙', hex: '#F28500', rgb: [242, 133, 0], category: 'orange_peach', isCustom: false },
  { id: 'op_05', name: 'Cheddar', nameZh: '芝士黄', hex: '#FFBF00', rgb: [255, 191, 0], category: 'orange_peach', isCustom: false },

  // === 黄米色系 (5) ===
  { id: 'yc_01', name: 'Pastel Yellow', nameZh: '柔黄', hex: '#FDFD96', rgb: [253, 253, 150], category: 'yellow_cream', isCustom: false },
  { id: 'yc_02', name: 'Yellow', nameZh: '黄色', hex: '#FFD700', rgb: [255, 215, 0], category: 'yellow_cream', isCustom: false },
  { id: 'yc_03', name: 'Honey', nameZh: '蜂蜜色', hex: '#DAA520', rgb: [218, 165, 32], category: 'yellow_cream', isCustom: false },
  { id: 'yc_04', name: 'Fawn', nameZh: '浅驼色', hex: '#C4A882', rgb: [196, 168, 130], category: 'yellow_cream', isCustom: false },
  { id: 'yc_05', name: 'Sand', nameZh: '沙色', hex: '#D2B48C', rgb: [210, 180, 140], category: 'yellow_cream', isCustom: false },

  // === 绿色系 (8) ===
  { id: 'gn_01', name: 'Mint', nameZh: '薄荷绿', hex: '#98FF98', rgb: [152, 255, 152], category: 'green', isCustom: false },
  { id: 'gn_02', name: 'Pastel Green', nameZh: '柔绿', hex: '#90EE90', rgb: [144, 238, 144], category: 'green', isCustom: false },
  { id: 'gn_03', name: 'Light Green', nameZh: '浅绿', hex: '#32CD32', rgb: [50, 205, 50], category: 'green', isCustom: false },
  { id: 'gn_04', name: 'Bright Green', nameZh: '亮绿', hex: '#00B300', rgb: [0, 179, 0], category: 'green', isCustom: false },
  { id: 'gn_05', name: 'Kiwi Lime', nameZh: '奇异果绿', hex: '#8BC34A', rgb: [139, 195, 74], category: 'green', isCustom: false },
  { id: 'gn_06', name: 'Dark Green', nameZh: '深绿', hex: '#006600', rgb: [0, 102, 0], category: 'green', isCustom: false },
  { id: 'gn_07', name: 'Teal', nameZh: '鸭绿', hex: '#008080', rgb: [0, 128, 128], category: 'green', isCustom: false },
  { id: 'gn_08', name: 'Olive', nameZh: '橄榄绿', hex: '#6B8E23', rgb: [107, 142, 35], category: 'green', isCustom: false },

  // === 蓝色系 (8) ===
  { id: 'bl_01', name: 'Pastel Blue', nameZh: '柔蓝', hex: '#AEC6CF', rgb: [174, 198, 207], category: 'blue', isCustom: false },
  { id: 'bl_02', name: 'Light Blue', nameZh: '浅蓝', hex: '#87CEEB', rgb: [135, 206, 235], category: 'blue', isCustom: false },
  { id: 'bl_03', name: 'Toothpaste', nameZh: '牙膏蓝', hex: '#66CDAA', rgb: [102, 205, 170], category: 'blue', isCustom: false },
  { id: 'bl_04', name: 'Sky Blue', nameZh: '天蓝', hex: '#4682B4', rgb: [70, 130, 180], category: 'blue', isCustom: false },
  { id: 'bl_05', name: 'Cobalt', nameZh: '钴蓝', hex: '#0047AB', rgb: [0, 71, 171], category: 'blue', isCustom: false },
  { id: 'bl_06', name: 'Dark Blue', nameZh: '深蓝', hex: '#00008B', rgb: [0, 0, 139], category: 'blue', isCustom: false },
  { id: 'bl_07', name: 'Turquoise', nameZh: '青蓝', hex: '#40E0D0', rgb: [64, 224, 208], category: 'blue', isCustom: false },
  { id: 'bl_08', name: 'Midnight', nameZh: '午夜蓝', hex: '#191970', rgb: [25, 25, 112], category: 'blue', isCustom: false },

  // === 紫色系 (5) ===
  { id: 'pu_01', name: 'Lavender', nameZh: '薰衣草紫', hex: '#E6E6FA', rgb: [230, 230, 250], category: 'purple', isCustom: false },
  { id: 'pu_02', name: 'Pastel Lavender', nameZh: '柔紫', hex: '#CBAACB', rgb: [203, 170, 203], category: 'purple', isCustom: false },
  { id: 'pu_03', name: 'Purple', nameZh: '紫色', hex: '#800080', rgb: [128, 0, 128], category: 'purple', isCustom: false },
  { id: 'pu_04', name: 'Plum', nameZh: '梅子紫', hex: '#673147', rgb: [103, 49, 71], category: 'purple', isCustom: false },
  { id: 'pu_05', name: 'Eggplant', nameZh: '茄子紫', hex: '#3A1A3A', rgb: [58, 26, 58], category: 'purple', isCustom: false },

  // === 棕色系 (2) ===
  { id: 'bt_01', name: 'Tan', nameZh: '棕褐', hex: '#8B5A2B', rgb: [139, 90, 43], category: 'brown_tan', isCustom: false },
  { id: 'bt_02', name: 'Brown', nameZh: '棕色', hex: '#654321', rgb: [101, 67, 33], category: 'brown_tan', isCustom: false },
]
