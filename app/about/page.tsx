import type { Metadata } from 'next'
import { AboutClient } from './AboutClient'

export const metadata: Metadata = {
  title: 'About — Apex One',
  description: 'Built for the love of the sport.',
}

export default function AboutPage() {
  return <AboutClient />
}
