'use client'

import { useEffect, useRef } from 'react'
import React from 'react'
import { gsap } from '@/lib/gsap'

type RevealProps = {
  children: React.ReactNode
  delay?: number
  /** Vertical travel in px. */
  distance?: number
  className?: string
  style?: React.CSSProperties
}

export function Reveal({ children, delay = 0, distance = 48, className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: distance },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          delay: delay / 1000,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(el, { autoAlpha: 1 })
    })

    return () => mm.revert()
  }, [delay, distance])

  return (
    <div ref={ref} className={className} style={{ visibility: 'hidden', ...style }}>
      {children}
    </div>
  )
}
