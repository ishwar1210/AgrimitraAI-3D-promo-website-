/** Everything printed on the books: covers, module pages and the opening spread. */
import { TAGLINE, type Module, type ModulePage } from '../../data/modules'
import type { Images } from '../images'
import { C, PAGE_H, PAGE_W, body, cover, display, folio, gutter, leafShape, paper, paragraph, roundRect, sprig, tracked, wrapText, type Ctx } from './draw'
import { laptopCatalog, phoneCropHealth, tabletConsult } from './mockups'

const GOLD = '#E8C879'

function leather(ctx: Ctx, module: Module) {
  const g = ctx.createRadialGradient(PAGE_W * 0.45, PAGE_H * 0.35, 80, PAGE_W / 2, PAGE_H / 2, PAGE_H * 0.8)
  g.addColorStop(0, module.cover)
  g.addColorStop(1, module.coverDeep)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, PAGE_W, PAGE_H)
  // grain of the binding
  for (let i = 0; i < 260; i++) {
    const x = (i * 397) % PAGE_W
    const y = (i * 631) % PAGE_H
    ctx.strokeStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.14)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + 30, y - 22 + (i % 5) * 9, x + 70, y + 8)
    ctx.stroke()
  }
}

function goldFrame(ctx: Ctx) {
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 12
  roundRect(ctx, 54, 54, PAGE_W - 108, PAGE_H - 108, 22)
  ctx.stroke()
  ctx.lineWidth = 4
  roundRect(ctx, 82, 82, PAGE_W - 164, PAGE_H - 164, 12)
  ctx.stroke()
  for (const [x, y, a] of [[100, 100, 0.8], [PAGE_W - 100, 100, 2.35], [100, PAGE_H - 100, -0.8], [PAGE_W - 100, PAGE_H - 100, -2.35]]) {
    sprig(ctx, x, y, 150, a, GOLD, 1)
    ctx.fillStyle = GOLD
    ctx.beginPath()
    ctx.arc(x, y, 18, 0, Math.PI * 2)
    ctx.fill()
  }
}

/** Contain an image inside a box, resting on its bottom edge. */
function place(ctx: Ctx, img: HTMLImageElement, cx: number, bottom: number, maxW: number, maxH: number) {
  const s = Math.min(maxW / img.width, maxH / img.height)
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, cx - (img.width * s) / 2, bottom - img.height * s, img.width * s, img.height * s)
}

export function paintCover(ctx: Ctx, module: Module, images: Images) {
  leather(ctx, module)
  // medallion with the module's illustration
  const cx = PAGE_W / 2
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, 470, 292, 0, Math.PI * 2)
  const sky = ctx.createLinearGradient(0, 180, 0, 760)
  sky.addColorStop(0, '#FFF3D2')
  sky.addColorStop(1, '#C9DFA8')
  ctx.fillStyle = sky
  ctx.fill()
  ctx.clip()
  cover(ctx, images.landscape, cx - 300, 560, 600, 210, 0.5, 1)
  if (module.id === 'nursery') {
    place(ctx, images.greenhouse, cx, 700, 560, 330)
    place(ctx, images.nursery, cx + 130, 765, 300, 340)
  } else place(ctx, images[module.id], cx, 765, 560, 560)
  ctx.restore()
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 14
  ctx.beginPath()
  ctx.arc(cx, 470, 292, 0, Math.PI * 2)
  ctx.stroke()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#FFFFFF'
  ctx.font = display(138)
  ctx.fillText(module.name, cx, 920)
  ctx.font = display(66, 600)
  ctx.fillText('Module', cx, 1000)
  ctx.textAlign = 'left'

  // fields embossed along the foot of the cover
  ctx.save()
  roundRect(ctx, 100, 1050, PAGE_W - 200, 210, 14)
  ctx.clip()
  cover(ctx, images.landscape, 100, 1050, PAGE_W - 200, 210, 0.5, 0.75)
  ctx.globalCompositeOperation = 'multiply'
  ctx.fillStyle = module.id === 'consultant' ? '#7FA8D8' : module.id === 'nursery' ? '#E0A860' : '#A9D080'
  ctx.fillRect(100, 1050, PAGE_W - 200, 210)
  ctx.restore()
  goldFrame(ctx)
}

