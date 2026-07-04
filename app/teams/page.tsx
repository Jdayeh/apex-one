import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { TeamCard } from '@/components/ui/TeamCard'
import { CinematicHero } from '@/components/shared/CinematicHero'
import { F1_TEAMS } from '@/lib/f1-data'
import { getLiveTeamStandings } from '@/lib/f1-live'

export const metadata = {
  title: 'Teams — Apex One',
  description: 'The eleven constructors of the 2026 Formula 1 season — machines, liveries and driver pairings.',
}

// Refresh live standings every 30 minutes.
export const revalidate = 1800

export default async function TeamsPage() {
  const live = await getLiveTeamStandings()
  const teams = [...F1_TEAMS].sort((a, b) => {
    const pa = live?.bySlug[a.slug]?.position ?? parseInt(a.position) ?? 99
    const pb = live?.bySlug[b.slug]?.position ?? parseInt(b.position) ?? 99
    return pa - pb
  })

  return (
    <div className="page-enter">
      <CinematicHero
        eyebrow="The constructors · 2026"
        title="Eleven machines. One grid."
        subtitle="Every championship is two stories — the drivers who race and the teams who build. These are the builders."
        image="/images/cars-monaco.jpg"
        imageAlt="Formula 1 cars streaming through the streets of Monaco"
        imagePosition="center 55%"
        minHeight="72vh"
      />

      {/* Constructors grid */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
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
            All eleven teams · championship order{live ? ` · after round ${live.round}` : ''}
          </Reveal>

          <div className="apex-cards-grid">
            {teams.map((team, i) => (
              <Reveal key={team.slug} delay={(i % 3) * 80}>
                <TeamCard team={team} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section style={{ background: 'var(--gradient-red)', color: 'var(--text-ink)' }}>
        <Reveal style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)', textAlign: 'center' }}>
          <h2 style={{ margin: '0 auto', maxWidth: '20ch', fontSize: 'var(--type-display-xl-size)', fontWeight: 500, letterSpacing: 'var(--type-display-xl-ls)', lineHeight: 1.05 }}>
            Now meet the drivers.
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--space-lg)' }}>
            <Button href="/drivers" variant="outline" size="lg">The 2026 grid</Button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
