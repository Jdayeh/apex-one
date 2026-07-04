import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { CinematicHero } from '@/components/shared/CinematicHero'
import { RaceCard, TestingCard } from '@/components/schedule/RaceCard'
import { SEASON_2026, TESTING_2026, getRaceWinners, raceStatus, formatRange } from '@/lib/f1-schedule'

export const metadata = {
  title: 'Schedule — Apex One',
  description: 'The 2026 Formula 1 race calendar — twenty-two rounds, live winners on every completed race, and what comes next.',
}

// Refresh winners every 30 minutes.
export const revalidate = 1800

function SectionLabel({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <Reveal
      delay={delay}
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
      {children}
    </Reveal>
  )
}

export default async function SchedulePage() {
  const winners = await getRaceWinners()
  const races = SEASON_2026.map((race) => ({
    race,
    status: raceStatus(race),
    winner: winners[race.round],
  }))

  const current = races.find((r) => r.status === 'current')
  const completed = races.filter((r) => r.status === 'completed')
  const ahead = races.filter((r) => r.status !== 'completed')
  const hero = current?.race ?? SEASON_2026[SEASON_2026.length - 1]

  return (
    <div className="page-enter">
      <CinematicHero
        eyebrow={current ? `Next up · Round ${hero.round} · ${hero.circuit}` : 'Season complete'}
        title={hero.name.replace(/ Grand Prix$/, '') + ' Grand Prix.'}
        subtitle={
          current
            ? `${formatRange(hero.start, hero.end)} · ${hero.locality}, ${hero.country}${hero.sprint ? ' — a sprint weekend' : ''}. Twenty-two rounds, five continents, one championship.`
            : 'Twenty-two rounds, five continents, one championship — every flag has fallen.'
        }
        image={hero.image}
        imageAlt={hero.circuit}
        imagePosition="center 60%"
        minHeight="82vh"
      />

      {/* Pre-season */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md) var(--space-xl)' }}>
          <SectionLabel>Where it started · Sakhir, February</SectionLabel>
          <div className="apex-split" style={{ gap: 'var(--space-md)' }}>
            {TESTING_2026.map((session, i) => (
              <Reveal key={session.name} delay={i * 100}>
                <TestingCard session={session} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Completed rounds */}
      <section style={{ background: 'var(--gradient-dark)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <SectionLabel>
            The season so far · Rounds 1–{completed.length ? completed[completed.length - 1].race.round : 0}
          </SectionLabel>
          <div className="apex-cards-grid">
            {completed.map(({ race, status, winner }, i) => (
              <Reveal key={race.round} delay={(i % 3) * 80}>
                <RaceCard race={race} status={status} winner={winner} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Current + upcoming rounds */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <SectionLabel>
            Still to come · {ahead.length} {ahead.length === 1 ? 'round' : 'rounds'}
          </SectionLabel>
          <div className="apex-cards-grid">
            {ahead.map(({ race, status, winner }, i) => (
              <Reveal key={race.round} delay={(i % 3) * 80}>
                <RaceCard race={race} status={status} winner={winner} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section style={{ background: 'var(--gradient-red)', color: 'var(--text-ink)' }}>
        <Reveal style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)', textAlign: 'center' }}>
          <h2 style={{ margin: '0 auto', maxWidth: '20ch', fontSize: 'var(--type-display-xl-size)', fontWeight: 500, letterSpacing: 'var(--type-display-xl-ls)', lineHeight: 1.05 }}>
            Every round tells on the table.
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-xs)', flexWrap: 'wrap', marginTop: 'var(--space-lg)' }}>
            <Button href="/seasons" variant="outline" size="lg">See the standings</Button>
            <Button href="/drivers" variant="outline" size="lg">Meet the drivers</Button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
