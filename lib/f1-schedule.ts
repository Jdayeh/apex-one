// 2026 race calendar. The schedule itself is fixed for the season, so it
// lives here as data (venue card images from the official F1 media CDN,
// flags from /public/images/flags). Race winners are fetched live from the
// Jolpica API with a static snapshot fallback, same pattern as f1-live.

import { F1_DRIVERS, F1_TEAMS } from './f1-data'

export type ScheduledRace = {
  round: number
  /** Official race name, e.g. "British Grand Prix". */
  name: string
  /** Card label as F1 uses it, e.g. "Great Britain". */
  display: string
  circuit: string
  locality: string
  country: string
  flag: string | null
  image: string
  /** First practice day, ISO date. */
  start: string
  /** Race day, ISO date. */
  end: string
  sprint: boolean
}

export type TestingSession = {
  name: string
  locality: string
  country: string
  flag: string
  image: string
  start: string
  end: string
}

export const TESTING_2026: TestingSession[] = [
  {
    name: 'Pre-Season Testing 1',
    locality: 'Sakhir',
    country: 'Bahrain',
    flag: '/images/flags/bh.png',
    image: '/images/circuits/pre-season-testing.webp',
    start: '2026-02-11',
    end: '2026-02-13',
  },
  {
    name: 'Pre-Season Testing 2',
    locality: 'Sakhir',
    country: 'Bahrain',
    flag: '/images/flags/bh.png',
    image: '/images/circuits/pre-season-testing.webp',
    start: '2026-02-18',
    end: '2026-02-20',
  },
]

