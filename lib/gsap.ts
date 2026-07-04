'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
  gsap.defaults({ ease: 'power3.out' })
}

/** Shared signature easing — matches the cubic-bezier(0.16,1,0.3,1) used across the design system. */
export const APEX_EASE = 'expo.out'

/** True when the user prefers reduced motion. Only call client-side. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export { gsap, ScrollTrigger }
