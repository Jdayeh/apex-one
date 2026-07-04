'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { isBright } from '@/lib/flags'
import { formatRange } from '@/lib/f1-schedule'
import type { ScheduledRace, TestingSession, RaceWinner, RaceStatus } from '@/lib/f1-schedule'

const EASE = [0.16, 1, 0.3, 1] as const

type RaceCardProps = {
  race: ScheduledRace
  status: RaceStatus
  winner?: RaceWinner
}

/**
 * Calendar race card in the official F1 style: circuit photo, round number,
 * flag and dates. Completed rounds carry the winner in their team's livery
 * colour; the current round gets a live "this weekend" treatment.
 */
export function RaceCard({ race, status, winner }: RaceCardProps) {
  const [hovered, setHovered] = useState(false)
  const accent = status === 'completed' && winner ? winner.teamColour : 'var(--apex-red)'
  const winnerDark = winner ? isBright(winner.teamColour) : false

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{ y: hovered ? -6 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      style={{
        position: 'relative',
        borderRadius: '14px',
        overflow: 'hidden',
        aspectRatio: '395 / 280',
        background: 'var(--surface-elevated)',
        boxShadow: hovered ? '0 24px 48px rgba(0,0,0,0.55)' : '0 6px 18px rgba(0,0,0,0.35)',
        transition: 'box-shadow 0.4s ease',
        outline: status === 'current' ? '2px solid var(--apex-red)' : '1px solid rgba(255,255,255,0.07)',
        outlineOffset: '-1px',
      }}
    >
      {/* Circuit photo */}
      <motion.div
        animate={{ scale: hovered ? 1.05 : 1 }}
        transition={{ type: 'spring', stiffness: 240, damping: 26 }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Image
          src={race.image}
          alt={race.circuit}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          quality={80}
          style={{
            objectFit: 'cover',
            objectPosition: 'center',
            filter: status === 'completed' ? 'saturate(0.85) brightness(0.85)' : 'none',
          }}
        />
      </motion.div>

      {/* Legibility grade */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 42%, rgba(0,0,0,0.16) 58%, rgba(0,0,0,0.86) 100%)',
        }}
      />

      {/* Header: round, name, dates */}
      <div style={{ position: 'absolute', top: '16px', left: '18px', right: '18px', display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.72)' }}>
              Round {race.round}
            </span>
            {race.sprint && (
              <span
                style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  color: '#15151e',
                  background: 'var(--apex-yellow-hi)',
                  borderRadius: '4px',
                  padding: '2px 6px',
                }}
              >
                Sprint
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {race.flag && (
              <span style={{ position: 'relative', width: '30px', height: '22px', borderRadius: '5px', overflow: 'hidden', flexShrink: 0, boxShadow: '0 0 0 1px rgba(255,255,255,0.25)' }}>
                <Image src={race.flag} alt={race.country} fill sizes="30px" style={{ objectFit: 'cover' }} />
              </span>
            )}
            <span style={{ fontSize: '19px', fontWeight: 700, letterSpacing: '0.01em', lineHeight: 1.1, color: '#fff' }}>
              {race.display}
            </span>
          </div>
          <div style={{ marginTop: '5px', fontSize: '11px', fontWeight: 500, letterSpacing: '0.3px', color: 'rgba(255,255,255,0.65)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {race.circuit}
          </div>
        </div>

        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.4px', color: '#fff', whiteSpace: 'nowrap' }}>
            {formatRange(race.start, race.end)}
          </div>
          {status === 'current' && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--apex-red)',
                  animation: 'apexPulse 1.6s ease-in-out infinite',
                }}
              />
              <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#fff' }}>
                This weekend
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      {status === 'completed' && winner ? (
        /* Winner strip in the team's livery colour */
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 14px',
            background: `linear-gradient(90deg, ${winner.teamColour} 0%, ${winner.teamColour}e6 62%, ${winner.teamColour}00 130%)`,
          }}
        >
          <span
            style={{
              position: 'relative',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              overflow: 'hidden',
              flexShrink: 0,
              background: 'rgba(0,0,0,0.22)',
              boxShadow: winnerDark ? '0 0 0 1.5px rgba(21,21,30,0.3)' : '0 0 0 1.5px rgba(255,255,255,0.4)',
            }}
          >
            {winner.photo && (
              <Image src={winner.photo} alt={`${winner.firstName} ${winner.lastName}`} fill sizes="40px" style={{ objectFit: 'cover', objectPosition: 'top center' }} />
            )}
          </span>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <span aria-hidden style={{ fontSize: '11px', lineHeight: 1 }}>🏁</span>
              <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.3px', color: winnerDark ? '#15151e' : '#fff', whiteSpace: 'nowrap' }}>
                {winner.firstName ? `${winner.firstName[0]}. ` : ''}{winner.lastName}
              </span>
            </div>
            <div style={{ fontSize: '10.5px', fontWeight: 600, letterSpacing: '0.4px', color: winnerDark ? 'rgba(21,21,30,0.7)' : 'rgba(255,255,255,0.75)', whiteSpace: 'nowrap' }}>
              {winner.teamName}{winner.time ? ` · ${winner.time}` : ''}
            </div>
          </div>
        </div>
      ) : (
        /* Upcoming / current: locality anchor */
        <div style={{ position: 'absolute', left: '18px', right: '18px', bottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.8px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)' }}>
            {race.locality}
          </span>
          <motion.span
            animate={{ x: hovered ? 3 : 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            aria-hidden
            style={{ width: '22px', height: '2px', background: accent, display: 'block' }}
          />
        </div>
      )}
    </motion.div>
  )
}

/** Compact pre-season testing card — same language, quieter presence. */
export function TestingCard({ session }: { session: TestingSession }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{ y: hovered ? -4 : 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      style={{
        position: 'relative',
        borderRadius: '14px',
        overflow: 'hidden',
        minHeight: '150px',
        background: 'var(--surface-elevated)',
        boxShadow: hovered ? '0 18px 36px rgba(0,0,0,0.5)' : '0 6px 18px rgba(0,0,0,0.35)',
        transition: 'box-shadow 0.4s ease',
        outline: '1px solid rgba(255,255,255,0.07)',
        outlineOffset: '-1px',
      }}
    >
      <Image
        src={session.image}
        alt={session.name}
        fill
        sizes="(max-width: 900px) 100vw, 620px"
        quality={78}
        style={{ objectFit: 'cover', objectPosition: 'center', filter: 'saturate(0.9) brightness(0.8)' }}
      />
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0.2) 100%)' }} />

      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '20px 24px' }}>
        <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: '8px' }}>
          Pre-season
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
          <span style={{ position: 'relative', width: '28px', height: '20px', borderRadius: '4px', overflow: 'hidden', flexShrink: 0, boxShadow: '0 0 0 1px rgba(255,255,255,0.25)' }}>
            <Image src={session.flag} alt={session.country} fill sizes="28px" style={{ objectFit: 'cover' }} />
          </span>
          <span style={{ fontSize: '17px', fontWeight: 700, color: '#fff' }}>{session.name}</span>
        </div>
        <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.4px', color: 'rgba(255,255,255,0.75)' }}>
          {session.locality}, {session.country} · {formatRange(session.start, session.end)}
        </div>
      </div>
    </motion.div>
  )
}
