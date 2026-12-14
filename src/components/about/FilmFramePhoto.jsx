// FilmFramePhoto.jsx: your photo inside a strip of film (with the little
// sprocket holes along the edges). If there's no photo yet, a labelled
// placeholder shows instead.

function SprocketRow() {
  return (
    <div aria-hidden="true" className="flex justify-between px-2">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className="h-2.5 w-4 rounded-[3px] bg-ink" />
      ))}
    </div>
  )
}

export default function FilmFramePhoto({ src, alt }) {
  return (
    <figure className="rotate-2 rounded-md bg-cream/90 py-2 shadow-[0_30px_80px_-20px_rgb(232_163_61/0.45)] transition duration-500 hover:rotate-0">
      <SprocketRow />
      <div className="mx-2 my-2 overflow-hidden bg-surface">
        {src ? (
          <img src={src} alt={alt} className="aspect-[4/5] w-full object-cover grayscale-[20%] sepia-[15%]" />
        ) : (
          <div
            role="img"
            aria-label="Photo coming soon"
            className="grid aspect-[4/5] w-full place-items-center bg-linear-to-br from-surface-raised to-gold-deep/60 p-4 text-center text-sm text-cream/80"
          >
            Photo needed: src/content/about/images/photo.jpg
          </div>
        )}
      </div>
      <SprocketRow />
    </figure>
  )
}
