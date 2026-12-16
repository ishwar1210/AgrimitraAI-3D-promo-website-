import type { MouseEvent, ReactNode } from 'react'
import footerBackground from '../../assets/New Asset/Footer background.webp'
import { logoPrimary } from '../../data/photos'
import { APP_STORE_URL, GOOGLE_PLAY_URL, NAV_LINKS, PRIVACY_URL, SOCIAL_URLS, TERMS_URL, scrollToSection, type SectionId } from '../../data/site'
import { Glyph, type GlyphName } from '../Glyph'
import { Icon } from '../Icon'
import './Footer.css'
import StoreButtons from './StoreButtons'

const YEAR = new Date().getFullYear()

const SOCIAL_ICONS = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  YouTube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="currentColor" stroke="none" />
      <path d="m10 9.2 5 2.8-5 2.8z" fill="#0a2a14" stroke="none" />
    </>
  ),
  LinkedIn: <path d="M6 9.5V18M6 6v.1M10.5 18V9.5M10.5 13c0-2.2 1.3-3.5 3.2-3.5s3 1.2 3 3.6V18" strokeWidth="2.2" />,
  Facebook: <path d="M14 21v-8h2.7l.5-3.2H14V7.8c0-.9.4-1.6 1.7-1.6h1.6V3.4C17 3.3 16 3.2 15 3.2c-2.4 0-4 1.5-4 4.1v2.5H8.3V13H11v8z" fill="currentColor" stroke="none" />,
} as const

/** Heading icons for the four link columns (24 × 24 line drawings). */
const HEAD_ICONS: Record<string, ReactNode> = {
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5" />,
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.4" />
      <path d="M11 18.5h2" />
    </>
  ),
  people: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="5" cy="10" r="2" />
      <circle cx="19" cy="10" r="2" />
    </>
  ),
}

function Heading({ icon, children }: { icon: keyof typeof HEAD_ICONS; children: string }) {
  return (
    <h3 className="fcol__title">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {HEAD_ICONS[icon]}
      </svg>
      {children}
    </h3>
  )
}

/** Links to nowhere (yet) keep their place in the layout but do not navigate. */
const hrefProps = (url: string) => (url ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : { href: '#', onClick: (e: MouseEvent) => e.preventDefault() })

const LINK_LABEL: Record<SectionId, string> = { home: 'Home', about: 'About Us', modules: 'Modules', contact: 'Contact' }

const CHIPS: { label: ReactNode; icon: ReactNode }[] = [
  { label: 'Smart Agriculture', icon: <Icon name="smallplant" /> },
  { label: 'AI Powered', icon: <Glyph name="chip" /> },
  { label: 'Digital Farming', icon: <Icon name="weather" /> },
]

const MODULE_PILLS: { label: string; glyph: GlyphName }[] = [
  { label: 'Farmer Module', glyph: 'farmer' },
  { label: 'Consultant Module', glyph: 'stethoscope' },
  { label: 'Nursery Module', glyph: 'pot' },
]

export function Footer() {
  const go = (id: SectionId) => (event: MouseEvent) => {
    event.preventDefault()
    scrollToSection(id)
  }
  return (
    <footer className="footer">
      <img className="footer__back" src={footerBackground} loading="lazy" decoding="async" alt="" aria-hidden="true" />
      <div className="footer__cols">
        <section className="fcol fcol--brand">
          <a className="footer__logo" href="#home" onClick={go('home')} aria-label="AgriMitra AI, back to the top">
            <img src={logoPrimary} alt="AgriMitra AI" />
          </a>
          <p>A smart agriculture ecosystem connecting Farmers, Consultants and Nurseries through AI-powered technology and digital solutions.</p>
          <ul className="footer__chips">
            {CHIPS.map((chip) => (
              <li key={String(chip.label)}>
                {chip.icon}
                {chip.label}
              </li>
            ))}
          </ul>
        </section>

        <nav className="fcol fcol--links" aria-label="Quick links">
          <Heading icon="link">Quick Links</Heading>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={go(link.id)}>
                  {LINK_LABEL[link.id]}
                  <span aria-hidden="true">›</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section className="fcol fcol--modules">
          <Heading icon="layers">Our Modules</Heading>
          <ul>
            {MODULE_PILLS.map((pill) => (
              <li key={pill.label}>
                <a href="#modules" onClick={go('modules')}>
                  <Glyph name={pill.glyph} />
                  {pill.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="fcol fcol--app">
          <Heading icon="phone">Get The App</Heading>
          <p>Access AgriMitra AI on your mobile anytime, anywhere.</p>
          <StoreButtons appStoreUrl={APP_STORE_URL} googlePlayUrl={GOOGLE_PLAY_URL} />
        </section>

        <section className="fcol fcol--social">
          <Heading icon="people">Stay Connected</Heading>
          <div className="footer__social">
            {(Object.keys(SOCIAL_ICONS) as (keyof typeof SOCIAL_ICONS)[]).map((name) => (
              <a key={name} aria-label={name} {...hrefProps(SOCIAL_URLS[name])}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {SOCIAL_ICONS[name]}
                </svg>
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="footer__legal">
        <p>
          <Icon name="leaf" />© {YEAR} AgriMitra AI. All Rights Reserved.
        </p>
        <a {...hrefProps(PRIVACY_URL)}>Privacy Policy</a>
        <a {...hrefProps(TERMS_URL)}>Terms of Service</a>
      </div>
    </footer>
  )
}
