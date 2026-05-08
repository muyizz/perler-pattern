"use strict";
const common_vendor = require("../common/vendor.js");
const utils_colorDistance = require("../utils/color-distance.js");
function useColorMatcher() {
  const isMatching = common_vendor.ref(false);
  const matchProgress = common_vendor.ref(0);
  async function match(pixels, palette) {
    isMatching.value = true;
    matchProgress.value = 0;
    try {
      const CHUNK = 1e3;
      const results = [];
      for (let i = 0; i < pixels.length; i += CHUNK) {
        const chunk = pixels.slice(i, Math.min(i + CHUNK, pixels.length));
        const chunkResults = utils_colorDistance.matchPixels(chunk, palette);
        results.push(...chunkResults);
        matchProgress.value = Math.round((i + chunk.length) / pixels.length * 100);
        await new Promise((r) => setTimeout(r, 0));
      }
      return results;
    } finally {
      isMatching.value = false;
    }
  }
  return {
    isMatching,
    matchProgress,
    match
  };
}
exports.useColorMatcher = useColorMatcher;
