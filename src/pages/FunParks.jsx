import { useEffect, useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import CategoryHero from '../components/CategoryHero.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import { LoadingState, ErrorState } from '../components/DataState.jsx'
import { fetchPlaces } from '../api/places.js'
import { collectBestTimeChips, matchesQuery, sortPlaces } from '../utils/categoryFilters.js'
import '../styles/category.css'
import '../styles/funparks.css'

const SORT_OPTIONS = [
  { value: 'default', label: 'Sort: Featured' },
  { value: 'name-asc', label: 'Sort: Name (A–Z)' },
  { value: 'distance-asc', label: 'Sort: Nearest first' },
]

export default function FunParks() {
  const [parks, setParks] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [activeChip, setActiveChip] = useState('All')
  const [sortValue, setSortValue] = useState('default')

  const load = () => {
    setLoading(true)
    setError('')
    fetchPlaces({ category: 'funparks' })
      .then((data) => setParks(data))
      .catch((err) => setError(err.message || 'Could not load fun parks.'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const chips = useMemo(() => (parks ? collectBestTimeChips(parks) : []), [parks])

  const filtered = useMemo(() => {
    if (!parks) return []
    let list = parks.filter((p) => matchesQuery(p, query))
    if (activeChip !== 'All') list = list.filter((p) => p.info?.bestTime === activeChip)
    return sortPlaces(list, sortValue)
  }, [parks, query, activeChip, sortValue])

  return (
    <div className="gt-funparks">
      <Navbar
        links={[
          { to: '/', label: 'Home' },
          { to: '/tourism', label: 'Tourism' },
          { to: '/funparks', label: 'Fun Parks' },
          { to: '/hotel', label: 'Hotels' },
        ]}
      />

      <CategoryHero
        eyebrow="Adventure · Rides · Family Fun"
        title="Fun Parks Near Gondia"
        description="Enjoy adventure rides, water play and family entertainment the whole crew will love."
        query={query}
        onQueryChange={setQuery}
        chips={chips}
        activeChip={activeChip}
        onChipChange={setActiveChip}
        sortValue={sortValue}
        onSortChange={setSortValue}
        sortOptions={SORT_OPTIONS}
        resultCount={parks ? filtered.length : undefined}
      />

      {loading && <LoadingState label="Loading fun parks..." />}
      {!loading && error && <ErrorState message={error} onRetry={load} />}

      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <p className="category-empty">No parks match your search — try a different name or clear the filter.</p>
          ) : (
            <div className="dest-list dest-list-playful">
              {filtered.map((park, i) => (
                <DestinationCard key={park.slug} place={park} reverse={i % 2 === 1} accent="amber" />
              ))}
            </div>
          )}

          <section className="category-summary">
            <h2>🎡 {parks.length}+ Fun Parks Around Gondia</h2>
            <p>Adventure rides, water play, games and entertainment for the whole family.</p>
          </section>
        </>
      )}

      <Footer text="© 2026 Gondia Tourism | Fun • Adventure • Entertainment" />
    </div>
  )
}
