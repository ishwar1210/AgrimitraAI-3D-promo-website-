import { MODULES, moduleById, type ModuleId } from '../data/modules'
import { loadImages } from './images'
import { paintBack, paintCover, paintHeroLeft, paintHeroRight, paintLeft, paintRight, paintSingle } from './painters/books'
import { PAGE_H, PAGE_W, paper, type Ctx } from './painters/draw'

export type BookMode = 'spread' | 'single'
export type BookId = ModuleId | 'hero'
/** 'cover', 'back', 'paper', or l/r/s followed by a page index. */
export type PageId = string
export type BookPages = Map<PageId, HTMLCanvasElement>

export const pageCount = (id: BookId) => (id === 'hero' ? 1 : moduleById(id).pages.length)

/**
 * The sheets of a book from front to back. Turning `n` of them shows module page `n - 1`.
 * The first and last sheets are the hard covers.
 */
export function leavesFor(id: BookId, mode: BookMode): { front: PageId; back: PageId }[] {
  const n = pageCount(id)
  return Array.from({ length: n + 1 }, (_, k) => {
    if (mode === 'spread') return { front: k === 0 ? 'cover' : `r${k - 1}`, back: k === n ? 'back' : `l${k}` }
    return { front: k === 0 ? 'cover' : `s${k - 1}`, back: k === n ? 'back' : 'paper' }
  })
}

function paint(width: number, draw: (ctx: Ctx) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = Math.round((width * PAGE_H) / PAGE_W)
  const ctx = canvas.getContext('2d')!
  ctx.scale(width / PAGE_W, canvas.height / PAGE_H)
  draw(ctx)
  return canvas
}

export type Shelf = Record<BookId, BookPages>

/** The closed books and the opening spread. */
export async function paintShelf(): Promise<Shelf> {
  const images = await loadImages()
  const covers = Object.fromEntries(
    MODULES.map((m) => [
      m.id,
      new Map([
        ['cover', paint(768, (c) => paintCover(c, m, images))],
        ['back', paint(384, (c) => paintBack(c, m, images))],
      ]),
    ]),
  )
  const hero: BookPages = new Map([
    ['l0', paint(768, (c) => paintHeroLeft(c, images))],
    ['r0', paint(768, (c) => paintHeroRight(c, images))],
    ['s0', paint(768, (c) => paintHeroRight(c, images))],
    ['cover', paint(384, (c) => paintCover(c, MODULES[0], images))],
    ['back', paint(384, (c) => paintBack(c, MODULES[0], images))],
    ['paper', paint(256, (c) => paper(c))],
  ])
  return { ...covers, hero } as Shelf
}

/** The inside of one module book. */
export async function paintModule(id: ModuleId, mode: BookMode): Promise<BookPages> {
  const images = await loadImages()
  const module = moduleById(id)
  const pages: BookPages = new Map()
  const width = mode === 'spread' ? 900 : 720
  for (let i = 0; i < module.pages.length; i++) {
    if (mode === 'spread') {
      pages.set(`l${i}`, paint(width, (c) => paintLeft(c, module, i, images)))
      pages.set(`r${i}`, paint(width, (c) => paintRight(c, module, i, images)))
    } else pages.set(`s${i}`, paint(width, (c) => paintSingle(c, module, i, images)))
    // let the browser breathe between pages
    await new Promise((resolve) => setTimeout(resolve))
  }
  pages.set('paper', paint(256, (c) => paper(c)))
  return pages
}
