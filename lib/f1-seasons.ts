// Season standings (2023–2026) from the Jolpica F1 API, shaped for the
// seasons explorer. Historical seasons are immutable; the current one
// revalidates. Every fetch fails soft (returns null) so the page can show
// whatever seasons loaded.

import { F1_DRIVERS, F1_TEAMS } from './f1-data'
import { flagForDemonym } from './flags'
import { ordinal } from './f1-live'

const BASE = 'https://api.jolpi.ca/ergast/f1'

export type SeasonDriverRow = {
  position: number
  positionLabel: string
  points: number
  wins: number
  firstName: string
  lastName: string
  team: string
  colour: string
  flag: string | null
  /** Photo of the driver if they're on the current grid. */
  photo: string | null
  /** Detail-page slug — only set for the current (2026) season. */
  slug: string | null
}

export type SeasonTeamRow = {
  position: number
  positionLabel: string
  points: number
  wins: number
  name: string
  colour: string
  /** 2026 franchise assets used for livery visuals. */
  car: string | null
  logo: string | null
  drivers: string[]
  /** Detail-page slug — only set for the current (2026) season. */
  slug: string | null
}

export type SeasonStandings = {
  year: number
  round: number
  drivers: SeasonDriverRow[]
  teams: SeasonTeamRow[]
}

// Brand colours per Ergast constructorId — covers every 2023–2026 entrant.
const CONSTRUCTOR_COLOURS: Record<string, string> = {
  red_bull: '#3671c6',
  ferrari: '#e8002d',
  mercedes: '#27f4d2',
  mclaren: '#ff8000',
  aston_martin: '#229971',
  alpine: '#00a1e8',
  williams: '#1868db',
  alphatauri: '#6692ff',
  rb: '#6692ff',
  haas: '#dee1e2',
  alfa: '#c92d4b',
  sauber: '#52e252',
  audi: '#ff2d00',
  cadillac: '#aaaaad',
}

// Franchise mapping so past entrants reuse the closest 2026 visual assets.
const CONSTRUCTOR_TO_FRANCHISE: Record<string, string> = {
  red_bull: 'red-bull-racing',
  ferrari: 'ferrari',
  mercedes: 'mercedes',
  mclaren: 'mclaren',
  aston_martin: 'aston-martin',
  alpine: 'alpine',
  williams: 'williams',
  alphatauri: 'racing-bulls',
  rb: 'racing-bulls',
  haas: 'haas',
  alfa: 'audi',
  sauber: 'audi',
  audi: 'audi',
  cadillac: 'cadillac',
}

function familyKey(name: string): string {
  return name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z]/g, '')
}

const PHOTO_BY_FAMILY: Record<string, string> = Object.fromEntries(
  F1_DRIVERS.map((d) => [familyKey(d.slug.split('-').pop() ?? ''), d.photo])
)

const SLUG_BY_FAMILY: Record<string, string> = Object.fromEntries(
  F1_DRIVERS.map((d) => [familyKey(d.slug.split('-').pop() ?? ''), d.slug])
)

async function getJson(url: string, revalidate: number): Promise<unknown | null> {
  try {
    const res = await fetch(url, { next: { revalidate }, signal: AbortSignal.timeout(8000) })
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export async function getSeasonStandings(year: number): Promise<SeasonStandings | null> {
  // Finished seasons never change — cache for a week. Live season: 30 min.
  const revalidate = year >= 2026 ? 1800 : 604800

  const [driversJson, teamsJson] = await Promise.all([
    getJson(`${BASE}/${year}/driverstandings.json`, revalidate),
    getJson(`${BASE}/${year}/constructorstandings.json`, revalidate),
  ])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const dList = (driversJson as any)?.MRData?.StandingsTable?.StandingsLists?.[0]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tList = (teamsJson as any)?.MRData?.StandingsTable?.StandingsLists?.[0]
  if (!dList?.DriverStandings?.length || !tList?.ConstructorStandings?.length) return null

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const drivers: SeasonDriverRow[] = dList.DriverStandings.map((s: any) => {
    const constructor = s.Constructors[s.Constructors.length - 1]
    const pos = parseInt(s.position, 10)
    return {
      position: pos,
      positionLabel: ordinal(pos),
      points: parseFloat(s.points),
      wins: parseInt(s.wins, 10),
      firstName: s.Driver.givenName,
      lastName: s.Driver.familyName,
      team: constructor?.name ?? '',
      colour: CONSTRUCTOR_COLOURS[constructor?.constructorId] ?? '#3a3a3a',
      flag: flagForDemonym(s.Driver.nationality),
      photo: PHOTO_BY_FAMILY[familyKey(s.Driver.familyName)] ?? null,
      slug: year === 2026 ? SLUG_BY_FAMILY[familyKey(s.Driver.familyName)] ?? null : null,
    }
  })

  const driversByConstructorId: Record<string, string[]> = {}
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  for (const s of dList.DriverStandings as any[]) {
    for (const c of s.Constructors) {
      driversByConstructorId[c.constructorId] ??= []
      driversByConstructorId[c.constructorId].push(`${s.Driver.givenName} ${s.Driver.familyName}`)
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const teams: SeasonTeamRow[] = tList.ConstructorStandings.map((s: any) => {
    const id = s.Constructor.constructorId
    const franchise = F1_TEAMS.find((t) => t.slug === CONSTRUCTOR_TO_FRANCHISE[id])
    const pos = parseInt(s.position, 10)
    return {
      position: pos,
      positionLabel: ordinal(pos),
      points: parseFloat(s.points),
      wins: parseInt(s.wins, 10),
      name: s.Constructor.name,
      colour: CONSTRUCTOR_COLOURS[id] ?? '#3a3a3a',
      car: franchise?.car ?? null,
      logo: franchise?.logo ?? null,
      drivers: (driversByConstructorId[id] ?? []).slice(0, 4),
      slug: year === 2026 ? franchise?.slug ?? null : null,
    }
  })

  return {
    year,
    round: parseInt(dList.round, 10) || 0,
    drivers,
    teams,
  }
}
