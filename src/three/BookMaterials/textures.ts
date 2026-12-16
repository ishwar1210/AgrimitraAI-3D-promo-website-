import { useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import type { BookPages, PageId } from '../../book/pages'


function canvasTexture(canvas: HTMLCanvasElement, anisotropy = 1) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = anisotropy
  return texture
}

function draw(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  paint(canvas.getContext('2d')!)
  return canvas
}

export function usePageTextures(pages: BookPages) {
  const anisotropy = useThree((state) => Math.min(8, state.gl.capabilities.getMaxAnisotropy()))
  const textures = useMemo(
    () => new Map<PageId, THREE.Texture>([...pages].map(([id, canvas]) => [id, canvasTexture(canvas, anisotropy)])),
    [pages, anisotropy],
  )
  useEffect(() => () => textures.forEach((texture) => texture.dispose()), [textures])
  return textures
}

/** Fine paper lines for the page block edges, and a soft contact shadow. */
export function useBookTextures() {
  const textures = useMemo(() => {
    const lines = (vertical: boolean) =>
      canvasTexture(
        draw(64, 64, (ctx) => {
          ctx.fillStyle = '#EFE6CF'
          ctx.fillRect(0, 0, 64, 64)
          ctx.fillStyle = 'rgba(133,110,66,.45)'
          for (let i = 2; i < 64; i += 6) {
            if (vertical) ctx.fillRect(i, 0, 1.5, 64)
            else ctx.fillRect(0, i, 64, 1.5)
          }
        }),
      )
    const shadow = canvasTexture(
      draw(128, 128, (ctx) => {
        const g = ctx.createRadialGradient(64, 64, 14, 64, 64, 64)
        g.addColorStop(0, 'rgba(12,16,6,.75)')
        g.addColorStop(0.62, 'rgba(12,16,6,.42)')
        g.addColorStop(1, 'rgba(12,16,6,0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, 128, 128)
      }),
    )
    return { sideEdge: lines(true), endEdge: lines(false), shadow }
  }, [])
  useEffect(() => () => Object.values(textures).forEach((texture) => texture.dispose()), [textures])
  return textures
}
