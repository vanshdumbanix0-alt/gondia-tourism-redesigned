// Small shared helpers for the places-backed category pages
// (Waterfall, NatureWildlife, FunParks). Kept framework-agnostic —
// pure functions over the Place[] array each page already fetches.

/** Parses a leading number out of strings like "12 km" or "8-10 km". */
export function parseLeadingDistance(distance) {
  if (!distance) return Number.POSITIVE_INFINITY
  const match = String(distance).match(/(\d+(\.\d+)?)/)
  return match ? parseFloat(match[1]) : Number.POSITIVE_INFINITY
}

/** Unique, truthy `info.bestTime` values across a list of places, plus "All" first. */
export function collectBestTimeChips(places) {
  const values = Array.from(
    new Set(places.map((p) => p.info?.bestTime).filter(Boolean))
  )
  return ['All', ...values]
}

/** Case-insensitive substring match across name / summary / location. */
export function matchesQuery(place, query) {
  if (!query.trim()) return true
  const q = query.trim().toLowerCase()
  return (
    place.name?.toLowerCase().includes(q) ||
    place.summary?.toLowerCase().includes(q) ||
    place.info?.location?.toLowerCase().includes(q)
  )
}

export function sortPlaces(places, sortValue) {
  const list = [...places]
  if (sortValue === 'name-asc') {
    return list.sort((a, b) => a.name.localeCompare(b.name))
  }
  if (sortValue === 'distance-asc') {
    return list.sort(
      (a, b) => parseLeadingDistance(a.info?.distance) - parseLeadingDistance(b.info?.distance)
    )
  }
  return list
}
