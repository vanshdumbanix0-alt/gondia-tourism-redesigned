import { useEffect, useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import CategoryHero from '../components/CategoryHero.jsx'
import DestinationCard from '../components/DestinationCard.jsx'
import { LoadingState, ErrorState } from '../components/DataState.jsx'
import { fetchPlaces } from '../api/places.js'
import { collectBestTimeChips, matchesQuery, sortPlaces } from '../utils/categoryFilters.js'
import '../styles/category.css'
import '../styles/waterfall.css'

const SORT_OPTIONS = [
  { value: 'default', label: 'Sort: Featured' },
  { value: 'name-asc', label: 'Sort: Name (A–Z)' },
  { value: 'distance-asc', label: 'Sort: Nearest first' },
]

export default function Waterfall() {
  const [waterfalls, setWaterfalls] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [activeChip, setActiveChip] = useState('All')
  const [sortValue, setSortValue] = useState('default')

  const load = () => {
    setLoading(true)
    setError('')
    fetchPlaces({ category: 'waterfalls' })
      .then((data) => setWaterfalls(data))
      .catch((err) => setError(err.message || 'Could not load waterfalls.'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const chips = useMemo(() => (waterfalls ? collectBestTimeChips(waterfalls) : []), [waterfalls])

  const filtered = useMemo(() => {
    if (!waterfalls) return []
    let list = waterfalls.filter((f) => matchesQuery(f, query))
    if (activeChip !== 'All') list = list.filter((f) => f.info?.bestTime === activeChip)
    return sortPlaces(list, sortValue)
  }, [waterfalls, query, activeChip, sortValue])

  return (
    <div className="gt-waterfall">
      <Navbar
        links={[
          { to: '/', label: 'Home' },
          { to: '/tourism', label: 'Tourism' },
          { to: '/waterfall', label: 'Waterfalls' },
          { to: '/hotel', label: 'Hotels' },
        ]}
      />

      <CategoryHero
        eyebrow="Monsoon Escapes"
        title="Beautiful Waterfalls Near Gondia"
        description="Explore nature's hidden gems, misty gorges and monsoon destinations around the district."
        query={query}
        onQueryChange={setQuery}
        chips={chips}
        activeChip={activeChip}
        onChipChange={setActiveChip}
        sortValue={sortValue}
        onSortChange={setSortValue}
        sortOptions={SORT_OPTIONS}
        resultCount={waterfalls ? filtered.length : undefined}
      />

      {loading && <LoadingState label="Loading waterfalls..." />}
      {!loading && error && <ErrorState message={error} onRetry={load} />}

      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <p className="category-empty">No waterfalls match your search — try a different name or clear the filter.</p>
          ) : (
            <div className="dest-list">
              {filtered.map((fall, i) => (
                <DestinationCard key={fall.slug} place={fall} reverse={i % 2 === 1} />
              ))}
            </div>
          )}

          <section className="category-summary">
            <h2>💧 Explore {waterfalls.length}+ Waterfalls Around Gondia</h2>
            <p>
              These waterfalls offer scenic views, fresh air, photography spots,
              and memorable monsoon experiences for visitors.
            </p>
          </section>
        </>
      )}

      <Footer text="© 2026 Gondia Tourism | Waterfalls Guide" />
    </div>
  )
}
