'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { isBright } from '@/lib/flags'
import type { SeasonStandings, SeasonDriverRow, SeasonTeamRow } from '@/lib/f1-seasons'

const EASE = [0.16, 1, 0.3, 1] as const

const texture = (dark: boolean) =>
  dark
    ? `repeating-linear-gradient(115deg, rgba(0,0,0,0.10) 0 3px, transparent 3px 26px),
       repeating-linear-gradient(115deg, rgba(0,0,0,0.05) 0 14px, transparent 14px 60px),
       repeating-linear-gradient(295deg, rgba(255,255,255,0.07) 0 2px, transparent 2px 42px)`
    : `repeating-linear-gradient(115deg, rgba(255,255,255,0.09) 0 3px, transparent 3px 26px),
       repeating-linear-gradient(115deg, rgba(0,0,0,0.10) 0 14px, transparent 14px 60px),
       repeating-linear-gradient(295deg, rgba(255,255,255,0.06) 0 2px, transparent 2px 42px)`

/** Podium card wrapper — links to a detail page when one exists (2026). */
function PodiumShell({ href, children }: { href: string | null; children: React.ReactNode }) {
  if (!href) return <>{children}</>
  return (
    <Link href={href} style={{ display: 'block', textDecoration: 'none' }}>
      <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 28 }} style={{ cursor: 'pointer' }}>
        {children}
      </motion.div>
    </Link>
  )
}

function PositionMark({ position, ink }: { position: number; ink: string }) {
  const suffix = ['st', 'nd', 'rd'][position - 1] ?? 'th'
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', lineHeight: 1, color: ink }}>
      <span style={{ fontSize: '44px', fontWeight: 700, letterSpacing: '-0.04em' }}>{position}</span>
      <span style={{ fontSize: '15px', fontWeight: 700, textTransform: 'uppercase', marginTop: '5px' }}>{suffix}</span>
    </div>
  )
}

/* ── Podium card: driver ── */
function DriverPodiumCard({ row, big }: { row: SeasonDriverRow; big: boolean }) {
  const dark = isBright(row.colour)
  const ink = dark ? '#15151e' : '#ffffff'
  const inkSoft = dark ? 'rgba(21,21,30,0.72)' : 'rgba(255,255,255,0.78)'

  return (
    <div
      style={{
        position: 'relative',
        background: `linear-gradient(135deg, ${row.colour} 0%, ${row.colour} 55%, rgba(0,0,0,0.28) 160%), ${row.colour}`,
        borderRadius: '14px',
        overflow: 'hidden',
        minHeight: big ? '400px' : '340px',
        boxShadow: '0 18px 44px rgba(0,0,0,0.5)',
      }}
    >
      <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: texture(dark), pointerEvents: 'none' }} />

      {/* Photo — torso crop, right side */}
      {row.photo && (
        <div style={{ position: 'absolute', top: '10%', right: 0, bottom: 0, width: '52%', overflow: 'hidden' }}>
          <Image
            src={row.photo}
            alt={`${row.firstName} ${row.lastName}`}
            fill
            sizes="(max-width: 900px) 80vw, 30vw"
            quality={80}
            style={{ objectFit: 'cover', objectPosition: 'top center' }}
          />
        </div>
      )}

      <div style={{ position: 'absolute', top: '18px', left: '20px', right: row.photo ? '48%' : '20px' }}>
        <PositionMark position={row.position} ink={ink} />
        <div style={{ marginTop: '14px', fontSize: big ? '22px' : '19px', lineHeight: 1.2, color: ink }}>
          <span style={{ fontWeight: 400 }}>{row.firstName}</span>{' '}
          <span style={{ fontWeight: 700 }}>{row.lastName}</span>
        </div>
        <div style={{ marginTop: '6px', fontSize: '13px', fontWeight: 600, color: inkSoft }}>{row.team}</div>
        {row.flag && (
          <span style={{ position: 'relative', display: 'block', width: '32px', height: '23px', borderRadius: '5px', overflow: 'hidden', marginTop: '14px', boxShadow: dark ? '0 0 0 1px rgba(21,21,30,0.25)' : '0 0 0 1px rgba(255,255,255,0.35)' }}>
            <Image src={row.flag} alt="" fill sizes="32px" style={{ objectFit: 'cover' }} />
          </span>
        )}
      </div>

      <div style={{ position: 'absolute', left: '20px', bottom: '16px', display: 'flex', alignItems: 'baseline', gap: '6px', color: ink }}>
        <span style={{ fontSize: big ? '34px' : '28px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>{row.points}</span>
        <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: inkSoft }}>pts</span>
      </div>
    </div>
  )
}

