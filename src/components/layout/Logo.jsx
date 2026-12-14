// Logo.jsx: the REEL DIARY wordmark with a small film-reel icon.
//
// REACT IDEA: Props
// Props are inputs to a component, like attributes on an HTML tag.
// <Logo size="lg" /> passes size="lg" into this function.
// The `= "md"` part is a default value used when no size is given.

const sizes = {
  md: { text: 'text-3xl', icon: 'size-7' },
  lg: { text: 'text-5xl', icon: 'size-10' },
}

export default function Logo({ size = 'md' }) {
  const s = sizes[size]

  return (
    <span className={`inline-flex items-center gap-2 font-display leading-none tracking-wide ${s.text}`}>
      {/* The reel icon is decorative, so screen readers skip it. */}
      <svg viewBox="0 0 32 32" aria-hidden="true" className={`${s.icon} text-gold`}>
        <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="16" cy="16" r="2.4" fill="currentColor" />
        <circle cx="16" cy="8.6" r="3" fill="currentColor" />
        <circle cx="16" cy="23.4" r="3" fill="currentColor" />
        <circle cx="8.6" cy="16" r="3" fill="currentColor" />
        <circle cx="23.4" cy="16" r="3" fill="currentColor" />
      </svg>
      <span>
        <span className="text-gold text-glow">REEL</span>{' '}
        <span className="text-cream">DIARY</span>
      </span>
    </span>
  )
}
