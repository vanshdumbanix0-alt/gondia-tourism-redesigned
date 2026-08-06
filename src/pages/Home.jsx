import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Reveal from '../components/Reveal.jsx'
import gondiaLogo from '../assets/gondia1.jpg'
import heroImg from '../assets/home.jpeg'
import forestImg from '../assets/forest.jpg'
import waterfallImg from '../assets/waterfall.jpg'
import wildlifeImg from '../assets/wildlife.jpg'
import itiadohImg from '../assets/itiadoh.webp'
import kachargadImg from '../assets/kachargad.jpg'
import cozyStayImg from '../assets/pro2.jpeg'
import '../styles/stylehome.css'

const STATS = [
  { value: '10+', label: 'Forests & Eco Spots' },
  { value: '5+', label: 'Scenic Waterfalls' },
  { value: '3', label: 'Wildlife Sanctuaries' },
  { value: '1000+', label: 'Happy Visitors' },
]

const CATEGORIES = [
  { to: '/waterfall', label: 'Waterfalls', img: waterfallImg, icon: '💧' },
  { to: '/nature-wildlife', label: 'Nature & Wildlife', img: wildlifeImg, icon: '🌿' },
  { to: '/hotel', label: 'Hotels', img: cozyStayImg, icon: '🏨' },
  { to: '/funparks', label: 'Fun Parks', img: forestImg, icon: '🎡' },
  { to: '/tourism', label: 'Lakes & Temples', img: itiadohImg, icon: '🛕' },
  { to: '/tourism', label: 'Museums & Caves', img: kachargadImg, icon: '🏛️' },
]

const GALLERY = [
  { img: forestImg, caption: 'Forest Trails' },
  { img: waterfallImg, caption: 'Cascading Waterfalls' },
  { img: wildlifeImg, caption: 'Wildlife Safaris' },
  { img: itiadohImg, caption: 'Itiadoh Dam' },
  { img: cozyStayImg, caption: 'Cozy Stays' },
  { img: kachargadImg, caption: 'Kachargadh Caves' },
]

const SEASONS = [
  { emoji: '🌧️', title: 'Monsoon (Jul–Sep)', desc: 'Waterfalls are at their fullest — the best time for Godri, Hazrafall and Duglai.' },
  { emoji: '❄️', title: 'Winter (Oct–Feb)', desc: 'Cool, pleasant weather — ideal for wildlife safaris and forest treks.' },
  { emoji: '☀️', title: 'Summer (Mar–Jun)', desc: 'Great for lakes, boating and early-morning nature walks before the heat sets in.' },
]

const TESTIMONIALS = [
  { name: 'Ananya R.', place: 'Pune', quote: 'The Nagzira safari was unforgettable — spotted a tiger within the first hour! Everything about the trip felt effortless.' },
  { name: 'Rohit K.', place: 'Nagpur', quote: "Godri Waterfall during monsoon is breathtaking. We didn't expect a hidden gem this close to home." },
  { name: 'Sneha & Family', place: 'Mumbai', quote: 'Perfect weekend getaway — kids loved the fun park, and we loved the peaceful lakeside stay.' },
]

