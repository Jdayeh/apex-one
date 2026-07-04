'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { ApexMark } from '@/components/ui/ApexMark'

const VALUES = [
  {
    title: 'Cinematic',
    body: 'Full-bleed light and shadow. The photography is the chrome; everything else gets out of its way.',
  },
  {
    title: 'Precise',
    body: 'Sharp corners, one voltage of red, type tuned like a broadcast graphic. Engineered, never decorative.',
  },
  {
    title: 'Restrained',
    body: 'The calm of luxury holding back extreme speed. Less, always — so the moments that matter land harder.',
  },
]

function FinalCTA() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const letters = 'Enter the Season.'.split('')

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#000',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '-12%',
          background:
            'radial-gradient(70% 60% at 50% 60%, rgba(218,41,28,0.16), transparent 62%), linear-gradient(180deg, #1a1a1a, #000)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 var(--space-md)' }}>
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: 'var(--space-md)', display: 'flex', justifyContent: 'center' }}
        >
          <ApexMark size={72} />
        </motion.div>

        <h2
          style={{
            margin: '0 auto',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            color: 'var(--text-ink)',
            fontSize: 'clamp(56px, 9vw, 140px)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              initial={{ y: 80, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: i * 0.025 + 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'inline-block' }}
            >
              {ch === ' ' ? ' ' : ch}
            </motion.span>
          ))}
        </h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height: '2px',
            width: '60px',
            background: 'var(--color-primary)',
            transformOrigin: 'center',
            margin: 'var(--space-md) auto',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 0.7 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <Button href="/seasons" variant="primary" size="lg">
            Begin the experience
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export function AboutClient() {
  return (
    <div className="page-enter">
      {/* Hero — calm, centered */}
      <section
        style={{
          position: 'relative',
          minHeight: '84vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: '#000',
          paddingTop: 'var(--nav-height)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '-12%',
            background:
              'radial-gradient(80% 60% at 50% 50%, rgba(218,41,28,0.12), transparent 60%), linear-gradient(180deg, #1a1a1a, #000)',
          }}
        />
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

        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            padding: 'var(--space-super) var(--space-md)',
            textAlign: 'center',
          }}
        >
          <Reveal
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: 'var(--type-caption-up-size)',
              fontWeight: 600,
              letterSpacing: 'var(--type-caption-up-ls)',
              textTransform: 'uppercase',
              color: 'var(--text-ink)',
              marginBottom: 'var(--space-md)',
            }}
          >
            <span style={{ width: '28px', height: '2px', background: 'var(--color-primary)' }} />
            The vision
          </Reveal>

          <Reveal delay={120}>
            <h1
              style={{
                margin: '0 auto',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                lineHeight: 1,
                letterSpacing: '-0.04em',
                color: 'var(--text-ink)',
                fontSize: 'clamp(48px, 7vw, 108px)',
                maxWidth: '16ch',
              }}
            >
              Built for the love of the sport.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Manifesto — dark cinematic band */}
      <section
        style={{
          position: 'relative',
          background: '#000',
          borderTop: '1px solid var(--hairline)',
          borderBottom: '1px solid var(--hairline)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle red atmospheric glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(80% 120% at 50% 100%, rgba(218,41,28,0.12), transparent 65%)',
            pointerEvents: 'none',
          }}
        />
        <Reveal
          style={{
            position: 'relative',
            maxWidth: '900px',
            margin: '0 auto',
            padding: 'var(--space-super) var(--space-md)',
            textAlign: 'center',
          }}
        >
          {/* Opening quote mark */}
          <div
            style={{
              fontSize: '80px',
              lineHeight: 1,
              color: 'var(--color-primary)',
              fontWeight: 700,
              marginBottom: 'var(--space-xs)',
              opacity: 0.6,
            }}
          >
            "
          </div>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              fontSize: 'clamp(26px, 3.2vw, 44px)',
              lineHeight: 1.3,
              letterSpacing: '-0.4px',
              color: 'var(--text-ink)',
            }}
          >
            A season is not a spreadsheet. It is a story — of nerve, speed and a hundredth of a second. Apex One is the interface we felt that story deserved.
          </p>
          {/* Red rule below */}
          <div
            style={{
              width: '48px',
              height: '2px',
              background: 'var(--color-primary)',
              margin: 'var(--space-lg) auto 0',
            }}
          />
        </Reveal>
      </section>

      {/* Values */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div
          style={{
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            padding: 'var(--space-super) var(--space-md)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
            gap: 'var(--space-xl)',
          }}
        >
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={i * 100}>
              <div
                style={{
                  fontSize: 'var(--type-display-lg-size)',
                  fontWeight: 500,
                  letterSpacing: '-0.36px',
                  color: 'var(--text-ink)',
                  marginBottom: 'var(--space-xs)',
                }}
              >
                {value.title}
              </div>
              <p
                style={{
                  margin: 0,
                  maxWidth: '34ch',
                  fontSize: 'var(--type-body-md-size)',
                  lineHeight: 1.7,
                  color: 'var(--text-body)',
                }}
              >
                {value.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA />
    </div>
  )
}
