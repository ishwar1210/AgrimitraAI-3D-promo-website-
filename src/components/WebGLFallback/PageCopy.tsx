import { useCallback } from 'react'

/** Flat copies of painted pages, used where WebGL is unavailable. */
function PageCopy({ source }: { source?: HTMLCanvasElement }) {
  const draw = useCallback(
    (target: HTMLCanvasElement | null) => {
      if (target && source) target.getContext('2d')?.drawImage(source, 0, 0)
    },
    [source],
  )
  if (!source) return null
  return <canvas ref={draw} width={source.width} height={source.height} />
}

export function FlatBook({ pages }: { pages: (HTMLCanvasElement | undefined)[] }) {
  return (
    <span className="flat" data-testid="flat-book" aria-hidden="true">
      {pages.map((page, i) => (
        <PageCopy key={`${i}-${page?.width ?? 0}`} source={page} />
      ))}
    </span>
  )
}
