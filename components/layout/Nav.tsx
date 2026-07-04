'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { ApexMark } from '@/components/ui/ApexMark'
import { Button } from '@/components/ui/Button'
import { F1_DRIVERS, F1_TEAMS } from '@/lib/f1-data'
import { isBright } from '@/lib/flags'

const NAV_LINKS = [
  { label: 'Schedule', href: '/race' },
  { label: 'Drivers', href: '/drivers', mega: 'drivers' as const },
  { label: 'Teams', href: '/teams', mega: 'teams' as const },
  { label: 'Seasons', href: '/seasons' },
  { label: 'Regulations', href: '/regulations' },
  { label: 'About', href: '/about' },
]

const EASE = [0.16, 1, 0.3, 1] as const

const DRIVERS_AZ = [...F1_DRIVERS].sort((a, b) => a.lastName.localeCompare(b.lastName))
const TEAMS_AZ = [...F1_TEAMS].sort((a, b) => a.name.localeCompare(b.name))

type MegaKey = 'drivers' | 'teams' | null

function DriversMega() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
        gap: '4px 32px',
      }}
    >
      {DRIVERS_AZ.map((d, i) => (
        <motion.div
          key={d.slug}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.012, duration: 0.35, ease: EASE }}
        >
          <Link
            href={`/drivers/${d.slug}`}
            className="apex-mega-item"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '8px 10px',
              borderRadius: '10px',
              textDecoration: 'none',
            }}
          >
            <span
              style={{
                position: 'relative',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: d.teamColour,
                overflow: 'hidden',
                flexShrink: 0,
              }}
            >
              <Image
                src={d.photo}
                alt=""
                fill
                sizes="40px"
                quality={70}
                style={{ objectFit: 'cover', objectPosition: 'top center', transform: 'scale(1.15)', transformOrigin: 'top' }}
              />
            </span>
            <span style={{ fontSize: '14px', letterSpacing: '0.2px', color: 'var(--text-ink)', whiteSpace: 'nowrap' }}>
              <span style={{ fontWeight: 400 }}>{d.firstName}</span>{' '}
              <span style={{ fontWeight: 700, textTransform: 'uppercase' }}>{d.lastName}</span>
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}

