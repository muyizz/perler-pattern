"use strict";
const common_vendor = require("../common/vendor.js");
const store_usePaletteStore = require("../store/usePaletteStore.js");
const hooks_useImageProcessor = require("./useImageProcessor.js");
const hooks_useColorMatcher = require("./useColorMatcher.js");
const utils_pegboardCalc = require("../utils/pegboard-calc.js");
const utils_stepGenerator = require("../utils/step-generator.js");
function usePatternGenerator() {
  const paletteStore = store_usePaletteStore.usePaletteStore();
  const { error, extractPixels } = hooks_useImageProcessor.useImageProcessor();
  const { match } = hooks_useColorMatcher.useColorMatcher();
  const isGenerating = common_vendor.ref(false);
  const totalProgress = common_vendor.ref(0);
  async function generate(canvasId, config) {
    isGenerating.value = true;
    totalProgress.value = 0;
    error.value = null;
    try {
      const { gridWidth, gridHeight, imagePath } = config;
      totalProgress.value = 10;
      const pixels = await extractPixels(canvasId, imagePath, gridWidth, gridHeight);
      totalProgress.value = 40;
      const colorIds = await match(pixels, paletteStore.allColors);
      totalProgress.value = 75;
      const layout = utils_pegboardCalc.calculatePegboardLayout(gridWidth, gridHeight);
      const cells = utils_pegboardCalc.createGridCells(gridWidth, gridHeight, colorIds, layout);
      const colorMap = /* @__PURE__ */ new Map();
      for (const color of paletteStore.allColors) {
        colorMap.set(color.id, { name: color.nameZh || color.name, hex: color.hex });
      }
      const materialList = utils_stepGenerator.generateMaterialList(cells, colorMap, layout);
      const stepGuide = utils_stepGenerator.generateStepGuide(cells, layout, colorMap);
      totalProgress.value = 95;
      const now = Date.now();
      const pattern = {
        id: `pattern_${now}`,
        name: `图案_${(/* @__PURE__ */ new Date()).toLocaleDateString("zh-CN")}`,
        gridWidth,
        gridHeight,
        cells,
        paletteId: "active",
        originalImagePath: imagePath,
        pegboardLayout: layout,
        materialList,
        stepGuide,
        createdAt: now,
        updatedAt: now
      };
      totalProgress.value = 100;
      return pattern;
    } finally {
      isGenerating.value = false;
    }
  }
  return {
    isGenerating,
    totalProgress,
    error,
    generate
  };
}
exports.usePatternGenerator = usePatternGenerator;
