// SelectField.jsx: a styled dropdown with a visible label.
//
// It's a real <select> underneath, so keyboards, screen readers and phones
// (which show their own native picker) all work for free. We only restyle it.
//
// Usage:
// <SelectField label="Sort by" value={sort} onChange={setSort}
//   options={[{ value: 'az', label: 'Title A–Z' }]} />

import { useId } from 'react'

export default function SelectField({ label, value, onChange, options }) {
  // useId: a React hook that makes a unique id, so the <label> can point
  // at its <select> even if this component is used many times on a page.
  const id = useId()
  const isActive = value !== options[0]?.value // highlight when not on the default

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`w-full cursor-pointer appearance-none rounded-full border bg-surface py-2.5 pl-4 pr-10 text-sm text-cream transition hover:border-gold/60 ${
            isActive ? 'border-gold/70' : 'border-cream/15'
          }`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {/* The arrow (appearance-none hides the browser's own) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-gold"
          fill="currentColor"
        >
          <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
        </svg>
      </div>
    </div>
  )
}
