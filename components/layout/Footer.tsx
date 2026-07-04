import Link from 'next/link'
import { ApexMark } from '@/components/ui/ApexMark'

const LINKS = [
  { label: 'Schedule', href: '/race' },
  { label: 'Drivers', href: '/drivers' },
  { label: 'Teams', href: '/teams' },
  { label: 'Seasons', href: '/seasons' },
  { label: 'Regulations', href: '/regulations' },
  { label: 'About', href: '/about' },
]

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--hairline)', background: 'var(--surface-canvas)' }}>
      <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xl) var(--space-md)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <ApexMark size={22} />
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', letterSpacing: '2px', color: 'var(--text-ink)' }}>
              <strong style={{ fontWeight: 700 }}>APEX</strong>
              &nbsp;
              <span style={{ fontWeight: 400 }}>ONE</span>
            </span>
          </Link>
          <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="apex-link"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'var(--type-nav-size)',
                  fontWeight: 'var(--type-nav-weight)',
                  letterSpacing: 'var(--type-nav-ls)',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  color: 'var(--text-body)',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-md)',
            flexWrap: 'wrap',
            marginTop: 'var(--space-xl)',
            paddingTop: 'var(--space-md)',
            borderTop: '1px solid var(--hairline)',
          }}
        >
          <span style={{ fontSize: 'var(--type-caption-size)', color: 'var(--text-muted)' }}>
            © 2026 Apex One — an original cinematic Formula 1 concept.
          </span>
          <span style={{ fontSize: 'var(--type-caption-size)', color: 'var(--text-muted-soft)' }}>
            Designed &amp; built by{' '}
            <strong style={{ fontWeight: 700, color: 'var(--text-ink)', letterSpacing: '0.3px' }}>
              Zaid Jdayeh
            </strong>
          </span>
        </div>
      </div>
    </footer>
  )
}
