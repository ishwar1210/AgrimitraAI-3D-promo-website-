import { motion } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'
import readerBackground from '../../assets/New Asset/book opening background.webp'
import { icon } from '../../data/art'
import { MODULES, moduleById, type ModuleId } from '../../data/modules'
import { useSwipe } from '../../hooks/useSwipe'
import { slotRef } from '../../three/World/stage'

interface Props {
  selected: ModuleId
  page: number
  ready: boolean
  onSelect: (id: ModuleId) => void
  onPage: (page: number) => void
  /** Puts the book back on the shelf. */
  onClose: () => void
  /** Drawn inside the reader box when the 3D scene is unavailable. */
  children: ReactNode
}

/** The book taken off the shelf, open over the Modules section. */
export function Reader({ selected, page, ready, onSelect, onPage, onClose, children }: Props) {
  const module = moduleById(selected)
  const last = module.pages.length - 1
  const content = module.pages[page]
  const next = () => onPage(Math.min(last, page + 1))
  const prev = () => onPage(Math.max(0, page - 1))
  const swipe = useSwipe(next, prev)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => closeButton.current?.focus({ preventScroll: true }), [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest('input, textarea')) return
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onPage(Math.min(last, page + 1))
      if (event.key === 'ArrowLeft') onPage(Math.max(0, page - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onPage, onClose, page, last])

  return (
    <motion.div
      id="reader"
      className="reader"
      role="dialog"
      aria-modal="true"
      data-module={selected}
      aria-label={`${module.name} module book`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <img className="reader__back" src={readerBackground} alt="" aria-hidden="true" />
      <div className="reader__bar">
        <button ref={closeButton} type="button" className="button button--light reader__close" onClick={onClose}>
          <span aria-hidden="true">←</span> Back to Modules
        </button>
        <div className="tabs" role="group" aria-label="Choose a book">
          {MODULES.map((m) => (
            <button key={m.id} type="button" aria-pressed={m.id === selected} onClick={() => onSelect(m.id)} style={{ '--tab': m.cover } as React.CSSProperties}>
              {m.name}
            </button>
          ))}
        </div>
      </div>
      <div className="reader__stage">
        <button type="button" className="turn turn--prev" onClick={prev} disabled={page === 0} aria-label="Previous page">
          ‹
        </button>
        {/* tapping a page and swiping are shortcuts for the page buttons */}
        <div
          ref={slotRef('reader')}
          className="reader__book"
          {...swipe.handlers}
          onClick={(event) => {
            if (swipe.swiped.current) return
            const box = event.currentTarget.getBoundingClientRect()
            if (event.clientX - box.left > box.width / 2) next()
            else prev()
          }}
        >
          {children}
          {!ready && (
            <p className="reader__loading" role="status">
              Opening the book…
            </p>
          )}
        </div>
        <button type="button" className="turn turn--next" onClick={next} disabled={page === last} aria-label="Next page">
          ›
        </button>
      </div>
      <div className="pager">
        <ol>
          {module.pages.map((p, i) => (
            <li key={p.title}>
              <button type="button" aria-label={`Page ${i + 1}: ${p.title}`} aria-current={i === page ? 'step' : undefined} onClick={() => onPage(i)} />
            </li>
          ))}
        </ol>
        <p>
          Page {page + 1} of {module.pages.length}
        </p>
      </div>
      <motion.article key={`${selected}-${page}`} className="reader__text" aria-live="polite" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <img src={icon(content.icon)} alt="" />
        <div>
          <h2>{content.title}</h2>
          <p>{content.text}</p>
          <ul>
            {(page === 0 ? module.pages.slice(1).map((p) => p.title) : content.points).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </motion.article>
    </motion.div>
  )
}
