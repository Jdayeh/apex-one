import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { SeasonsExplorer } from '@/components/seasons/SeasonsExplorer'
import { getSeasonStandings } from '@/lib/f1-seasons'

export const metadata = {
  title: 'Seasons — Apex One',
  description: 'Championship standings, season by season: 2023 to the live 2026 fight. Drivers and constructors.',
}

// The live season refreshes every 30 minutes; past seasons are cached long-term.
export const revalidate = 1800

const YEARS = [2023, 2024, 2025, 2026]

export default async function SeasonsPage() {
  const results = await Promise.all(YEARS.map((y) => getSeasonStandings(y)))
  const seasons = results.filter((s) => s !== null)

  return (
    <div className="page-enter">
      {/* Title */}
      <section style={{ paddingTop: 'calc(var(--nav-height) + 24px)', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xl) var(--space-md) var(--space-md)' }}>
          <Reveal distance={24}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: 'var(--type-caption-up-size)', fontWeight: 600, letterSpacing: 'var(--type-caption-up-ls)', textTransform: 'uppercase', color: 'var(--text-ink)', marginBottom: 'var(--space-xs)' }}>
              <span style={{ display: 'block', width: '28px', height: '2px', background: 'var(--color-primary)' }} />
              The archive · 2023 to now
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1
              style={{
                margin: 0,
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                color: 'var(--text-ink)',
                fontSize: 'clamp(48px, 8vw, 112px)',
              }}
            >
              Seasons
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Standings explorer */}
      <section>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-lg) var(--space-md) var(--space-xxl)' }}>
          {seasons.length > 0 ? (
            <Reveal delay={120}>
              <SeasonsExplorer seasons={seasons} />
            </Reveal>
          ) : (
            <p style={{ fontSize: 'var(--type-body-md-size)', color: 'var(--text-body)' }}>
              Standings are unavailable right now — try again in a moment.
            </p>
          )}
        </div>
      </section>

      {/* Closing */}
      <section style={{ background: 'var(--gradient-red)', color: 'var(--text-ink)' }}>
        <Reveal style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)', textAlign: 'center' }}>
          <h2 style={{ margin: '0 auto', maxWidth: '18ch', fontSize: 'var(--type-display-xl-size)', fontWeight: 500, letterSpacing: 'var(--type-display-xl-ls)', lineHeight: 1.05 }}>
            The next chapter is being written.
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-xs)', flexWrap: 'wrap', marginTop: 'var(--space-lg)' }}>
            <Button href="/drivers" variant="outline" size="lg">Meet the grid</Button>
            <Button href="/teams" variant="outline" size="lg">The constructors</Button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
