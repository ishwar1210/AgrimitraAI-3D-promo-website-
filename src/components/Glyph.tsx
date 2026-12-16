import type { BenefitGlyph } from '../data/modules'
import { Icon } from './Icon'

export type GlyphName = BenefitGlyph | 'stethoscope' | 'farmer'

/** Small drawings for the benefit cards and the figures; the sprout and chart are the user's SVGs. */
export function Glyph({ name }: { name: GlyphName }) {
  if (name === 'sprout') return <Icon name="smallplant" />
  if (name === 'chart') return <Icon name="bargraph" />
  return (
    <svg className="glyph" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {name === 'chip' && (
        <>
          <rect x="13" y="13" width="22" height="22" rx="4" />
          <circle cx="24" cy="24" r="5" />
          <path d="M19 6v7M24 6v7M29 6v7M19 35v7M24 35v7M29 35v7M6 19h7M6 24h7M6 29h7M35 19h7M35 24h7M35 29h7" />
        </>
      )}
      {name === 'experts' && (
        <>
          <circle cx="24" cy="14" r="6" />
          <path d="M13 40v-4a11 11 0 0 1 22 0v4" />
          <circle cx="10" cy="20" r="4.5" />
          <path d="M3 38v-2a8 8 0 0 1 9-8" />
          <circle cx="38" cy="20" r="4.5" />
          <path d="M45 38v-2a8 8 0 0 0-9-8" />
        </>
      )}
      {name === 'stethoscope' && (
        <>
          <path d="M14 8v12a8 8 0 0 0 16 0V8" />
          <path d="M10 8h8M26 8h8" />
          <path d="M22 28v4a8 8 0 0 0 16 0v-4" />
          <circle cx="38" cy="24" r="4" />
        </>
      )}
      {name === 'farmer' && (
        <>
          <circle cx="24" cy="19" r="7" />
          <path d="M12 15h24M16 15c0-6 3-9 8-9s8 3 8 9" />
          <path d="M9 42v-3a11 11 0 0 1 11-11h8a11 11 0 0 1 11 11v3" />
        </>
      )}
      {name === 'pot' && (
        <>
          <path d="M24 26V14" />
          <path d="M24 18c-2-6-8-8-12-7 0 5 5 9 12 9M24 16c2-6 8-8 12-7 0 5-5 9-12 9" />
          <path d="M9 26h30l-4 16H13z" />
          <path d="M11 32h26" />
        </>
      )}
    </svg>
  )
}
