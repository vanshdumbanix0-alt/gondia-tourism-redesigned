import { Link } from 'react-router-dom'
import { resolveImg } from '../utils/image.js'
import FavoriteButton from './FavoriteButton.jsx'
import '../styles/category.css'

/**
 * Premium destination card used by every places-backed category page.
 * `place` follows the backend Place schema: { slug, name, summary,
 * heroImg, info: { location, distance, bestTime, timings, entryFee } }.
 */
export default function DestinationCard({ place, reverse = false, accent = 'teal' }) {
  const info = place.info || {}

  const directionsHref = info.location
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${info.location}`)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, Gondia`)}`

  return (
    <article className={`dest-card${reverse ? ' reverse' : ''} dest-card-${accent}`}>
      <div className="dest-card-media">
        <Link to={`/place/${place.slug}`} className="dest-card-media-link">
          <img src={resolveImg(place.heroImg)} alt={place.name} loading="lazy" />
        </Link>
        <div className="dest-card-gradient" />

        <div className="dest-card-bookmark-slot">
          <FavoriteButton favoriteKey={`place:${place.slug}`} iconOnly label="Save this place" />
        </div>

        {info.bestTime && <span className="dest-card-floating-badge">Best: {info.bestTime}</span>}
      </div>

      <div className="dest-card-content">
        <h2>{place.name}</h2>
        {place.tagline && <p className="dest-card-tagline">{place.tagline}</p>}
        <p className="dest-card-summary">{place.summary}</p>

        <div className="dest-card-facts">
          {info.location && (
            <span className="dest-card-fact">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0Z" /><circle cx="12" cy="10" r="3" /></svg>
              {info.location}
            </span>
          )}
          {info.distance && (
            <span className="dest-card-fact">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2 2 22h20z" /></svg>
              {info.distance}
            </span>
          )}
          {info.timings && (
            <span className="dest-card-fact">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
              {info.timings}
            </span>
          )}
          {info.entryFee && (
            <span className="dest-card-fact">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v10M9 9.5c0-1 .9-1.5 2-1.5h1.5a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4H14c1.1 0 2-.5 2-1.5" /></svg>
              {info.entryFee}
            </span>
          )}
        </div>

        <div className="dest-card-actions">
          <Link to={`/place/${place.slug}`} className="gt-btn gt-btn-primary">
            View Details
          </Link>
          <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="gt-btn gt-btn-ghost">
            Get Directions
          </a>
        </div>
      </div>
    </article>
  )
}
