import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import { LoadingState, ErrorState } from '../components/DataState.jsx'
import { fetchHotels } from '../api/hotels.js'
import { resolveImg } from '../utils/image.js'
import '../styles/hotel.css'

const SORTS = {
  featured: { label: 'Featured', fn: null },
  'price-asc': { label: 'Price: Low to High', fn: (a, b) => priceValue(a) - priceValue(b) },
  'price-desc': { label: 'Price: High to Low', fn: (a, b) => priceValue(b) - priceValue(a) },
  rating: { label: 'Top Rated', fn: (a, b) => b.rating - a.rating },
}

function priceValue(hotel) {
  return Number((hotel.priceRange || '').replace(/[^\d]/g, '')) || 0
}

export default function Hotel() {
  const [hotels, setHotels] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')

  const load = () => {
    setLoading(true)
    setError('')
    fetchHotels()
      .then((data) => setHotels(data))
      .catch((err) => setError(err.message || 'Could not load hotels.'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const filtered = useMemo(() => {
    if (!hotels) return []
    let list = hotels
    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          (h.tagline || '').toLowerCase().includes(q) ||
          (h.summary || '').toLowerCase().includes(q)
      )
    }
    const sortFn = SORTS[sort]?.fn
    return sortFn ? [...list].sort(sortFn) : list
  }, [hotels, query, sort])

  return (
    <div className="gt-hotel">
      <Navbar
        links={[
          { to: '/', label: 'Home' },
          { to: '/tourism', label: 'Tourism' },
          { to: '/hotel', label: 'Hotels' },
        ]}
      />

      <div className="header">
        <h1>Hotels in Gondia</h1>
        <p>Find comfortable stays for your trip</p>
      </div>

      {loading && <LoadingState label="Loading hotels..." />}
      {!loading && error && <ErrorState message={error} onRetry={load} />}

      {!loading && !error && (
        <>
          <div className="hotel-toolbar glass-strong">
            <div className="hotel-search-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="search"
                className="hotel-search-input"
                placeholder="Search hotels by name..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="hotel-sort-select">
              {Object.entries(SORTS).map(([key, s]) => (
                <option value={key} key={key}>{s.label}</option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="hotel-empty">No hotels match "{query}". Try a different search.</p>
          ) : (
            <div className="hotel-container">
              {filtered.map((hotel) => (
                <article className="hotel-card" key={hotel.slug}>
                  <div className="hotel-card-media">
                    <Link to={`/hotel/${hotel.slug}`} className="hotel-card-media-link">
                      <img src={resolveImg(hotel.heroImg)} alt={hotel.name} loading="lazy" />
                    </Link>
                    <div className="hotel-card-gradient" />
                    <div className="hotel-card-wishlist">
                      <FavoriteButton favoriteKey={`hotel:${hotel.slug}`} iconOnly label="Save hotel" />
                    </div>
                    <span className="hotel-card-rating-badge">★ {hotel.rating} <span>({hotel.reviewCount})</span></span>
                  </div>

                  <div className="hotel-content">
                    <Link to={`/hotel/${hotel.slug}`} className="hotel-content-link">
                      <h2>{hotel.name}</h2>
                    </Link>
                    <p className="hotel-tagline">{hotel.tagline}</p>

                    {hotel.info?.address && (
                      <span className="hotel-location">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                        {hotel.info.address}
                      </span>
                    )}

                    {hotel.amenities?.length > 0 && (
                      <div className="hotel-amenities">
                        {hotel.amenities.slice(0, 3).map((a) => (
                          <span key={a} className="hotel-amenity-pill">{a}</span>
                        ))}
                        {hotel.amenities.length > 3 && (
                          <span className="hotel-amenity-pill hotel-amenity-more">+{hotel.amenities.length - 3} more</span>
                        )}
                      </div>
                    )}

                    <div className="hotel-card-footer">
                      <div className="price">{hotel.priceRange} <span>/ {(hotel.priceUnit || '').replace('per ', '')}</span></div>
                      <Link to={`/hotel/${hotel.slug}`} className="gt-btn gt-btn-primary hotel-book-btn">
                        Book Now
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      <Footer text="© 2026 Gondia Tourism | Hotels" />
    </div>
  )
}
