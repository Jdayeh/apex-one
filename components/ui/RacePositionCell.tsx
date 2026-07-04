type RacePositionCellProps = {
  position: number
  driver: string
  team: string
  gap?: string
}

const POSITION_COLORS: Record<number, string> = {
  1: 'var(--color-primary)',
  2: '#aaa',
  3: '#c89a2e',
}

export function RacePositionCell({ position, driver, team, gap }: RacePositionCellProps) {
  const posColor = POSITION_COLORS[position] || 'var(--text-muted)'

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-sm)',
        padding: 'var(--space-sm) 0',
        borderBottom: '1px solid var(--hairline)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '36px',
          fontWeight: 700,
          letterSpacing: '-1px',
          lineHeight: 1,
          color: posColor,
          minWidth: '52px',
          flexShrink: 0,
        }}
      >
        P{position}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-ink)', letterSpacing: '-0.2px', lineHeight: 1.2 }}>
          {driver}
        </div>
        <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.8px', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '4px' }}>
          {team}
        </div>
      </div>
      {gap && (
        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-body)', flexShrink: 0 }}>
          {gap}
        </span>
      )}
    </div>
  )
}
