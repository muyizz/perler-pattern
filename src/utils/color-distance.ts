import type { BeadColor } from '@/types'
import { rgbToLab } from './color-convert'

type RGB = [number, number, number]
type LAB = [number, number, number]

export function deltaE76(lab1: LAB, lab2: LAB): number {
  const dL = lab1[0] - lab2[0]
  const da = lab1[1] - lab2[1]
  const db = lab1[2] - lab2[2]
  return Math.sqrt(dL * dL + da * da + db * db)
}

function ensureLab(color: BeadColor): LAB {
  if (!color.lab) {
    color.lab = rgbToLab(color.rgb)
  }
  return color.lab
}

export function findNearestColor(
  pixelRgb: RGB,
  palette: BeadColor[]
): BeadColor {
  const pixelLab = rgbToLab(pixelRgb)

  let bestColor = palette[0]
  let bestDist = Infinity

  for (const color of palette) {
    const lab = ensureLab(color)
    const d = deltaE76(pixelLab, lab)
    if (d < bestDist) {
      bestDist = d
      bestColor = color
    }
  }

  return bestColor
}

export function matchPixels(
  pixels: RGB[],
  palette: BeadColor[]
): string[] {
  const cache = new Map<string, string>()
  const results: string[] = []

  for (const pixel of pixels) {
    const key = pixel.join(',')
    if (cache.has(key)) {
      results.push(cache.get(key)!)
    } else {
      const color = findNearestColor(pixel, palette)
      cache.set(key, color.id)
      results.push(color.id)
    }
  }

  return results
}
