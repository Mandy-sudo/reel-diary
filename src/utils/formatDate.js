// formatDate.js: turns '2024-03-15' into '15 March 2024'.
//
// Adding 'T00:00:00' makes the browser read the date in YOUR time zone.
// Without it, the date is read as UTC midnight, which can show up as the
// previous day in some time zones.

export function formatDate(isoDate) {
  if (!isoDate) return ''
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
