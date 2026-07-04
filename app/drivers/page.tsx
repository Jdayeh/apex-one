import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SpecCell } from '@/components/ui/SpecCell'
import { DriverCard } from '@/components/ui/DriverCard'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { CinematicHero } from '@/components/shared/CinematicHero'
import { F1_DRIVERS } from '@/lib/f1-data'
import { getLiveDriverStandings, slugFamilyKey } from '@/lib/f1-live'
import Image from 'next/image'

export const metadata = {
  title: 'Drivers — Apex One',
  description: 'The 2026 Formula 1 grid. Twenty-two drivers, eleven teams — character first, lap times later.',
}

// Refresh live standings every 30 minutes.
export const revalidate = 1800

export default async function DriversPage() {
  const live = await getLiveDriverStandings()
  const drivers = F1_DRIVERS
    .map((d) => {
      const l = live?.byFamily[slugFamilyKey(d.slug)]
      return {
        ...d,
        points: l?.points ?? d.points,
        position: l?.positionLabel ?? d.position,
        sortPos: l?.position ?? parseInt(d.position) ?? 99,
      }
    })
    .sort((a, b) => a.sortPos - b.sortPos)
  const LEADER = drivers[0]

  return (
    <div className="page-enter">
      <CinematicHero
        eyebrow="The grid · 2026"
        title="The grid, in character."
        subtitle="Twenty-two drivers. Eleven teams. Meet them the way the camera does — character first, lap times later."
        image="/images/driver-portrait.jpg"
        imageAlt="Formula 1 driver in scarlet race suit and helmet, waiting in the garage"
        imagePosition="66% 40%"
        minHeight="78vh"
      />

      {/* Championship leader spotlight */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div
          className="apex-split"
          style={{
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            padding: 'var(--space-super) var(--space-md)',
            ['--split-cols' as string]: '0.85fr 1fr',
            gap: 'var(--space-xl)',
            alignItems: 'stretch',
          }}
        >
          {/* Portrait slot — track photo behind, leader cutout in front */}
          <Reveal
            style={{
              position: 'relative',
              minHeight: '520px',
              background: 'var(--surface-elevated)',
              overflow: 'hidden',
            }}
          >
            <ParallaxImage
              src="/images/night-yellow.jpg"
              alt="Bodywork edged in light, waiting in the dark"
              amplitude={8}
              zoom={1.08}
              sizes="(max-width: 768px) 100vw, 45vw"
              objectPosition="center 40%"
              overlay={`linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.95) 100%), radial-gradient(110% 80% at 50% 8%, ${LEADER.teamColour}2e, transparent 62%)`}
            />

            {/* Ghost number */}
            <div
              style={{
                position: 'absolute',
                top: 'var(--space-sm)',
                right: 'var(--space-md)',
                fontFamily: 'var(--font-sans)',
                fontSize: '160px',
                fontWeight: 700,
                letterSpacing: '-1.6px',
                lineHeight: 1,
                color: 'rgba(255,255,255,0.18)',
                userSelect: 'none',
              }}
            >
              {LEADER.number}
            </div>

            {/* Leader cutout — close torso crop, like the driver page heroes */}
            <div style={{ position: 'absolute', left: '6%', right: '6%', top: '9%', bottom: 0, overflow: 'hidden' }}>
              <Image
                src={LEADER.photo}
                alt={`${LEADER.firstName} ${LEADER.lastName}`}
                fill
                sizes="(max-width: 768px) 90vw, 42vw"
                quality={85}
                style={{ objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>

            {/* Badge */}
            <div style={{ position: 'absolute', left: 'var(--space-md)', bottom: 'var(--space-md)' }}>
              <Badge tone="live">Championship leader</Badge>
            </div>
          </Reveal>

          {/* Driver info */}
          <Reveal
            delay={120}
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xxs)', marginBottom: 'var(--space-sm)' }}>
              <span style={{ width: '3px', height: '16px', background: 'var(--color-primary)' }} />
              <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                {LEADER.team} · No. {LEADER.number} · {LEADER.nationality}
              </span>
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(44px, 5.5vw, 84px)',
                fontWeight: 500,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                color: 'var(--text-ink)',
              }}
            >
              {LEADER.firstName}
              <br />
              {LEADER.lastName}
            </h2>

            <p
              style={{
                margin: 'var(--space-md) 0 0',
                maxWidth: '44ch',
                fontSize: 'var(--type-title-sm-size)',
                lineHeight: 1.7,
                color: 'var(--text-body)',
              }}
            >
              The 2026 championship leader — carrying {LEADER.team} at the front of the field,
              with the number every rival on this grid is chasing.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 'var(--space-sm)',
                borderTop: '1px solid var(--hairline)',
                marginTop: 'var(--space-lg)',
                paddingTop: 'var(--space-sm)',
              }}
            >
              <SpecCell value={LEADER.points} unit="pts" label="Season points" size="sm" highlight />
              <SpecCell value={LEADER.position} label="Standings" size="sm" />
              <SpecCell value={LEADER.number} label="Car number" size="sm" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Full grid — all 22 drivers, championship order */}
      <section style={{ background: 'var(--gradient-dark)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <Reveal
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '1.1px',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 'var(--space-md)',
            }}
          >
            <span style={{ width: '24px', height: '2px', background: 'var(--color-primary)' }} />
            The full grid · championship order{live ? ` · after round ${live.round}` : ''}
          </Reveal>

          <div className="apex-cards-grid">
            {drivers.map((driver, i) => (
              <Reveal key={driver.slug} delay={(i % 3) * 80}>
                <DriverCard driver={driver} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section style={{ background: 'var(--gradient-red)', color: 'var(--text-ink)' }}>
        <Reveal style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)', textAlign: 'center' }}>
          <h2 style={{ margin: '0 auto', maxWidth: '20ch', fontSize: 'var(--type-display-xl-size)', fontWeight: 500, letterSpacing: 'var(--type-display-xl-ls)', lineHeight: 1.05 }}>
            Twenty-two stories, one championship.
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-xs)', flexWrap: 'wrap', marginTop: 'var(--space-lg)' }}>
            <Button href="/teams" variant="outline" size="lg">Meet the teams</Button>
            <Button href="/seasons" variant="outline" size="lg">Replay the seasons</Button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
