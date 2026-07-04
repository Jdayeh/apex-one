'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { flagSrc, isBright } from '@/lib/flags'
import type { F1Driver } from '@/lib/f1-data'

type DriverCardProps = {
  driver: F1Driver
  /** Rendered smaller when nested on a team page. */
  compact?: boolean
}

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Official F1-style driver card: team-colour background with speed-line
 * texture, contrast-aware type, flag and torso-cropped photo.
 * Links to the driver's full page at /drivers/[slug].
 */
export function DriverCard({ driver, compact = false }: DriverCardProps) {
  const [hovered, setHovered] = useState(false)
  const accent = driver.teamColour
  const dark = isBright(accent)
  const ink = dark ? '#15151e' : '#ffffff'
  const inkSoft = dark ? 'rgba(21,21,30,0.72)' : 'rgba(255,255,255,0.78)'
  const flag = flagSrc(driver.nationality)

  return (
    <Link href={`/drivers/${driver.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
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
          aspectRatio: '395 / 270',
          cursor: 'pointer',
          boxShadow: hovered ? '0 24px 48px rgba(0,0,0,0.55)' : '0 6px 18px rgba(0,0,0,0.35)',
          transition: 'box-shadow 0.4s ease',
        }}
      >
        {/* Texture — diagonal speed lines in a shade of the livery colour */}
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

        {/* Driver photo — torso crop, anchored right */}
        <motion.div
          animate={{ scale: hovered ? 1.05 : 1, x: hovered ? -3 : 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 26 }}
          style={{
            position: 'absolute',
            top: '8%',
            right: 0,
            bottom: 0,
            width: '58%',
            overflow: 'hidden',
            transformOrigin: 'bottom right',
          }}
        >
          <Image
            src={driver.photo}
            alt={`${driver.firstName} ${driver.lastName}`}
            fill
            sizes="(max-width: 768px) 60vw, 240px"
            quality={82}
            style={{ objectFit: 'cover', objectPosition: 'top center' }}
          />
        </motion.div>

        {/* Identity block */}
        <div style={{ position: 'absolute', top: '18px', left: '20px', right: '45%' }}>
          <div style={{ fontSize: compact ? '15px' : 'clamp(17px, 1.6vw, 21px)', fontWeight: 400, letterSpacing: '0.01em', lineHeight: 1.15, color: ink }}>
            {driver.firstName}
          </div>
          <div style={{ fontSize: compact ? '17px' : 'clamp(19px, 1.9vw, 24px)', fontWeight: 700, letterSpacing: '0.01em', lineHeight: 1.15, color: ink, marginBottom: '8px' }}>
            {driver.lastName}
          </div>
          <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.4px', color: inkSoft, marginBottom: compact ? '8px' : '14px' }}>
            {driver.team}
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: compact ? '24px' : '30px', fontWeight: 700, letterSpacing: '-0.5px', lineHeight: 1, color: ink, fontStyle: 'italic' }}>
            {driver.number}
          </div>
        </div>

        {/* Footer: flag + points */}
        <div style={{ position: 'absolute', left: '20px', bottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          {flag && (
            <span
              style={{
                position: 'relative',
                width: compact ? '30px' : '36px',
                height: compact ? '22px' : '26px',
                borderRadius: '6px',
                overflow: 'hidden',
                flexShrink: 0,
                boxShadow: dark ? '0 0 0 1px rgba(21,21,30,0.25)' : '0 0 0 1px rgba(255,255,255,0.35)',
              }}
            >
              <Image src={flag} alt={driver.nationality} fill sizes="36px" style={{ objectFit: 'cover' }} />
            </span>
          )}
          <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.6px', textTransform: 'uppercase', color: inkSoft }}>
            {driver.points} pts
          </span>
        </div>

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
