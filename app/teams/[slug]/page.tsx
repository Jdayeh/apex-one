import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/ui/Reveal'
import { SpecCell } from '@/components/ui/SpecCell'
import { DriverCard } from '@/components/ui/DriverCard'
import { F1_DRIVERS, F1_TEAMS } from '@/lib/f1-data'
import { TEAM_DETAILS } from '@/lib/f1-details'
import { getLiveTeamStandings } from '@/lib/f1-live'
import { isBright } from '@/lib/flags'

// Refresh live standings every 30 minutes.
export const revalidate = 1800

export function generateStaticParams() {
  return F1_TEAMS.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const team = F1_TEAMS.find((t) => t.slug === slug)
  if (!team) return {}
  return {
    title: `${team.name} — Apex One`,
    description: `${team.fullName}. Team profile, 2026 season form and drivers.`,
  }
}

const texture = (dark: boolean) =>
  dark
    ? `repeating-linear-gradient(115deg, rgba(0,0,0,0.10) 0 3px, transparent 3px 26px),
       repeating-linear-gradient(115deg, rgba(0,0,0,0.05) 0 14px, transparent 14px 60px),
       repeating-linear-gradient(295deg, rgba(255,255,255,0.07) 0 2px, transparent 2px 42px)`
    : `repeating-linear-gradient(115deg, rgba(255,255,255,0.09) 0 3px, transparent 3px 26px),
       repeating-linear-gradient(115deg, rgba(0,0,0,0.10) 0 14px, transparent 14px 60px),
       repeating-linear-gradient(295deg, rgba(255,255,255,0.06) 0 2px, transparent 2px 42px)`

