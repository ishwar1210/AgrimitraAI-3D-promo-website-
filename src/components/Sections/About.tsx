import aboutBackground from '../../assets/New Asset/About background.webp'
import { ART } from '../../data/art'
import { BENEFITS, STATS } from '../../data/modules'
import { Glyph } from '../Glyph'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <img className="about__bg" src={aboutBackground} loading="lazy" decoding="async" alt="" aria-hidden="true" data-parallax="3" />
      <Reveal className="about__copy">
        <p className="about__kicker">About AgriMitra AI</p>
        <h2 id="about-title">
          One Platform.<br /> A Complete<br /> Agriculture <em>Ecosystem.</em>
        </h2>
        <p className="lede">
          AgriMitra AI connects Farmers, Consultants and Nurseries through intelligent technology, real-time insights and
          digital farming solutions.
        </p>
        <ul className="about__stats">
          {STATS.map((s) => (
            <li key={s.label}>
              <span className="about__stat-icon">
                <Glyph name={s.glyph} />
              </span>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="eco" delay={0.1}>
        <div className="eco__island">
          <img src={ART.ecosystem} loading="lazy" decoding="async" alt="Farmer, Consultant and Nursery connected through a central AI hub above a farm" />
        </div>
      </Reveal>
      <ul className="benefits">
        {BENEFITS.map((benefit, i) => (
          <li key={benefit.title}>
            <Reveal delay={i * 0.08} className="benefit">
              <span className="benefit__tile">
                <Glyph name={benefit.glyph} />
              </span>
              <span className="benefit__text">
                <strong>{benefit.title}</strong>
                <span>{benefit.text}</span>
              </span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
