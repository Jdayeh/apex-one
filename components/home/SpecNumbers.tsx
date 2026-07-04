import { Reveal } from '@/components/ui/Reveal'
import { SpecCell } from '@/components/ui/SpecCell'
import { SectionLabel } from '@/components/ui/SectionLabel'

export type SeasonNumbers = {
  round: number
  totalRounds: number
  driverLeader: { name: string; points: number; wins: number }
  teamLeader: { name: string; points: number }
}

// Snapshot fallback (after round 8) if the live fetch fails.
const FALLBACK: SeasonNumbers = {
  round: 8,
  totalRounds: 22,
  driverLeader: { name: 'Antonelli', points: 171, wins: 5 },
  teamLeader: { name: 'Mercedes', points: 302 },
}

export function SpecNumbers({ numbers }: { numbers: SeasonNumbers | null }) {
  const n = numbers ?? FALLBACK

  const cells = [
    { value: n.round, unit: `/ ${n.totalRounds}`, label: 'Current round', highlight: false },
    { value: n.driverLeader.points, unit: 'pts', label: `${n.driverLeader.name} · drivers' lead`, highlight: true },
    { value: n.teamLeader.points, unit: 'pts', label: `${n.teamLeader.name} · constructors' lead`, highlight: false },
    { value: n.driverLeader.wins, unit: 'wins', label: 'For the championship leader', highlight: false },
  ]

  return (
    <section style={{ borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
        <Reveal>
          <SectionLabel>By the numbers · live</SectionLabel>
          <h2
            style={{
              margin: 0,
              fontSize: 'var(--type-display-lg-size)',
              fontWeight: 500,
              letterSpacing: '-0.36px',
              color: 'var(--text-ink)',
            }}
          >
            The season so far
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))',
              borderTop: '1px solid var(--hairline)',
              marginTop: 'var(--space-md)',
            }}
          >
            {cells.map((cell) => (
              <SpecCell key={cell.label} value={cell.value} unit={cell.unit} label={cell.label} highlight={cell.highlight} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
