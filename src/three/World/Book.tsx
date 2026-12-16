import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { leavesFor, pageCount, type BookId, type BookMode, type BookPages } from '../../book/pages'
import { moduleById } from '../../data/modules'
import { ease, stepLeaves } from '../BookAnimations/leafMotion'
import { useBookTextures, usePageTextures } from '../BookMaterials/textures'
import { BOARD, COVER_HEIGHT, COVER_WIDTH, GAP, PAGE_HEIGHT, PAGE_WIDTH } from '../BookModel/dimensions'
import { createPageGeometry, shapePage } from '../BookModel/pageGeometry'
import { readerInView, stage } from './stage'

const W = PAGE_WIDTH
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const mix = THREE.MathUtils.lerp

interface Props {
  id: BookId
  pages: BookPages
  mode: BookMode
  /** The module page to show while this book is being read. */
  page: number
  selected: boolean
  reduced: boolean
}

/**
 * A hardcover that lives in one of two page boxes: its place on the shelf, and the reader,
 * where it flies when chosen and opens. The opening-spread book simply stays open.
 */
export function Book({ id, pages, mode, page, selected, reduced }: Props) {
  const hero = id === 'hero'
  const spread = mode === 'spread'
  const leaves = useMemo(() => leavesFor(id, mode), [id, mode])
  const total = pageCount(id) + 1
  const textures = usePageTextures(pages)
  const trim = useBookTextures()
  const colour = hero ? '#7A4A22' : moduleById(id).cover
  const deep = hero ? '#472812' : moduleById(id).coverDeep

  const geometries = useMemo(() => Array.from({ length: total }, createPageGeometry), [total])
  useEffect(() => () => geometries.forEach((g) => (g.front.dispose(), g.back.dispose())), [geometries])

  const motion = useRef({
    turns: [] as number[],
    curl: [] as number[],
    shaped: [] as string[],
    blend: 0,
    lift: 0,
    /** The reader box last seen, so a closing book can fly back after the reader has gone. */
    last: null as DOMRect | null,
  })
  const leafRefs = useRef<(THREE.Group | null)[]>([])
  const root = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const shift = useRef<THREE.Group>(null)
  const leftBlock = useRef<THREE.Group>(null)
  const rightBlock = useRef<THREE.Group>(null)
  const spine = useRef<THREE.Group>(null)
  const shadow = useRef<THREE.Mesh>(null)
  const invalidate = useThree((state) => state.invalidate)
  useEffect(() => invalidate(), [invalidate, textures, page, selected, mode])
  // new page meshes (after a layout change) must be shaped again
  useEffect(() => void (motion.current.shaped = []), [geometries, mode])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const m = motion.current
    const group = root.current!
    const shelf = stage.slots.get(id)?.getBoundingClientRect()
    const live = hero ? undefined : stage.slots.get('reader')?.getBoundingClientRect()
    if (live) m.last = live
    const reader = live ?? m.last ?? undefined
    if (!shelf) return void (group.visible = false)
    if (m.turns.length !== total) {
      m.turns = Array.from({ length: total }, (_, k) => (hero && k === 0 ? 1 : 0))
      m.curl = Array(total).fill(0)
      m.shaped = []
    }
    // while another book is open, the rest wait on the shelf out of sight
    if (!hero && stage.open && !selected) {
      m.blend = 0
      m.lift = 0
      m.last = null
      m.turns = [] // shut again when it comes back
      return void (group.visible = false)
    }

    const reading = !hero && selected && Boolean(live) && readerInView()
    m.blend = reduced ? Number(reading) : THREE.MathUtils.damp(m.blend, Number(reading), 3.2, dt)
    const b = m.blend
    const ready = pages.has(spread ? 'r0' : 's0')
    const turned = hero ? 1 : reading && ready && b > 0.7 ? page + 1 : 0
    stepLeaves(m.turns, turned, delta, reduced, false)
    const u = m.turns
    const open = clamp01(u[0])
    const turnedSum = u.reduce((sum, v) => sum + v, 0)
    const swell = clamp01(turnedSum) * clamp01(total - turnedSum)

    // where the book is: between its shelf box and the reader box
    const target = reader ?? shelf
    const rect = {
      x: mix(shelf.left + shelf.width / 2, target.left + target.width / 2, b),
      y: mix(shelf.top + shelf.height / 2, target.top + target.height / 2, b),
      w: mix(shelf.width, target.width, b),
      h: mix(shelf.height, target.height, b),
    }
    const { width, height } = state.size
    group.visible = rect.y + rect.h > -80 && rect.y - rect.h < height + 80
    if (!group.visible) return

    const camera = state.camera as THREE.PerspectiveCamera
    const unit = (2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / height
    const openWidth = spread ? 3.3 : 1.68
    const bookWidth = mix(1.95, openWidth, hero ? 1 : open)
    const scale = Math.min((rect.w * unit) / bookWidth, (rect.h * unit) / 2.34)
    const t = reduced ? 0 : state.clock.elapsedTime
    // a hovered book slides forward out of its shelf and turns to face the reader
    const hovered = !hero && stage.hover === id && !stage.open
    m.lift = reduced ? Number(hovered) : THREE.MathUtils.damp(m.lift, Number(hovered), 6, dt)
    const float = hero && !reduced ? Math.sin(t * 1.1) * 0.014 : 0
    const recess = hero ? 0 : -0.35 * (1 - b)

    group.position.set(
      (rect.x - width / 2) * unit,
      -(rect.y - height / 2) * unit + (m.lift * 0.035 + float) * scale,
      recess + m.lift * 1.1 * (1 - b) + Math.sin(Math.PI * b) * 1.1,
    )
    group.scale.setScalar(scale)

    const mx = reduced ? 0 : stage.mouse.x
    const my = reduced ? 0 : stage.mouse.y
    const q = tilt.current!
    // on the shelf the books stand upright, leaning a little against the back
    const shelfX = hero ? -0.34 : mix(0.05, -0.04, m.lift)
    const shelfY = hero ? -0.06 : mix(-0.1, -0.02, m.lift)
    q.rotation.x = mix(shelfX, -0.22, b) + my * 0.04
    q.rotation.y = mix(shelfY + mx * (hero ? 0.05 : 0.06 + m.lift * 0.12), mx * 0.04, b) + Math.sin(Math.PI * b) * 0.5

    shift.current!.position.x = spread ? (-W / 2) * (1 - open) : -W / 2

    for (let k = 0; k < total; k++) {
      const leaf = leafRefs.current[k]
      if (!leaf) continue
      const goal = k < turned ? 1 : 0
      const angle = Math.PI * ease(u[k])
      m.curl[k] = THREE.MathUtils.damp(m.curl[k], goal || -1, 10, dt)
      const rightZ = -Math.max(0, k - turnedSum) * GAP
      const leftZ = -Math.max(0, turnedSum - 1 - k) * GAP
      if (k === 0 || k === total - 1) {
        const from = k === 0 ? BOARD : rightZ - 0.003
        const to = k === 0 ? leftZ - 0.003 : BOARD
        leaf.position.z = mix(from, to, u[k]) - BOARD / 2
        leaf.rotation.y = -angle
      } else {
        leaf.position.z = mix(rightZ, leftZ, u[k])
        const bend = m.curl[k] * 0.95
        const key = `${angle.toFixed(4)}|${bend.toFixed(3)}|${swell.toFixed(3)}`
        if (key !== m.shaped[k]) {
          m.shaped[k] = key
          shapePage(geometries[k].front, angle, Math.abs(Math.sin(angle)) < 0.001 ? 0 : bend, swell)
        }
      }
    }

    placeBlock(rightBlock.current, W / 2, total - turnedSum)
    placeBlock(leftBlock.current, -W / 2, turnedSum - 1)

    // the spine wraps the whole thickness when shut and lies flat when open
    const thick = (total - 1) * GAP + BOARD * 2
    const s = spine.current!
    s.scale.z = mix(thick, 0.05, open)
    s.position.z = mix(BOARD - thick / 2, -(total - 1) * GAP - BOARD, open)

    const sh = shadow.current!
    sh.scale.x = (1 + open) * W * 1.45
    sh.position.x = mix(W / 2 + 0.08, 0, open)
  }, -1)

  return (
    <group ref={root} visible={false}>
      <group ref={tilt}>
        <group ref={shift}>
          <mesh ref={shadow} position={[0, -0.14, -0.42]} scale={[W, PAGE_HEIGHT * 1.3, 1]}>
            <planeGeometry />
            <meshBasicMaterial map={trim.shadow} transparent opacity={0.8} depthWrite={false} />
          </mesh>
          <group ref={spine}>
            <mesh position-x={-0.025}>
              <boxGeometry args={[0.07, COVER_HEIGHT, 1]} />
              <meshLambertMaterial color={deep} />
            </mesh>
            {[0.82, 0.62, -0.62, -0.82].map((y) => (
              <mesh key={y} position={[-0.028, y, 0]}>
                <boxGeometry args={[0.082, 0.045, 1.04]} />
                <meshLambertMaterial color="#E8C879" />
              </mesh>
            ))}
          </group>
          <group ref={leftBlock}>
            <Block trim={trim} />
          </group>
          <group ref={rightBlock}>
            <Block trim={trim} />
          </group>
          {leaves.map((leaf, k) => (
            <group key={`${mode}-${k}`} ref={(g) => void (leafRefs.current[k] = g)}>
              {k === 0 || k === total - 1 ? (
                <Board
                  colour={colour}
                  front={textures.get(leaf.front)}
                  back={textures.get(leaf.back)}
                  outer={k === 0 ? 'front' : 'back'}
                />
              ) : (
                <>
                  <mesh geometry={geometries[k].front} receiveShadow castShadow>
                    <Paper map={textures.get(leaf.front)} />
                  </mesh>
                  <mesh geometry={geometries[k].back}>
                    <Paper map={textures.get(leaf.back)} back />
                  </mesh>
                </>
              )}
            </group>
          ))}
        </group>
      </group>
    </group>
  )
}

