import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useState } from 'react'
import { SECTIONS, type SectionId } from '../data/site'
import { stage } from '../three/World/stage'

gsap.registerPlugin(ScrollTrigger)

/**
 * One ScrollTrigger over the whole page turns the scroll position into the drone's flight
 * position and the section highlighted in the navigation. Backgrounds get a gentle parallax.
 */
export function useScrollFlight(reduced: boolean) {
  const [section, setSection] = useState<SectionId>('home')

  useEffect(() => {
    let stops: number[] = []
    const measure = () => {
      const max = ScrollTrigger.maxScroll(window)
      stops = SECTIONS.map((id) => Math.min(max, document.getElementById(id)?.offsetTop ?? 0))
    }
    const update = () => {
      const y = window.scrollY + 1
      let i = 0
      while (i < stops.length - 2 && y >= stops[i + 1]) i++
      const span = stops[i + 1] - stops[i]
      stage.flight = i + (span > 0 ? Math.min(1, Math.max(0, (y - stops[i]) / span)) : 0)
      setSection(SECTIONS[Math.round(stage.flight)])
    }
    const context = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: update,
        onRefresh: () => {
          measure()
          update()
        },
      })
      if (reduced) return
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        const amount = Number(element.dataset.parallax)
        gsap.fromTo(
          element,
          { yPercent: -amount },
          { yPercent: amount, ease: 'none', scrollTrigger: { trigger: element.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.6 } },
        )
      })
    })
    measure()
    update()
    // section heights change when fonts and images arrive
    let pending = 0
    const observer = new ResizeObserver(() => {
      window.clearTimeout(pending)
      pending = window.setTimeout(() => ScrollTrigger.refresh(), 150)
    })
    SECTIONS.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      stage.mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      stage.mouse.y = (event.clientY / window.innerHeight) * 2 - 1
      document.documentElement.style.setProperty('--mx', stage.mouse.x.toFixed(3))
      document.documentElement.style.setProperty('--my', stage.mouse.y.toFixed(3))
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.clearTimeout(pending)
      observer.disconnect()
      context.revert()
    }
  }, [reduced])

  return section
}
