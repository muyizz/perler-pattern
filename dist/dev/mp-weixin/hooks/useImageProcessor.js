"use strict";
const common_vendor = require("../common/vendor.js");
const utils_imageProcess = require("../utils/image-process.js");
function useImageProcessor() {
  const isProcessing = common_vendor.ref(false);
  const progress = common_vendor.ref(0);
  const error = common_vendor.ref(null);
  async function extractPixels(canvasId, imagePath, targetWidth, targetHeight) {
    isProcessing.value = true;
    progress.value = 0;
    error.value = null;
    try {
      progress.value = 30;
      await utils_imageProcess.drawImageToCanvas(canvasId, imagePath, targetWidth, targetHeight);
      progress.value = 60;
      const pixels = await utils_imageProcess.extractPixelsTiled(canvasId, targetWidth, targetHeight);
      progress.value = 100;
      return pixels;
    } catch (e) {
      error.value = e.message || "图片处理失败";
      throw e;
    } finally {
      isProcessing.value = false;
    }
  }
  return {
    isProcessing,
    progress,
    error,
    extractPixels
  };
}
exports.useImageProcessor = useImageProcessor;
