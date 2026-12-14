// StarRating.jsx: draws a 0–5 rating as stars, including half stars.
// Usage: <StarRating value={4.5} />
//
// How the half star works: each star is a grey star with a gold star
// laid on top. The gold one is cut to 100%, 50% or 0% of its width.

const sizes = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-8',
}

function Star({ fill, size, fillClass, emptyClass }) {
  return (
    <span className={`relative inline-block ${sizes[size]}`}>
      {/* faint background star */}
      <svg viewBox="0 0 24 24" className={`absolute inset-0 size-full ${emptyClass}`} aria-hidden="true">
        <path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
      </svg>
      {/* gold star, clipped to `fill` percent */}
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill}%` }}>
        <svg viewBox="0 0 24 24" className={`${sizes[size]} ${fillClass}`} aria-hidden="true">
          <path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      </span>
    </span>
  )
}

// fillClass / emptyClass let a theme recolour the stars,
// e.g. plum stars on Miracle's rose background.
export default function StarRating({ value, size = 'md', fillClass = 'text-gold', emptyClass = 'text-cream/20' }) {
  // [1, 2, 3, 4, 5] → for each star, how full is it?
  // e.g. value 3.5: stars 1–3 are 100%, star 4 is 50%, star 5 is 0%
  const stars = [1, 2, 3, 4, 5].map((position) => {
    if (value >= position) return 100
    if (value >= position - 0.5) return 50
    return 0
  })

  return (
    // role="img" + aria-label: screen readers say "Rated 3.5 out of 5"
    // instead of reading five separate star icons.
    <span role="img" aria-label={`Rated ${value} out of 5`} className="inline-flex gap-0.5">
      {stars.map((fill, i) => (
        <Star key={i} fill={fill} size={size} fillClass={fillClass} emptyClass={emptyClass} />
      ))}
    </span>
  )
}
