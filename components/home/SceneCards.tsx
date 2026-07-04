'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Reveal } from '@/components/ui/Reveal'
import { TextReveal } from '@/components/ui/TextReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

const SCENES = [
  {
    n: '01',
    kicker: 'Schedule',
    title: 'Follow the season',
    desc: 'Twenty-two rounds, live winners on every completed race — and what comes next.',
    href: '/race',
    delay: 0,
    image: '/images/corner-field.jpg',
    alt: 'Formula 1 cars threading through a corner in the rain',
    position: 'center 60%',
  },
  {
    n: '02',
    kicker: 'The Grid',
    title: 'Meet the drivers',
    desc: 'Character introductions, not stat sheets. The personalities behind the visors.',
    href: '/drivers',
    delay: 120,
    image: '/images/grid-rear.jpg',
    alt: 'Rear view of an open-wheel race car waiting on track',
    position: 'center 55%',
  },
  {
    n: '03',
    kicker: 'The Archive',
    title: 'Replay the seasons',
    desc: 'Three years, three chapters. Scroll back through the moments that mattered.',
    href: '/seasons',
    delay: 240,
    image: '/images/heritage-smoke.jpg',
    alt: 'Classic Formula 1 car spinning its wheels in a cloud of tyre smoke',
    position: 'center 45%',
  },
]

type CardProps = {
  scene: typeof SCENES[0]
}

function SceneCard({ scene }: CardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = (e.clientX - rect.left) / rect.width - 0.5
    const cy = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: cy * -6, y: cx * 6 })
  }

  return (
    <Link href={scene.href} style={{ textDecoration: 'none', display: 'block', perspective: '900px' }}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }) }}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          y: hovered ? -8 : 0,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        style={{
          position: 'relative',
          minHeight: '460px',
          overflow: 'hidden',
          background: 'var(--surface-elevated)',
          border: `1px solid ${hovered ? 'rgba(218,41,28,0.4)' : 'var(--hairline)'}`,
          transformStyle: 'preserve-3d',
          cursor: 'pointer',
          transition: 'border-color 0.3s ease, box-shadow 0.4s ease',
          boxShadow: hovered
            ? '0 32px 64px rgba(0,0,0,0.8), 0 0 0 1px rgba(218,41,28,0.15)'
            : '0 0 0 transparent',
        }}
      >
        {/* Photo — slow zoom + slight lift on hover, transform only */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: hovered ? 'scale(1.07)' : 'scale(1.001)',
            transition: 'transform 1.1s cubic-bezier(0.16, 1, 0.3, 1)',
            willChange: 'transform',
          }}
        >
          <Image
            src={scene.image}
            alt={scene.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={78}
            style={{ objectFit: 'cover', objectPosition: scene.position }}
          />
        </div>

        {/* Cinema grade: keep the type legible, let the photo breathe on hover */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.95) 100%)',
            opacity: hovered ? 0.92 : 1,
            transition: 'opacity 0.5s ease',
          }}
        />

        {/* Red bottom accent line */}
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: 'var(--color-primary)',
            transformOrigin: 'left',
          }}
        />

        {/* Ghost number */}
        <div
          style={{
            position: 'absolute',
            top: 'var(--space-sm)',
            left: 'var(--space-sm)',
            fontFamily: 'var(--font-sans)',
            fontSize: '72px',
            fontWeight: 700,
            letterSpacing: '-1.6px',
            lineHeight: 1,
            color: hovered ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.14)',
            userSelect: 'none',
            transition: 'color 0.4s ease',
          }}
        >
          {scene.n}
        </div>

        {/* Content — lifts slightly as the card wakes up */}
        <div
          style={{
            position: 'absolute',
            left: 'var(--space-sm)',
            right: 'var(--space-sm)',
            bottom: 'var(--space-sm)',
            transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '1.1px',
              textTransform: 'uppercase',
              color: 'var(--color-primary)',
              marginBottom: '8px',
            }}
          >
            {scene.kicker}
          </div>
          <div style={{ fontSize: 'var(--type-display-lg-size)', fontWeight: 500, letterSpacing: '-0.36px', lineHeight: 1.05, color: 'var(--text-ink)', marginBottom: '10px' }}>
            {scene.title}
          </div>
          <div style={{ fontSize: 'var(--type-body-md-size)', lineHeight: 1.5, color: 'rgba(255,255,255,0.78)' }}>
            {scene.desc}
          </div>

          {/* Arrow that slides in on hover */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              marginTop: '16px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              color: 'var(--color-primary)',
            }}
          >
            Explore →
          </motion.div>
        </div>
      </motion.div>
    </Link>
  )
}

export function SceneCards() {
  return (
    <section style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-super) var(--space-md) var(--space-xxl)' }}>
      <Reveal distance={24}>
        <SectionLabel>Three ways in</SectionLabel>
      </Reveal>
      <TextReveal
        as="h2"
        style={{
          margin: 0,
          maxWidth: '18ch',
          fontSize: 'var(--type-display-xl-size)',
          fontWeight: 500,
          letterSpacing: 'var(--type-display-xl-ls)',
          lineHeight: 1.05,
          color: 'var(--text-ink)',
        }}
      >
        Not a website. A way through the season.
      </TextReveal>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'var(--space-xs)',
          marginTop: 'var(--space-xl)',
        }}
      >
        {SCENES.map((scene) => (
          <Reveal key={scene.n} delay={scene.delay}>
            <SceneCard scene={scene} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
