'use client'

import { AnimatedNumber } from './AnimatedNumber'

type SpecCellProps = {
  value: string | number
  unit?: string
  label: string
  size?: 'default' | 'sm'
  highlight?: boolean
}

export function SpecCell({ value, unit, label, size = 'default', highlight }: SpecCellProps) {
  const numSize = size === 'sm' ? '44px' : '64px'
  const numLs   = size === 'sm' ? '-1px'  : '-1.6px'

  return (
    <div
      style={{
        padding: 'var(--space-sm) var(--space-xs)',
        borderRight: '1px solid var(--hairline)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        minHeight: size === 'sm' ? '100px' : '120px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '6px',
          flexWrap: 'wrap',
          lineHeight: 1,
          marginBottom: '8px',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: numSize,
            fontWeight: 700,
            letterSpacing: numLs,
            lineHeight: 1,
            color: highlight ? 'var(--color-primary)' : 'var(--text-ink)',
          }}
        >
          <AnimatedNumber value={value} duration={1000} />
        </span>
        {unit && (
          <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '0.2px' }}>
            {unit}
          </span>
        )}
      </div>
      <span
        style={{
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '1.1px',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}
      >
        {label}
      </span>
    </div>
  )
}
