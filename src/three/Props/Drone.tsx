import { useFrame, useLoader, useThree } from '@react-three/fiber'
import { Suspense, useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { SceneBoundary } from '../../components/WebGLFallback/SceneBoundary'

/**
 * Web-sized copy (smaller textures, same geometry) of
 * the Sketchfab low-poly drone (see the credit in src/data/photos.ts).
 * "Drone For agriculture (Low Poly)" by Bharat Nagar, CC BY 4.0.
 */
const MODEL_URL = `${import.meta.env.BASE_URL}models/drone.glb`

/** Blade meshes of the six rotors. Entries in one list share a hub. */
const ROTORS = [['polySurface5', 'polySurface11'], ['polySurface6'], ['polySurface7'], ['polySurface8'], ['polySurface9'], ['polySurface4', 'polySurface10']]

/** Clones the loaded scene, centres it at one unit wide, and hangs each rotor on a spinning pivot. */
function prepare(source: THREE.Object3D) {
  const model = source.clone(true)
  model.updateMatrixWorld(true)
  const bounds = new THREE.Box3().setFromObject(model)
  const size = bounds.getSize(new THREE.Vector3())
  const centre = bounds.getCenter(new THREE.Vector3())

  const rotors: THREE.Group[] = []
  for (const names of ROTORS) {
    const blades = names.map((name) => model.getObjectByName(name)).filter((part) => part !== undefined)
    if (!blades.length) continue
    const hub = new THREE.Box3()
    blades.forEach((blade) => hub.expandByObject(blade))
    const pivot = new THREE.Group()
    hub.getCenter(pivot.position)
    model.add(pivot)
    pivot.updateMatrixWorld(true)
    blades.forEach((blade) => pivot.attach(blade))
    rotors.push(pivot)
  }

  // the model's dark frame disappears against the foliage, so let its own colours glow a little
  const lit = new Map<THREE.Material, THREE.Material>()
  model.traverse((part) => {
    if (!(part instanceof THREE.Mesh) || !(part.material instanceof THREE.MeshStandardMaterial)) return
    let material = lit.get(part.material)
    if (!material) {
      const copy = part.material.clone()
      copy.emissive.set('#8FA593')
      copy.emissiveMap = copy.map
      copy.emissiveIntensity = 1.1
      lit.set(part.material, (material = copy))
    }
    part.material = material
  })
  model.position.sub(centre)
  const root = new THREE.Group()
  root.add(model)
  root.scale.setScalar(1 / Math.max(size.x, size.z))
  const spin = (t: number) => rotors.forEach((rotor, i) => (rotor.rotation.y = t * (i % 2 ? 24 : -24)))
  return { root, spin }
}

function Model() {
  const { scene } = useLoader(GLTFLoader, MODEL_URL)
  const { root, spin } = useMemo(() => prepare(scene), [scene])
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => invalidate(), [invalidate, root])
  useFrame(({ clock }) => spin(clock.elapsedTime))
  return <primitive object={root} />
}

/** The agricultural drone, one unit wide. The page stays usable if the model cannot be loaded. */
export function Drone() {
  return (
    <SceneBoundary onError={() => console.warn('Drone model failed to load.')}>
      <Suspense fallback={null}>
        <Model />
      </Suspense>
    </SceneBoundary>
  )
}
