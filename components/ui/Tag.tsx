export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height: '34px',
        padding: '0 14px',
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.8px',
        textTransform: 'uppercase',
        fontFamily: 'var(--font-sans)',
        color: 'var(--text-body)',
        background: 'var(--surface-elevated)',
        border: '1px solid var(--hairline)',
        borderRadius: 'var(--radius-none)',
      }}
    >
      {children}
    </span>
  )
}
