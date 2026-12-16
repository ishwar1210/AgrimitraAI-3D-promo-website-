import bargraph from '../assets/svg/bargraph.svg?raw'
import leaf from '../assets/svg/leaf.svg?raw'
import rocket from '../assets/svg/noun_Rocket_8244977.svg?raw'
import smallplant from '../assets/svg/smallplant.svg?raw'
import weather from '../assets/svg/weather.svg?raw'

/**
 * The icons in src/assets/svg, drawn inline so they take the colour of the text around them.
 * Their files leave room below the drawing for a credit line; `box` is the square the drawing sits in.
 */
const ICONS = {
  rocket: { svg: rocket, box: '0 0 100 100' },
  leaf: { svg: leaf, box: '0 0 100 100' },
  smallplant: { svg: smallplant, box: '0 0 66 66' },
  bargraph: { svg: bargraph, box: '0 0 100 100' },
  weather: { svg: weather, box: '0 0 68 68' },
}

export type IconName = keyof typeof ICONS

const markup = Object.fromEntries(
  Object.entries(ICONS).map(([name, { svg, box }]) => [
    name,
    svg
      .replace(/viewBox="[^"]*"/, `viewBox="${box}"`)
      // a black fill or colour written into a shape's style would override the theme colour
      .replace(/fill:#000000/g, 'fill:currentColor')
      .replace(/(^|[;"])color:#000000;?/g, '$1')
      .replace('<svg', '<svg aria-hidden="true" focusable="false" fill="currentColor"'),
  ]),
) as Record<IconName, string>

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return <span className={className ? `icon ${className}` : 'icon'} aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup[name] }} />
}
