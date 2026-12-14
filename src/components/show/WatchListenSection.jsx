// WatchListenSection.jsx: the trailer and soundtrack links, side by side.
//
// In data.js:
//   trailerYoutubeId: 'abc123XYZ',   ← the part after "v=" in a YouTube link
//   soundtrack: [
//     { title: 'Song title', artist: 'Singer', url: 'https://open.spotify.com/…' },
//   ],

import Reveal from '../ui/Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import DevNote from './DevNote.jsx'
import TrailerPlayer from './TrailerPlayer.jsx'

// Works out which service a link goes to, from its web address
function serviceName(url) {
  if (url.includes('spotify.com')) return 'Spotify'
  if (url.includes('music.apple.com')) return 'Apple Music'
  if (url.includes('music.youtube.com')) return 'YouTube Music'
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'YouTube'
  if (url.includes('melon.com')) return 'Melon'
  return 'Listen'
}

export default function WatchListenSection({ show }) {
  const hasTrailer = show.trailerYoutubeId !== ''
  const hasSoundtrack = show.soundtrack.length > 0

  return (
    <section aria-labelledby="extras-title" id="watch-listen" className="scroll-mt-32 bg-(image:--t-gradient-soft) py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading id="extras-title" eyebrow="Press play" title="Watch & Listen" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-14">
          {/* ---------- Trailer ---------- */}
          <Reveal>
            <h3 className="sr-only">Trailer</h3>
            {hasTrailer ? (
              <TrailerPlayer show={show} />
            ) : (
              <DevNote className="text-t-heading">
                the trailer&apos;s YouTube id in `trailerYoutubeId` (data.js): the part after &quot;v=&quot; in the link.
              </DevNote>
            )}
          </Reveal>

          {/* ---------- Soundtrack ---------- */}
          <Reveal delay={0.15}>
            <h3 className="flex items-center gap-3 font-t-heading text-3xl font-semibold text-t-heading">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 text-t-accent-text" fill="currentColor">
                <path d="M19 3.5v11.25a3.25 3.25 0 1 1-2-3V7.3l-8 1.78v7.67a3.25 3.25 0 1 1-2-3V6.5a1 1 0 0 1 .78-.98l10-2.22A1 1 0 0 1 19 3.5Z" />
              </svg>
              Soundtrack
            </h3>

            {hasSoundtrack ? (
              <ol className="mt-6 divide-y divide-t-border overflow-hidden rounded-[1.5rem] border border-t-border bg-t-surface">
                {show.soundtrack.map((track, i) => (
                  <li key={i}>
                    <a
                      href={track.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 px-5 py-4 transition hover:bg-t-accent/15"
                    >
                      <span aria-hidden="true" className="w-6 font-t-heading text-xl text-t-accent-text">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-t-heading">{track.title}</span>
                        {track.artist && <span className="block truncate text-sm text-t-muted">{track.artist}</span>}
                      </span>
                      <span className="shrink-0 rounded-full border border-t-border px-3 py-1 text-xs font-semibold text-t-heading transition group-hover:bg-t-button group-hover:text-t-on-button">
                        {serviceName(track.url)}
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            ) : (
              <DevNote className="mt-6 text-t-heading">
                songs in the `soundtrack` list (data.js): title, artist and a link.
              </DevNote>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
