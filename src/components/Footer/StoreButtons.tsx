import './StoreButtons.css'

interface StoreButtonsProps {
  /** While a link is empty the button is shown but does not navigate anywhere. */
  appStoreUrl?: string
  googlePlayUrl?: string
}

/** Opens in a new tab only when there is a real address to go to. */
const linkProps = (url?: string) => (url ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : { href: '#', onClick: (e: React.MouseEvent) => e.preventDefault() })

export default function StoreButtons({ appStoreUrl, googlePlayUrl }: StoreButtonsProps) {
  return (
    <div className="store-buttons">
      {/* Apple App Store */}
      <a {...linkProps(appStoreUrl)} className="store-btn" aria-label="Download on the App Store">
        <svg className="store-logo apple-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.05 12.54c-.02-2.17 1.77-3.22 1.85-3.27a4 4 0 0 0-3.15-1.7c-1.32-.14-2.6.79-3.27.79-.69 0-1.73-.77-2.84-.75a4.2 4.2 0 0 0-3.53 2.15c-1.52 2.63-.39 6.5 1.07 8.63.73 1.04 1.57 2.2 2.68 2.16 1.08-.04 1.48-.69 2.79-.69 1.3 0 1.68.69 2.8.66 1.16-.02 1.88-1.04 2.59-2.09a9.2 9.2 0 0 0 1.18-2.43 3.8 3.8 0 0 1-2.17-3.46ZM14.9 6.15a3.9 3.9 0 0 0 .9-2.79 4 4 0 0 0-2.58 1.33 3.7 3.7 0 0 0-.93 2.69 3.3 3.3 0 0 0 2.61-1.23Z" />
        </svg>
        <span className="store-text">
          <span className="store-subtitle">Download on the</span>
          <span className="store-title">App Store</span>
        </span>
      </a>

      {/* Google Play */}
      <a {...linkProps(googlePlayUrl)} className="store-btn" aria-label="Get it on Google Play">
        <svg className="store-logo play-logo" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#000" d="M2 1.1 14.2 12 2 22.9Z" />
          <path fill="#000" d="m2 1.1 18.5 10.1-3.5 1.9Z" />
          <path fill="#000" d="m2 22.9 18.5-10.1-3.5-1.9Z" />
          <path fill="none" stroke="#fff" strokeWidth=".48" d="M2 1.1 14.2 12 2 22.9 M14.2 12l6.3-3.4 M14.2 12l6.3 3.4" />
        </svg>
        <span className="store-text">
          <span className="store-subtitle">GET IT ON</span>
          <span className="store-title">Google Play</span>
        </span>
      </a>
    </div>
  )
}