export function paintBack(ctx: Ctx, module: Module, images: Images) {
  leather(ctx, module)
  goldFrame(ctx)
  ctx.fillStyle = '#F5F2E9'
  ctx.beginPath()
  ctx.arc(PAGE_W / 2, 560, 170, 0, Math.PI * 2)
  ctx.fill()
  ctx.drawImage(images.logoMark, PAGE_W / 2 - 130, 430, 260, 260)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#FFFFFF'
  ctx.font = display(72)
  ctx.fillText('AgriMitra AI', PAGE_W / 2, 850)
  ctx.fillStyle = GOLD
  ctx.font = body(32, 500)
  paragraph(ctx, TAGLINE, PAGE_W / 2, 930, 640, 48)
  ctx.textAlign = 'left'
}

function badge(ctx: Ctx, text: string, x: number, y: number, fill: string) {
  ctx.font = body(26, 700)
  const w = ctx.measureText(text).width + text.length * 3 + 56
  ctx.fillStyle = fill
  roundRect(ctx, x, y, w, 58, 29)
  ctx.fill()
  ctx.fillStyle = '#FFFFFF'
  tracked(ctx, text, x + 28, y + 39, 3)
}

function art(ctx: Ctx, module: Module, page: ModulePage, index: number, images: Images, height: number) {
  cover(ctx, images[page.photo], 0, 0, PAGE_W, height, 0.5, 0.55)
  if (index === 0) {
    if (module.id === 'nursery') {
      place(ctx, images.greenhouse, 330, height - 150, 600, 340)
      place(ctx, images.nursery, 760, height, 440, height * 0.78)
    } else place(ctx, images[module.id], PAGE_W / 2, height, 760, height * 0.86)
  }
  // fades the photo, and any figure standing on it, into the paper
  const fade = ctx.createLinearGradient(0, height * 0.7, 0, height)
  fade.addColorStop(0, 'rgba(247,243,232,0)')
  fade.addColorStop(1, '#F7F3E8')
  ctx.fillStyle = fade
  ctx.fillRect(0, height * 0.7, PAGE_W, height * 0.3 + 2)
  badge(ctx, `FOR ${module.plural.toUpperCase()}`, 72, 70, module.accent)
}

/** Left page of a spread: illustration and the page title. */
export function paintLeft(ctx: Ctx, module: Module, index: number, images: Images) {
  const page = module.pages[index]
  paper(ctx)
  art(ctx, module, page, index, images, 860)
  if (index > 0) ctx.drawImage(images[`icon-${page.icon}`], 72, 720, 180, 156)
  const long = page.title.length > 24
  ctx.fillStyle = module.coverDeep
  ctx.font = display(long ? 70 : 86)
  paragraph(ctx, page.title, 72, 990, PAGE_W - 170, long ? 82 : 98)
  folio(ctx, index * 2 + 2, 'left')
  gutter(ctx, 'left')
}

function pointRow(ctx: Ctx, text: string, y: number, iconImg: HTMLImageElement) {
  ctx.drawImage(iconImg, 84, y, 90, 78)
  ctx.fillStyle = C.ink
  ctx.font = display(37, 600)
  const lines = wrapText(ctx, text, PAGE_W - 290)
  lines.forEach((line, i) => ctx.fillText(line, 204, y + 52 - (lines.length - 1) * 22 + i * 44))
  ctx.fillStyle = 'rgba(18,61,44,.14)'
  ctx.fillRect(204, y + 100, PAGE_W - 290, 2)
}

function mockup(ctx: Ctx, kind: NonNullable<ModulePage['mockup']>, images: Images, y: number) {
  ctx.save()
  if (kind === 'phone') phoneCropHealth(ctx, images.farmerCattle, 342, y)
  if (kind === 'tablet') {
    ctx.translate(127, y + 40)
    ctx.scale(1.1, 1.1)
    tabletConsult(ctx, images.consultation, 0, 0)
  }
  if (kind === 'laptop') laptopCatalog(ctx, [images.seedlings, images.pottedPlants, images.grapes], 152, y + 50)
  ctx.restore()
}

function caption(ctx: Ctx) {
  ctx.fillStyle = C.muted
  ctx.font = body(22, 500)
  ctx.textAlign = 'center'
  ctx.fillText('Illustrative interface', PAGE_W / 2, PAGE_H - 52)
  ctx.textAlign = 'left'
}

