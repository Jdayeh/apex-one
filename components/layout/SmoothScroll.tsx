'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap'

let lenisInstance: Lenis | null = null

/** Access the shared Lenis instance (e.g. to scrollTo). Null on touch/reduced-motion. */
export function getLenis() {
  return lenisInstance
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisInstance = lenis

    // Keep ScrollTrigger and Lenis on the same clock so scrubbed
    // animations never fight the smoothed scroll position.
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  // New page: jump to top and let freshly-mounted triggers measure correctly.
  useEffect(() => {
    lenisInstance?.scrollTo(0, { immediate: true })
    ScrollTrigger.refresh()
  }, [pathname])

  return <>{children}</>
}
