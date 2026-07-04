'use client'

type TabsProps = {
  tabs: string[]
  active: string
  onChange: (tab: string) => void
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 0,
        borderBottom: '1px solid var(--hairline)',
      }}
    >
      {tabs.map((tab) => {
        const isActive = tab === active
        return (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'var(--type-nav-size)',
              fontWeight: isActive ? 700 : 600,
              letterSpacing: 'var(--type-nav-ls)',
              textTransform: 'uppercase',
              color: isActive ? 'var(--text-ink)' : 'var(--text-muted)',
              background: 'none',
              border: 'none',
              borderBottom: isActive ? '2px solid var(--color-primary)' : '2px solid transparent',
              padding: '12px 24px',
              cursor: 'pointer',
              transition: 'color 0.18s ease, border-color 0.18s ease',
              marginBottom: '-1px',
            }}
          >
            {tab}
          </button>
        )
      })}
    </div>
  )
}
