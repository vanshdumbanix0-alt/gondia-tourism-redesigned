import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/footer.css'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/tourism', label: 'Destinations' },
  { to: '/hotel', label: 'Hotels' },
  { to: '/services', label: 'Services' },
]

const exploreLinks = [
  { to: '/waterfall', label: 'Waterfalls' },
  { to: '/nature-wildlife', label: 'Nature & Wildlife' },
  { to: '/funparks', label: 'Fun Parks' },
  { to: '/search', label: 'Search Destinations' },
]

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    path: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    path: 'M12 2.2c2.67 0 2.99.01 4.04.06 1.05.05 1.77.22 2.4.46.65.25 1.2.6 1.75 1.15.55.55.9 1.1 1.15 1.75.24.63.41 1.35.46 2.4.05 1.05.06 1.37.06 4.04s-.01 2.99-.06 4.04c-.05 1.05-.22 1.77-.46 2.4a4.9 4.9 0 0 1-1.15 1.75 4.9 4.9 0 0 1-1.75 1.15c-.63.24-1.35.41-2.4.46-1.05.05-1.37.06-4.04.06s-2.99-.01-4.04-.06c-1.05-.05-1.77-.22-2.4-.46a4.9 4.9 0 0 1-1.75-1.15 4.9 4.9 0 0 1-1.15-1.75c-.24-.63-.41-1.35-.46-2.4C2.21 14.99 2.2 14.67 2.2 12s.01-2.99.06-4.04c.05-1.05.22-1.77.46-2.4.25-.65.6-1.2 1.15-1.75A4.9 4.9 0 0 1 5.62 2.66c.63-.24 1.35-.41 2.4-.46C9.07 2.15 9.39 2.14 12 2.14Zm0 1.8c-2.63 0-2.92.01-3.96.06-.9.04-1.4.19-1.72.32-.43.17-.74.37-1.06.7-.33.32-.53.63-.7 1.06-.13.32-.28.82-.32 1.72C4.19 8.9 4.18 9.19 4.18 12s.01 3.1.06 4.14c.04.9.19 1.4.32 1.72.17.43.37.74.7 1.06.32.33.63.53 1.06.7.32.13.82.28 1.72.32 1.04.05 1.33.06 3.96.06s2.92-.01 3.96-.06c.9-.04 1.4-.19 1.72-.32.43-.17.74-.37 1.06-.7.33-.32.53-.63.7-1.06.13-.32.28-.82.32-1.72.05-1.04.06-1.33.06-4.14s-.01-3.1-.06-4.14c-.04-.9-.19-1.4-.32-1.72a2.86 2.86 0 0 0-.7-1.06 2.86 2.86 0 0 0-1.06-.7c-.32-.13-.82-.28-1.72-.32-1.04-.05-1.33-.06-3.96-.06ZM12 6.9a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Zm0 1.8a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.3-1.98a1.19 1.19 0 1 1-2.38 0 1.19 1.19 0 0 1 2.38 0Z',
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com',
    path: 'M22 5.9c-.7.32-1.46.53-2.25.63a3.93 3.93 0 0 0 1.72-2.17 7.86 7.86 0 0 1-2.49.95 3.92 3.92 0 0 0-6.68 3.57 11.13 11.13 0 0 1-8.08-4.1 3.92 3.92 0 0 0 1.21 5.23 3.9 3.9 0 0 1-1.77-.49v.05a3.92 3.92 0 0 0 3.14 3.84 3.9 3.9 0 0 1-1.77.07 3.92 3.92 0 0 0 3.66 2.72A7.86 7.86 0 0 1 2 17.54a11.1 11.1 0 0 0 6.02 1.77c7.22 0 11.17-5.98 11.17-11.17 0-.17 0-.34-.01-.51A7.97 7.97 0 0 0 22 5.9Z',
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    path: 'M23.5 7.2s-.23-1.64-.94-2.36c-.9-.94-1.9-.95-2.36-1C17 3.5 12 3.5 12 3.5h-.01s-5 0-8.2.34c-.46.05-1.46.06-2.36 1-.71.72-.94 2.36-.94 2.36S0 9.1 0 11v1.8c0 1.9.24 3.8.24 3.8s.23 1.64.94 2.36c.9.94 2.08.91 2.6 1.01 1.9.18 8.1.34 8.1.34s5.01-.01 8.21-.35c.46-.05 1.46-.06 2.36-1 .71-.72.94-2.36.94-2.36s.24-1.9.24-3.8V11c0-1.9-.24-3.8-.24-3.8ZM9.6 15.1V8.6l6.4 3.26-6.4 3.24Z',
  },
]

export default function Footer({ text }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />

      <div className="site-footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-col-brand">
            <span className="footer-brand">Gondia Tourism</span>
            <p className="footer-about">
              Discover the lake district of Maharashtra — cascading waterfalls,
              wildlife sanctuaries, serene lakes and warm hospitality, all in
              one place.
            </p>
            <form className="footer-newsletter" onSubmit={handleSubscribe}>
              <label htmlFor="footer-email" className="footer-newsletter-label">
                Get travel inspiration in your inbox
              </label>
              <div className="footer-newsletter-row">
                <input
                  id="footer-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit">Subscribe</button>
              </div>
              {subscribed && (
                <span className="footer-newsletter-thanks">
                  Thanks — you're on the list!
                </span>
              )}
            </form>
            <div className="footer-socials">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="footer-social-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {exploreLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-col-contact">
            <h4>Contact</h4>
            <ul className="footer-contact-list">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Gondia, Maharashtra, India
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.32 1.85.55 2.81.68A2 2 0 0 1 22 16.92Z" />
                </svg>
                +91 98765 43210
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m22 6-10 7L2 6" />
                  <path d="M2 6h20v12H2z" />
                </svg>
                hello@gondiatourism.in
              </li>
            </ul>
            <div className="footer-map">
              <iframe
                title="Gondia location map"
                src="https://www.google.com/maps?q=Gondia,Maharashtra,India&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="footer-rule" />

        <div className="footer-bottom">
          <p>{text}</p>
          <div className="footer-bottom-links">
            <Link to="/about">Privacy</Link>
            <Link to="/about">Terms</Link>
            <Link to="/services">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
