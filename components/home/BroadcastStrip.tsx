import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'
import type { LatestSession } from '@/lib/f1-live'

// Snapshot fallback (Austria, round 8) if the live fetch fails.
const FALLBACK: LatestSession = {
  kind: 'Race',
  raceName: 'Austrian Grand Prix',
  round: 8,
  rows: [
    { label: 'Winner', time: '1:26:37.979', driver: 'Russell' },
    { label: 'P2', time: '+1.611', driver: 'Verstappen' },
    { label: 'P3', time: '+1.986', driver: 'Antonelli' },
  ],
}

export function BroadcastStrip({ session }: { session: LatestSession | null }) {
  const s = session ?? FALLBACK

  return (
    <section
      style={{
        background: 'var(--surface-elevated)',
        borderTop: '1px solid var(--hairline)',
        borderBottom: '1px solid var(--hairline)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-max)',
          margin: '0 auto',
          padding: '20px var(--space-md)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-md)',
          flexWrap: 'wrap',
        }}
      >
        <Badge tone="live">{`Round ${s.round} · ${s.kind}`}</Badge>

        <span
          style={{
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.4px',
            color: 'var(--text-ink)',
          }}
        >
          {s.raceName}
        </span>

        <div style={{ display: 'flex', gap: 'var(--space-xl)', flexWrap: 'wrap' }}>
          {s.rows.map((item) => (
            <div key={item.label} style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                {item.label}
              </span>
              <span style={{ fontSize: '15px', color: 'var(--text-ink)', marginTop: '2px' }}>
                <strong style={{ fontWeight: 700 }}>{item.time}</strong>{' '}
                <span style={{ color: 'var(--text-body)' }}>{item.driver}</span>
              </span>
            </div>
          ))}
        </div>

        <Link
          href="/race"
          className="apex-link"
          style={{
            marginLeft: 'auto',
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '0.65px',
            textTransform: 'uppercase',
            color: 'var(--text-ink)',
            textDecoration: 'none',
          }}
        >
          See the schedule <span className="apex-link-arrow">→</span>
        </Link>
      </div>
    </section>
  )
}
