import { useEffect, useState } from 'react'
import { logoPrimary } from '../../data/photos'
import { Icon } from '../Icon'
import { NAV_LINKS, scrollToSection, type SectionId } from '../../data/site'

export function Header({ section }: { section: SectionId }) {
  const [open, setOpen] = useState(false)
  const active = section

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  const go = (id: SectionId) => (event: React.MouseEvent) => {
    event.preventDefault()
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header className={section === 'home' ? 'header' : 'header header--solid'}>
      <a className="brand" href="#home" onClick={go('home')}>
        <img src={logoPrimary} alt="AgriMitra AI" />
      </a>
      <nav id="main-nav" className={open ? 'nav nav--open' : 'nav'} aria-label="Sections">
        {NAV_LINKS.map((link) => (
          <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'page' : undefined} onClick={go(link.id)}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="header__end">
        <button type="button" className="button header__cta" onClick={() => scrollToSection('modules')}>
          <Icon name="rocket" />
          Get Started <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
