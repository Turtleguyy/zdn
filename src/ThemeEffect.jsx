import { useEffect } from 'react'
import SunCalc from 'suncalc'

// Fallback when the visitor's timezone isn't in the table below:
// Grove, Oklahoma (city-level, rounded)
const DEFAULT_COORDS = [36.59, -94.77]

// Approximate coordinates for common IANA timezones. Only used when the
// visitor's OS has no light/dark preference, so "close enough" is fine.
const TIMEZONE_COORDS = {
  'America/New_York': [40.71, -74.01],
  'America/Detroit': [42.33, -83.05],
  'America/Toronto': [43.65, -79.38],
  'America/Chicago': [41.88, -87.63],
  'America/Denver': [39.74, -104.99],
  'America/Phoenix': [33.45, -112.07],
  'America/Los_Angeles': [34.05, -118.24],
  'America/Vancouver': [49.28, -123.12],
  'America/Anchorage': [61.22, -149.9],
  'Pacific/Honolulu': [21.31, -157.86],
  'America/Mexico_City': [19.43, -99.13],
  'America/Bogota': [4.71, -74.07],
  'America/Lima': [-12.05, -77.04],
  'America/Sao_Paulo': [-23.55, -46.63],
  'America/Argentina/Buenos_Aires': [-34.6, -58.38],
  'America/Santiago': [-33.45, -70.67],
  'Europe/London': [51.51, -0.13],
  'Europe/Dublin': [53.35, -6.26],
  'Europe/Lisbon': [38.72, -9.14],
  'Europe/Madrid': [40.42, -3.7],
  'Europe/Paris': [48.86, 2.35],
  'Europe/Amsterdam': [52.37, 4.9],
  'Europe/Berlin': [52.52, 13.4],
  'Europe/Rome': [41.9, 12.5],
  'Europe/Stockholm': [59.33, 18.07],
  'Europe/Warsaw': [52.23, 21.01],
  'Europe/Athens': [37.98, 23.73],
  'Europe/Istanbul': [41.01, 28.98],
  'Europe/Moscow': [55.76, 37.62],
  'Africa/Cairo': [30.04, 31.24],
  'Africa/Lagos': [6.52, 3.38],
  'Africa/Nairobi': [-1.29, 36.82],
  'Africa/Johannesburg': [-26.2, 28.05],
  'Asia/Dubai': [25.2, 55.27],
  'Asia/Karachi': [24.86, 67.0],
  'Asia/Kolkata': [22.57, 88.36],
  'Asia/Bangkok': [13.76, 100.5],
  'Asia/Singapore': [1.35, 103.82],
  'Asia/Jakarta': [-6.21, 106.85],
  'Asia/Shanghai': [31.23, 121.47],
  'Asia/Hong_Kong': [22.32, 114.17],
  'Asia/Taipei': [25.03, 121.57],
  'Asia/Manila': [14.6, 120.98],
  'Asia/Seoul': [37.57, 126.98],
  'Asia/Tokyo': [35.68, 139.69],
  'Australia/Perth': [-31.95, 115.86],
  'Australia/Brisbane': [-27.47, 153.03],
  'Australia/Sydney': [-33.87, 151.21],
  'Australia/Melbourne': [-37.81, 144.96],
  'Pacific/Auckland': [-36.85, 174.76],
}

function visitorCoords() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    return TIMEZONE_COORDS[zone] ?? DEFAULT_COORDS
  } catch {
    return DEFAULT_COORDS
  }
}

// Dark from dusk until the next dawn, wherever the visitor probably is
function isNightNow() {
  const [lat, lng] = visitorCoords()
  const now = Date.now()
  const times = SunCalc.getTimes(new Date(), lat, lng)
  const dawn = times.dawn.getTime()
  const dusk = times.dusk.getTime()

  // Polar day/night: SunCalc returns Invalid Date, so fall back to light
  if (Number.isNaN(dawn) || Number.isNaN(dusk)) return false
  return now < dawn || now >= dusk
}

function applyTheme() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)')

  // 1. Respect the visitor's OS setting when they have one.
  // 2. Otherwise, follow the sun.
  const dark = prefersDark.matches
    ? true
    : prefersLight.matches
      ? false
      : isNightNow()

  document.documentElement.classList.toggle('dark', dark)
}

export function ThemeEffect() {
  useEffect(() => {
    applyTheme()

    // Follow the OS if it switches while the page is open
    // (e.g. "Auto" appearance flipping at sunset)
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    query.addEventListener('change', applyTheme)
    return () => query.removeEventListener('change', applyTheme)
  }, [])

  return null
}
