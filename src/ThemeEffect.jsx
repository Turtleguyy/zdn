import { useEffect } from 'react'
import SunCalc from 'suncalc'

// Grove, Oklahoma (city-level, rounded)
const LATITUDE = 36.59
const LONGITUDE = -94.77

export function ThemeEffect() {
  useEffect(() => {
    const now = Date.now()
    const times = SunCalc.getTimes(new Date(), LATITUDE, LONGITUDE)
    // Dark from dusk until the next dawn
    const isNight = now < times.dawn.getTime() || now >= times.dusk.getTime()

    if (isNight) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  return null
}
