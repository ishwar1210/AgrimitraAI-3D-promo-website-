import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

/** A few leaves drifting through the scene, drawn as one instanced mesh. */
export function FloatingLeaves({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const viewport = useThree((state) => state.viewport)
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-0.08, 0)
    shape.quadraticCurveTo(-0.005, 0.058, 0.09, 0)
    shape.quadraticCurveTo(-0.005, -0.058, -0.08, 0)
    return new THREE.ShapeGeometry(shape, 5)
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame(({ clock }) => {
    const target = mesh.current
    if (!target) return
    const t = clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const seed = (i * 0.618034) % 1
      const fall = (t * (0.018 + seed * 0.02) + i / count) % 1
      dummy.position.set(
        (((seed * 7.3) % 1) - 0.5) * viewport.width + Math.sin(t * 0.5 + i) * 0.25,
        (0.5 - fall) * (viewport.height + 0.6),
        i % 3 === 0 ? 1.1 : -0.9,
      )
      dummy.rotation.set(t * 0.5 + i, t * 0.35 + i * 2, t * 0.2 + i)
      dummy.scale.setScalar(0.55 + seed * 0.55)
      dummy.updateMatrix()
      target.setMatrixAt(i, dummy.matrix)
    }
    target.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, count]} frustumCulled={false}>
      <meshLambertMaterial color="#86BF52" side={THREE.DoubleSide} />
    </instancedMesh>
  )
}
