/** three.js needs WebGL 2. Add `?webgl=off` to the address to preview the fallback. */
export function detectWebGL() {
  if (new URLSearchParams(window.location.search).get('webgl') === 'off') return false
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(context)
  } catch {
    return false
  }
}
