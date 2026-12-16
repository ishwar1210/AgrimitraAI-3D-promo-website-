import type { ReactNode } from 'react'
import modulesBackground from '../../assets/New Asset/Module background.webp'
import modulesTitle from '../../assets/New Asset/Our Modules .webp'
import { ART } from '../../data/art'
import { MODULES, type ModuleId } from '../../data/modules'
import { Glyph, type GlyphName } from '../Glyph'
import { logoMark } from '../../data/photos'
import { slotRef, stage } from '../../three/World/stage'
import { Reveal } from './Reveal'

const PLATE_GLYPH: Record<ModuleId, GlyphName> = { farmer: 'experts', consultant: 'stethoscope', nursery: 'pot' }

interface Props {
  onOpen: (id: ModuleId) => void
  /** Drawn inside a shelf box when the 3D scene is unavailable. */
  cover: (id: ModuleId) => ReactNode
}

export function Modules({ onOpen, cover }: Props) {
  const hover = (id: ModuleId | null) => () => {
    if (!stage.open) stage.hover = id
  }
  return (
    <section id="modules" className="section modules" aria-labelledby="modules-title">
      <img className="modules__bg" src={modulesBackground} loading="lazy" decoding="async" alt="" aria-hidden="true" data-parallax="3" />
      <Reveal className="modules__head">
        <p className="modules__brand">
          <img src={logoMark} alt="" />
          AgriMitra AI
        </p>
        <h2 id="modules-title" className="modules__title">
          <img src={modulesTitle} loading="lazy" decoding="async" alt="Our Modules" />
        </h2>
        <p className="lede">Dedicated digital solutions designed for every stakeholder in the agriculture ecosystem.</p>
      </Reveal>
      {/* the shelf artwork; each book stands in its place above the name plates painted on the board */}
      <div className="bookcase">
        <img className="bookcase__art" src={ART.moduleShelf} loading="lazy" decoding="async" alt="" />
        <ul className="shelf">
          {MODULES.map((m) => (
            <li key={m.id} className={`shelf__place shelf__place--${m.id}`}>
              <button
                type="button"
                className="shelf__book"
                aria-label={`Open the ${m.name} book`}
                onClick={() => onOpen(m.id)}
                onPointerEnter={hover(m.id)}
                onPointerLeave={hover(null)}
                onFocus={hover(m.id)}
                onBlur={hover(null)}
              >
                <span ref={slotRef(m.id)} className="shelf__slot">
                  {cover(m.id)}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {/* the name plates on the board, as in the mockup */}
        {MODULES.map((m) => (
          <span key={m.id} className={`shelf__plate shelf__plate--${m.id}`} aria-hidden="true">
            <Glyph name={PLATE_GLYPH[m.id]} />
            {m.name}
          </span>
        ))}
      </div>
      <p className="shelf__hint">Hover over a book to slide it off the shelf, then click to open it.</p>
    </section>
  )
}
