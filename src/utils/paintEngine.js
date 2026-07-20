// Core canvas paint engine: flood-fill region select + brush + polygon fill,
// all using luminosity-preserving color blend so texture/shadow of the
// original wall photo shows through the new color (like real repaint apps).

export function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const bigint = parseInt(clean, 16)
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 }
}

// Blend a base pixel with a target color, preserving base luminosity (soft-light-ish blend).
export function blendPixel(baseR, baseG, baseB, targetR, targetG, targetB, strength) {
  const lum = (0.299 * baseR + 0.587 * baseG + 0.114 * baseB) / 255
  const r = targetR * (0.5 + 0.5 * lum)
  const g = targetG * (0.5 + 0.5 * lum)
  const b = targetB * (0.5 + 0.5 * lum)
  return {
    r: baseR + (r - baseR) * strength,
    g: baseG + (g - baseG) * strength,
    b: baseB + (b - baseB) * strength,
  }
}

function colorDistance(r1, g1, b1, r2, g2, b2) {
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2)
}

// Flood fill starting at (x, y) on the given ImageData, painting all
// contiguous pixels within `tolerance` of the seed color using blendPixel.
export function floodFillPaint(imageData, startX, startY, hex, opacity, tolerance = 32) {
  const { width, height, data } = imageData
  const idx = (x, y) => (y * width + x) * 4
  const seedIdx = idx(startX, startY)
  const seedR = data[seedIdx]
  const seedG = data[seedIdx + 1]
  const seedB = data[seedIdx + 2]
  const target = hexToRgb(hex)

  const visited = new Uint8Array(width * height)
  const stack = [[startX, startY]]
  let painted = 0
  const maxPaint = width * height // safety cap

  while (stack.length && painted < maxPaint) {
    const [x, y] = stack.pop()
    if (x < 0 || x >= width || y < 0 || y >= height) continue
    const pos = y * width + x
    if (visited[pos]) continue
    visited[pos] = 1
    const i = pos * 4
    const r = data[i], g = data[i + 1], b = data[i + 2]
    if (colorDistance(r, g, b, seedR, seedG, seedB) > tolerance) continue

    const blended = blendPixel(r, g, b, target.r, target.g, target.b, opacity)
    data[i] = blended.r
    data[i + 1] = blended.g
    data[i + 2] = blended.b
    painted++

    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
  }
  return imageData
}

// Circular brush paint at (cx, cy) with given radius.
export function brushPaint(imageData, cx, cy, radius, hex, opacity) {
  const { width, height, data } = imageData
  const target = hexToRgb(hex)
  const r2 = radius * radius
  const minX = Math.max(0, Math.floor(cx - radius))
  const maxX = Math.min(width - 1, Math.ceil(cx + radius))
  const minY = Math.max(0, Math.floor(cy - radius))
  const maxY = Math.min(height - 1, Math.ceil(cy + radius))

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const dx = x - cx, dy = y - cy
      const dist2 = dx * dx + dy * dy
      if (dist2 > r2) continue
      const falloff = 1 - Math.sqrt(dist2) / radius
      const i = (y * width + x) * 4
      const blended = blendPixel(data[i], data[i + 1], data[i + 2], target.r, target.g, target.b, opacity * falloff)
      data[i] = blended.r
      data[i + 1] = blended.g
      data[i + 2] = blended.b
    }
  }
  return imageData
}

// Point-in-polygon fill for the polygon tool.
export function polygonPaint(imageData, points, hex, opacity) {
  const { width, height, data } = imageData
  const target = hexToRgb(hex)
  if (points.length < 3) return imageData

  let minY = height, maxY = 0
  points.forEach((p) => {
    minY = Math.min(minY, p.y)
    maxY = Math.max(maxY, p.y)
  })
  minY = Math.max(0, Math.floor(minY))
  maxY = Math.min(height - 1, Math.ceil(maxY))

  for (let y = minY; y <= maxY; y++) {
    const intersections = []
    for (let k = 0; k < points.length; k++) {
      const p1 = points[k]
      const p2 = points[(k + 1) % points.length]
      if ((p1.y <= y && p2.y > y) || (p2.y <= y && p1.y > y)) {
        const t = (y - p1.y) / (p2.y - p1.y)
        intersections.push(p1.x + t * (p2.x - p1.x))
      }
    }
    intersections.sort((a, b) => a - b)
    for (let k = 0; k < intersections.length; k += 2) {
      const xStart = Math.max(0, Math.round(intersections[k]))
      const xEnd = Math.min(width - 1, Math.round(intersections[k + 1] ?? xStart))
      for (let x = xStart; x <= xEnd; x++) {
        const i = (y * width + x) * 4
        const blended = blendPixel(data[i], data[i + 1], data[i + 2], target.r, target.g, target.b, opacity)
        data[i] = blended.r
        data[i + 1] = blended.g
        data[i + 2] = blended.b
      }
    }
  }
  return imageData
}
