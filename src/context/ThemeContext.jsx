import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext(null)

// Seasonal themes based on current month
const SEASON_THEMES = {
  winter: { // Dec, Jan, Feb
    name: 'Winter',
    gradient: 'from-slate-950 via-blue-950 to-indigo-950',
    accent: 'from-blue-400 via-cyan-300 to-indigo-400',
    heroGradient: 'from-blue-900/60 via-indigo-900/40 to-slate-950',
    particleColor: '#93c5fd',
    heroLabel: '❄️ Winter',
  },
  spring: { // Mar, Apr, May
    name: 'Spring',
    gradient: 'from-slate-950 via-emerald-950 to-teal-950',
    accent: 'from-emerald-400 via-teal-300 to-green-400',
    heroGradient: 'from-emerald-900/60 via-teal-900/40 to-slate-950',
    particleColor: '#6ee7b7',
    heroLabel: '🌸 Spring',
  },
  summer: { // Jun, Jul, Aug
    name: 'Summer',
    gradient: 'from-slate-950 via-orange-950 to-amber-950',
    accent: 'from-orange-400 via-amber-300 to-yellow-400',
    heroGradient: 'from-orange-900/60 via-amber-900/40 to-slate-950',
    particleColor: '#fcd34d',
    heroLabel: '☀️ Summer',
  },
  autumn: { // Sep, Oct, Nov
    name: 'Autumn',
    gradient: 'from-slate-950 via-red-950 to-orange-950',
    accent: 'from-red-400 via-orange-300 to-amber-400',
    heroGradient: 'from-red-900/60 via-orange-900/40 to-slate-950',
    particleColor: '#fca5a5',
    heroLabel: '🍂 Autumn',
  },
}

function getSeason(month) {
  if (month >= 2 && month <= 4) return 'spring'
  if (month >= 5 && month <= 7) return 'summer'
  if (month >= 8 && month <= 10) return 'autumn'
  return 'winter'
}

export function ThemeProvider({ children }) {
  const currentMonth = new Date().getMonth()
  const [currentTheme, setCurrentTheme] = useState(getSeason(currentMonth))

  const theme = SEASON_THEMES[currentTheme]

  return (
    <ThemeContext.Provider value={{ theme, currentTheme, setCurrentTheme, SEASON_THEMES }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
