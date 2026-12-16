/** Small canvas 2D helpers. All page art is painted on a 1024 × 1365 design grid. */
export const PAGE_W = 1024
export const PAGE_H = 1365

export const C = {
  forest: '#123D2C',
  green: '#77B94C',
  gold: '#E8C879',
  goldDeep: '#8A6A1F',
  cream: '#F5F2E9',
  white: '#FFFFFF',
  ink: '#26392D',
  muted: '#566356',
}

export const display = (size: number, weight = 700) =>
  `${weight} ${size}px "Space Grotesk", system-ui, sans-serif`
export const body = (size: number, weight = 400) => `${weight} ${size}px Inter, system-ui, sans-serif`

export type Ctx = CanvasRenderingContext2D

/** Seeded random numbers, so textures look the same on every visit. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

export function wrapText(ctx: Ctx, text: string, maxWidth: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line)
      line = word
    } else line = next
  }
  if (line) lines.push(line)
  return lines
}

/** Draws wrapped text and returns the y position below it. */
export function paragraph(ctx: Ctx, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  for (const line of wrapText(ctx, text, maxWidth)) {
    ctx.fillText(line, x, y)
    y += lineHeight
  }
  return y
}

/** object-fit: cover, with a focal point (0–1). */
export function cover(ctx: Ctx, img: HTMLImageElement, x: number, y: number, w: number, h: number, fx = 0.5, fy = 0.5) {
  const scale = Math.max(w / img.width, h / img.height)
  const sw = w / scale
  const sh = h / scale
  ctx.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, x, y, w, h)
}

export function framed(ctx: Ctx, img: HTMLImageElement, x: number, y: number, w: number, h: number, fx = 0.5, fy = 0.5) {
  ctx.save()
  ctx.shadowColor = 'rgba(38,40,20,.28)'
  ctx.shadowBlur = 30
  ctx.shadowOffsetY = 12
  ctx.fillStyle = C.white
  roundRect(ctx, x, y, w, h, 18)
  ctx.fill()
  ctx.restore()
  ctx.save()
  roundRect(ctx, x + 8, y + 8, w - 16, h - 16, 12)
  ctx.clip()
  cover(ctx, img, x + 8, y + 8, w - 16, h - 16, fx, fy)
  ctx.restore()
}

export function leafShape(ctx: Ctx, x: number, y: number, len: number, angle: number, fill: string) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.quadraticCurveTo(len * 0.45, -len * 0.38, len, 0)
  ctx.quadraticCurveTo(len * 0.45, len * 0.38, 0, 0)
  ctx.fillStyle = fill
  ctx.fill()
  ctx.restore()
}

/** A botanical sprig used as a quiet page ornament. */
export function sprig(ctx: Ctx, x: number, y: number, length: number, angle: number, color: string, alpha = 0.5) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.quadraticCurveTo(length * 0.5, -length * 0.14, length, 0)
  ctx.stroke()
  for (let i = 1; i <= 6; i++) {
    const t = i / 7
    const px = length * t
    const py = -length * 0.28 * t * (1 - t)
    const size = length * 0.2 * (1 - t * 0.45)
    leafShape(ctx, px, py, size, -0.85, color)
    leafShape(ctx, px, py, size, 0.75, color)
  }
  leafShape(ctx, length, 0, length * 0.12, 0, color)
  ctx.restore()
}

export function paper(ctx: Ctx, side: 'left' | 'right' | 'flat' = 'flat') {
  ctx.fillStyle = '#F7F3E8'
  ctx.fillRect(0, 0, PAGE_W, PAGE_H)
  const random = rng(7)
  for (let i = 0; i < 5200; i++) {
    ctx.fillStyle = random() > 0.5 ? 'rgba(122,104,62,.07)' : 'rgba(255,255,255,.55)'
    ctx.fillRect(random() * PAGE_W, random() * PAGE_H, 1 + random() * 3, 1 + random())
  }
  const edge = ctx.createRadialGradient(PAGE_W / 2, PAGE_H / 2, PAGE_H * 0.3, PAGE_W / 2, PAGE_H / 2, PAGE_H * 0.78)
  edge.addColorStop(0, 'rgba(150,126,72,0)')
  edge.addColorStop(1, 'rgba(150,126,72,.17)')
  ctx.fillStyle = edge
  ctx.fillRect(0, 0, PAGE_W, PAGE_H)
  if (side !== 'flat') gutter(ctx, side)
}

/** Shading toward the spine. */
export function gutter(ctx: Ctx, side: 'left' | 'right') {
  const x0 = side === 'left' ? PAGE_W : 0
  const x1 = side === 'left' ? PAGE_W - 110 : 110
  const g = ctx.createLinearGradient(x0, 0, x1, 0)
  g.addColorStop(0, 'rgba(60,44,16,.34)')
  g.addColorStop(1, 'rgba(60,44,16,0)')
  ctx.fillStyle = g
  ctx.fillRect(Math.min(x0, x1), 0, 110, PAGE_H)
}

export function folio(ctx: Ctx, n: number, side: 'left' | 'right') {
  ctx.fillStyle = C.muted
  ctx.font = body(22, 500)
  ctx.textAlign = side === 'left' ? 'left' : 'right'
  const text = side === 'left' ? `${String(n).padStart(2, '0')}  AgriMitra AI` : String(n).padStart(2, '0')
  ctx.fillText(text, side === 'left' ? 72 : PAGE_W - 72, PAGE_H - 48)
  ctx.textAlign = 'left'
}

export function tracked(ctx: Ctx, text: string, x: number, y: number, spacing: number) {
  ctx.save()
  ctx.letterSpacing = `${spacing}px`
  ctx.fillText(text, x, y)
  ctx.restore()
}
