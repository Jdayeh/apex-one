import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { ParallaxImage } from '@/components/ui/ParallaxImage'

export function MembershipBand() {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', color: 'var(--text-ink)' }}>
      <ParallaxImage
        src="/images/mono-front.jpg"
        alt="Formula 1 car emerging head-on from darkness, monochrome"
        amplitude={9}
        zoom={1.08}
        sizes="100vw"
        objectPosition="center 30%"
        overlay="linear-gradient(90deg, rgba(160,12,1,0.92) 0%, rgba(218,41,28,0.55) 45%, rgba(0,0,0,0.35) 100%)"
      />
      <div style={{ position: 'relative', maxWidth: 'var(--content-max)', margin: '0 auto', padding: 'var(--space-super) var(--space-md)' }}>
        <Reveal>
          <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '1.1px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)', marginBottom: '14px' }}>
            Apex One+
          </div>
          <h2
            style={{
              margin: 0,
              maxWidth: '20ch',
              fontSize: 'var(--type-display-lg-size)',
              fontWeight: 500,
              letterSpacing: '-0.36px',
              lineHeight: 1.1,
            }}
          >
            Go behind the garage wall.
          </h2>
          <p
            style={{
              margin: 'var(--space-sm) 0 0',
              maxWidth: '54ch',
              fontSize: 'var(--type-body-md-size)',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            Every onboard camera, unedited team radio and live timing for all 24 rounds — wrapped in the Apex One cinematic interface.
          </p>
          <div style={{ marginTop: 'var(--space-lg)' }}>
            <Button href="/about" variant="outline">Discover the vision</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
