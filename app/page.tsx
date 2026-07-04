import { HomeHero } from '@/components/home/HomeHero'
import { BroadcastStrip } from '@/components/home/BroadcastStrip'
import { SceneCards } from '@/components/home/SceneCards'
import { ImageBreak } from '@/components/home/ImageBreak'
import { SpecNumbers, type SeasonNumbers } from '@/components/home/SpecNumbers'
import { MembershipBand } from '@/components/home/MembershipBand'
import { getLatestSession, getLiveDriverStandings, getLiveTeamStandings, slugFamilyKey } from '@/lib/f1-live'
import { F1_DRIVERS, F1_TEAMS } from '@/lib/f1-data'
import { SEASON_2026 } from '@/lib/f1-schedule'

// Refresh live numbers every 30 minutes.
export const revalidate = 1800

async function getSeasonNumbers(): Promise<SeasonNumbers | null> {
  const [drivers, teams] = await Promise.all([getLiveDriverStandings(), getLiveTeamStandings()])
  if (!drivers || !teams) return null

  const driverLeader = F1_DRIVERS
    .map((d) => ({ d, s: drivers.byFamily[slugFamilyKey(d.slug)] }))
    .filter((x) => x.s)
    .sort((a, b) => a.s.position - b.s.position)[0]
  const teamLeader = F1_TEAMS
    .map((t) => ({ t, s: teams.bySlug[t.slug] }))
    .filter((x) => x.s)
    .sort((a, b) => a.s.position - b.s.position)[0]
  if (!driverLeader || !teamLeader) return null

  return {
    round: drivers.round,
    totalRounds: SEASON_2026.length,
    driverLeader: {
      name: driverLeader.d.lastName,
      points: driverLeader.s.points,
      wins: driverLeader.s.wins,
    },
    teamLeader: { name: teamLeader.t.name, points: teamLeader.s.points },
  }
}

export default async function HomePage() {
  const [session, numbers] = await Promise.all([getLatestSession(), getSeasonNumbers()])

  return (
    <div className="page-enter">
      <HomeHero />
      <BroadcastStrip session={session} />
      <SceneCards />
      <ImageBreak />
      <SpecNumbers numbers={numbers} />
      <MembershipBand />
    </div>
  )
}