export const SEASON_2026: ScheduledRace[] = [
  { round: 1, name: 'Australian Grand Prix', display: 'Australia', circuit: 'Albert Park Grand Prix Circuit', locality: 'Melbourne', country: 'Australia', flag: '/images/flags/au.png', image: '/images/circuits/australia.webp', start: '2026-03-06', end: '2026-03-08', sprint: false },
  { round: 2, name: 'Chinese Grand Prix', display: 'China', circuit: 'Shanghai International Circuit', locality: 'Shanghai', country: 'China', flag: '/images/flags/cn.png', image: '/images/circuits/china.webp', start: '2026-03-13', end: '2026-03-15', sprint: true },
  { round: 3, name: 'Japanese Grand Prix', display: 'Japan', circuit: 'Suzuka Circuit', locality: 'Suzuka', country: 'Japan', flag: '/images/flags/jp.png', image: '/images/circuits/japan.webp', start: '2026-03-27', end: '2026-03-29', sprint: false },
  { round: 4, name: 'Miami Grand Prix', display: 'Miami', circuit: 'Miami International Autodrome', locality: 'Miami', country: 'USA', flag: '/images/flags/us.png', image: '/images/circuits/miami.webp', start: '2026-05-01', end: '2026-05-03', sprint: true },
  { round: 5, name: 'Canadian Grand Prix', display: 'Canada', circuit: 'Circuit Gilles Villeneuve', locality: 'Montreal', country: 'Canada', flag: '/images/flags/ca.png', image: '/images/circuits/canada.webp', start: '2026-05-22', end: '2026-05-24', sprint: true },
  { round: 6, name: 'Monaco Grand Prix', display: 'Monaco', circuit: 'Circuit de Monaco', locality: 'Monte Carlo', country: 'Monaco', flag: '/images/flags/mc.png', image: '/images/circuits/monaco.webp', start: '2026-06-05', end: '2026-06-07', sprint: false },
  { round: 7, name: 'Barcelona Grand Prix', display: 'Barcelona-Catalunya', circuit: 'Circuit de Barcelona-Catalunya', locality: 'Barcelona', country: 'Spain', flag: '/images/flags/es.png', image: '/images/circuits/barcelona-catalunya.webp', start: '2026-06-12', end: '2026-06-14', sprint: false },
  { round: 8, name: 'Austrian Grand Prix', display: 'Austria', circuit: 'Red Bull Ring', locality: 'Spielberg', country: 'Austria', flag: '/images/flags/at.png', image: '/images/circuits/austria.webp', start: '2026-06-26', end: '2026-06-28', sprint: false },
  { round: 9, name: 'British Grand Prix', display: 'Great Britain', circuit: 'Silverstone Circuit', locality: 'Silverstone', country: 'UK', flag: '/images/flags/gb.png', image: '/images/circuits/great-britain.webp', start: '2026-07-03', end: '2026-07-05', sprint: true },
  { round: 10, name: 'Belgian Grand Prix', display: 'Belgium', circuit: 'Circuit de Spa-Francorchamps', locality: 'Spa', country: 'Belgium', flag: '/images/flags/be.png', image: '/images/circuits/belgium.webp', start: '2026-07-17', end: '2026-07-19', sprint: false },
  { round: 11, name: 'Hungarian Grand Prix', display: 'Hungary', circuit: 'Hungaroring', locality: 'Budapest', country: 'Hungary', flag: '/images/flags/hu.png', image: '/images/circuits/hungary.webp', start: '2026-07-24', end: '2026-07-26', sprint: false },
  { round: 12, name: 'Dutch Grand Prix', display: 'Netherlands', circuit: 'Circuit Park Zandvoort', locality: 'Zandvoort', country: 'Netherlands', flag: '/images/flags/nl.png', image: '/images/circuits/netherlands.webp', start: '2026-08-21', end: '2026-08-23', sprint: true },
  { round: 13, name: 'Italian Grand Prix', display: 'Italy', circuit: 'Autodromo Nazionale di Monza', locality: 'Monza', country: 'Italy', flag: '/images/flags/it.png', image: '/images/circuits/italy.webp', start: '2026-09-04', end: '2026-09-06', sprint: false },
  { round: 14, name: 'Spanish Grand Prix', display: 'Madrid', circuit: 'Madring', locality: 'Madrid', country: 'Spain', flag: '/images/flags/es.png', image: '/images/circuits/spain.webp', start: '2026-09-11', end: '2026-09-13', sprint: false },
  { round: 15, name: 'Azerbaijan Grand Prix', display: 'Azerbaijan', circuit: 'Baku City Circuit', locality: 'Baku', country: 'Azerbaijan', flag: '/images/flags/az.png', image: '/images/circuits/azerbaijan.webp', start: '2026-09-24', end: '2026-09-26', sprint: false },
  { round: 16, name: 'Singapore Grand Prix', display: 'Singapore', circuit: 'Marina Bay Street Circuit', locality: 'Marina Bay', country: 'Singapore', flag: '/images/flags/sg.png', image: '/images/circuits/singapore.webp', start: '2026-10-09', end: '2026-10-11', sprint: true },
  { round: 17, name: 'United States Grand Prix', display: 'United States', circuit: 'Circuit of the Americas', locality: 'Austin', country: 'USA', flag: '/images/flags/us.png', image: '/images/circuits/united-states.webp', start: '2026-10-23', end: '2026-10-25', sprint: false },
  { round: 18, name: 'Mexico City Grand Prix', display: 'Mexico', circuit: 'Autódromo Hermanos Rodríguez', locality: 'Mexico City', country: 'Mexico', flag: '/images/flags/mx.png', image: '/images/circuits/mexico.webp', start: '2026-10-30', end: '2026-11-01', sprint: false },
  { round: 19, name: 'Brazilian Grand Prix', display: 'Brazil', circuit: 'Autódromo José Carlos Pace', locality: 'São Paulo', country: 'Brazil', flag: '/images/flags/br.png', image: '/images/circuits/brazil.webp', start: '2026-11-06', end: '2026-11-08', sprint: false },
  { round: 20, name: 'Las Vegas Grand Prix', display: 'Las Vegas', circuit: 'Las Vegas Strip Street Circuit', locality: 'Las Vegas', country: 'USA', flag: '/images/flags/us.png', image: '/images/circuits/las-vegas.webp', start: '2026-11-20', end: '2026-11-22', sprint: false },
  { round: 21, name: 'Qatar Grand Prix', display: 'Qatar', circuit: 'Losail International Circuit', locality: 'Lusail', country: 'Qatar', flag: '/images/flags/qa.png', image: '/images/circuits/qatar.webp', start: '2026-11-27', end: '2026-11-29', sprint: false },
  { round: 22, name: 'Abu Dhabi Grand Prix', display: 'Abu Dhabi', circuit: 'Yas Marina Circuit', locality: 'Abu Dhabi', country: 'UAE', flag: '/images/flags/ae.png', image: '/images/circuits/abu-dhabi.webp', start: '2026-12-04', end: '2026-12-06', sprint: false },
]

export type RaceWinner = {
  firstName: string
  lastName: string
  driverSlug: string | null
  teamSlug: string | null
  teamName: string
  teamColour: string
  photo: string | null
  time: string | null
}

