import { TILE_SIZE } from './constants'

type RGB = [number, number, number]

/**
 * Poll canvasGetImageData until pixels are actually available.
 * More reliable than a fixed setTimeout.
 */
export function pollCanvasReady(
  canvasId: string,
  width: number,
  height: number,
  maxWait = 5000
): Promise<void> {
  const x = Math.max(0, width - 1)
  const y = Math.max(0, height - 1)
  const startTime = Date.now()

  return new Promise((resolve) => {
    function check(): void {
      uni.canvasGetImageData({
        canvasId,
        x, y, width: 1, height: 1,
        success: () => resolve(),
        fail: () => {
          if (Date.now() - startTime > maxWait) {
            resolve()
          } else {
            setTimeout(check, 50)
          }
        },
      })
    }
    setTimeout(check, 50)
  })
}

/**
 * 使用旧版 Canvas API (canvas-id) 处理图片像素提取。
 * canvas 必须直接放在页面模板中（不在子组件内）。
 */
export function drawImageToCanvas(
  canvasId: string,
  imagePath: string,
  targetWidth: number,
  targetHeight: number,
  imageInfo?: { width: number; height: number }
): Promise<void> {
  return new Promise((resolve, reject) => {
    function doDraw(info: { width: number; height: number }): void {
      console.log(`[drawImageToCanvas] 图片尺寸: ${info.width}x${info.height}, 目标: ${targetWidth}x${targetHeight}`)

      const ctx = uni.createCanvasContext(canvasId)

      const scale = Math.min(targetWidth / info.width, targetHeight / info.height)
      const drawW = Math.floor(info.width * scale)
      const drawH = Math.floor(info.height * scale)
      const offsetX = Math.floor((targetWidth - drawW) / 2)
      const offsetY = Math.floor((targetHeight - drawH) / 2)

      console.log(`[drawImageToCanvas] 绘制: offset(${offsetX},${offsetY}) size(${drawW}x${drawH})`)

      ctx.setFillStyle('#FFFFFF')
      ctx.fillRect(0, 0, targetWidth, targetHeight)
      ctx.drawImage(imagePath, offsetX, offsetY, drawW, drawH)
      ctx.draw(false, () => {
        pollCanvasReady(canvasId, targetWidth, targetHeight).then(resolve)
      })
    }

    if (imageInfo) {
      doDraw(imageInfo)
      return
    }

    uni.getImageInfo({
      src: imagePath,
      success: (info) => doDraw(info),
      fail: (err) => reject(err || new Error('getImageInfo failed')),
    })
  })
}

export function extractPixelsTiled(
  canvasId: string,
  width: number,
  height: number
): Promise<RGB[]> {
  return new Promise((resolve, reject) => {
    const allPixels: RGB[] = []
    const totalTiles = Math.ceil(height / TILE_SIZE) * Math.ceil(width / TILE_SIZE)
    let completedTiles = 0

    function processTile(tileY: number, tileX: number): void {
      if (tileY >= height) {
        console.log(`[extractPixels] 完成, 共提取 ${allPixels.length} 个像素 (期望 ${width * height})`)
        resolve(allPixels)
        return
      }

      const tileW = Math.min(TILE_SIZE, width - tileX)
      const tileH = Math.min(TILE_SIZE, height - tileY)

      uni.canvasGetImageData({
        canvasId,
        x: tileX,
        y: tileY,
        width: tileW,
        height: tileH,
        success: (result) => {
          const data = result.data as Uint8ClampedArray
          const pixelCount = data.length / 4
          completedTiles++
          console.log(`[extractPixels] tile(${tileX},${tileY}) ${tileW}x${tileH} → ${pixelCount}px [${completedTiles}/${totalTiles}]`)

          for (let i = 0; i < data.length; i += 4) {
            const r = data[i]
            const g = data[i + 1]
            const b = data[i + 2]
            const a = data[i + 3]
            if (a < 128) {
              allPixels.push([255, 255, 255])
            } else {
              allPixels.push([r, g, b])
            }
          }

          const nextX = tileX + TILE_SIZE
          if (nextX < width) {
            processTile(tileY, nextX)
          } else {
            processTile(tileY + TILE_SIZE, 0)
          }
        },
        fail: reject,
      })
    }

    processTile(0, 0)
  })
}

export function renderGridToCanvas(
  canvasId: string,
  gridWidth: number,
  gridHeight: number,
  cellColors: string[],
  cellSize: number,
  pegboardCols: number,
  pegboardRows: number,
  pegboardSize: number
): Promise<void> {
  return new Promise((resolve) => {
    const ctx = uni.createCanvasContext(canvasId)

    ctx.setFillStyle('#FFFFFF')
    ctx.fillRect(0, 0, gridWidth * cellSize, gridHeight * cellSize)

    for (let row = 0; row < gridHeight; row++) {
      for (let col = 0; col < gridWidth; col++) {
        const idx = row * gridWidth + col
        ctx.setFillStyle(cellColors[idx])
        ctx.fillRect(col * cellSize, row * cellSize, cellSize - 0.5, cellSize - 0.5)
      }
    }

    ctx.setStrokeStyle('#FF0000')
    ctx.setLineWidth(1.5)
    ctx.setGlobalAlpha(0.5)

    for (let pc = 1; pc < pegboardCols; pc++) {
      const x = pc * pegboardSize * cellSize
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, Math.min(gridHeight, pegboardRows * pegboardSize) * cellSize)
      ctx.stroke()
    }

    for (let pr = 1; pr < pegboardRows; pr++) {
      const y = pr * pegboardSize * cellSize
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(Math.min(gridWidth, pegboardCols * pegboardSize) * cellSize, y)
      ctx.stroke()
    }

    ctx.setGlobalAlpha(1)
    ctx.draw(false, () => {
      pollCanvasReady(canvasId, gridWidth * cellSize, gridHeight * cellSize).then(resolve)
    })
  })
}

export function canvasToTempFile(canvasId: string): Promise<string> {
  return new Promise((resolve, reject) => {
    uni.canvasToTempFilePath({
      canvasId,
      success: (res) => resolve(res.tempFilePath),
      fail: reject,
    })
  })
}
