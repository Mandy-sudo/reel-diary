// DevNote.jsx: a "fill this in" reminder that ONLY appears while you're
// developing (npm run dev). In the finished website it shows nothing,
// so visitors never see half-finished placeholders.

import { isDev } from '../../utils/env.js'

export default function DevNote({ children, className = '' }) {
  if (!isDev) return null

  return (
    <p className={`rounded-2xl border-2 border-dashed border-current/40 px-5 py-4 text-sm opacity-80 ${className}`}>
      <span aria-hidden="true">✎ </span>
      <strong>To fill in:</strong> {children}{' '}
      <span className="opacity-70">(only shown during development)</span>
    </p>
  )
}
