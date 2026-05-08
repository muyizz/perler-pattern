type RGB = [number, number, number]
type XYZ = [number, number, number]
type LAB = [number, number, number]

// D65 reference white (scaled to 0-100 range, matching rgbToXyz output)
const D65_X = 95.047
const D65_Y = 100.0
const D65_Z = 108.883

function linearize(channel: number): number {
  const c = channel / 255
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

export function rgbToXyz([r, g, b]: RGB): XYZ {
  const rl = linearize(r)
  const gl = linearize(g)
  const bl = linearize(b)

  return [
    (rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375) * 100,
    (rl * 0.2126729 + gl * 0.7151522 + bl * 0.072175) * 100,
    (rl * 0.0193339 + gl * 0.119192 + bl * 0.9503041) * 100,
  ]
}

function labF(t: number): number {
  const delta = 6 / 29
  return t > delta * delta * delta
    ? Math.cbrt(t)
    : t / (3 * delta * delta) + 4 / 29
}

export function xyzToLab([x, y, z]: XYZ): LAB {
  const fy = labF(y / D65_Y)
  return [
    116 * fy - 16,
    500 * (labF(x / D65_X) - fy),
    200 * (fy - labF(z / D65_Z)),
  ]
}

export function rgbToLab(rgb: RGB): LAB {
  return xyzToLab(rgbToXyz(rgb))
}

export function hexToRgb(hex: string): RGB {
  const v = parseInt(hex.replace('#', ''), 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}

export function rgbToHex([r, g, b]: RGB): string {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)
}

export function parseColorInput(input: string): RGB | null {
  if (/^#[0-9a-fA-F]{6}$/.test(input)) {
    return hexToRgb(input)
  }
  const match = input.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/)
  if (match) {
    return [Number(match[1]), Number(match[2]), Number(match[3])]
  }
  return null
}
