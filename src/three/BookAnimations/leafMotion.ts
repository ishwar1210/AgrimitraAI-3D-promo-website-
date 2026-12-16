/** Per-leaf turn progress (0 = right side, 1 = left side), staggered so long jumps riffle. */
export function stepLeaves(progress: number[], turned: number, delta: number, instant: boolean, lastIsBoard: boolean) {
  const pending = progress.filter((u, k) => Math.abs((k < turned ? 1 : 0) - u) > 0.001).length
  const dt = Math.min(delta, 0.05)
  for (let k = 0; k < progress.length; k++) {
    const target = k < turned ? 1 : 0
    if (instant) {
      progress[k] = target
      continue
    }
    if (progress[k] === target) continue
    const blocked =
      target === 1 ? k > 0 && progress[k - 1] < 0.22 : k < progress.length - 1 && progress[k + 1] > 0.78
    if (blocked) continue
    let duration = pending > 2 ? 0.72 : 1.15
    // the book closes slowly on the last chapter
    if (lastIsBoard && k === progress.length - 1) duration = 2
    const next = progress[k] + (target === 1 ? dt : -dt) / duration
    progress[k] = Math.min(1, Math.max(0, next))
  }
}

export const ease = (u: number) => 0.5 - Math.cos(Math.PI * u) / 2
