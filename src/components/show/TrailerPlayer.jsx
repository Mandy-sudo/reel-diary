// TrailerPlayer.jsx: a YouTube trailer that only loads when you click play.
//
// Why "click to load"?
// - A YouTube embed downloads about 1 MB of scripts. Waiting for a click
//   keeps the page fast for everyone who doesn't watch.
// - youtube-nocookie.com ("privacy-enhanced mode") doesn't set tracking
//   cookies until the video plays.
//
// Before the click, we show the title's hero image with a big play button.
// After the click, `isPlaying` becomes true and React swaps in the video.

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import ShowImage from '../ui/ShowImage.jsx'

export default function TrailerPlayer({ show }) {
  // useState: a value React remembers between renders. Calling
  // setIsPlaying(true) updates it and re-draws this component.
  const [isPlaying, setIsPlaying] = useState(false)

  const videoUrl = `https://www.youtube-nocookie.com/embed/${show.trailerYoutubeId}?autoplay=1&rel=0`

  return (
    <div className="relative aspect-video overflow-hidden rounded-[1.75rem] bg-black shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10">
      <AnimatePresence initial={false}>
        {isPlaying ? (
          <motion.iframe
            key="video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={videoUrl}
            title={`${show.title}: official trailer`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <motion.button
            key="cover"
            type="button"
            exit={{ opacity: 0 }}
            onClick={() => setIsPlaying(true)}
            className="group absolute inset-0 size-full"
          >
            <ShowImage
              show={show}
              file={show.images.hero}
              alt=""
              label={false}
              className="absolute inset-0 size-full transition duration-1000 ease-cinematic group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-black/35 transition group-hover:bg-black/20" />

            {/* Play button with a soft pulsing ring */}
            <span className="absolute inset-0 grid place-items-center">
              <span className="relative grid size-20 place-items-center rounded-full bg-t-button text-t-on-button shadow-xl transition duration-500 ease-cinematic group-hover:scale-110 md:size-24">
                <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-t-button/40 [animation-duration:2.2s]" />
                <svg aria-hidden="true" viewBox="0 0 24 24" className="relative ml-1 size-8 md:size-10" fill="currentColor">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
            </span>

            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-5 pt-16 text-left md:p-7">
              <span className="block font-t-hand text-2xl text-white/85">Press play</span>
              <span className="block font-t-heading text-2xl text-white md:text-3xl">Watch the trailer</span>
              <span className="mt-1 block text-xs text-white/70">Loads a video from YouTube</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
