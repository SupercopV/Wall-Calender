import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import HeroImage from './components/HeroImage'
import CalendarGrid from './components/CalendarGrid'
import NotesPanel from './components/NotesPanel'
import Particles from './components/Particles'
import { useCalendar } from './hooks/useCalendar'
import { useNotes } from './hooks/useNotes'
import { useTheme } from './context/ThemeContext'

export default function App() {
  const { theme } = useTheme()
  const [direction, setDirection] = useState(0)

  const {
    currentDate,
    startDate,
    endDate,
    selecting,
    setHoverDate,
    prevMonth,
    nextMonth,
    handleDateClick,
    clearSelection,
    getCalendarDays,
    getDateState,
  } = useCalendar()

  const { getNote, saveNote, getAllNotes, deleteNote } = useNotes()

  const handlePrev = () => {
    setDirection(-1)
    prevMonth()
  }

  const handleNext = () => {
    setDirection(1)
    nextMonth()
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.gradient} bg-grid relative overflow-hidden`}>
      <Particles />

      {/* Background glow orbs */}
      <div className={`fixed top-0 left-1/4 w-96 h-96 rounded-full bg-gradient-to-br ${theme.accent} opacity-5 blur-3xl pointer-events-none`} />
      <div className={`fixed bottom-0 right-1/4 w-96 h-96 rounded-full bg-gradient-to-br ${theme.accent} opacity-5 blur-3xl pointer-events-none`} />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          currentDate={currentDate}
          onPrev={handlePrev}
          onNext={handleNext}
        />

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto h-full">
            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr_300px] xl:grid-cols-[360px_1fr_320px] gap-4 md:gap-6 min-h-[calc(100vh-100px)]">

              {/* Hero Image */}
              <motion.div
                className="lg:row-span-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <HeroImage />
              </motion.div>

              {/* Calendar */}
              <motion.div
                className="glass-card p-4 md:p-6 flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {/* Legend */}
                <div className="flex items-center gap-4 mb-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full ring-2 ring-indigo-400 bg-transparent" />
                    Today
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className={`w-3 h-3 rounded-sm bg-gradient-to-r ${theme.accent}`} />
                    Start
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-gradient-to-r from-purple-500 to-pink-500" />
                    End
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-indigo-500/30" />
                    Range
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-yellow-400" />
                    Holiday
                  </span>
                </div>

                {/* Hint when no selection */}
                {!selecting && !startDate && (
                  <motion.p
                    className="text-xs text-slate-600 text-center mb-3 py-1.5 glass rounded-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    Click a date to start, click another to select a range
                  </motion.p>
                )}
                {selecting && (
                  <motion.p
                    className="text-xs text-indigo-400 text-center mb-3 py-1.5 glass rounded-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    ✨ Now click an end date to complete your range
                  </motion.p>
                )}

                <CalendarGrid
                  currentDate={currentDate}
                  startDate={startDate}
                  endDate={endDate}
                  onDateClick={handleDateClick}
                  onDateHover={setHoverDate}
                  getDateState={getDateState}
                  getCalendarDays={getCalendarDays}
                  direction={direction}
                />
              </motion.div>

              {/* Notes Panel */}
              <motion.div
                className="lg:row-span-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <NotesPanel
                  startDate={startDate}
                  endDate={endDate}
                  getNote={getNote}
                  saveNote={saveNote}
                  getAllNotes={getAllNotes}
                  deleteNote={deleteNote}
                  onClearSelection={clearSelection}
                />
              </motion.div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center py-3 text-xs text-slate-700 relative z-10">
          Interactive Calendar — {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  )
}
