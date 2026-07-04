// Nationality → local flag asset (PNGs in /public/images/flags, from flagcdn.com).
const COUNTRY_CODES: Record<string, string> = {
  Italy: 'it',
  'United Kingdom': 'gb',
  Monaco: 'mc',
  Australia: 'au',
  Netherlands: 'nl',
  France: 'fr',
  Argentina: 'ar',
  'New Zealand': 'nz',
  Germany: 'de',
  Brazil: 'br',
  Spain: 'es',
  Thailand: 'th',
  Canada: 'ca',
  Mexico: 'mx',
  Finland: 'fi',
}

export function flagSrc(nationality: string): string | null {
  const code = COUNTRY_CODES[nationality]
  return code ? `/images/flags/${code}.png` : null
}

// Demonyms as returned by the Ergast/Jolpica API → flag codes.
const DEMONYM_CODES: Record<string, string> = {
  Italian: 'it',
  British: 'gb',
  Monegasque: 'mc',
  Australian: 'au',
  Dutch: 'nl',
  French: 'fr',
  Argentine: 'ar',
  Argentinian: 'ar',
  'New Zealander': 'nz',
  German: 'de',
  Brazilian: 'br',
  Spanish: 'es',
  Thai: 'th',
  Canadian: 'ca',
  Mexican: 'mx',
  Finnish: 'fi',
  Japanese: 'jp',
  Danish: 'dk',
  American: 'us',
  Chinese: 'cn',
  Irish: 'ie',
  Estonian: 'ee',
  Swedish: 'se',
  Swiss: 'ch',
  Belgian: 'be',
  Austrian: 'at',
  Greek: 'gr',
  Turkish: 'tr',
}

export function flagForDemonym(demonym: string): string | null {
  const code = DEMONYM_CODES[demonym]
  return code ? `/images/flags/${code}.png` : null
}

/** Perceived luminance (YIQ) — pick dark text on bright team colours, white on dark. */
export function isBright(hex: string): boolean {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 145
}
