import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { SpecCell } from '@/components/ui/SpecCell'
import { CinematicHero } from '@/components/shared/CinematicHero'
import { ArticleCard, type RegulationArticle } from '@/components/regulations/ArticleCard'

export const metadata = {
  title: 'Regulations — Apex One',
  description: 'The 2026 Formula 1 regulations — new cars, new power units, active aerodynamics and fully sustainable fuel, explained.',
}

const F1 = 'https://www.formula1.com'

const ARTICLES: RegulationArticle[] = [
  {
    title: 'Everything you need to know for 2026',
    description: 'The complete picture of Formula 1’s biggest rules reset in a generation — chassis, engines, aerodynamics and how it all fits together.',
    cta: 'Learn more',
    href: `${F1}/en/latest/article/everything-you-need-to-know-about-the-new-f1-rules-for-2026.48bv0VTxhIlhrQXmxercXk`,
    image: '/images/regulations/everything.webp',
    alt: '2026 Formula 1 car render, halo detail',
  },
  {
    title: 'Key 2026 regulations terms',
    description: 'X-mode, Z-mode, manual override — a plain-language glossary for the new vocabulary the 2026 rules bring with them.',
    cta: 'Learn more',
    href: `${F1}/en/latest/article/explained-the-new-key-terms-for-formula-1s-new-for-2026-rules.3T5BU6TC9quGcIpGzoWkY0`,
    image: '/images/regulations/key-terms.webp',
    alt: 'Steering wheel buttons for boost, overtake and recharge',
  },
  {
    title: 'New looks, new tech, new rules: 2026 car',
    description: 'F1’s official renders of the next-generation car — smaller, lighter and more agile, from every angle.',
    cta: 'See more',
    href: `${F1}/en/latest/article/gallery-new-look-new-tech-new-rules-f1-reveals-renders-of-the-innovative.4DYoUzwNaKhW9aQeeVXJMv`,
    image: '/images/regulations/car-gallery.webp',
    alt: 'Front three-quarter render of the 2026 Formula 1 car',
  },
  {
    title: 'Bottas on how drivers will adapt in 2026',
    description: 'Valtteri Bottas, Jolyon Palmer and Juan Pablo Montoya on what the new cars will demand from the people driving them.',
    cta: 'Watch now',
    href: `${F1}/en/latest/article/watch-palmer-bottas-and-montoya-explain-how-drivers-adapt-to-new-regulations.1CdHaDJo3U3XdQwzhiiD0D`,
    image: '/images/regulations/drivers-adapt.webp',
    alt: '2026 Formula 1 cars on track',
  },
  {
    title: 'F1’s new power units',
    description: 'Nearly half the power now comes from electricity. What the new hybrid numbers actually mean once the lights go out.',
    cta: 'Learn more',
    href: `${F1}/en/latest/article/2026-regulations-explained-all-you-need-to-know-about-f1s-new-power-units.14jfv7a36905uDJDdNyfQd`,
    image: '/images/regulations/power-units.webp',
    alt: 'Steering wheel display showing overtake mode active',
  },
  {
    title: 'F1’s new aerodynamics',
    description: 'Active front and rear wings on cars built to follow closely — what the aero overhaul means for actual racing.',
    cta: 'Learn more',
    href: `${F1}/en/latest/article/2026-regulations-explained-all-you-need-to-know-about-f1s-new-aerodynamics.7IAt0auc32UkCEFE5ypkTB`,
    image: '/images/regulations/aerodynamics.webp',
    alt: 'Aerodynamic detail of the 2026 Formula 1 car',
  },
  {
    title: 'Advanced sustainable fuels',
    description: 'Fully sustainable fuel arrives in 2026 — one of the biggest technical changes, engineered so the racing never feels it.',
    cta: 'Learn more',
    href: `${F1}/en/latest/article/2026-regulations-explained-all-you-need-to-know-about-f1s-advanced.4h53Szn4Z3VsD6rGcR3LtU`,
    image: '/images/regulations/fuels.webp',
    alt: 'Rear view render of the 2026 Formula 1 car',
  },
]

const KEY_CHANGES = [
  { value: '~50', unit: '%', label: 'Of total power now electric' },
  { value: '100', unit: '%', label: 'Advanced sustainable fuel' },
  { value: '−30', unit: 'kg', label: 'Lighter minimum weight' },
  { value: 'X / Z', label: 'Active aero modes' },
  { value: 'MOM', label: 'Manual override for overtaking' },
  { value: '2026', label: 'The season it all lands' },
]

export default function RegulationsPage() {
  return (
    <div className="page-enter">
      <CinematicHero
        eyebrow="The rulebook · 2026"
        title="New rules. New era."
        subtitle="Formula 1's biggest regulations reset in a generation — smaller cars, half-electric power, active aero and fully sustainable fuel. Get up to speed."
        image="/images/regulations/hero.webp"
        imageAlt="Side profile render of the 2026 Formula 1 car in FIA livery"
        imagePosition="center 62%"
        minHeight="82vh"
      />

      {/* Key changes at a glance */}
      <section style={{ borderTop: '1px solid var(--hairline)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <Reveal
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '1.1px',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 'var(--space-lg)',
            }}
          >
            <span style={{ width: '24px', height: '2px', background: 'var(--color-primary)' }} />
            The 2026 reset, at a glance
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(170px, 100%), 1fr))',
              gap: 'var(--space-md) var(--space-sm)',
              borderTop: '1px solid var(--hairline)',
              paddingTop: 'var(--space-lg)',
            }}
          >
            {KEY_CHANGES.map((item, i) => (
              <Reveal key={item.label} delay={i * 70}>
                <SpecCell value={item.value} unit={item.unit} label={item.label} size="sm" highlight={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Article cards */}
      <section style={{ background: 'var(--gradient-dark)' }}>
        <div style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)' }}>
          <Reveal
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '1.1px',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 'var(--space-md)',
            }}
          >
            <span style={{ width: '24px', height: '2px', background: 'var(--color-primary)' }} />
            Deep dives · from formula1.com
          </Reveal>

          <div className="apex-cards-grid">
            {ARTICLES.map((article, i) => (
              <Reveal key={article.href} delay={(i % 3) * 80} style={{ height: '100%' }}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section style={{ background: 'var(--gradient-red)', color: 'var(--text-ink)' }}>
        <Reveal style={{ maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-xxl) var(--space-md)', textAlign: 'center' }}>
          <h2 style={{ margin: '0 auto', maxWidth: '20ch', fontSize: 'var(--type-display-xl-size)', fontWeight: 500, letterSpacing: 'var(--type-display-xl-ls)', lineHeight: 1.05 }}>
            New rules. Same question: who wins?
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-xs)', flexWrap: 'wrap', marginTop: 'var(--space-lg)' }}>
            <Button href="/seasons" variant="outline" size="lg">See the standings</Button>
            <Button href="/race" variant="outline" size="lg">Follow the season</Button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
