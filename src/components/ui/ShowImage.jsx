// ShowImage.jsx: shows a title's image, or a styled placeholder if the
// file hasn't been added yet.
//
// Usage: <ShowImage show={show} file={show.images.poster} alt="…" className="…" />
// The placeholder uses the title's theme gradient and says exactly which
// file is missing, so it can never be mistaken for real film imagery.

import { getTheme } from '../../themes/themes.js'

export default function ShowImage({ show, file, alt, className = '', label = true }) {
  const url = show.image(file) // null if the file doesn't exist yet

  if (url) {
    return <img src={url} alt={alt} className={`object-cover ${className}`} />
  }

  const theme = getTheme(show.theme)

  return (
    // role="img" + aria-label: screen readers treat the placeholder like an image
    <div
      role="img"
      aria-label={alt}
      className={`flex items-end ${className}`}
      style={{ background: theme.gradient }}
    >
      {label && (
        <span className="m-3 rounded-full bg-ink/60 px-3 py-1 text-[11px] font-medium text-cream/80 backdrop-blur-sm">
          Image needed: {file}
        </span>
      )}
    </div>
  )
}
