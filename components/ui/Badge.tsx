type BadgeTone = 'live' | 'info' | 'success' | 'warning' | 'neutral'

const TONE_STYLES: Record<BadgeTone, React.CSSProperties> = {
  live: {
    background: 'var(--color-primary)',
    color: '#fff',
  },
  info: {
    background: 'rgba(76,152,185,0.18)',
    color: 'var(--blue-info)',
    border: '1px solid rgba(76,152,185,0.3)',
  },
  success: {
    background: 'rgba(3,144,74,0.15)',
    color: 'var(--green-success)',
    border: '1px solid rgba(3,144,74,0.3)',
  },
  warning: {
    background: 'rgba(218,41,28,0.12)',
    color: 'var(--apex-red)',
    border: '1px solid rgba(218,41,28,0.25)',
  },
  neutral: {
    background: 'var(--surface-elevated)',
    color: 'var(--text-body)',
    border: '1px solid var(--hairline)',
  },
}

type BadgeProps = {
  tone?: BadgeTone
  children: React.ReactNode
  dot?: boolean
}

export function Badge({ tone = 'neutral', children, dot }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        height: '24px',
        padding: '0 10px',
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '0.8px',
        textTransform: 'uppercase',
        borderRadius: 'var(--radius-full)',
        fontFamily: 'var(--font-sans)',
        ...TONE_STYLES[tone],
      }}
    >
      {tone === 'live' && dot !== false && (
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#fff',
            flexShrink: 0,
            animation: 'apexPulse 1.4s ease-in-out infinite',
          }}
        />
      )}
      {children}
    </span>
  )
}
