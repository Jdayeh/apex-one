'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { gsap } from '@/lib/gsap'
import { Button } from '@/components/ui/Button'

const WORD_1 = 'APEX'
const WORD_2 = 'ONE'

const letterVariants = {
  hidden: { y: 90, opacity: 0, skewY: 5 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    skewY: 0,
    transition: {
      delay: i * 0.05 + 0.35,
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)   // scroll parallax (slow)
  const panRef = useRef<HTMLDivElement>(null)     // mouse pan (inside photo)
  const glowRef = useRef<HTMLDivElement>(null)    // atmosphere (fast)
  const darkenRef = useRef<HTMLDivElement>(null)  // scroll-driven dim
  const contentRef = useRef<HTMLDivElement>(null) // exits faster than scroll
  const cueRef = useRef<HTMLDivElement>(null)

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
        const compact = ctx.conditions?.compact
        const amp = compact ? 0.45 : 1

        // Cinematic photo intro: slow push-out from an over-zoomed frame.
        gsap.fromTo(
          photoRef.current,
          { scale: 1.28, autoAlpha: 0 },
          { scale: 1.08, autoAlpha: 1, duration: 2.2, ease: 'expo.out' }
        )

        // Scroll story: each layer leaves at its own speed and direction.
        const scrub = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        scrub
          .fromTo(photoRef.current, { yPercent: 0 }, { yPercent: 22 * amp, scale: 1.18, ease: 'none' }, 0)
          .fromTo(glowRef.current, { yPercent: 0 }, { yPercent: 42 * amp, ease: 'none' }, 0)
          .fromTo(contentRef.current, { yPercent: 0 }, { yPercent: -38 * amp, autoAlpha: 0, ease: 'none' }, 0)
          .fromTo(darkenRef.current, { opacity: 0 }, { opacity: 0.85, ease: 'none' }, 0)
          .to(cueRef.current, { autoAlpha: 0, duration: 0.15 }, 0)

        // Mouse-reactive pan on the photo — a shallow, weighty drift.
        if (!compact) {
          const panX = gsap.quickTo(panRef.current, 'xPercent', { duration: 1.1, ease: 'power3.out' })
          const panY = gsap.quickTo(panRef.current, 'yPercent', { duration: 1.1, ease: 'power3.out' })
          const onMove = (e: MouseEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5
            const ny = e.clientY / window.innerHeight - 0.5
            panX(nx * -1.6)
            panY(ny * -1.2)
          }
          window.addEventListener('mousemove', onMove, { passive: true })
          return () => window.removeEventListener('mousemove', onMove)
        }
      }
    )

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set([photoRef.current, contentRef.current], { autoAlpha: 1, scale: 1 })
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        background: '#000',
      }}
    >
      {/* Layer 1 — the car. Oversized frame so parallax never shows edges. */}
      <div
        ref={photoRef}
        style={{ position: 'absolute', inset: '-6%', visibility: 'hidden', willChange: 'transform' }}
      >
        <div ref={panRef} style={{ position: 'absolute', inset: 0, willChange: 'transform' }}>
          <Image
            src="/images/hero-car.jpg"
            alt="Formula 1 car on track kerbs, seen from behind in low light"
            fill
            priority
            sizes="100vw"
            quality={85}
            style={{ objectFit: 'cover', objectPosition: 'center 42%' }}
          />
        </div>
        {/* Tint the photo toward the brand: deep shadow + a breath of red */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(120% 90% at 72% 10%, rgba(218,41,28,0.14), transparent 55%), linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.12) 42%, rgba(0,0,0,0.9) 100%)',
          }}
        />
      </div>

      {/* Layer 2 — atmosphere glow, travels faster than the photo */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          inset: '-12%',
          background: 'radial-gradient(70% 55% at 50% 24%, rgba(218,41,28,0.12), transparent 62%)',
          animation: 'apexGlow 7s ease-in-out infinite',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      />

      {/* Scroll-driven darkening as the hero hands over to the page */}
      <div ref={darkenRef} style={{ position: 'absolute', inset: 0, background: '#000', opacity: 0, pointerEvents: 'none' }} />

      {/* Grid lines overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 'var(--content-max)',
          margin: '0 auto',
          padding: '0 var(--space-md) var(--space-xxl)',
          willChange: 'transform',
        }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: 'var(--type-caption-up-size)',
            fontWeight: 600,
            letterSpacing: 'var(--type-caption-up-ls)',
            textTransform: 'uppercase',
            color: 'var(--text-ink)',
            marginBottom: 'var(--space-sm)',
          }}
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'block', width: '28px', height: '2px', background: 'var(--color-primary)', transformOrigin: 'left' }}
          />
          The season, reimagined as cinema
        </motion.div>

        {/* Headline — letter by letter */}
        <h1
          style={{
            margin: 0,
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            lineHeight: 0.9,
            letterSpacing: '-0.04em',
            color: 'var(--text-ink)',
            fontSize: 'clamp(80px, 13vw, 200px)',
          }}
        >
          <span style={{ display: 'flex', overflow: 'hidden' }}>
            {WORD_1.split('').map((letter, i) => (
              <motion.span
                key={`w1-${i}`}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                style={{ display: 'inline-block' }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
          <span style={{ display: 'flex', overflow: 'hidden' }}>
            {WORD_2.split('').map((letter, i) => (
              <motion.span
                key={`w2-${i}`}
                custom={i + WORD_1.length + 1}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                style={{ display: 'inline-block' }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Red accent line under headline */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height: '2px',
            width: '120px',
            background: 'var(--color-primary)',
            transformOrigin: 'left',
            margin: 'var(--space-sm) 0',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            margin: 0,
            maxWidth: '46ch',
            fontSize: 'var(--type-display-md-size)',
            fontWeight: 400,
            lineHeight: 1.35,
            color: 'rgba(255,255,255,0.85)',
          }}
        >
          Formula 1 as a film. Lights to flag, told through speed, light and motion — not spreadsheets.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', gap: 'var(--space-xs)', marginTop: 'var(--space-lg)', flexWrap: 'wrap' }}
        >
          <Button href="/race" variant="primary" size="lg">Follow the season</Button>
          <Button href="/regulations" variant="outline" size="lg">The 2026 rules</Button>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 'var(--space-md)',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
        }}
      >
        <div
          ref={cueRef}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}
        >
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase' }}>Scroll</span>
          <div
            style={{
              width: '1px',
              height: '34px',
              background: 'linear-gradient(180deg, var(--color-primary), transparent)',
              animation: 'apexCue 2.4s ease-in-out infinite',
            }}
          />
        </div>
      </motion.div>
    </section>
  )
}
