/*
 * ─────────────────────────────────────────────
 *  APEX ONE — Formula 1 as Cinema
 *  Designed & built by Zaid Jdayeh
 * ─────────────────────────────────────────────
 */

import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { ProgressBar } from '@/components/layout/ProgressBar'

export const metadata: Metadata = {
  title: 'Apex One — Formula 1 as Cinema',
  description: 'Formula 1 as a film. Lights to flag, told through speed, light and motion — not spreadsheets.',
  authors: [{ name: 'Zaid Jdayeh' }],
  creator: 'Zaid Jdayeh',
  openGraph: {
    title: 'Apex One',
    description: 'The season, reimagined as cinema.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <ProgressBar />
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}
