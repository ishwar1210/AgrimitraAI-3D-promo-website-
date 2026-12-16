import { useCallback, useSyncExternalStore } from 'react'

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}

/**
 * Two-page spreads need a wide landscape screen; everything else shows one page with text below.
 * Keep in step with the matching media query in styles/responsive.css.
 */
export const SPREAD_QUERY = '(min-width: 1000px) and (min-aspect-ratio: 6/5)'
