'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { isBright } from '@/lib/flags'
import type { F1Team } from '@/lib/f1-data'

type TeamCardProps = {
  team: F1Team
}

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Team card in the same language as the driver cards: livery-colour
 * background, textured speed lines, contrast-aware type, and the 2026 car
 * pulling out of frame on hover. Links to the team page at /teams/[slug].
 */
export function TeamCard({ team }: TeamCardProps) {
  const [hovered, setHovered] = useState(false)
  const accent = team.colour
  const dark = isBright(accent)
  const ink = dark ? '#15151e' : '#ffffff'
  const inkSoft = dark ? 'rgba(21,21,30,0.72)' : 'rgba(255,255,255,0.78)'

  return (
    <Link href={`/teams/${team.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        animate={{ y: hovered ? -6 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        style={{
          position: 'relative',
          background: `linear-gradient(135deg, ${accent} 0%, ${accent} 55%, rgba(0,0,0,0.28) 160%), ${accent}`,
          borderRadius: '14px',
          overflow: 'hidden',
          minHeight: '280px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          cursor: 'pointer',
          boxShadow: hovered ? '0 24px 48px rgba(0,0,0,0.55)' : '0 6px 18px rgba(0,0,0,0.35)',
          transition: 'box-shadow 0.4s ease',
        }}
      >
        {/* Texture — same diagonal speed lines as the driver cards */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: dark
              ? `repeating-linear-gradient(115deg, rgba(0,0,0,0.10) 0 3px, transparent 3px 26px),
                 repeating-linear-gradient(115deg, rgba(0,0,0,0.05) 0 14px, transparent 14px 60px),
                 repeating-linear-gradient(295deg, rgba(255,255,255,0.07) 0 2px, transparent 2px 42px)`
              : `repeating-linear-gradient(115deg, rgba(255,255,255,0.09) 0 3px, transparent 3px 26px),
                 repeating-linear-gradient(115deg, rgba(0,0,0,0.10) 0 14px, transparent 14px 60px),
                 repeating-linear-gradient(295deg, rgba(255,255,255,0.06) 0 2px, transparent 2px 42px)`,
            pointerEvents: 'none',
          }}
        />

        {/* Header: name + drivers + logo */}
        <div style={{ position: 'relative', padding: '20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-xs)' }}>
          <div>
            <div style={{ fontSize: 'clamp(20px, 2vw, 24px)', fontWeight: 700, letterSpacing: '0.01em', lineHeight: 1.12, color: ink, marginBottom: '8px' }}>
              {team.name}
            </div>
            <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', color: inkSoft, lineHeight: 1.8 }}>
              {team.drivers.join(' · ')}
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              width: '56px',
              height: '42px',
              flexShrink: 0,
              // Logos ship in white — keep them legible on bright liveries.
              filter: dark ? 'invert(1) brightness(0.2)' : 'none',
            }}
          >
            <Image src={team.logo} alt={`${team.name} logo`} fill sizes="56px" style={{ objectFit: 'contain', objectPosition: 'top right' }} />
          </div>
        </div>

        {/* Car — pulls forward on hover like it's leaving the frame */}
        <motion.div
          animate={{ x: hovered ? 16 : 0, scale: hovered ? 1.02 : 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          style={{ position: 'relative', height: '104px', margin: '0 12px 20px' }}
        >
          <Image
            src={team.car}
            alt={`${team.name} 2026 car`}
            fill
            sizes="(max-width: 768px) 90vw, 30vw"
            quality={80}
            style={{ objectFit: 'contain', objectPosition: 'center', filter: 'drop-shadow(0 14px 18px rgba(0,0,0,0.35))' }}
          />
        </motion.div>

        {/* Open indicator */}
        <motion.div
          animate={{ x: hovered ? 3 : 0, scale: hovered ? 1.12 : 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          style={{
            position: 'absolute',
            right: '14px',
            bottom: '14px',
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: dark ? 'rgba(21,21,30,0.85)' : 'rgba(255,255,255,0.92)',
            color: dark ? '#fff' : '#15151e',
            fontSize: '15px',
            fontWeight: 600,
            lineHeight: 1,
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
          }}
        >
          →
        </motion.div>
      </motion.div>
    </Link>
  )
}
