import { Canvas, useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import type { BookMode, Shelf } from '../../book/pages'
import { MODULES, type ModuleId } from '../../data/modules'
import { FloatingLeaves } from '../Props/FloatingLeaves'
import { SceneLighting } from '../SceneLighting/SceneLighting'
import { Book } from './Book'
import { FlyingDrone } from './FlyingDrone'

export interface WorldProps {
  books: Shelf | null
  mode: BookMode
  /** The book open in the reader, if any. */
  opened: ModuleId | null
  page: number
  reduced: boolean
  onContextLost: () => void
}

/** With reduced motion nothing animates by itself, so frames are drawn only when the page moves. */
function RedrawOnScroll() {
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => {
    const draw = () => {
      invalidate()
      requestAnimationFrame(() => invalidate())
    }
    window.addEventListener('scroll', draw, { passive: true })
    window.addEventListener('resize', draw)
    return () => {
      window.removeEventListener('scroll', draw)
      window.removeEventListener('resize', draw)
    }
  }, [invalidate])
  return null
}

/** One fixed 3D scene laid over the whole page: the books and the travelling drone. */
export default function World({ books, mode, opened, page, reduced, onContextLost }: WorldProps) {
  const spread = mode === 'spread'
  return (
    <div className="world" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        flat
        shadows={spread ? 'percentage' : false}
        frameloop={reduced ? 'demand' : 'always'}
        camera={{ fov: 30, position: [0, 0, 10], near: 1, far: 30 }}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: 'none' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            // ignore the loss R3F forces on its own canvas while unmounting
            if (!gl.domElement.isConnected) return
            event.preventDefault()
            onContextLost()
          })
        }}
      >
        <SceneLighting />
        {books && (
          <>
            {MODULES.map((m) => (
              <Book
                key={m.id}
                id={m.id}
                pages={books[m.id]}
                mode={mode}
                page={opened === m.id ? page : 0}
                selected={opened === m.id}
                reduced={reduced}
              />
            ))}
          </>
        )}
        <FlyingDrone reading={opened} reduced={reduced} />
        {!reduced && <FloatingLeaves count={spread ? 12 : 5} />}
        {reduced && <RedrawOnScroll />}
      </Canvas>
    </div>
  )
}
