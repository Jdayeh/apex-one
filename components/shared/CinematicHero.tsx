'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { gsap } from '@/lib/gsap'

type CinematicHeroProps = {
  eyebrow: string
  title: string
  subtitle?: string
  /** Full-bleed photo behind the hero (path under /public). */
  image?: string
  imageAlt?: string
  imagePosition?: string
  bgGradient?: string
  minHeight?: string
  align?: 'bottom' | 'center'
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const itemVariants = {
  hidden:   { opacity: 0, y: 36 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

export function CinematicHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = '',
  imagePosition = 'center',
  bgGradient,
  minHeight = '90vh',
  align = 'bottom',
}: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const darkenRef = useRef<HTMLDivElement>(null)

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

        gsap.fromTo(
          photoRef.current,
          { scale: 1.22, autoAlpha: 0 },
          { scale: 1.06, autoAlpha: 1, duration: 2, ease: 'expo.out' }
        )

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        tl.fromTo(photoRef.current, { yPercent: 0 }, { yPercent: 20 * amp, scale: 1.15, ease: 'none' }, 0)
          .fromTo(contentRef.current, { yPercent: 0 }, { yPercent: -32 * amp, autoAlpha: 0, ease: 'none' }, 0)
          .fromTo(darkenRef.current, { opacity: 0 }, { opacity: 0.8, ease: 'none' }, 0)
      }
    )

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(photoRef.current, { autoAlpha: 1, scale: 1 })
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight,
        display: 'flex',
        alignItems: align === 'center' ? 'center' : 'flex-end',
        overflow: 'hidden',
        background: '#000',
        paddingTop: 'var(--nav-height)',
      }}
    >
      {/* Photo / atmosphere layer */}
      <div ref={photoRef} style={{ position: 'absolute', inset: '-6%', visibility: image ? 'hidden' : undefined, willChange: 'transform' }}>
        {image ? (
          <>
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              quality={82}
              style={{ objectFit: 'cover', objectPosition: imagePosition }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(120% 90% at 70% 8%, rgba(218,41,28,0.12), transparent 55%), linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.18) 42%, rgba(0,0,0,0.92) 100%)',
              }}
            />
          </>
        ) : (
          <div style={{ position: 'absolute', inset: 0, background: bgGradient || 'linear-gradient(180deg, #1a1a1a, #000)' }} />
        )}
      </div>

      {/* Scroll-driven dim on exit */}
      <div ref={darkenRef} style={{ position: 'absolute', inset: 0, background: '#000', opacity: 0, pointerEvents: 'none' }} />

      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <motion.div
        ref={contentRef}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 'var(--content-max)',
          margin: '0 auto',
          padding: align === 'center'
            ? 'var(--space-super) var(--space-md)'
            : '0 var(--space-md) var(--space-xxl)',
          textAlign: align === 'center' ? 'center' : 'left',
          willChange: 'transform',
        }}
      >
        {/* Eyebrow */}
        <motion.div
          variants={itemVariants}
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
            transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'block', width: '28px', height: '2px', background: 'var(--color-primary)', transformOrigin: 'left', flexShrink: 0 }}
          />
          {eyebrow}
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          style={{
            margin: 0,
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            color: 'var(--text-ink)',
            fontSize: 'clamp(54px, 8vw, 116px)',
            maxWidth: '14ch',
            marginLeft: align === 'center' ? 'auto' : undefined,
            marginRight: align === 'center' ? 'auto' : undefined,
          }}
        >
          {title}
        </motion.h1>

        {/* Animated underline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height: '2px',
            width: '80px',
            background: 'var(--color-primary)',
            transformOrigin: align === 'center' ? 'center' : 'left',
            margin: align === 'center' ? 'var(--space-sm) auto' : 'var(--space-sm) 0',
          }}
        />

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            variants={itemVariants}
            style={{
              margin: align === 'center' ? '0 auto' : 0,
              maxWidth: '52ch',
              fontSize: 'var(--type-display-md-size)',
              fontWeight: 400,
              lineHeight: 1.4,
              color: 'rgba(255,255,255,0.85)',
            }}
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}
