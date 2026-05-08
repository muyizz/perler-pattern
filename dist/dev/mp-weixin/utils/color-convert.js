"use strict";
const D65_X = 95.047;
const D65_Y = 100;
const D65_Z = 108.883;
function linearize(channel) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function rgbToXyz([r, g, b]) {
  const rl = linearize(r);
  const gl = linearize(g);
  const bl = linearize(b);
  return [
    (rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375) * 100,
    (rl * 0.2126729 + gl * 0.7151522 + bl * 0.072175) * 100,
    (rl * 0.0193339 + gl * 0.119192 + bl * 0.9503041) * 100
  ];
}
function labF(t) {
  const delta = 6 / 29;
  return t > delta * delta * delta ? Math.cbrt(t) : t / (3 * delta * delta) + 4 / 29;
}
function xyzToLab([x, y, z]) {
  const fy = labF(y / D65_Y);
  return [
    116 * fy - 16,
    500 * (labF(x / D65_X) - fy),
    200 * (fy - labF(z / D65_Z))
  ];
}
function rgbToLab(rgb) {
  return xyzToLab(rgbToXyz(rgb));
}
exports.rgbToLab = rgbToLab;
