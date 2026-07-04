'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'

export type RegulationArticle = {
  title: string
  description: string
  cta: string
  href: string
  image: string
  alt: string
}

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Regulations article card — official F1 imagery on top, title and short
 * summary below, opening the full article on formula1.com in a new tab.
 */
export function ArticleCard({ article }: { article: RegulationArticle }) {
  const [hovered, setHovered] = useState(false)

  return (
    <a href={article.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <motion.article
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        animate={{ y: hovered ? -6 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '14px',
          overflow: 'hidden',
          background: 'var(--surface-elevated)',
          outline: '1px solid rgba(255,255,255,0.07)',
          outlineOffset: '-1px',
          boxShadow: hovered ? '0 24px 48px rgba(0,0,0,0.55)' : '0 6px 18px rgba(0,0,0,0.35)',
          transition: 'box-shadow 0.4s ease',
          cursor: 'pointer',
        }}
      >
        {/* Image */}
        <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', flexShrink: 0 }}>
          <motion.div
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <Image
              src={article.image}
              alt={article.alt}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              quality={82}
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </motion.div>
          <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(12,12,12,0.9) 100%)' }} />
        </div>

        {/* Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, padding: '20px 22px 22px' }}>
          <h3
            style={{
              margin: 0,
              fontSize: '17px',
              fontWeight: 700,
              letterSpacing: '0.02em',
              lineHeight: 1.25,
              textTransform: 'uppercase',
              color: 'var(--text-ink)',
            }}
          >
            {article.title}
          </h3>
          <p style={{ margin: '10px 0 18px', fontSize: 'var(--type-body-md-size)', lineHeight: 1.65, color: 'var(--text-body)' }}>
            {article.description}
          </p>

          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--color-primary)' }}>
              {article.cta}
            </span>
            <motion.span
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              aria-hidden
              style={{ fontSize: '13px', lineHeight: 1, color: 'var(--color-primary)' }}
            >
              ↗
            </motion.span>
            <span style={{ marginLeft: 'auto', fontSize: '10px', fontWeight: 600, letterSpacing: '0.8px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              formula1.com
            </span>
          </div>
        </div>
      </motion.article>
    </a>
  )
}
