import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { SpecCell } from '@/components/ui/SpecCell'
import { F1_DRIVERS, F1_TEAMS } from '@/lib/f1-data'
import { DRIVER_DETAILS } from '@/lib/f1-details'
import { getLiveDriverStandings, getLiveSeasonExtras, slugFamilyKey } from '@/lib/f1-live'
import { flagSrc, isBright } from '@/lib/flags'

// Refresh live standings every 30 minutes.
export const revalidate = 1800

export function generateStaticParams() {
  return F1_DRIVERS.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const driver = F1_DRIVERS.find((d) => d.slug === slug)
  if (!driver) return {}
  return {
    title: `${driver.firstName} ${driver.lastName} — Apex One`,
    description: `${driver.firstName} ${driver.lastName} · ${driver.team} · No. ${driver.number}. Biography, season form and career statistics.`,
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

export default async function DriverPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const driver = F1_DRIVERS.find((d) => d.slug === slug)
  const detail = DRIVER_DETAILS[slug]
  if (!driver || !detail) notFound()

  // Live championship numbers, falling back to the scraped snapshot.
  const [liveStandings, liveExtras] = await Promise.all([getLiveDriverStandings(), getLiveSeasonExtras()])
  const liveDriver = liveStandings?.byFamily[slugFamilyKey(slug)]
  const liveExtra = liveExtras?.drivers[slugFamilyKey(slug)]
  const season = {
    position: liveDriver?.positionLabel ?? detail.season.position,
    points: liveDriver != null ? String(liveDriver.points) : detail.season.points,
    wins: liveDriver != null ? String(liveDriver.wins) : detail.season.wins,
    podiums: liveExtra != null ? String(liveExtra.podiums) : detail.season.podiums,
    poles: liveExtra != null ? String(liveExtra.poles) : detail.season.poles,
  }
  const round = liveStandings?.round

  const team = F1_TEAMS.find((t) => t.slug === driver.teamSlug)
  const accent = driver.teamColour
  const dark = isBright(accent)
  const ink = dark ? '#15151e' : '#ffffff'
  const inkSoft = dark ? 'rgba(21,21,30,0.72)' : 'rgba(255,255,255,0.78)'
  const flag = flagSrc(driver.nationality)
  const [lede, ...rest] = detail.bio

  return (
    <div className="page-enter">
      {/* ── Livery hero ── */}
      <section
        style={{
          position: 'relative',
          minHeight: '92vh',
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
          background: `linear-gradient(150deg, ${accent} 0%, ${accent} 60%, rgba(0,0,0,0.35) 175%), ${accent}`,
          paddingTop: 'calc(var(--nav-height) + 24px)',
        }}
      >
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: texture(dark), pointerEvents: 'none' }} />

        <div
          className="apex-split"
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            padding: '0 var(--space-md)',
            ['--split-cols' as string]: '1.05fr 0.95fr',
            gap: 'var(--space-lg)',
            alignItems: 'end',
          }}
        >
          {/* Identity */}
          <div style={{ paddingBottom: 'var(--space-xxl)' }}>
            <Reveal distance={20}>
              <Link
                href="/drivers"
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
                ← All drivers
              </Link>
            </Reveal>

            <Reveal delay={80}>
              <h1 style={{ margin: 0, lineHeight: 0.95, letterSpacing: '-0.03em', color: ink }}>
                <span style={{ display: 'block', fontSize: 'clamp(32px, 4.5vw, 60px)', fontWeight: 400 }}>
                  {driver.firstName}
                </span>
                <span style={{ display: 'block', fontSize: 'clamp(52px, 8vw, 118px)', fontWeight: 700, textTransform: 'uppercase' }}>
                  {driver.lastName}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', margin: 'var(--space-md) 0 0' }}>
                {flag && (
                  <span style={{ position: 'relative', width: '42px', height: '30px', borderRadius: '6px', overflow: 'hidden', flexShrink: 0, boxShadow: dark ? '0 0 0 1px rgba(21,21,30,0.25)' : '0 0 0 1px rgba(255,255,255,0.35)' }}>
                    <Image src={flag} alt={driver.nationality} fill sizes="42px" style={{ objectFit: 'cover' }} />
                  </span>
                )}
                <span style={{ fontSize: '15px', fontWeight: 600, color: ink }}>{driver.nationality}</span>
                <span aria-hidden style={{ width: '1px', height: '18px', background: inkSoft, opacity: 0.5 }} />
                <Link href={`/teams/${driver.teamSlug}`} style={{ fontSize: '15px', fontWeight: 700, color: ink, textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                  {driver.team}
                </Link>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div
                style={{
                  marginTop: 'var(--space-md)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(56px, 6vw, 88px)',
                  fontWeight: 700,
                  fontStyle: 'italic',
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  color: ink,
                }}
              >
                {driver.number}
              </div>
            </Reveal>
          </div>

          {/* Portrait — close torso crop with the number standing behind it */}
          <Reveal delay={150} distance={64} style={{ position: 'relative', height: 'min(76vh, 760px)', alignSelf: 'end' }}>
            {/* Giant number behind the driver */}
            <div
              aria-hidden
              style={{
                position: 'absolute',
                top: '48%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(300px, 34vw, 560px)',
                fontWeight: 700,
                fontStyle: 'italic',
                letterSpacing: '-0.06em',
                lineHeight: 1,
                color: dark ? 'rgba(21,21,30,0.20)' : 'rgba(255,255,255,0.22)',
                userSelect: 'none',
                pointerEvents: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              {driver.number}
            </div>
            {/* Cover crop pulls the driver in close, like the broadcast card */}
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
              <Image
                src={driver.photo}
                alt={`${driver.firstName} ${driver.lastName}`}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 45vw"
                quality={88}
                style={{ objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Season 2026 ── */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
              <span style={{ width: '24px', height: '2px', background: accent }} />
              2026 season{round ? ` · after round ${round}` : ''}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', borderTop: '1px solid var(--hairline)' }}>
              <SpecCell value={season.position} label="Standings" highlight />
              <SpecCell value={season.points} unit="pts" label="Points" />
              <SpecCell value={season.wins} label="Wins" />
              <SpecCell value={season.podiums} label="Podiums" />
              <SpecCell value={season.poles} label="Poles" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Career ── */}
      <section style={{ background: 'var(--gradient-dark)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
              <span style={{ width: '24px', height: '2px', background: accent }} />
              Career
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', borderTop: '1px solid var(--hairline)' }}>
              <SpecCell value={detail.career.gpsEntered} label="Grands Prix" />
              <SpecCell value={detail.career.careerPoints} label="Career points" />
              <SpecCell value={detail.career.podiums} label="Podiums" />
              <SpecCell value={detail.career.poles} label="Pole positions" />
              <SpecCell value={detail.career.championships} label="World titles" highlight />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Biography ── */}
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
          {/* Facts rail */}
          <Reveal>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>
              <span style={{ width: '24px', height: '2px', background: accent }} />
              Biography
            </div>
            <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
              {[
                ['Date of birth', detail.career.dob],
                ['Place of birth', detail.career.pob],
                ['Nationality', driver.nationality],
                ['Highest race finish', detail.career.highestFinish],
              ].filter(([, v]) => v).map(([label, value]) => (
                <div key={label} style={{ borderTop: '1px solid var(--hairline)', paddingTop: '12px' }}>
                  <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    {label}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-ink)' }}>{value}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Bio text */}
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

      {/* ── Team band ── */}
      {team && (
        <section style={{ position: 'relative', overflow: 'hidden', background: `linear-gradient(135deg, ${accent} 0%, ${accent} 60%, rgba(0,0,0,0.3) 170%), ${accent}` }}>
          <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: texture(dark), pointerEvents: 'none' }} />
          <div
            className="apex-split"
            style={{
              position: 'relative',
              maxWidth: 'var(--content-max)',
              margin: '0 auto',
              padding: 'var(--space-xxl) var(--space-md)',
              gap: 'var(--space-lg)',
              alignItems: 'center',
            }}
          >
            <Reveal>
              <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: inkSoft, marginBottom: '12px' }}>
                Drives for
              </div>
              <div style={{ fontSize: 'var(--type-display-lg-size)', fontWeight: 700, letterSpacing: '-0.36px', lineHeight: 1.05, color: ink, marginBottom: 'var(--space-md)' }}>
                {team.name}
              </div>
              <Button href={`/teams/${team.slug}`} variant={dark ? 'primary' : 'outline'}>Explore the team</Button>
            </Reveal>
            <Reveal delay={120} style={{ position: 'relative', height: '140px' }}>
              <Image
                src={team.car}
                alt={`${team.name} 2026 car`}
                fill
                sizes="(max-width: 900px) 90vw, 45vw"
                quality={80}
                style={{ objectFit: 'contain', objectPosition: 'center', filter: 'drop-shadow(0 16px 20px rgba(0,0,0,0.35))' }}
              />
            </Reveal>
          </div>
        </section>
      )}
    </div>
  )
}
