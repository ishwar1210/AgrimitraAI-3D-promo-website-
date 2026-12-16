import * as THREE from 'three'
import { PAGE_HEIGHT, PAGE_WIDTH, RISE, SEGMENTS } from './dimensions'

/**
 * A sheet hinged on the spine (x = 0). Both faces share positions and normals;
 * the back face only differs in its mirrored U coordinate.
 */
export function createPageGeometry() {
  const count = (SEGMENTS + 1) * 2
  const position = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
  const normal = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
  const frontUv = new Float32Array(count * 2)
  const backUv = new Float32Array(count * 2)
  const index: number[] = []
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i <= SEGMENTS; i++) {
      const v = j * (SEGMENTS + 1) + i
      frontUv.set([i / SEGMENTS, j], v * 2)
      backUv.set([1 - i / SEGMENTS, j], v * 2)
    }
  }
  for (let i = 0; i < SEGMENTS; i++) {
    const a = i
    const c = i + SEGMENTS + 1
    index.push(a, a + 1, c + 1, a, c + 1, c)
  }
  const build = (uv: Float32Array) => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', position)
    geometry.setAttribute('normal', normal)
    geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    geometry.setIndex(index)
    // pages sweep a half circle around the spine, so use a generous fixed bound
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3)
    return geometry
  }
  const front = build(frontUv)
  const back = build(backUv)
  shapePage(front, 0, 0, 0)
  return { front, back }
}

/**
 * Bends the sheet for a turn angle (0 = right side, π = left side).
 * `curl` makes the free edge lag behind the spine; `swell` raises the page out of the gutter.
 */
export function shapePage(geometry: THREE.BufferGeometry, angle: number, curl: number, swell: number) {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute
  const step = PAGE_WIDTH / SEGMENTS
  const lag = curl * Math.sin(angle)
  let x = 0
  let z = 0
  for (let i = 0; i <= SEGMENTS; i++) {
    if (i > 0) {
      const phi = angle - lag * Math.pow((i - 0.5) / SEGMENTS, 1.4)
      x += Math.cos(phi) * step
      z += Math.sin(phi) * step
    }
    const s = i / SEGMENTS
    const lift = z + swell * RISE * (1 - Math.exp(-s * 11)) * (1 - 0.45 * s)
    position.setXYZ(i, x, -PAGE_HEIGHT / 2, lift)
    position.setXYZ(i + SEGMENTS + 1, x, PAGE_HEIGHT / 2, lift)
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()
}
