// Live 2026 championship numbers from the Jolpica F1 API (the Ergast
// successor, api.jolpi.ca). Fetched server-side with ISR caching; every
// helper returns null on failure so callers can fall back to the scraped
// snapshot in f1-data/f1-details.

const BASE = 'https://api.jolpi.ca/ergast/f1/2026'
const REVALIDATE = 1800 // 30 minutes

export type LiveDriverStanding = {
  position: number
  positionLabel: string
  points: number
  wins: number
}

export type LiveTeamStanding = {
  position: number
  positionLabel: string
  points: number
  wins: number
}

export type LiveSeasonExtras = {
  /** Per driver slug: GP podiums and poles derived from race results. */
  drivers: Record<string, { podiums: number; poles: number }>
  round: number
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

/** 1 → "1st", 22 → "22nd" — matches the labels used across the site. */
export function ordinal(n: number): string {
  const rem10 = n % 10
  const rem100 = n % 100
  if (rem10 === 1 && rem100 !== 11) return `${n}st`
  if (rem10 === 2 && rem100 !== 12) return `${n}nd`
  if (rem10 === 3 && rem100 !== 13) return `${n}rd`
  return `${n}th`
}

/** "Hülkenberg" → "hulkenberg" — keys API drivers to our slugs' last segment. */
function familyKey(name: string): string {
  return name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z]/g, '')
}

/** Our driver slugs end in the family name: "nico-hulkenberg" → "hulkenberg". */
export function slugFamilyKey(slug: string): string {
  return slug.split('-').pop() ?? slug
}

async function getJson(url: string): Promise<unknown | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

/** Live driver standings keyed by family name (see slugFamilyKey). */
export async function getLiveDriverStandings(): Promise<{ byFamily: Record<string, LiveDriverStanding>; round: number } | null> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = (await getJson(`${BASE}/driverstandings.json`)) as any
  const list = json?.MRData?.StandingsTable?.StandingsLists?.[0]
  if (!list?.DriverStandings?.length) return null

  const byFamily: Record<string, LiveDriverStanding> = {}
  for (const s of list.DriverStandings) {
    const pos = parseInt(s.position, 10)
    byFamily[familyKey(s.Driver.familyName)] = {
      position: pos,
      positionLabel: ordinal(pos),
      points: parseFloat(s.points),
      wins: parseInt(s.wins, 10),
    }
  }
  return { byFamily, round: parseInt(list.round, 10) || 0 }
}

/** Live constructor standings keyed by our team slug. */
export async function getLiveTeamStandings(): Promise<{ bySlug: Record<string, LiveTeamStanding>; round: number } | null> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json = (await getJson(`${BASE}/constructorstandings.json`)) as any
  const list = json?.MRData?.StandingsTable?.StandingsLists?.[0]
  if (!list?.ConstructorStandings?.length) return null

  const bySlug: Record<string, LiveTeamStanding> = {}
  for (const s of list.ConstructorStandings) {
    const slug = CONSTRUCTOR_TO_SLUG[s.Constructor.constructorId]
    if (!slug) continue
    const pos = parseInt(s.position, 10)
    bySlug[slug] = {
      position: pos,
      positionLabel: ordinal(pos),
      points: parseFloat(s.points),
      wins: parseInt(s.wins, 10),
    }
  }
  return { bySlug, round: parseInt(list.round, 10) || 0 }
}

export type LatestSession = {
  kind: 'Race' | 'Qualifying'
  raceName: string
  round: number
  /** Top three: leader gets the absolute time, the rest their gap. */
  rows: Array<{ label: string; time: string; driver: string }>
}

/** "1:06.113" → seconds, for computing qualifying gaps. */
function lapSeconds(t: string): number {
  const parts = t.split(':').map(parseFloat)
  return parts.length === 2 ? parts[0] * 60 + parts[1] : parts[0]
}

/**
 * The most recent completed session (race or, during a weekend in progress,
 * qualifying) with its top three — powers the home broadcast strip.
 */
export async function getLatestSession(): Promise<LatestSession | null> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [qualiJson, raceJson] = (await Promise.all([
    getJson(`https://api.jolpi.ca/ergast/f1/current/last/qualifying.json`),
    getJson(`https://api.jolpi.ca/ergast/f1/current/last/results.json?limit=3`),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ])) as any[]

  const quali = qualiJson?.MRData?.RaceTable?.Races?.[0]
  const race = raceJson?.MRData?.RaceTable?.Races?.[0]
  const qualiRound = parseInt(quali?.round ?? '0', 10)
  const raceRound = parseInt(race?.round ?? '0', 10)
  if (!qualiRound && !raceRound) return null

  // Qualifying only outranks the race while its Grand Prix hasn't run yet.
  if (qualiRound > raceRound && quali?.QualifyingResults?.length >= 3) {
    const top = quali.QualifyingResults.slice(0, 3)
    const best = (r: { Q3?: string; Q2?: string; Q1?: string }) => r.Q3 || r.Q2 || r.Q1 || ''
    const poleTime = best(top[0])
    const rows = top.map((r: { Driver: { familyName: string }; Q3?: string; Q2?: string; Q1?: string }, i: number) => ({
      label: i === 0 ? 'Pole' : `P${i + 1}`,
      time: i === 0 || !best(r) || !poleTime
        ? best(r)
        : `+${(lapSeconds(best(r)) - lapSeconds(poleTime)).toFixed(3)}`,
      driver: r.Driver.familyName,
    }))
    return { kind: 'Qualifying', raceName: quali.raceName, round: qualiRound, rows }
  }

  if (race?.Results?.length >= 3) {
    const rows = race.Results.slice(0, 3).map(
      (r: { Driver: { familyName: string }; Time?: { time: string }; status?: string }, i: number) => ({
        label: i === 0 ? 'Winner' : `P${i + 1}`,
        time: r.Time?.time ?? r.status ?? '',
        driver: r.Driver.familyName,
      })
    )
    return { kind: 'Race', raceName: race.raceName, round: raceRound, rows }
  }

  return null
}

/** GP podiums and poles per driver, aggregated from every race result. */
export async function getLiveSeasonExtras(): Promise<LiveSeasonExtras | null> {
  const drivers: Record<string, { podiums: number; poles: number }> = {}
  let round = 0

  for (let offset = 0; offset < 600; offset += 100) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const json = (await getJson(`${BASE}/results.json?limit=100&offset=${offset}`)) as any
    const races = json?.MRData?.RaceTable?.Races
    if (!races) return offset === 0 ? null : { drivers, round }

    for (const race of races) {
      round = Math.max(round, parseInt(race.round, 10) || 0)
      for (const r of race.Results ?? []) {
        const key = familyKey(r.Driver.familyName)
        drivers[key] ??= { podiums: 0, poles: 0 }
        if (parseInt(r.position, 10) <= 3) drivers[key].podiums++
        if (r.grid === '1') drivers[key].poles++
      }
    }

    const total = parseInt(json.MRData.total, 10) || 0
    if (offset + 100 >= total) break
  }

  return { drivers, round }
}
