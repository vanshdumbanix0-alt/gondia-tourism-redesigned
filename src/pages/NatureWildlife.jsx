import { useEffect, useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import CategoryHero from '../components/CategoryHero.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import { LoadingState, ErrorState } from '../components/DataState.jsx'
import { fetchPlaces } from '../api/places.js'
import { collectBestTimeChips, matchesQuery, sortPlaces } from '../utils/categoryFilters.js'
import '../styles/category.css'
import '../styles/nature-wildlife.css'

const SORT_OPTIONS = [
  { value: 'default', label: 'Sort: Featured' },
  { value: 'name-asc', label: 'Sort: Name (A–Z)' },
  { value: 'distance-asc', label: 'Sort: Nearest first' },
]

export default function NatureWildlife() {
  const [spots, setSpots] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [activeChip, setActiveChip] = useState('All')
  const [sortValue, setSortValue] = useState('default')

  const load = () => {
    setLoading(true)
    setError('')
    fetchPlaces({ category: 'nature-wildlife' })
      .then((data) => setSpots(data))
      .catch((err) => setError(err.message || 'Could not load nature & wildlife spots.'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const chips = useMemo(() => (spots ? collectBestTimeChips(spots) : []), [spots])

  const filtered = useMemo(() => {
    if (!spots) return []
    let list = spots.filter((s) => matchesQuery(s, query))
    if (activeChip !== 'All') list = list.filter((s) => s.info?.bestTime === activeChip)
    return sortPlaces(list, sortValue)
  }, [spots, query, activeChip, sortValue])

  return (
    <div className="gt-nature-wildlife">
      <Navbar
        links={[
          { to: '/', label: 'Home' },
          { to: '/tourism', label: 'Tourism' },
          { to: '/nature-wildlife', label: 'Nature & Wildlife' },
          { to: '/hotel', label: 'Hotels' },
        ]}
      />

      <CategoryHero
        eyebrow="Forests · Safaris · Sanctuaries"
        title="Rich Nature and Wildlife"
        description="Thrilling jungle safaris, dense forests, rare wildlife species and breathtaking green landscapes."
        query={query}
        onQueryChange={setQuery}
        chips={chips}
        activeChip={activeChip}
        onChipChange={setActiveChip}
        sortValue={sortValue}
        onSortChange={setSortValue}
        sortOptions={SORT_OPTIONS}
        resultCount={spots ? filtered.length : undefined}
      />

      {loading && <LoadingState label="Loading nature & wildlife spots..." />}
      {!loading && error && <ErrorState message={error} onRetry={load} />}

      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <p className="category-empty">No spots match your search — try a different name or clear the filter.</p>
          ) : (
            <div className="dest-list">
              {filtered.map((spot, i) => (
                <DestinationCard key={spot.slug} place={spot} reverse={i % 2 === 1} />
              ))}
            </div>
          )}

          <section className="category-summary">
            <h2>🌿 {spots.length}+ Nature & Wildlife Attractions Around Gondia</h2>
            <p>
              Explore forests, nature trails, tiger reserves, sanctuaries and
              green landscapes that showcase the natural beauty and wildlife of
              Gondia.
            </p>
          </section>
        </>
      )}

      <Footer text="© 2026 Gondia Tourism | Rich Nature and Wildlife Guide" />
    </div>
  )
}
