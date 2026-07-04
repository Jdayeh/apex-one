'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { ParallaxImage } from '@/components/ui/ParallaxImage'

/**
 * Full-bleed cinematic break: the photo drifts up, a giant ghost word tracks
 * sideways against the scroll, and the caption rises through the frame —
 * three layers, three speeds, all scrubbed to the scrollbar.
 */
export function ImageBreak() {
  const sectionRef = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)
  const captionRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add(
      {
        full: '(prefers-reduced-motion: no-preference) and (min-width: 769px)',
        compact: '(prefers-reduced-motion: no-preference) and (max-width: 768px)',
      },
      (ctx) => {
        const amp = ctx.conditions?.compact ? 0.5 : 1

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        tl.fromTo(wordRef.current, { xPercent: 6 * amp }, { xPercent: -14 * amp, ease: 'none' }, 0)
          .fromTo(captionRef.current, { yPercent: 140 * amp }, { yPercent: -80 * amp, ease: 'none' }, 0)

        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: section, start: 'top 55%', once: true },
          }
        )
      }
    )

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        height: 'min(110vh, 980px)',
        overflow: 'hidden',
        background: '#000',
      }}
    >
      <ParallaxImage
        src="/images/speed-blur.jpg"
        alt="Formula 1 car at full speed, background streaked with motion blur"
        amplitude={12}
        zoom={1.12}
        sizes="100vw"
        overlay="linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.15) 62%, rgba(0,0,0,0.92) 100%)"
      />

      {/* Ghost word — tracks against the scroll */}
      <div
        ref={wordRef}
        aria-hidden
        style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          transform: 'translateY(-50%)',
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: 'clamp(120px, 22vw, 340px)',
          letterSpacing: '-0.03em',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(255,255,255,0.22)',
          userSelect: 'none',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      >
        FLAT OUT&nbsp;&nbsp;FLAT OUT
      </div>

      {/* Caption — rises through the frame faster than the photo */}
      <div
        ref={captionRef}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: '14%',
          willChange: 'transform',
        }}
      >
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--space-md)' }}>
          <div
            ref={lineRef}
            style={{ width: '64px', height: '2px', background: 'var(--color-primary)', transformOrigin: 'left', marginBottom: 'var(--space-xs)' }}
          />
          <div
            style={{
              fontSize: 'var(--type-caption-up-size)',
              fontWeight: 600,
              letterSpacing: 'var(--type-caption-up-ls)',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.75)',
              marginBottom: '10px',
            }}
          >
            Round 14 · Monza
          </div>
          <div
            style={{
              fontSize: 'clamp(28px, 3.6vw, 48px)',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              lineHeight: 1.08,
              color: 'var(--text-ink)',
              maxWidth: '18ch',
            }}
          >
            339 km/h into a braking zone the length of a heartbeat.
          </div>
        </div>
      </div>
    </section>
  )
}