/* ── Podium card: team ── */
function TeamPodiumCard({ row, big }: { row: SeasonTeamRow; big: boolean }) {
  const dark = isBright(row.colour)
  const ink = dark ? '#15151e' : '#ffffff'
  const inkSoft = dark ? 'rgba(21,21,30,0.72)' : 'rgba(255,255,255,0.78)'

  return (
    <div
      style={{
        position: 'relative',
        background: `linear-gradient(135deg, ${row.colour} 0%, ${row.colour} 55%, rgba(0,0,0,0.28) 160%), ${row.colour}`,
        borderRadius: '14px',
        overflow: 'hidden',
        minHeight: big ? '400px' : '340px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 18px 44px rgba(0,0,0,0.5)',
      }}
    >
      <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: texture(dark), pointerEvents: 'none' }} />

      <div style={{ position: 'relative', padding: '18px 20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <PositionMark position={row.position} ink={ink} />
          <div style={{ marginTop: '14px', fontSize: big ? '24px' : '20px', fontWeight: 700, lineHeight: 1.15, color: ink }}>
            {row.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '6px', color: ink }}>
            <span style={{ fontSize: big ? '30px' : '24px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1 }}>{row.points}</span>
            <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: inkSoft }}>pts</span>
          </div>
          <div style={{ marginTop: '12px', fontSize: '13px', fontWeight: 600, lineHeight: 1.7, color: inkSoft }}>
            {row.drivers.slice(0, 2).map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
        </div>
        {row.logo && (
          <span
            style={{
              position: 'relative',
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              flexShrink: 0,
              background: dark ? 'rgba(21,21,30,0.85)' : 'rgba(255,255,255,0.16)',
            }}
          >
            <span style={{ position: 'absolute', inset: '24%' }}>
              <Image src={row.logo} alt="" fill sizes="28px" style={{ objectFit: 'contain' }} />
            </span>
          </span>
        )}
      </div>

      {row.car && (
        <div style={{ position: 'relative', height: big ? '108px' : '88px', margin: '14px 12px 18px' }}>
          <Image
            src={row.car}
            alt={`${row.name} car`}
            fill
            sizes="(max-width: 900px) 90vw, 30vw"
            quality={78}
            style={{ objectFit: 'contain', objectPosition: 'center', filter: 'drop-shadow(0 14px 18px rgba(0,0,0,0.35))' }}
          />
        </div>
      )}
    </div>
  )
}

