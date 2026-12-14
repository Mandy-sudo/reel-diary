// Dandelions.jsx: dandelion seeds floating slowly up through the hero
// (It's Okay, That's Love). A quiet image of letting go and healing.
// Purely decorative (aria-hidden). With "reduce motion" on, the CSS rule
// in index.css stops the animation, so the seeds simply hang in the air.

// Positions come from a simple formula instead of Math.random(), so the
// seeds land in the same places every time the page is drawn.
const seeds = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 41 + 7) % 100,          // spread across the width (%)
  top: 30 + ((i * 29) % 65),         // start in the lower part (%)
  size: 18 + (i % 4) * 6,            // 18–36px
  duration: 14 + (i % 5) * 3,        // 14–26s per float
  delay: -((i * 2.7) % 20),          // negative delay = already floating on load
  opacity: 0.45 + (i % 3) * 0.2,     // some seeds closer, some further away
}))

// One seed: a thin stem with a fluffy, fan-shaped tuft on top
function Seed({ size }) {
  const rays = [-60, -40, -20, 0, 20, 40, 60]
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M20 38 C 20 30, 21 24, 20 18" strokeWidth="1" />
      {rays.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 20 18)`}>
          <path d="M20 18 L20 5" strokeWidth="0.7" />
          <circle cx="20" cy="4.5" r="1.1" fill="currentColor" stroke="none" />
        </g>
      ))}
    </svg>
  )
}

export default function Dandelions() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-[#F4F1E6]">
      {seeds.map((s, i) => (
        <span
          key={i}
          className="absolute"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            opacity: s.opacity,
            filter: 'drop-shadow(0 0 6px rgb(255 255 255 / 0.35))',
            animation: `dandelion ${s.duration}s linear ${s.delay}s infinite`,
          }}
        >
          <Seed size={s.size} />
        </span>
      ))}
    </div>
  )
}