function Paper({ map, back }: { map?: THREE.Texture; back?: boolean }) {
  // a material compiled without a map has to be replaced when the page arrives
  return (
    <meshLambertMaterial
      key={map?.uuid ?? 'blank'}
      map={map ?? null}
      color={map ? '#ffffff' : '#F4EEDD'}
      side={back ? THREE.BackSide : THREE.FrontSide}
    />
  )
}

/** A hard cover board; `outer` says which face is the outside of the book. */
function Board({ colour, front, back, outer }: { colour: string; front?: THREE.Texture; back?: THREE.Texture; outer: 'front' | 'back' }) {
  const size = (isOuter: boolean): [number, number] => (isOuter ? [COVER_WIDTH, COVER_HEIGHT] : [PAGE_WIDTH, PAGE_HEIGHT])
  const f = size(outer === 'front')
  const k = size(outer === 'back')
  const z = BOARD / 2 + 0.0015
  return (
    <>
      <mesh position-x={COVER_WIDTH / 2} castShadow>
        <boxGeometry args={[COVER_WIDTH, COVER_HEIGHT, BOARD]} />
        <meshLambertMaterial color={colour} />
      </mesh>
      <mesh position-x={COVER_WIDTH + 0.003}>
        <boxGeometry args={[0.008, COVER_HEIGHT, BOARD * 0.5]} />
        <meshLambertMaterial color="#E8C879" />
      </mesh>
      <mesh position={[f[0] / 2, 0, z]} receiveShadow>
        <planeGeometry args={f} />
        <Paper map={front} />
      </mesh>
      <mesh position={[k[0] / 2, 0, -z]} rotation-y={Math.PI}>
        <planeGeometry args={k} />
        <Paper map={back} />
      </mesh>
    </>
  )
}

/** The stacked paper under one side of the book, which gives its thickness and page edges. */
function Block({ trim }: { trim: ReturnType<typeof useBookTextures> }) {
  return (
    <mesh receiveShadow>
      <boxGeometry args={[PAGE_WIDTH - 0.008, PAGE_HEIGHT - 0.012, 1]} />
      <meshLambertMaterial attach="material-0" map={trim.sideEdge} />
      <meshLambertMaterial attach="material-1" map={trim.sideEdge} />
      <meshLambertMaterial attach="material-2" map={trim.endEdge} />
      <meshLambertMaterial attach="material-3" map={trim.endEdge} />
      <meshLambertMaterial attach="material-4" color="#EFE8D6" />
      <meshLambertMaterial attach="material-5" color="#EFE8D6" />
    </mesh>
  )
}

function placeBlock(group: THREE.Group | null, x: number, leaves: number) {
  if (!group) return
  // the stack stays one gap below the sheet resting on top of it
  const depth = (leaves - 1) * GAP - 0.003
  group.visible = depth > 0.002
  group.scale.z = Math.max(depth, 0.001)
  group.position.set(x, 0, -GAP - 0.003 - depth / 2)
}
