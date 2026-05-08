"use strict";
const PEGBOARD_SIZE = 29;
const MAX_GRID_SIZE = 100;
const MIN_GRID_SIZE = 10;
const DEFAULT_GRID_SIZE = 50;
const TILE_SIZE = 50;
const GRID_PRESETS = [
  { label: "小 (29×29)", width: 29, height: 29 },
  { label: "中 (50×50)", width: 50, height: 50 },
  { label: "大 (58×58)", width: 58, height: 58 },
  { label: "超大 (87×87)", width: 87, height: 87 }
];
const COLOR_CATEGORY_LABELS = {
  black_white: "黑白灰",
  red_pink: "红粉色系",
  orange_peach: "橙桃色系",
  yellow_cream: "黄米色系",
  green: "绿色系",
  blue: "蓝色系",
  purple: "紫色系",
  brown_tan: "棕色系",
  custom: "自定义"
};
exports.COLOR_CATEGORY_LABELS = COLOR_CATEGORY_LABELS;
exports.DEFAULT_GRID_SIZE = DEFAULT_GRID_SIZE;
exports.GRID_PRESETS = GRID_PRESETS;
exports.MAX_GRID_SIZE = MAX_GRID_SIZE;
exports.MIN_GRID_SIZE = MIN_GRID_SIZE;
exports.PEGBOARD_SIZE = PEGBOARD_SIZE;
exports.TILE_SIZE = TILE_SIZE;
