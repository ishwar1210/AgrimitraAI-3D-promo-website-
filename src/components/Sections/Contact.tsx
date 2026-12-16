import { useState, type FormEvent, type ReactNode } from 'react'
import contactBackground from '../../assets/New Asset/Contact background.webp'
import { CONTACT, CONTACT_EMAIL } from '../../data/site'
import { Footer } from '../Footer/Footer'
import { Reveal } from './Reveal'

/** Line drawings for the contact rows and form fields (24 × 24, drawn with the text colour). */
const PATHS: Record<string, ReactNode> = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6.5L20.5 7" />
    </>
  ),
  phone: <path d="M6.6 3.5 9 3l1.6 4-1.9 1.4a11 11 0 0 0 5.9 5.9l1.4-1.9 4 1.6-.5 2.4a2.6 2.6 0 0 1-2.7 2.1A15.4 15.4 0 0 1 4.5 6.2 2.6 2.6 0 0 1 6.6 3.5Z" />,
  pin: (
    <>
      <path d="M12 21s6.5-5.7 6.5-11a6.5 6.5 0 0 0-13 0C5.5 15.3 12 21 12 21Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  list: <path d="M8 6.5h12M8 12h12M8 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01" />,
  pencil: <path d="m4 20 1-4.2L16.6 4.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19 4 20Zm10-14 4 4" />,
  plane: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />,
}

function Line({ name, className }: { name: keyof typeof PATHS; className?: string }) {
  return (
    <svg className={className ? `line ${className}` : 'line'} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  )
}

const ROW_ICON: Record<string, keyof typeof PATHS> = { Email: 'mail', Phone: 'phone', Address: 'pin' }

export function Contact() {
  const [status, setStatus] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const read = (name: string) => String(data.get(name) ?? '').trim()
    if (!CONTACT_EMAIL) {
      setStatus('Online enquiries are not connected yet, so your message has not been sent.')
      return
    }
    const body = `${read('message')}\n\n${read('name')}\n${read('email')}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(read('subject') || 'AgriMitra AI enquiry')}&body=${encodeURIComponent(body)}`
    setStatus('Your email app should open with the message ready to send.')
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="section contact__stage">
        <img className="contact__bg" src={contactBackground} loading="lazy" decoding="async" alt="" aria-hidden="true" />
        <div className="contact__grid">
          <Reveal className="contact__copy">
            <p className="contact__kicker">Contact us</p>
            <h2 id="contact-title">Get in Touch</h2>
            <p className="lede">Have questions about AgriMitra AI? We’d love to hear from you.</p>
            <dl>
              {CONTACT.map((item) => (
                <div key={item.label}>
                  <dt>
                    <span className="contact__tile">
                      <Line name={ROW_ICON[item.label] ?? 'mail'} />
                    </span>
                    {item.label}
                  </dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <form className="form" onSubmit={submit}>
              <h3 className="form__title">
                <svg viewBox="0 0 48 40" aria-hidden="true" focusable="false">
                  <rect x="3" y="10" width="36" height="26" rx="4" />
                  <path d="m4 13 17 13 17-13" />
                  <path d="M30 10c2-6 8-8 12-7 0 5-5 9-12 9" />
                </svg>
                Send us a Message
              </h3>
              <div className="form__panel">
                <label>
                  <span>
                    Name <b>*</b>
                  </span>
                  <span className="field">
                    <Line name="user" />
                    <input name="name" required autoComplete="name" placeholder="Enter your name" />
                  </span>
                </label>
                <label>
                  <span>
                    Email <b>*</b>
                  </span>
                  <span className="field">
                    <Line name="mail" />
                    <input name="email" type="email" required autoComplete="email" placeholder="Enter your email" />
                  </span>
                </label>
                <label className="form__wide">
                  <span>
                    Subject <b>*</b>
                  </span>
                  <span className="field">
                    <Line name="list" />
                    <input name="subject" required placeholder="Enter subject" />
                  </span>
                </label>
                <label className="form__wide">
                  <span>
                    Message <b>*</b>
                  </span>
                  <span className="field field--area">
                    <Line name="pencil" />
                    <textarea name="message" rows={4} required placeholder="Type your message here..." />
                  </span>
                </label>
                <button type="submit" className="form__send">
                  <Line name="plane" />
                  Send Message <span aria-hidden="true">→</span>
                </button>
                <p className="form__status" role="status">
                  {status}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
      <Footer />
    </section>
  )
}