/** Right page of a spread: explanation, points and an illustration. */
export function paintRight(ctx: Ctx, module: Module, index: number, images: Images) {
  const page = module.pages[index]
  paper(ctx)
  sprig(ctx, PAGE_W - 34, 30, 230, 2.5, module.accent, 0.35)
  ctx.fillStyle = module.accent
  ctx.font = body(25, 700)
  tracked(ctx, index === 0 ? 'INSIDE THIS BOOK' : `${module.name.toUpperCase()} MODULE`, 96, 118, 3)
  ctx.fillStyle = C.ink
  ctx.font = body(42, 500)
  let y = paragraph(ctx, page.text, 96, 200, PAGE_W - 180, 60) + 24
  if (index === 0) {
    const rows = module.pages.slice(1)
    const step = Math.min(112, (PAGE_H - 100 - y) / rows.length)
    rows.forEach((p, i) => {
      ctx.drawImage(images[`icon-${p.icon}`], 92, y + i * step, 90, 78)
      ctx.fillStyle = C.ink
      ctx.font = display(39, 600)
      ctx.fillText(p.title, 208, y + i * step + 52)
    })
  } else {
    for (const point of page.points) {
      pointRow(ctx, point, y, images[`icon-${page.icon}`])
      y += 128
    }
    if (page.mockup) {
      mockup(ctx, page.mockup, images, Math.min(y + 10, 680))
      caption(ctx)
    } else {
      const scene = module.id === 'nursery' ? images.greenhouse : module.id === 'consultant' ? images.farmhouse : images.tractorCut
      place(ctx, scene, PAGE_W / 2, PAGE_H - 110, 700, PAGE_H - 150 - y)
    }
  }
  folio(ctx, index * 2 + 3, 'right')
  gutter(ctx, 'right')
}

/** Phones show one page, so art and title share it; the full text sits below the book. */
export function paintSingle(ctx: Ctx, module: Module, index: number, images: Images) {
  const page = module.pages[index]
  paper(ctx)
  art(ctx, module, page, index, images, 800)
  if (page.mockup) {
    ctx.save()
    ctx.translate(PAGE_W / 2, 150)
    ctx.scale(0.86, 0.86)
    ctx.translate(-PAGE_W / 2, 0)
    mockup(ctx, page.mockup, images, 0)
    ctx.restore()
  }
  const long = page.title.length > 24
  ctx.drawImage(images[`icon-${page.icon}`], 72, 800, 170, 147)
  ctx.fillStyle = module.coverDeep
  ctx.font = display(long ? 76 : 94)
  paragraph(ctx, page.title, 72, 1060, PAGE_W - 150, long ? 86 : 106)
  folio(ctx, index + 1, 'right')
  gutter(ctx, 'right')
}

export function paintHeroLeft(ctx: Ctx, images: Images) {
  paper(ctx)
  cover(ctx, images.landscape, 0, 0, PAGE_W, PAGE_H, 0.22, 0.5)
  place(ctx, images.farmer, PAGE_W / 2 - 10, PAGE_H, PAGE_W * 1.04, PAGE_H * 0.84)
  gutter(ctx, 'left')
}

export function paintHeroRight(ctx: Ctx, images: Images) {
  paper(ctx)
  cover(ctx, images.landscape, 0, 0, PAGE_W, PAGE_H, 0.78, 0.5)
  const wash = ctx.createLinearGradient(0, 0, 0, 680)
  wash.addColorStop(0, 'rgba(247,243,232,.97)')
  wash.addColorStop(0.6, 'rgba(247,243,232,.75)')
  wash.addColorStop(1, 'rgba(247,243,232,0)')
  ctx.fillStyle = wash
  ctx.fillRect(0, 0, PAGE_W, 680)
  ctx.fillStyle = C.forest
  ctx.font = display(52, 600)
  ctx.fillText('AI in the Field', 96, 170)
  ctx.font = display(104)
  paragraph(ctx, 'Insight above every acre', 96, 310, PAGE_W - 180, 116)
  leafShape(ctx, 96, 560, 90, -0.4, C.green)
  // insight tiles
  ;['icon-crop', 'icon-reports', 'icon-weather'].forEach((name, i) => {
    const x = 90 + i * 292
    const y = 960 - (i === 1 ? 70 : 0)
    ctx.save()
    ctx.shadowColor = '#8CFFB0'
    ctx.shadowBlur = 60
    ctx.fillStyle = 'rgba(14,86,54,.82)'
    roundRect(ctx, x, y, 256, 232, 26)
    ctx.fill()
    ctx.restore()
    ctx.drawImage(images[name], x + 44, y + 44, 168, 146)
    ctx.strokeStyle = '#B8FFD0'
    ctx.lineWidth = 4
    roundRect(ctx, x, y, 256, 232, 26)
    ctx.stroke()
  })
  gutter(ctx, 'right')
}
