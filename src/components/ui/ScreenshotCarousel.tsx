'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Shot {
  src: string
  alt: string
}

/** Scroll-snap carousel: swipe on touch, arrows and dots elsewhere. */
export function ScreenshotCarousel({ shots, label }: { shots: Shot[]; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const goTo = useCallback((i: number) => {
    const track = trackRef.current
    if (!track) return
    const next = Math.max(0, Math.min(shots.length - 1, i))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }, [shots.length])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      if (track.clientWidth > 0) setIndex(Math.round(track.scrollLeft / track.clientWidth))
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  const arrow =
    'absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm transition-opacity duration-200 hover:bg-[var(--bg-secondary)] disabled:opacity-0 disabled:pointer-events-none cursor-pointer'

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="relative">
        <div
          ref={trackRef}
          tabIndex={0}
          aria-label={`${label}, slide ${index + 1} of ${shots.length}. Use arrow keys to browse.`}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1) }
            if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1) }
          }}
          className="flex overflow-x-auto snap-x snap-mandatory rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          {shots.map((shot, i) => (
            <figure
              key={shot.src}
              className="w-full shrink-0 snap-start"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${shots.length}`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={1280}
                height={800}
                loading="lazy"
                className="w-full h-auto aspect-[16/10] object-cover"
              />
            </figure>
          ))}
        </div>

        <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0}
          aria-label="Previous screenshot" className={`${arrow} left-2`}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => goTo(index + 1)} disabled={index === shots.length - 1}
          aria-label="Next screenshot" className={`${arrow} right-2`}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="flex justify-center mt-1">
        {shots.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show screenshot ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
            className="w-8 h-8 flex items-center justify-center cursor-pointer"
          >
            <span
              aria-hidden="true"
              className={`block h-1.5 rounded-full transition-all duration-200 ${
                i === index ? 'w-5 bg-[var(--accent)]' : 'w-1.5 bg-[var(--border-strong)]'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
