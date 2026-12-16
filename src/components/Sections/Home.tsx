import heroBackground from '../../assets/New Asset/Hero background.webp'
import { ART } from '../../data/art'
import { TAGLINE } from '../../data/modules'
import { REGISTER_URL, scrollToSection } from '../../data/site'
import { Icon, type IconName } from '../Icon'
import { Reveal } from './Reveal'

/** Highlights under the call to action, with their icons from src/assets/svg. */
const FEATURES: { label: string; icon: IconName }[] = [
  { label: 'AI Advisory', icon: 'smallplant' },
  { label: 'Crop Monitoring', icon: 'bargraph' },
  { label: 'Weather Alerts', icon: 'weather' },
]

export function Home() {
  return (
    <section id="home" className="section home">
      <div className="home__scene" aria-hidden="true">
        <img className="home__bg" src={heroBackground} fetchPriority="high" alt="" data-parallax="3" />
        <div className="home__shade" />
        <img className="branch branch--top-left" src={ART.branch} alt="" />
      </div>
      <div className="home__copy">
        <Reveal>
          <p className="kicker home__kicker">Smart agriculture ecosystem</p>
          <h1>
            AgriMitra <em>AI</em>
          </h1>
          {/* two lines: the first two sentences, then the last one */}
          <p className="tagline">
            {TAGLINE.slice(0, TAGLINE.lastIndexOf('.', TAGLINE.length - 2) + 1)}
            <br />
            {TAGLINE.slice(TAGLINE.lastIndexOf('.', TAGLINE.length - 2) + 1).trim()}
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="lede">
            An intelligent agriculture ecosystem connecting Farmers, Consultants and Nurseries through AI-powered
            technology, smart insights and digital farming solutions.
          </p>
          <div className="actions">
            <button type="button" className="button home__cta" onClick={() => scrollToSection('modules')}>
              <Icon name="leaf" />
              Explore the Platform <span aria-hidden="true">→</span>
            </button>
            <a className="button home__ghost" href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10" cy="8" r="3.8" />
                <path d="M3.5 20a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6" />
              </svg>
              Register Now
            </a>
          </div>
          <ul className="home__features">
            {FEATURES.map((f) => (
              <li key={f.label}>
                <span className="home__tile">
                  <Icon name={f.icon} />
                </span>
                {f.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
