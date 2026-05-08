"use strict";
const common_vendor = require("../common/vendor.js");
const utils_constants = require("./constants.js");
function drawImageToCanvas(canvasId, imagePath, targetWidth, targetHeight) {
  return new Promise((resolve, reject) => {
    common_vendor.index.getImageInfo({
      src: imagePath,
      success: (info) => {
        console.log(`[drawImageToCanvas] 图片尺寸: ${info.width}x${info.height}, 目标: ${targetWidth}x${targetHeight}`);
        const ctx = common_vendor.index.createCanvasContext(canvasId);
        const scale = Math.min(targetWidth / info.width, targetHeight / info.height);
        const drawW = Math.floor(info.width * scale);
        const drawH = Math.floor(info.height * scale);
        const offsetX = Math.floor((targetWidth - drawW) / 2);
        const offsetY = Math.floor((targetHeight - drawH) / 2);
        console.log(`[drawImageToCanvas] 绘制: offset(${offsetX},${offsetY}) size(${drawW}x${drawH})`);
        ctx.setFillStyle("#FFFFFF");
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(imagePath, offsetX, offsetY, drawW, drawH);
        ctx.draw(false, () => {
          setTimeout(() => resolve(), 200);
        });
      },
      fail: (err) => reject(err || new Error("getImageInfo failed"))
    });
  });
}
function extractPixelsTiled(canvasId, width, height) {
  return new Promise((resolve, reject) => {
    const allPixels = [];
    const totalTiles = Math.ceil(height / utils_constants.TILE_SIZE) * Math.ceil(width / utils_constants.TILE_SIZE);
    let completedTiles = 0;
    function processTile(tileY, tileX) {
      if (tileY >= height) {
        console.log(`[extractPixels] 完成, 共提取 ${allPixels.length} 个像素 (期望 ${width * height})`);
        resolve(allPixels);
        return;
      }
      const tileW = Math.min(utils_constants.TILE_SIZE, width - tileX);
      const tileH = Math.min(utils_constants.TILE_SIZE, height - tileY);
      common_vendor.index.canvasGetImageData({
        canvasId,
        x: tileX,
        y: tileY,
        width: tileW,
        height: tileH,
        success: (result) => {
          const data = result.data;
          const pixelCount = data.length / 4;
          completedTiles++;
          console.log(`[extractPixels] tile(${tileX},${tileY}) ${tileW}x${tileH} → ${pixelCount}px [${completedTiles}/${totalTiles}]`);
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const a = data[i + 3];
            if (a < 128) {
              allPixels.push([255, 255, 255]);
            } else {
              allPixels.push([r, g, b]);
            }
          }
          const nextX = tileX + utils_constants.TILE_SIZE;
          if (nextX < width) {
            processTile(tileY, nextX);
          } else {
            processTile(tileY + utils_constants.TILE_SIZE, 0);
          }
        },
        fail: reject
      });
    }
    processTile(0, 0);
  });
}
exports.drawImageToCanvas = drawImageToCanvas;
exports.extractPixelsTiled = extractPixelsTiled;
