import '../styles/category.css'

/**
 * Shared hero + controls bar for category discovery pages
 * (Waterfall, NatureWildlife, FunParks). Purely presentational —
 * the page owns the search/sort/filter state and just wires up
 * the values + handlers here.
 */
export default function CategoryHero({
  eyebrow,
  title,
  description,
  query,
  onQueryChange,
  chips = [],
  activeChip,
  onChipChange,
  sortValue,
  onSortChange,
  sortOptions = [],
  resultCount,
}) {
  return (
    <section className="category-hero">
      <div className="category-hero-inner">
        <span className="category-hero-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>

        <div className="category-controls glass-strong">
          <div className="category-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search by name or location..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
          </div>

          {sortOptions.length > 0 && (
            <select
              className="category-sort"
              value={sortValue}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort results"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          )}
        </div>

        {chips.length > 0 && (
          <div className="category-chips">
            {chips.map((chip) => (
              <button
                key={chip}
                type="button"
                className={`category-chip${activeChip === chip ? ' is-active' : ''}`}
                onClick={() => onChipChange(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {typeof resultCount === 'number' && (
          <p className="category-result-count">{resultCount} destination{resultCount === 1 ? '' : 's'} found</p>
        )}
      </div>
    </section>
  )
}
