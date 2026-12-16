import { useRef, type PointerEvent } from 'react'

/** Horizontal swipe or drag. Vertical gestures are left to native scrolling. */
export function useSwipe(onNext: () => void, onPrev: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)

  return {
    /** True when the last gesture was a swipe, so the click that follows can be ignored. */
    swiped,
    handlers: {
      onPointerDown: (e: PointerEvent) => {
        swiped.current = false
        start.current = { x: e.clientX, y: e.clientY }
      },
      onPointerUp: (e: PointerEvent) => {
        const from = start.current
        start.current = null
        if (!from) return
        const dx = e.clientX - from.x
        const dy = e.clientY - from.y
        if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.3) return
        swiped.current = true
        if (dx < 0) onNext()
        else onPrev()
      },
      onPointerCancel: () => {
        start.current = null
      },
    },
  }
}
