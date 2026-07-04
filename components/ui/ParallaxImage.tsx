'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger } from '@/lib/gsap'

type ParallaxImageProps = {
  src: string
  alt: string
  /** Vertical drift in % of image height as the section scrolls through the viewport. */
  amplitude?: number
  /** Extra zoom scrubbed out as the image travels (1 = none). */
  zoom?: number
  priority?: boolean
  sizes?: string
  objectPosition?: string
  /** Optional gradient/overlay layers painted above the image. */
  overlay?: string
  className?: string
  style?: React.CSSProperties
}

/**
 * Full-bleed image with scroll-scrubbed parallax drift. The image is
 * oversized (amplitude bleed on both ends) and translated with yPercent so
 * the effect is pure transform — no layout, no repaint.
 * Mobile keeps the drift at half amplitude; reduced motion disables it.
 */
export function ParallaxImage({
  src,
  alt,
  amplitude = 10,
  zoom = 1,
  priority = false,
  sizes = '100vw',
  objectPosition = 'center',
  overlay,
  className,
  style,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    const inner = innerRef.current
    if (!frame || !inner) return

    const mm = gsap.matchMedia()

    const build = (amp: number) => {
      gsap.fromTo(
        inner,
        { yPercent: -amp, scale: zoom },
        {
          yPercent: amp,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      )
    }

    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 769px)', () => build(amplitude))
    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 768px)', () => build(amplitude * 0.5))

    return () => mm.revert()
  }, [amplitude, zoom])

  // ScrollTrigger measures before images settle; refresh once loaded.
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      ref={frameRef}
      className={className}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', ...style }}
    >
      <div
        ref={innerRef}
        style={{
          position: 'absolute',
          // Bleed beyond the frame so the drift never exposes edges.
          inset: `-${amplitude * 1.2}% 0`,
          willChange: 'transform',
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={82}
          style={{ objectFit: 'cover', objectPosition }}
        />
      </div>
      {overlay && <div style={{ position: 'absolute', inset: 0, background: overlay, pointerEvents: 'none' }} />}
    </div>
  )
}