export default async function TeamPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const team = F1_TEAMS.find((t) => t.slug === slug)
  const detail = TEAM_DETAILS[slug]
  if (!team || !detail) notFound()

  // Live constructor standings, falling back to the scraped snapshot.
  const live = await getLiveTeamStandings()
  const liveTeam = live?.bySlug[slug]
  const standing = {
    position: liveTeam?.positionLabel ?? team.position,
    points: liveTeam?.points ?? team.points,
  }
  const round = live?.round

  const teamDrivers = F1_DRIVERS.filter((d) => d.teamSlug === slug)
  const accent = team.colour
  const dark = isBright(accent)
  const ink = dark ? '#15151e' : '#ffffff'
  const inkSoft = dark ? 'rgba(21,21,30,0.72)' : 'rgba(255,255,255,0.78)'
  const [lede, ...rest] = detail.profile

  const FACTS: [string, string][] = [
    ['Base', team.base],
    ['Team chief', team.teamChief],
    ['Technical chief', team.technicalChief],
    ['Chassis', team.chassis],
    ['Power unit', team.powerUnit],
    ['First entry', team.firstEntry],
  ]

  return (
    <div className="page-enter">
      {/* ── Livery hero ── */}
      <section
        style={{
          position: 'relative',
          minHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          overflow: 'hidden',
          background: `linear-gradient(150deg, ${accent} 0%, ${accent} 60%, rgba(0,0,0,0.35) 175%), ${accent}`,
          paddingTop: 'calc(var(--nav-height) + 24px)',
        }}
      >
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: texture(dark), pointerEvents: 'none' }} />

        <div style={{ position: 'relative', width: '100%', maxWidth: 'var(--content-max)', margin: '0 auto', padding: '0 var(--space-md)' }}>
          <Reveal distance={20}>
            <Link
              href="/teams"
              style={{
                display: 'inline-block',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '1.1px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: inkSoft,
                marginBottom: 'var(--space-lg)',
              }}
            >
              ← All teams
            </Link>
          </Reveal>

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
            <div>
              <Reveal delay={60}>
                <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: inkSoft, marginBottom: '10px' }}>
                  {team.fullName}
                </div>
              </Reveal>
              <Reveal delay={120}>
                <h1
                  style={{
                    margin: 0,
                    fontSize: 'clamp(48px, 8vw, 116px)',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    lineHeight: 0.95,
                    textTransform: 'uppercase',
                    color: ink,
                    maxWidth: '14ch',
                  }}
                >
                  {team.name}
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', margin: 'var(--space-md) 0 0' }}>
                  <span style={{ fontSize: '15px', fontWeight: 700, color: ink }}>{standing.position}</span>
                  <span style={{ fontSize: '15px', fontWeight: 600, color: inkSoft }}>· {standing.points} pts</span>
                  <span aria-hidden style={{ width: '1px', height: '18px', background: inkSoft, opacity: 0.5 }} />
                  <span style={{ fontSize: '15px', fontWeight: 600, color: inkSoft }}>{team.drivers.join(' · ')}</span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={160}>
              <div style={{ position: 'relative', width: '110px', height: '84px', filter: dark ? 'invert(1) brightness(0.2)' : 'none' }}>
                <Image src={team.logo} alt={`${team.name} logo`} fill sizes="110px" style={{ objectFit: 'contain', objectPosition: 'top right' }} />
              </div>
            </Reveal>
          </div>

          {/* The car — full width of the content column */}
          <Reveal delay={240} distance={64} style={{ position: 'relative', height: 'clamp(160px, 26vw, 320px)', margin: 'var(--space-xl) 0 var(--space-xxl)' }}>
            <Image
              src={team.car}
              alt={`${team.name} 2026 car`}
              fill
              priority
              sizes="(max-width: 900px) 95vw, 1200px"
              quality={85}
              style={{ objectFit: 'contain', objectPosition: 'center bottom', filter: 'drop-shadow(0 24px 28px rgba(0,0,0,0.4))' }}
            />
          </Reveal>
        </div>
      </section>

      {/* ── In profile facts ── */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
              <span style={{ width: '24px', height: '2px', background: accent }} />
              In profile
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: 'var(--space-md)', borderTop: '1px solid var(--hairline)', paddingTop: 'var(--space-md)' }}>
              {FACTS.filter(([, v]) => v).map(([label, value]) => (
                <div key={label}>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    {label}
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 600, lineHeight: 1.4, color: 'var(--text-ink)' }}>{value}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ background: 'var(--gradient-dark)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
              <span style={{ width: '24px', height: '2px', background: accent }} />
              By the numbers{round ? ` · after round ${round}` : ''}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', borderTop: '1px solid var(--hairline)' }}>
              <SpecCell value={standing.position} label="2026 standings" highlight />
              <SpecCell value={standing.points} unit="pts" label="2026 points" />
              <SpecCell value={detail.career.championships} label="World titles" />
              <SpecCell value={detail.career.podiums} label="Podiums" />
              <SpecCell value={detail.career.poles} label="Pole positions" />
              <SpecCell value={detail.career.gpsEntered} label="Grands Prix" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Team profile ── */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div
          className="apex-split"
          style={{
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            padding: 'var(--space-super) var(--space-md)',
            ['--split-cols' as string]: '0.55fr 1.45fr',
            gap: 'var(--space-xl)',
            alignItems: 'start',
          }}
        >
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              <span style={{ width: '24px', height: '2px', background: accent }} />
              Team profile
            </div>
          </Reveal>

          <div>
            <Reveal delay={100}>
              <p style={{ margin: 0, fontSize: 'var(--type-display-md-size)', fontWeight: 400, lineHeight: 1.45, color: 'var(--text-ink)', maxWidth: '58ch' }}>
                {lede}
              </p>
            </Reveal>
            {rest.map((para, i) => (
              <Reveal key={i} delay={60}>
                <p style={{ margin: 'var(--space-sm) 0 0', fontSize: '15px', lineHeight: 1.75, color: 'var(--text-body)', maxWidth: '68ch' }}>
                  {para}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Race drivers ── */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
              <span style={{ width: '24px', height: '2px', background: accent }} />
              Race drivers
            </div>
          </Reveal>
          <div className="apex-cards-grid" style={{ maxWidth: '820px' }}>
            {teamDrivers.map((driver, i) => (
              <Reveal key={driver.slug} delay={i * 100}>
                <DriverCard driver={driver} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
