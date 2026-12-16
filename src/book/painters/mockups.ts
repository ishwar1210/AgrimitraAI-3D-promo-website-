/** Illustrative interface mock-ups. They suggest the kind of screen, with no figures or claims. */
import { C, body, cover, display, leafShape, roundRect, type Ctx } from './draw'

function device(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.save()
  ctx.shadowColor = 'rgba(10,30,18,.45)'
  ctx.shadowBlur = 40
  ctx.shadowOffsetY = 20
  ctx.fillStyle = '#10231A'
  roundRect(ctx, x, y, w, h, r)
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = C.cream
  roundRect(ctx, x + 12, y + 12, w - 24, h - 24, r - 10)
  ctx.fill()
}

function appBar(ctx: Ctx, x: number, y: number, w: number, title: string) {
  ctx.fillStyle = C.forest
  roundRect(ctx, x, y, w, 62, 14)
  ctx.fill()
  leafShape(ctx, x + 18, y + 40, 30, -0.7, C.green)
  ctx.fillStyle = C.white
  ctx.font = display(25, 600)
  ctx.fillText(title, x + 58, y + 40)
}

function row(ctx: Ctx, x: number, y: number, w: number, label: string, dot: string) {
  ctx.fillStyle = C.white
  roundRect(ctx, x, y, w, 54, 12)
  ctx.fill()
  ctx.fillStyle = dot
  ctx.beginPath()
  ctx.arc(x + 27, y + 27, 9, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = C.ink
  ctx.font = body(21, 500)
  ctx.fillText(label, x + 48, y + 35)
}

function clipped(ctx: Ctx, img: HTMLImageElement, x: number, y: number, w: number, h: number, fx: number, fy: number) {
  ctx.save()
  roundRect(ctx, x, y, w, h, 16)
  ctx.clip()
  cover(ctx, img, x, y, w, h, fx, fy)
  ctx.restore()
}

export function phoneCropHealth(ctx: Ctx, img: HTMLImageElement, x: number, y: number) {
  const w = 340
  const h = 610
  device(ctx, x, y, w, h, 48)
  appBar(ctx, x + 28, y + 30, w - 56, 'Crop Health')
  clipped(ctx, img, x + 28, y + 108, w - 56, 220, 0.2, 0.2)
  // scan frame
  ctx.strokeStyle = C.gold
  ctx.lineWidth = 5
  const fx = x + 82
  const fy = y + 142
  for (const [cx, cy, dx, dy] of [[0, 0, 1, 1], [176, 0, -1, 1], [0, 150, 1, -1], [176, 150, -1, -1]]) {
    ctx.beginPath()
    ctx.moveTo(fx + cx + dx * 34, fy + cy)
    ctx.lineTo(fx + cx, fy + cy)
    ctx.lineTo(fx + cx, fy + cy + dy * 34)
    ctx.stroke()
  }
  ctx.fillStyle = C.ink
  ctx.font = display(22, 600)
  ctx.fillText('AI crop analysis', x + 34, y + 368)
  row(ctx, x + 28, y + 388, w - 56, 'Leaf scan', C.green)
  row(ctx, x + 28, y + 452, w - 56, 'Weather alerts', C.gold)
  row(ctx, x + 28, y + 516, w - 56, 'Today’s activities', C.forest)
}

export function tabletConsult(ctx: Ctx, img: HTMLImageElement, x: number, y: number) {
  const w = 700
  const h = 440
  device(ctx, x, y, w, h, 34)
  appBar(ctx, x + 30, y + 30, w - 60, 'Consultation Desk')
  clipped(ctx, img, x + 30, y + 108, 290, 300, 0.75, 0.9)
  const rx = x + 342
  row(ctx, rx, y + 108, 328, 'Farmer case', C.forest)
  row(ctx, rx, y + 170, 328, 'Crop observation', C.green)
  row(ctx, rx, y + 232, 328, 'Recommendation', C.gold)
  row(ctx, rx, y + 294, 328, 'Follow-up visit', C.green)
  ctx.fillStyle = C.green
  roundRect(ctx, rx, y + 358, 328, 50, 25)
  ctx.fill()
  ctx.fillStyle = C.forest
  ctx.font = display(22, 700)
  ctx.textAlign = 'center'
  ctx.fillText('Share advice', rx + 164, y + 391)
  ctx.textAlign = 'left'
}

export function laptopCatalog(ctx: Ctx, imgs: HTMLImageElement[], x: number, y: number) {
  const w = 720
  const h = 430
  device(ctx, x, y, w, h, 26)
  appBar(ctx, x + 30, y + 30, w - 60, 'Nursery Catalog')
  const names = ['Seedlings', 'Potted plants', 'Grape saplings']
  const focus = [0.2, 0.55, 0.5]
  names.forEach((name, i) => {
    const cx = x + 30 + i * 224
    ctx.fillStyle = C.white
    roundRect(ctx, cx, y + 110, 212, 288, 16)
    ctx.fill()
    clipped(ctx, imgs[i], cx + 10, y + 120, 192, 180, focus[i], 0.6)
    ctx.fillStyle = C.ink
    ctx.font = body(20, 600)
    ctx.fillText(name, cx + 14, y + 334)
    ctx.fillStyle = C.green
    roundRect(ctx, cx + 14, y + 350, 122, 32, 16)
    ctx.fill()
    ctx.fillStyle = C.forest
    ctx.font = body(17, 600)
    ctx.fillText('View stock', cx + 30, y + 372)
  })
  ctx.fillStyle = '#243A2E'
  roundRect(ctx, x - 50, y + h - 4, w + 100, 30, 12)
  ctx.fill()
}
