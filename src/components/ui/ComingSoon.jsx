// ComingSoon.jsx: a temporary dashed box marking where a feature will go.
// It will be removed as each part of the site is built.

export default function ComingSoon({ children }) {
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="rounded-3xl border border-dashed border-gold/30 p-10 text-center text-muted">
        {children}
      </div>
    </div>
  )
}