const CONSTRUCTOR_TO_SLUG: Record<string, string> = {
  mercedes: 'mercedes',
  ferrari: 'ferrari',
  mclaren: 'mclaren',
  red_bull: 'red-bull-racing',
  alpine: 'alpine',
  rb: 'racing-bulls',
  haas: 'haas',
  williams: 'williams',
  audi: 'audi',
  aston_martin: 'aston-martin',
  cadillac: 'cadillac',
}

// Snapshot fallback (winners through round 8) if the live fetch fails.
const WINNERS_SNAPSHOT: Array<{ round: number; family: string; constructorId: string; time: string }> = [
  { round: 1, family: 'russell', constructorId: 'mercedes', time: '1:23:06.801' },
  { round: 2, family: 'antonelli', constructorId: 'mercedes', time: '1:33:15.607' },
  { round: 3, family: 'antonelli', constructorId: 'mercedes', time: '1:28:03.403' },
  { round: 4, family: 'antonelli', constructorId: 'mercedes', time: '1:33:19.273' },
  { round: 5, family: 'antonelli', constructorId: 'mercedes', time: '1:28:15.758' },
  { round: 6, family: 'antonelli', constructorId: 'mercedes', time: '2:23:31.243' },
  { round: 7, family: 'hamilton', constructorId: 'ferrari', time: '1:32:28.105' },
  { round: 8, family: 'russell', constructorId: 'mercedes', time: '1:26:37.979' },
]

/** "Hülkenberg" → "hulkenberg" — matches the last segment of our slugs. */
function familyKey(name: string): string {
  return name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z]/g, '')
}

function resolveWinner(family: string, constructorId: string, time: string | null, apiName?: { given: string; family: string }): RaceWinner {
  const driver = F1_DRIVERS.find((d) => familyKey(d.slug.split('-').pop() ?? '') === family)
  const teamSlug = CONSTRUCTOR_TO_SLUG[constructorId] ?? null
  const team = teamSlug ? F1_TEAMS.find((t) => t.slug === teamSlug) : undefined
  return {
    firstName: driver?.firstName ?? apiName?.given ?? '',
    lastName: driver?.lastName ?? apiName?.family ?? family,
    driverSlug: driver?.slug ?? null,
    teamSlug,
    teamName: team?.name ?? constructorId,
    teamColour: team?.colour ?? driver?.teamColour ?? '#3a3a3a',
    photo: driver?.photo ?? null,
    time,
  }
}

/** Winner per completed round, live from Jolpica; snapshot on failure. */
export async function getRaceWinners(): Promise<Record<number, RaceWinner>> {
  try {
    const res = await fetch('https://api.jolpi.ca/ergast/f1/2026/results/1.json?limit=60', {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(String(res.status))
    const json = await res.json()
    const races = json?.MRData?.RaceTable?.Races
    if (!races?.length) throw new Error('empty')

    const winners: Record<number, RaceWinner> = {}
    for (const race of races) {
      const r = race.Results?.[0]
      if (!r) continue
      winners[parseInt(race.round, 10)] = resolveWinner(
        familyKey(r.Driver.familyName),
        r.Constructor.constructorId,
        r.Time?.time ?? null,
        { given: r.Driver.givenName, family: r.Driver.familyName }
      )
    }
    return winners
  } catch {
    const winners: Record<number, RaceWinner> = {}
    for (const w of WINNERS_SNAPSHOT) {
      winners[w.round] = resolveWinner(w.family, w.constructorId, w.time)
    }
    return winners
  }
}

/** "2026-03-06" + "2026-03-08" → "06 – 08 Mar"; cross-month → "30 Oct – 01 Nov". */
export function formatRange(start: string, end: string): string {
  const s = new Date(`${start}T12:00:00Z`)
  const e = new Date(`${end}T12:00:00Z`)
  const day = (d: Date) => String(d.getUTCDate()).padStart(2, '0')
  const mon = (d: Date) => d.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })
  if (s.getUTCMonth() === e.getUTCMonth()) return `${day(s)} – ${day(e)} ${mon(e)}`
  return `${day(s)} ${mon(s)} – ${day(e)} ${mon(e)}`
}

export type RaceStatus = 'completed' | 'current' | 'upcoming'

/** The current race is the next one whose race day hasn't passed. */
export function raceStatus(race: ScheduledRace, today = new Date()): RaceStatus {
  const iso = today.toISOString().slice(0, 10)
  const current = SEASON_2026.find((r) => r.end >= iso)
  if (!current) return 'completed'
  if (race.round === current.round) return 'current'
  return race.round < current.round ? 'completed' : 'upcoming'
}
