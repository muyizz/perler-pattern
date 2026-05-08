"use strict";
const common_vendor = require("../common/vendor.js");
const KEY_PATTERNS = "perler_patterns";
const KEY_CUSTOM_COLORS = "perler_custom_colors";
function savePattern(pattern) {
  const patterns = loadPatterns();
  const idx = patterns.findIndex((p) => p.id === pattern.id);
  if (idx >= 0) {
    patterns[idx] = pattern;
  } else {
    patterns.unshift(pattern);
  }
  common_vendor.index.setStorageSync(KEY_PATTERNS, JSON.stringify(patterns));
}
function loadPatterns() {
  try {
    const raw = common_vendor.index.getStorageSync(KEY_PATTERNS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function loadPatternById(id) {
  const patterns = loadPatterns();
  return patterns.find((p) => p.id === id) || null;
}
function deletePattern(id) {
  const patterns = loadPatterns().filter((p) => p.id !== id);
  common_vendor.index.setStorageSync(KEY_PATTERNS, JSON.stringify(patterns));
}
function saveCustomColors(colors) {
  common_vendor.index.setStorageSync(KEY_CUSTOM_COLORS, JSON.stringify(colors));
}
function loadCustomColors() {
  try {
    const raw = common_vendor.index.getStorageSync(KEY_CUSTOM_COLORS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
exports.deletePattern = deletePattern;
exports.loadCustomColors = loadCustomColors;
exports.loadPatternById = loadPatternById;
exports.loadPatterns = loadPatterns;
exports.saveCustomColors = saveCustomColors;
exports.savePattern = savePattern;
