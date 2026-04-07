import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, CalendarDays, Palette } from 'lucide-react'
import { format } from 'date-fns'
import { useTheme } from '../context/ThemeContext'

export default function Header({ currentDate, onPrev, onNext }) {
  const { theme, currentTheme, setCurrentTheme, SEASON_THEMES } = useTheme()

  return (
    <header className="relative z-10 flex items-center justify-between px-6 py-4 glass border-b border-white/10">
      {/* Logo / Brand */}
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className={`p-2 rounded-xl bg-gradient-to-br ${theme.accent} shadow-lg`}>
          <CalendarDays className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-none text-white">
            Calen<span className={`bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>dar</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">{theme.heroLabel}</p>
        </div>
      </motion.div>

      {/* Month Navigation */}
      <motion.div
        className="flex items-center gap-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <motion.button
          onClick={onPrev}
          className="p-2 rounded-xl glass hover:bg-white/15 transition-colors text-slate-300 hover:text-white"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        <AnimatePresence mode="wait">
          <motion.h2
            key={format(currentDate, 'yyyy-MM')}
            className="font-display font-bold text-xl text-white min-w-[180px] text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {format(currentDate, 'MMMM yyyy')}
          </motion.h2>
        </AnimatePresence>

        <motion.button
          onClick={onNext}
          className="p-2 rounded-xl glass hover:bg-white/15 transition-colors text-slate-300 hover:text-white"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Theme Switcher */}
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Palette className="w-4 h-4 text-slate-400" />
        <div className="flex gap-1.5">
          {Object.entries(SEASON_THEMES).map(([key, t]) => (
            <motion.button
              key={key}
              onClick={() => setCurrentTheme(key)}
              title={t.name}
              className={`w-6 h-6 rounded-full bg-gradient-to-br ${t.accent} transition-all ${
                currentTheme === key ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110' : 'opacity-60 hover:opacity-90'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </motion.div>
    </header>
  )
}
