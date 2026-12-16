/** Editable placeholders. Replace with confirmed details before launch; nothing here is real contact data. */

/** Set the address that should receive the contact form. While empty, the form says it is not connected. */
export const CONTACT_EMAIL: string = ''

/** Set these to the real store pages once the apps are published. While empty, the footer buttons do not navigate. */
export const APP_STORE_URL: string = ''
export const GOOGLE_PLAY_URL: string = ''

/** Social pages for the footer icons. While a link is empty its icon does not navigate. */
export const SOCIAL_URLS: Record<'Instagram' | 'YouTube' | 'LinkedIn' | 'Facebook', string> = {
  Instagram: 'https://www.instagram.com/agrimitraai/',
  YouTube: 'https://www.youtube.com/@AgrimitraAI',
  LinkedIn: 'https://www.linkedin.com/in/agrimitra-ai-32b285456/',
  Facebook: 'https://www.facebook.com/profile.php?id=61597599538689',
}

/** Where "Register Now" on the home page goes: sign-up in the AgriMitra software. */
export const REGISTER_URL = 'https://software.agrimitrabharatai.com/register'

/** Legal pages for the footer. While a link is empty it does not navigate. */
export const PRIVACY_URL: string = ''
export const TERMS_URL: string = ''

export const CONTACT = [
  { label: 'Email', value: CONTACT_EMAIL || 'info@agrimitrabharatai.com' },
  { label: 'Phone', value: '7350001961' },
  { label: 'Address', value: 'Nashik, Maharatra, IN' },
]

export type SectionId = 'home' | 'about' | 'modules' | 'contact'

/** Page sections from top to bottom; the drone's flight follows this order. */
export const SECTIONS: SectionId[] = ['home', 'about', 'modules', 'contact']

export const NAV_LINKS: { label: string; id: SectionId }[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Modules', id: 'modules' },
  { label: 'Contact', id: 'contact' },
]

export function scrollToSection(id: SectionId) {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}
