export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: 'var(--type-caption-up-size)',
        fontWeight: 600,
        letterSpacing: 'var(--type-caption-up-ls)',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
        marginBottom: '14px',
      }}
    >
      <span style={{ width: '24px', height: '2px', background: 'var(--color-primary)', flexShrink: 0 }} />
      {children}
    </div>
  )
}
