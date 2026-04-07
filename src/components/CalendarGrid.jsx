import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, isSameMonth } from 'date-fns'
import DateCell from './DateCell'
import { useTheme } from '../context/ThemeContext'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -60 : 60 }),
}

export default function CalendarGrid({
  currentDate,
  startDate,
  endDate,
  onDateClick,
  onDateHover,
  getDateState,
  getCalendarDays,
  direction = 0,
}) {
  const { theme } = useTheme()
  const days = getCalendarDays()

  return (
    <div className="flex flex-col h-full">
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className={`text-center text-xs font-semibold py-2 ${
              day === 'Sun' || day === 'Sat' ? 'text-pink-400' : 'text-slate-400'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={format(currentDate, 'yyyy-MM')}
          className="grid grid-cols-7 flex-1"
          style={{ rowGap: '2px' }}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {days.map((date, i) => (
            <DateCell
              key={i}
              date={date}
              state={getDateState(date)}
              onClick={onDateClick}
              onHover={onDateHover}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Selection info */}
      <AnimatePresence>
        {startDate && (
          <motion.div
            className="mt-3 text-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            <span className="text-xs text-slate-400">
              {endDate
                ? `${format(startDate, 'MMM d')} → ${format(endDate, 'MMM d, yyyy')}`
                : `Selected: ${format(startDate, 'MMMM d, yyyy')}`}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
