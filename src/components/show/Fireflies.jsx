// Fireflies.jsx: small glowing lights drifting up through the hero.
// Purely decorative (aria-hidden). With "reduce motion" on, the CSS
// rule in index.css stops the animation, so they stay still.

// Positions are worked out with a simple formula instead of Math.random(),
// so the lights land in the same places every time the page is drawn.
const fireflies = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37) % 100,               // spread across the width (%)
  top: 35 + ((i * 53) % 60),          // mostly in the lower two-thirds (%)
  size: 3 + (i % 4),                  // 3–6px
  duration: 7 + (i % 5) * 1.6,        // 7–13s per drift
  delay: -((i * 1.3) % 10),           // negative delay = already mid-drift on load
}))

export default function Fireflies() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {fireflies.map((f, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#ffe3a3]"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size,
            height: f.size,
            boxShadow: `0 0 ${f.size * 3}px ${f.size}px rgb(255 214 140 / 0.55)`,
            animation: `firefly ${f.duration}s ease-in-out ${f.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
