"use strict";
const utils_colorConvert = require("./color-convert.js");
function deltaE76(lab1, lab2) {
  const dL = lab1[0] - lab2[0];
  const da = lab1[1] - lab2[1];
  const db = lab1[2] - lab2[2];
  return Math.sqrt(dL * dL + da * da + db * db);
}
function ensureLab(color) {
  if (!color.lab) {
    color.lab = utils_colorConvert.rgbToLab(color.rgb);
  }
  return color.lab;
}
function findNearestColor(pixelRgb, palette) {
  const pixelLab = utils_colorConvert.rgbToLab(pixelRgb);
  let bestColor = palette[0];
  let bestDist = Infinity;
  for (const color of palette) {
    const lab = ensureLab(color);
    const d = deltaE76(pixelLab, lab);
    if (d < bestDist) {
      bestDist = d;
      bestColor = color;
    }
  }
  return bestColor;
}
function matchPixels(pixels, palette) {
  const cache = /* @__PURE__ */ new Map();
  const results = [];
  for (const pixel of pixels) {
    const key = pixel.join(",");
    if (cache.has(key)) {
      results.push(cache.get(key));
    } else {
      const color = findNearestColor(pixel, palette);
      cache.set(key, color.id);
      results.push(color.id);
    }
  }
  return results;
}
exports.matchPixels = matchPixels;
