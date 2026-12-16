import * as THREE from 'three'
import type { ModuleId } from '../../data/modules'

/** x and y are fractions of the viewport from its centre; size is the drone's width as a fraction of the short side. */
interface Waypoint {
  at: number
  x: number
  y: number
  size: number
}

const WIDE: Waypoint[] = [
  { at: 0, x: 0.27, y: 0.3, size: 0.28 },
  { at: 0.5, x: 0.02, y: 0.34, size: 0.22 },
  { at: 1, x: 0.01, y: 0.33, size: 0.16 },
  { at: 1.5, x: 0.34, y: 0.2, size: 0.2 },
  { at: 2, x: 0.36, y: 0.14, size: 0.14 },
  { at: 2.5, x: 0.36, y: 0.14, size: 0.18 },
  { at: 3, x: 0.37, y: 0.28, size: 0.19 },
]

const NARROW: Waypoint[] = [
  { at: 0, x: 0.22, y: 0.37, size: 0.34 },
  { at: 0.5, x: -0.24, y: 0.36, size: 0.28 },
  { at: 1, x: 0.28, y: 0.38, size: 0.24 },
  { at: 1.5, x: 0.3, y: 0.1, size: 0.24 },
  { at: 2, x: 0.34, y: 0.04, size: 0.2 },
  { at: 2.5, x: -0.28, y: 0.2, size: 0.24 },
  { at: 3, x: 0.3, y: 0.38, size: 0.24 },
]

const curve = (points: Waypoint[]) => ({
  points,
  line: new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p.x, p.y, p.size)), false, 'centripetal'),
})

const paths = { wide: curve(WIDE), narrow: curve(NARROW) }

const near = (u: number, at: number, reach = 0.45) => THREE.MathUtils.smoothstep(1 - Math.abs(u - at) / reach, 0, 1)

export interface Pose {
  x: number
  y: number
  size: number
  /** Distance toward the camera in world units; negative passes behind the books. */
  depth: number
  /** Extra turn of the airframe. */
  yaw: number
}

/**
 * Where the drone should be: a point on the curve for the scroll position, plus the local
 * manoeuvre of whichever section is in view. `read` (0–1) blends in the tour over an open book;
 * `away` (0–1) is its final leg toward the horizon.
 */
export function flightPose(out: Pose, u: number, t: number, wide: boolean, reading: ModuleId | null, read: number, away: number) {
  const path = wide ? paths.wide : paths.narrow
  const points = path.points
  let i = 0
  while (i < points.length - 2 && u > points[i + 1].at) i++
  const local = THREE.MathUtils.clamp((u - points[i].at) / (points[i + 1].at - points[i].at), 0, 1)
  const v = path.line.getPoint((i + local) / (points.length - 1))
  out.x = v.x
  out.y = v.y
  out.size = v.z
  out.depth = 1.2
  out.yaw = 0

  // home: a slow drift from right to left and back
  const home = near(u, 0)
  out.x += home * (Math.cos(t * 0.22) - 1) * (wide ? 0.08 : 0.2)

  // about: visit the farmer, the consultant and the nursery in turn
  const about = near(u, 1)
  out.x += about * Math.sin(t * 0.5) * (wide ? 0.17 : 0.12)
  out.y += about * Math.cos(t) * 0.025

  // modules: circle the three books, passing behind them on the far side
  const modules = near(u, 2, 0.5)
  if (modules > 0) {
    const a = t * 0.55
    out.x = THREE.MathUtils.lerp(out.x, Math.cos(a) * (wide ? 0.42 : 0.38), modules)
    out.y = THREE.MathUtils.lerp(out.y, (wide ? 0.12 : 0.02) + Math.sin(a * 2) * (wide ? 0.022 : 0.07), modules)
    out.depth = THREE.MathUtils.lerp(out.depth, Math.sin(a) * 1.6, modules)
  }

  // an open book: hover over its pages, in front of them
  const reader = read
  if (reader > 0) {
    const above = wide ? 0.355 : 0.232
    let x = Math.sin(t * 0.45) * (wide ? 0.23 : 0.28) // farmer: left page, then right page
    let y = above
    out.depth = THREE.MathUtils.lerp(out.depth, 1.2, reader)
    out.size = THREE.MathUtils.lerp(out.size, wide ? 0.12 : 0.17, reader)
    if (reading === 'consultant') {
      x = (wide ? 0.12 : 0.18) + Math.sin(t * 0.7) * 0.1
      y = above + Math.cos(t * 0.7) * 0.012
      out.yaw = reader * Math.sin(t * 0.7) * 0.9
    } else if (reading === 'nursery') {
      x = Math.cos(t * 0.6) * (wide ? 0.37 : 0.3)
      y = above + Math.sin(t * 0.6) * 0.012
    }
    out.x = THREE.MathUtils.lerp(out.x, x, reader)
    out.y = THREE.MathUtils.lerp(out.y, y, reader)
  }

  // contact: glide off toward the far fields and keep hovering there
  if (away > 0) {
    const e = THREE.MathUtils.smootherstep(away, 0, 1)
    out.x = THREE.MathUtils.lerp(out.x, wide ? 0.23 : 0.1, e) + Math.sin(e * Math.PI) * 0.12
    out.y = THREE.MathUtils.lerp(out.y, wide ? 0.25 : 0.41, e) + Math.sin(e * Math.PI) * 0.05
    out.size = THREE.MathUtils.lerp(out.size, 0.055, e)
  }
  return out
}
