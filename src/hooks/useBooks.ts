import { useEffect, useMemo, useRef, useState } from 'react'
import { paintModule, paintShelf, type BookMode, type BookPages, type Shelf } from '../book/pages'
import { MODULES, type ModuleId } from '../data/modules'

interface Inner {
  id: ModuleId
  mode: BookMode
  pages: BookPages
}

/** Covers for every book, plus the pages of the chosen module and of the one it replaced. */
export function useBooks(selected: ModuleId, mode: BookMode) {
  const [shelf, setShelf] = useState<Shelf | null>(null)
  const [inner, setInner] = useState<Inner[]>([])
  const painted = useRef<Inner[]>([])

  useEffect(() => {
    let live = true
    paintShelf().then((result) => live && setShelf(result), console.error)
    return () => void (live = false)
  }, [])

  useEffect(() => {
    let live = true
    const keep = (entry: Inner) => {
      const others = painted.current.filter((e) => e.id !== entry.id && e.mode === entry.mode)
      painted.current = [entry, ...others].slice(0, 2)
      setInner(painted.current)
    }
    const known = painted.current.find((e) => e.id === selected && e.mode === mode)
    const work = known ? Promise.resolve(known.pages) : paintModule(selected, mode)
    work.then((pages) => live && keep({ id: selected, mode, pages }), console.error)
    return () => void (live = false)
  }, [selected, mode])

  // one merged map per book; each keeps its identity until its own pages change, so textures are reused
  const farmer = useMerged(shelf, inner, 'farmer', mode)
  const consultant = useMerged(shelf, inner, 'consultant', mode)
  const nursery = useMerged(shelf, inner, 'nursery', mode)
  const books = useMemo<Shelf | null>(
    () => (shelf && farmer && consultant && nursery ? { hero: shelf.hero, farmer, consultant, nursery } : null),
    [shelf, farmer, consultant, nursery],
  )
  const ready = MODULES.some((m) => m.id === selected) && inner.some((e) => e.id === selected && e.mode === mode)
  return { books, ready }
}

function useMerged(shelf: Shelf | null, inner: Inner[], id: ModuleId, mode: BookMode) {
  const pages = inner.find((e) => e.id === id && e.mode === mode)?.pages
  return useMemo(() => (shelf ? (pages ? new Map([...shelf[id], ...pages]) : shelf[id]) : null), [shelf, pages, id])
}
