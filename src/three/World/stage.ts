/** Values that change every frame, shared between the page and the 3D scene without re-rendering React. */
import type { ModuleId } from '../../data/modules'

export const stage = {
  /** Flight position along the page: 0 home, 1 about, 2 modules, 3 contact. */
  flight: 0,
  mouse: { x: 0, y: 0 },
  hover: null as ModuleId | null,
  /** The book taken off the shelf and open in the reader, if any. */
  open: null as ModuleId | null,
  /** The DOM boxes the books are drawn into. */
  slots: new Map<string, HTMLElement>(),
}

const callbacks = new Map<string, (element: HTMLElement | null) => void>()

/** A stable callback ref that registers a book box. */
export function slotRef(name: string) {
  let callback = callbacks.get(name)
  if (!callback) {
    callback = (element) => {
      if (element) stage.slots.set(name, element)
      else stage.slots.delete(name)
    }
    callbacks.set(name, callback)
  }
  return callback
}

/** True while the reader's book box is comfortably on screen. */
export function readerInView() {
  const rect = stage.slots.get('reader')?.getBoundingClientRect()
  if (!rect) return false
  const middle = rect.top + rect.height / 2
  return middle > window.innerHeight * 0.12 && middle < window.innerHeight * 0.88
}
