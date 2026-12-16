import { ART, icon } from '../data/art'
import { MODULES, type IconName } from '../data/modules'
import { PAGE_PHOTOS } from '../data/photos'
import { body, display } from './painters/draw'

const ICONS = [...new Set(MODULES.flatMap((m) => m.pages.map((p) => p.icon)).concat('weather', 'reports'))] as IconName[]

const SOURCES: Record<string, string> = {
  ...PAGE_PHOTOS,
  // only the pictures the painted pages use; the page's own backgrounds load separately and lazily
  landscape: ART.landscape,
  farmer: ART.farmer,
  consultant: ART.consultant,
  nursery: ART.nursery,
  tractorCut: ART.tractorCut,
  greenhouse: ART.greenhouse,
  farmhouse: ART.farmhouse,
  ...Object.fromEntries(ICONS.map((name) => [`icon-${name}`, icon(name)])),
}

export type Images = Record<string, HTMLImageElement>

function load(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Could not load ${src}`))
    img.src = src
  })
}

let cache: Promise<Images> | undefined

export function loadImages() {
  cache ??= (async () => {
    const entries = Object.entries(SOURCES)
    const [images] = await Promise.all([
      Promise.all(entries.map(([, src]) => load(src))),
      // canvas text needs the fonts to be ready before painting
      Promise.allSettled([display(40), display(40, 600), body(20), body(20, 700)].map((f) => document.fonts.load(f))),
    ])
    return Object.fromEntries(entries.map(([key], i) => [key, images[i]])) as Images
  })()
  return cache
}
