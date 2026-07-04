'use client'

import { useEffect, useRef } from 'react'
import React from 'react'
import { gsap } from '@/lib/gsap'

type TextRevealProps = {
  children: string
  /** Rendered element for the wrapper. */
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span'
  delay?: number
  /** Per-word stagger in seconds. */
  stagger?: number
  className?: string
  style?: React.CSSProperties
}

/**
 * Masked word-by-word reveal: each word rises out of its own overflow-hidden
 * line when the element scrolls into view. Transform/opacity only.
 */
export function TextReveal({
  children,
  as: Tag = 'div',
  delay = 0,
  stagger = 0.045,
  className,
  style,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = el.querySelectorAll<HTMLElement>('[data-word]')
    if (!words.length) return

    const mm = gsap.matchMedia()

    // The wrapper ships hidden so words never flash before hydration.
    gsap.set(el, { visibility: 'visible' })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        words,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.15,
          delay: delay / 1000,
          ease: 'expo.out',
          stagger,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(words, { yPercent: 0 })
    })

    return () => mm.revert()
  }, [delay, stagger])

  const words = children.split(' ')

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className} style={{ visibility: 'hidden', ...style }} aria-label={children}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.08em', marginBottom: '-0.08em' }}
        >
          <span data-word style={{ display: 'inline-block', willChange: 'transform' }}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  )
}
