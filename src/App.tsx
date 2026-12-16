import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import type { BookMode } from './book/pages'
import heroBackground from './assets/New Asset/Hero background.webp'
import { Header } from './components/Header/Header'
import { About } from './components/Sections/About'
import { Contact } from './components/Sections/Contact'
import { Home } from './components/Sections/Home'
import { Modules } from './components/Sections/Modules'
import { Reader } from './components/Sections/Reader'
import { FlatBook } from './components/WebGLFallback/PageCopy'
import { SceneBoundary } from './components/WebGLFallback/SceneBoundary'
import { detectWebGL } from './components/WebGLFallback/detectWebGL'
import type { ModuleId } from './data/modules'
import { logoMark } from './data/photos'
import { SECTIONS, type SectionId } from './data/site'
import { stage } from './three/World/stage'
import { useBooks } from './hooks/useBooks'
import { SPREAD_QUERY, useMediaQuery } from './hooks/useMediaQuery'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useScrollFlight } from './hooks/useScrollFlight'

const World = lazy(() => import('./three/World/World'))

export default function App() {
  const mode: BookMode = useMediaQuery(SPREAD_QUERY) ? 'spread' : 'single'
  const reduced = useReducedMotion()
  const section = useScrollFlight(reduced)
  const [webgl, setWebgl] = useState(detectWebGL)
  const dropWebgl = useCallback(() => setWebgl(false), [])
  const [selected, setSelected] = useState<ModuleId>('farmer')
  /** The book taken off the shelf; the reader opens over the shelf while it is set. */
  const [opened, setOpened] = useState<ModuleId | null>(null)
  const [page, setPage] = useState(0)
  const { books, ready } = useBooks(selected, mode)
  const entered = useEntered()
  const returnFocus = useRef<HTMLElement | null>(null)

  // a link such as #contact lands on its section once the page has laid out
  useEffect(() => {
    const id = window.location.hash.slice(1) as SectionId
    if (SECTIONS.includes(id)) document.getElementById(id)?.scrollIntoView()
  }, [])

  // the page under the open book stays still
  useEffect(() => {
    stage.open = opened
    if (opened) stage.hover = null
    document.documentElement.classList.toggle('reading', Boolean(opened))
  }, [opened])

  const select = useCallback(
    (id: ModuleId) => {
      if (id === selected) return
      setSelected(id)
      setOpened(id)
      setPage(0)
    },
    [selected],
  )

  /** The chosen book slides off the shelf and opens right there. */
  const open = (id: ModuleId) => {
    returnFocus.current = document.activeElement as HTMLElement | null
    setSelected(id)
    setOpened(id)
    setPage(0)
  }

  const close = useCallback(() => {
    setOpened(null)
    returnFocus.current?.focus({ preventScroll: true })
  }, [])

  const spread = mode === 'spread'
  const flat = !webgl && books

  return (
    <MotionConfig reducedMotion="user">
      <div className="app" data-section={section} data-mode={mode}>
        <Header section={section} />
        <main>
          <Home />
          <About />
          <Modules onOpen={open} cover={(id) => flat && <FlatBook pages={[books[id].get('cover')]} />} />
          <Contact />
        </main>
        <AnimatePresence>
          {opened && (
            <Reader key="reader" selected={selected} page={page} ready={ready} onSelect={select} onPage={setPage} onClose={close}>
              {flat && (
                <FlatBook pages={spread ? [books[selected].get(`l${page}`), books[selected].get(`r${page}`)] : [books[selected].get(`s${page}`)]} />
              )}
            </Reader>
          )}
        </AnimatePresence>
        {webgl && (
          <SceneBoundary onError={dropWebgl}>
            <Suspense fallback={null}>
              <World books={books} mode={mode} opened={opened} page={page} reduced={reduced} onContextLost={dropWebgl} />
            </Suspense>
          </SceneBoundary>
        )}
        <AnimatePresence>
          {!entered && (
            <motion.div className="loader" role="status" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
              <img src={logoMark} alt="" />
              <p>Growing your experience…</p>
              <span aria-hidden="true" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

/**
 * The loading screen only waits for what the first view needs (the home picture and the fonts), with a cap
 * so a slow connection never keeps the page hidden. The books paint in the background and appear when ready.
 */
function useEntered() {
  const [entered, setEntered] = useState(false)
  useEffect(() => {
    let live = true
    const done = () => live && setEntered(true)
    const hero = new Image()
    hero.src = heroBackground
    const picture = hero.decode().catch(() => undefined)
    Promise.all([picture, document.fonts.ready]).then(done)
    const cap = window.setTimeout(done, 4000)
    return () => {
      live = false
      window.clearTimeout(cap)
    }
  }, [])
  return entered
}
