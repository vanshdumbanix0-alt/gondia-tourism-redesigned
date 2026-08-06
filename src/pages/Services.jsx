import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Reveal from '../components/Reveal.jsx'
import '../styles/services.css'

const SERVICES = [
  { icon: '🏨', title: 'Hotels', desc: 'Comfortable stays for every budget, from cozy guesthouses to lakeside resorts.', to: '/hotel', cta: 'Browse Hotels' },
  { icon: '📍', title: 'Tourist Places', desc: 'Discover waterfalls, temples, lakes and museums across the Gondia district.', to: '/tourism', cta: 'Explore Places' },
  { icon: '🎢', title: 'Fun Parks', desc: 'Water rides, adventure zones and family entertainment for a fun day out.', to: '/funparks', cta: 'See Fun Parks' },
  { icon: '🌿', title: 'Nature & Wildlife', desc: 'Jungle safaris, forest trails and sanctuaries for nature lovers.', to: '/nature-wildlife', cta: 'View Wildlife Spots' },
]

export default function Services() {
  return (
    <div className="gt-services">
      <Navbar
        links={[
          { to: '/', label: 'Home' },
          { to: '/tourism', label: 'Tourism' },
          { to: '/services', label: 'Services' },
        ]}
      />

      <section className="services-hero">
        <span className="services-eyebrow">WHAT WE OFFER</span>
        <h1>Our Services</h1>
        <p>Everything you need to plan a memorable trip to Gondia, in one place.</p>
      </section>

      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <Reveal
            as={Link}
            to={s.to}
            key={s.title}
            className="service-card"
            variant="up"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <span className="service-icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <span className="service-cta">{s.cta} →</span>
          </Reveal>
        ))}
      </div>

      <Footer text="© 2026 Gondia Tourism | Services" />
    </div>
  )
}