function TeamsMega() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '12px',
      }}
    >
      {TEAMS_AZ.map((t, i) => {
        const dark = isBright(t.colour)
        return (
          <motion.div
            key={t.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.025, duration: 0.35, ease: EASE }}
          >
            <Link
              href={`/teams/${t.slug}`}
              className="apex-mega-tile"
              style={{
                display: 'block',
                padding: '12px 14px 10px',
                borderRadius: '12px',
                textDecoration: 'none',
                background: `linear-gradient(100deg, ${t.colour}26 0%, rgba(255,255,255,0.03) 70%)`,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span
                  style={{
                    position: 'relative',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: t.colour,
                    flexShrink: 0,
                  }}
                >
                  <span style={{ position: 'absolute', inset: '22%', filter: dark ? 'invert(1) brightness(0.25)' : 'none' }}>
                    <Image src={t.logo} alt="" fill sizes="24px" style={{ objectFit: 'contain' }} />
                  </span>
                </span>
                <span style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.3px', color: 'var(--text-ink)' }}>
                  {t.name}
                </span>
              </span>
              <span className="apex-mega-car" style={{ position: 'relative', display: 'block', height: '56px' }}>
                <Image src={t.car} alt="" fill sizes="220px" quality={70} style={{ objectFit: 'contain', objectPosition: 'left center' }} />
              </span>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mega, setMega] = useState<MegaKey>(null)
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 48)
      // Hide when scrolling down past the hero, return on any upward intent.
      if (y > lastY + 4 && y > 320) setHidden(true)
      else if (y < lastY - 4) setHidden(false)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on navigation and lock scroll while the overlay is open.
  useEffect(() => { setMenuOpen(false); setMega(null) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const solidBar = scrolled || mega !== null

  return (
    <>
      <motion.nav
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: hidden && !menuOpen && !mega ? '-110%' : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        onMouseLeave={() => setMega(null)}
        style={{
          position: 'fixed',
          top: '2px',
          left: 0,
          right: 0,
          zIndex: 110,
          height: 'var(--nav-height)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-xl)',
          padding: '0 var(--space-md)',
          background: solidBar && !menuOpen ? 'rgba(0,0,0,0.92)' : 'transparent',
          borderBottom: solidBar && !menuOpen ? '1px solid var(--hairline)' : '1px solid transparent',
          backdropFilter: solidBar && !menuOpen ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: solidBar && !menuOpen ? 'blur(16px)' : 'none',
          transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          onMouseEnter={() => setMega(null)}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}
        >
          <motion.div whileHover={{ scale: 1.08 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
            <ApexMark size={22} />
          </motion.div>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', letterSpacing: '2px', color: 'var(--text-ink)' }}>
            <strong style={{ fontWeight: 700 }}>APEX</strong>
            &nbsp;
            <span style={{ fontWeight: 400 }}>ONE</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="apex-only-desktop" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', flex: 1, height: '100%' }}>
          {NAV_LINKS.map((link, i) => {
            const active = mounted && (pathname === link.href || (link.mega && pathname.startsWith(link.href + '/')))
            return (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 + 0.2, duration: 0.5 }}
                onMouseEnter={() => setMega(link.mega ?? null)}
                style={{ height: '100%', display: 'flex', alignItems: 'center' }}
              >
                <Link
                  href={link.href}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--type-nav-size)',
                    fontWeight: 'var(--type-nav-weight)',
                    letterSpacing: 'var(--type-nav-ls)',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    color: active || mega === link.mega ? '#fff' : 'var(--text-body)',
                    paddingBottom: '4px',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {link.label}
                  {link.mega && (
                    <motion.span
                      animate={{ rotate: mega === link.mega ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      style={{ display: 'inline-block', fontSize: '9px', lineHeight: 1 }}
                    >
                      ▼
                    </motion.span>
                  )}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: '2px',
                        background: 'var(--color-primary)',
                      }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Desktop CTA */}
        <motion.div
          className="apex-only-desktop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onMouseEnter={() => setMega(null)}
          style={{ flexShrink: 0 }}
        >
          <Button href="/seasons" variant="primary" size="sm">Enter the Season</Button>
        </motion.div>

        {/* Mobile burger */}
        <button
          className="apex-only-mobile"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          style={{
            marginLeft: 'auto',
            width: '44px',
            height: '44px',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '7px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          <motion.span
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 4.5 : 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{ display: 'block', width: '24px', height: '2px', background: '#fff' }}
          />
          <motion.span
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -4.5 : 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{ display: 'block', width: '24px', height: '2px', background: '#fff' }}
          />
        </button>

        {/* Mega dropdown — lives inside the nav so hover continuity holds */}
        <AnimatePresence>
          {mega && (
            <motion.div
              key={mega}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
              transition={{ duration: 0.35, ease: EASE }}
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                background: 'rgba(5,5,5,0.97)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderBottom: '1px solid var(--hairline)',
                boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
                maxHeight: 'calc(100vh - var(--nav-height) - 2px)',
                overflowY: 'auto',
              }}
            >
              <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-md) var(--space-md) var(--space-lg)' }}>
                {mega === 'drivers' ? <DriversMega /> : <TeamsMega />}
                <div style={{ marginTop: 'var(--space-sm)', paddingTop: 'var(--space-sm)', borderTop: '1px solid var(--hairline)' }}>
                  <Link
                    href={mega === 'drivers' ? '/drivers' : '/teams'}
                    className="apex-link"
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      letterSpacing: '1.1px',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      color: 'var(--text-ink)',
                    }}
                  >
                    {mega === 'drivers' ? 'All drivers' : 'All teams'} <span className="apex-link-arrow">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.25, duration: 0.3 } }}
            transition={{ duration: 0.35 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 105,
              background: '#000',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: 'var(--space-xl) var(--space-md)',
            }}
          >
            {/* Red atmosphere */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(90% 60% at 50% 110%, rgba(218,41,28,0.18), transparent 60%)',
                pointerEvents: 'none',
              }}
            />
            <nav style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {NAV_LINKS.map((link, i) => {
                const active = pathname === link.href
                return (
                  <div key={link.href} style={{ overflow: 'hidden' }}>
                    <motion.div
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '110%', transition: { delay: (NAV_LINKS.length - i) * 0.03, duration: 0.3, ease: EASE } }}
                      transition={{ delay: i * 0.07 + 0.1, duration: 0.7, ease: EASE }}
                    >
                      <Link
                        href={link.href}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'baseline',
                          gap: '14px',
                          textDecoration: 'none',
                          fontFamily: 'var(--font-sans)',
                          fontSize: 'clamp(36px, 9vw, 56px)',
                          fontWeight: 500,
                          letterSpacing: '-0.03em',
                          lineHeight: 1.15,
                          color: active ? 'var(--color-primary)' : 'var(--text-ink)',
                        }}
                      >
                        <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', color: 'var(--text-muted)' }}>
                          0{i + 1}
                        </span>
                        {link.label}
                      </Link>
                    </motion.div>
                  </div>
                )
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
              style={{ position: 'relative', marginTop: 'var(--space-lg)' }}
            >
              <Button href="/seasons" variant="primary" size="lg">Enter the Season</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