export default function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <div className="gt-home">
      <Navbar
        logoImg={gondiaLogo}
        showSearch={false}
        links={[
          { to: '/', label: 'Home' },
          { to: '/about', label: 'About us' },
          { to: '/tourism', label: 'Tourism' },
          { to: '/hotel', label: 'Hotels' },
          { to: '#contact', label: 'Contact', hash: true },
        ]}
      />

      <div className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${heroImg})` }} />
        <div className="hero-gradient" aria-hidden="true" />
        <div className="hero-orb hero-orb-1" aria-hidden="true" />
        <div className="hero-orb hero-orb-2" aria-hidden="true" />
        <div className="overlay">
          <span className="hero-badge">Rice City of Maharashtra</span>
          <h1>Explore Gondia Tourism</h1>
          <p>Waterfalls, wildlife safaris and quiet green escapes — all within reach.</p>

          <form className="hero-search" onSubmit={handleSearch}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search waterfalls, hotels, wildlife..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="gt-btn gt-btn-accent">Search</button>
          </form>

          <div className="hero-actions">
            <Link to="/tourism">
              <button className="gt-btn gt-btn-primary">Explore Now</button>
            </Link>
            <Link to="/hotel">
              <button className="gt-btn gt-btn-ghost hero-btn-secondary">Find a Stay</button>
            </Link>
          </div>
        </div>
      </div>

      <section className="stats-strip">
        {STATS.map((s, i) => (
          <Reveal className="stat-item" key={s.label} variant="scale" style={{ transitionDelay: `${i * 80}ms` }}>
            <span className="stat-value gt-gradient-text">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="category-section">
        <Reveal as="span" className="section-tag" variant="up">DISCOVER GONDIA</Reveal>
        <Reveal as="h2" variant="up">Explore by Category</Reveal>
        <div className="category-grid">
          {CATEGORIES.map((c, i) => (
            <Reveal
              as={Link}
              to={c.to}
              key={c.label + i}
              className="category-card"
              variant="up"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img src={c.img} alt={c.label} loading="lazy" />
              <div className="category-card-overlay" />
              <span className="category-icon">{c.icon}</span>
              <span className="category-label">{c.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="about">
        <Reveal as="span" className="section-tag" variant="up">DISCOVER</Reveal>
        <Reveal as="h2" variant="up">Why Visit Gondia?</Reveal>

        <Reveal as="p" id="hh1" variant="up">
          Gondia is known for its forests, wildlife, lakes and scenic beauty.
          It offers visitors a peaceful environment and amazing natural
          attractions.
        </Reveal>

        <div className="gallery">
          <Reveal as="div" className="tour-card" variant="left">
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
              alt="About Gondia"
              loading="lazy"
            />
            <div className="tour-content">
              <span className="card-tag">OUR STORY</span>
              <h2>The Soul of Gondia</h2>
              <p>
                Step into Maharashtra's Rice City, where dense forests meet
                warm local culture. We help you uncover the stories, people
                and hidden gems that make Gondia unforgettable.
              </p>
              <Link to="/about" className="card-cta">
                Meet Us <span className="arrow">→</span>
              </Link>
            </div>
          </Reveal>

          <Reveal as="div" className="tour-card reverse" variant="right">
            <img
              src="https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1200&q=80"
              alt="Where to go"
              loading="lazy"
            />
            <div className="tour-content">
              <span className="card-tag">ADVENTURE AWAITS</span>
              <h2>Chart Your Next Adventure</h2>
              <p>
                Roaring waterfalls, prowling tigers, whispering forests and
                thrilling fun parks — your entire Gondia itinerary starts
                right here.
              </p>
              <Link to="/tourism" className="card-cta">
                Start Exploring <span className="arrow">→</span>
              </Link>
            </div>
          </Reveal>

          <Reveal as="div" className="tour-card" variant="left">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
              alt="Where to live"
              loading="lazy"
            />
            <div className="tour-content">
              <span className="card-tag">REST & RECHARGE</span>
              <h2>Your Home Away From Home</h2>
              <p>
                From cozy budget stays to lakeside luxury resorts, find the
                perfect place to unwind after a day of jungle trails and
                waterfall chases.
              </p>
              <Link to="/hotel" className="card-cta">
                Find a Stay <span className="arrow">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <section className="photo-strip">
        <Reveal as="span" className="section-tag" variant="up">GLIMPSES OF GONDIA</Reveal>
        <Reveal as="h2" variant="up">A Taste of What Awaits</Reveal>
        <div className="photo-grid">
          {GALLERY.map((g, i) => (
            <Reveal
              as="div"
              className="photo-item"
              key={g.caption}
              variant="scale"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <img src={g.img} alt={g.caption} loading="lazy" />
              <span>{g.caption}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="season-section">
        <Reveal as="span" className="section-tag" variant="up">PLAN AHEAD</Reveal>
        <Reveal as="h2" variant="up">Best Time to Visit</Reveal>
        <div className="season-grid">
          {SEASONS.map((s, i) => (
            <Reveal
              as="div"
              className="season-card"
              key={s.title}
              variant="up"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="season-emoji">{s.emoji}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="testimonial-section">
        <Reveal as="span" className="section-tag" variant="up">TRAVELLER STORIES</Reveal>
        <Reveal as="h2" variant="up">What Visitors Are Saying</Reveal>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              as="div"
              className="testimonial-card"
              key={t.name}
              variant="up"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="testimonial-author">
                <span className="testimonial-name">{t.name}</span>
                <span className="testimonial-place">{t.place}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <Reveal as="div" className="contact-text" variant="left">
            <span className="section-tag light">GET IN TOUCH</span>
            <h2>Plan Your Gondia Trip With Us</h2>
            <p>
              Have questions about routes, permits or the best season to
              visit? Reach out and we'll help you plan the perfect trip.
            </p>
          </Reveal>
          <Reveal as="div" className="contact-details" variant="right">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <h4>Address</h4>
                <p>Gondia, Maharashtra, India</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p>hello@gondiatourism.in</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer text="© 2026 Gondia Tourism. All Rights Reserved." />
    </div>
  )
}