/* ── Standings list row (P4+) ── */
function StandingsRow({ position, flag, logo, colour, title, subtitle, points, href }: {
  position: number
  flag?: string | null
  logo?: string | null
  colour: string
  title: React.ReactNode
  subtitle: string
  points: number
  href?: string | null
}) {
  const Shell = (href ? Link : 'div') as React.ElementType
  return (
    <Shell
      {...(href ? { href } : {})}
      className="apex-standings-row"
      style={{
        display: 'grid',
        gridTemplateColumns: '48px 6px 1fr auto',
        alignItems: 'center',
        gap: '16px',
        padding: '14px 12px',
        borderTop: '1px solid var(--hairline)',
        textDecoration: 'none',
        cursor: href ? 'pointer' : 'default',
      }}
    >
      <span style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text-muted)' }}>{position}</span>
      <span style={{ width: '4px', height: '30px', borderRadius: '2px', background: colour }} />
      <span style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
        {flag && (
          <span style={{ position: 'relative', width: '26px', height: '19px', borderRadius: '4px', overflow: 'hidden', flexShrink: 0 }}>
            <Image src={flag} alt="" fill sizes="26px" style={{ objectFit: 'cover' }} />
          </span>
        )}
        {logo && (
          <span style={{ position: 'relative', width: '24px', height: '24px', flexShrink: 0 }}>
            <Image src={logo} alt="" fill sizes="24px" style={{ objectFit: 'contain' }} />
          </span>
        )}
        <span style={{ fontSize: '15px', color: 'var(--text-ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {title}
          <span style={{ marginLeft: '10px', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.6px', color: 'var(--text-muted)' }}>
            {subtitle}
          </span>
        </span>
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '16px', fontWeight: 700, color: 'var(--text-ink)' }}>
        <span>
          {points}
          <span style={{ marginLeft: '4px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>pts</span>
        </span>
        {href && <span className="apex-row-arrow" aria-hidden style={{ fontSize: '14px', color: 'var(--text-muted)' }}>→</span>}
      </span>
    </Shell>
  )
}

/* ── Explorer ── */
export function SeasonsExplorer({ seasons }: { seasons: SeasonStandings[] }) {
  const years = seasons.map((s) => s.year)
  const [year, setYear] = useState(years[years.length - 1])
  const [view, setView] = useState<'drivers' | 'teams'>('drivers')
  const season = seasons.find((s) => s.year === year)!

  // Podium order: 2nd — 1st (raised) — 3rd, stacking 1-2-3 on mobile.
  const rows = view === 'drivers' ? season.drivers : season.teams
  const podium = rows.slice(0, 3)
  const rest = rows.slice(3)

  return (
    <div>
      {/* Year selector */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', flexWrap: 'wrap', marginBottom: 'var(--space-md)' }}>
        <div style={{ display: 'flex', gap: '4px' }}>
          {years.map((y) => (
            <button
              key={y}
              onClick={() => setYear(y)}
              style={{
                position: 'relative',
                padding: '10px 16px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontSize: '15px',
                fontWeight: 700,
                letterSpacing: '0.5px',
                color: y === year ? 'var(--text-ink)' : 'var(--text-muted)',
                transition: 'color 0.25s ease',
              }}
            >
              {y}
              {y === year && (
                <motion.span
                  layoutId="season-year"
                  style={{ position: 'absolute', left: '12px', right: '12px', bottom: 0, height: '2px', background: 'var(--color-primary)' }}
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>

        <span aria-hidden style={{ width: '1px', height: '22px', background: 'var(--hairline)' }} />

        {/* Drivers / Teams toggle */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {(['drivers', 'teams'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                position: 'relative',
                padding: '10px 16px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                fontWeight: 700,
                letterSpacing: '1.1px',
                textTransform: 'uppercase',
                color: v === view ? 'var(--text-ink)' : 'var(--text-muted)',
                transition: 'color 0.25s ease',
              }}
            >
              {v}
              {v === view && (
                <motion.span
                  layoutId="season-view"
                  style={{ position: 'absolute', left: '12px', right: '12px', bottom: 0, height: '2px', background: 'var(--color-primary)' }}
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>

        <span style={{ marginLeft: 'auto', fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          {year === 2026 ? `Live · after round ${season.round}` : `Final · ${season.round} rounds`}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${year}-${view}`}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14, transition: { duration: 0.2 } }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {/* Podium — 2nd · 1st (raised) · 3rd */}
          <div className="apex-podium">
            {podium.length === 3 && (
              <>
                {([1, 0, 2] as const).map((idx) => {
                  const row = podium[idx]
                  const href = row.slug
                    ? view === 'drivers' ? `/drivers/${row.slug}` : `/teams/${row.slug}`
                    : null
                  return (
                    // Grid placement (raised champion, mobile order) comes from the class.
                    <div key={idx} className={`apex-podium-${idx + 1}`}>
                      <PodiumShell href={href}>
                        {view === 'drivers'
                          ? <DriverPodiumCard row={row as SeasonDriverRow} big={idx === 0} />
                          : <TeamPodiumCard row={row as SeasonTeamRow} big={idx === 0} />}
                      </PodiumShell>
                    </div>
                  )
                })}
              </>
            )}
          </div>

          {/* The rest of the field */}
          <div style={{ marginTop: 'var(--space-lg)', borderBottom: '1px solid var(--hairline)' }}>
            {view === 'drivers'
              ? (rest as SeasonDriverRow[]).map((r) => (
                  <StandingsRow
                    key={`${r.firstName}-${r.lastName}`}
                    position={r.position}
                    flag={r.flag}
                    colour={r.colour}
                    title={<><span style={{ fontWeight: 400 }}>{r.firstName}</span> <span style={{ fontWeight: 700 }}>{r.lastName}</span></>}
                    subtitle={r.team}
                    points={r.points}
                    href={r.slug ? `/drivers/${r.slug}` : null}
                  />
                ))
              : (rest as SeasonTeamRow[]).map((r) => (
                  <StandingsRow
                    key={r.name}
                    position={r.position}
                    logo={r.logo}
                    colour={r.colour}
                    title={<span style={{ fontWeight: 700 }}>{r.name}</span>}
                    subtitle={r.drivers.slice(0, 2).join(' · ')}
                    points={r.points}
                    href={r.slug ? `/teams/${r.slug}` : null}
                  />
                ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
