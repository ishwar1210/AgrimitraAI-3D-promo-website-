import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { ModuleId } from '../../data/modules'
import { Drone } from '../Props/Drone'
import { flightPose, type Pose } from './flightPath'
import { stage } from './stage'

/** A soft radial glow, or a beam that fades toward the ground. */
function glowTexture(beam: boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')!
  const fade = beam ? ctx.createLinearGradient(0, 0, 0, 128) : ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  fade.addColorStop(0, 'rgba(255,255,255,.95)')
  fade.addColorStop(beam ? 0.5 : 0.45, 'rgba(255,255,255,.4)')
  fade.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = fade
  if (beam) {
    ctx.filter = 'blur(6px)'
    ctx.beginPath()
    ctx.moveTo(56, 4)
    ctx.lineTo(72, 4)
    ctx.lineTo(112, 124)
    ctx.lineTo(16, 124)
    ctx.fill()
  } else ctx.fillRect(0, 0, 128, 128)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

const SUN = new THREE.Color('#FFE6AE')
const LEAF = new THREE.Color('#8CF58A')

/** The one drone that travels the whole page. Its place follows the scroll position. */
export function FlyingDrone({ reading, reduced }: { reading: ModuleId | null; reduced: boolean }) {
  const body = useRef<THREE.Group>(null)
  const frame = useRef<THREE.Group>(null)
  const beam = useRef<THREE.MeshBasicMaterial>(null)
  const halo = useRef<THREE.SpriteMaterial>(null)
  const textures = useMemo(() => ({ halo: glowTexture(false), beam: glowTexture(true) }), [])
  useEffect(() => () => (textures.halo.dispose(), textures.beam.dispose()), [textures])
  const memory = useRef({ flight: -1, away: 0, read: 0, book: reading, x: 0, y: 0, vx: 0, vy: 0 })
  const pose = useRef<Pose>({ x: 0, y: 0, size: 0.2, depth: 1, yaw: 0 })

  useFrame((three, delta) => {
    const dt = Math.min(delta, 0.05)
    const s = memory.current
    const first = s.flight < 0
    // ease along the path rather than across the screen, so it never cuts the curve
    s.flight = first || reduced ? stage.flight : THREE.MathUtils.damp(s.flight, stage.flight, 3.4, dt)
    const atEnd = stage.flight > 2.85
    s.away = reduced ? Number(atEnd) : THREE.MathUtils.clamp(s.away + (atEnd ? dt / 7 : -dt / 1.2), 0, 1)
    // keep touring the last book while flying back from it
    if (reading) s.book = reading
    s.read = reduced ? Number(Boolean(reading)) : THREE.MathUtils.damp(s.read, Number(Boolean(reading)), 2.4, dt)

    const t = reduced ? 0 : three.clock.elapsedTime
    const { width, height } = three.size
    const wide = width > height * 1.05
    const p = flightPose(pose.current, s.flight, t, wide, s.book, s.read, s.away)

    const camera = three.camera as THREE.PerspectiveCamera
    const unit = (2 * (camera.position.z - p.depth) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / height
    const bob = reduced ? 0 : Math.sin(t * 1.7) * 0.006
    const group = body.current!
    group.position.set(p.x * width * unit, (p.y + bob) * height * unit, p.depth)
    const short = Math.min(width, height * 1.25)
    group.scale.setScalar(Math.max(p.size * short, 34) * unit)

    // bank and turn with the direction of travel
    const vx = first || dt === 0 ? 0 : (p.x - s.x) / dt
    const vy = first || dt === 0 ? 0 : (p.y - s.y) / dt
    s.x = p.x
    s.y = p.y
    s.vx = THREE.MathUtils.damp(s.vx, THREE.MathUtils.clamp(vx, -1, 1), 4, dt)
    s.vy = THREE.MathUtils.damp(s.vy, THREE.MathUtils.clamp(vy, -1, 1), 4, dt)
    const q = frame.current!
    q.rotation.z = -s.vx * 0.85 + (reduced ? 0 : Math.sin(t * 0.9) * 0.04)
    q.rotation.x = 0.4 + Math.min(0.3, Math.hypot(s.vx, s.vy) * 0.7)
    q.rotation.y = 0.6 + s.vx * 1.5 + p.yaw

    const green = s.book === 'nursery' ? s.read : 0
    const search = Math.max(THREE.MathUtils.clamp(1 - s.flight * 1.2, 0, 1), green, 0.18 * (1 - s.away))
    beam.current!.opacity = search * (0.34 + (reduced ? 0 : Math.sin(t * 2.3) * 0.06))
    beam.current!.color.copy(SUN).lerp(LEAF, green)
    halo.current!.color.copy(SUN).lerp(LEAF, green)
  })

  return (
    <group ref={body}>
      <sprite position-z={-0.3} scale={[1.45, 0.95, 1]}>
        <spriteMaterial ref={halo} map={textures.halo} transparent opacity={0.34} depthWrite={false} />
      </sprite>
      <mesh position={[0, -0.72, 0.05]} scale={[0.95, 1.2, 1]} renderOrder={2}>
        <planeGeometry />
        <meshBasicMaterial ref={beam} map={textures.beam} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <group ref={frame}>
        <Drone />
      </group>
    </group>
  )
}
