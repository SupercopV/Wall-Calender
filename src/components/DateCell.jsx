import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { useTheme } from '../context/ThemeContext'

// US holidays (month is 0-indexed)
const HOLIDAYS = {
  '01-01': "New Year's Day",
  '07-04': 'Independence Day',
  '12-25': 'Christmas Day',
  '11-11': 'Veterans Day',
  '10-31': 'Halloween',
  '02-14': "Valentine's Day",
  '03-17': "St. Patrick's Day",
}

function getHolidayName(date) {
  const key = format(date, 'MM-dd')
  return HOLIDAYS[key] || null
}

export default function DateCell({ date, state, onClick, onHover }) {
  const { theme } = useTheme()
  const holiday = getHolidayName(date)

  const {
    isInCurrentMonth,
    isStart,
    isEnd,
    isSingleSelected,
    isInRange,
    isWeekendDay,
    isTodayDate,
  } = state

  let cellClass = ''
  let containerRadius = 'rounded-xl'

  if (!isInCurrentMonth) {
    cellClass = 'text-slate-700 cursor-default pointer-events-none'
  } else if (isSingleSelected) {
    cellClass = `bg-gradient-to-br ${theme.accent.replace('from-', 'from-').replace('via-', 'via-').replace('to-', 'to-')} text-white font-bold shadow-lg`
    containerRadius = 'rounded-xl'
  } else if (isStart) {
    cellClass = `bg-gradient-to-br ${theme.accent} text-white font-bold shadow-lg`
    containerRadius = 'rounded-l-xl rounded-r-none'
  } else if (isEnd) {
    cellClass = `bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold shadow-lg`
    containerRadius = 'rounded-l-none rounded-r-xl'
  } else if (isInRange) {
    cellClass = 'bg-indigo-500/20 text-indigo-200'
    containerRadius = 'rounded-none'
  } else if (isWeekendDay) {
    cellClass = 'text-pink-300 hover:bg-white/10 hover:text-pink-200'
    containerRadius = 'rounded-xl'
  } else {
    cellClass = 'text-slate-200 hover:bg-white/10 hover:text-white'
    containerRadius = 'rounded-xl'
  }

  const isSelected = isStart || isEnd || isSingleSelected

  return (
    <div className="relative" style={{ minHeight: 44 }}>
      {/* Range background strip */}
      {isInRange && (
        <div className="absolute inset-y-1 inset-x-0 bg-indigo-500/15 pointer-events-none z-0" />
      )}
      {isStart && !isSingleSelected && (
        <div className="absolute inset-y-1 right-0 left-1/2 bg-indigo-500/15 pointer-events-none z-0" />
      )}
      {isEnd && (
        <div className="absolute inset-y-1 left-0 right-1/2 bg-indigo-500/15 pointer-events-none z-0" />
      )}

      <motion.button
        className={`relative z-10 w-full h-full flex flex-col items-center justify-center ${containerRadius} ${cellClass} select-none cursor-pointer transition-all duration-150 py-1 px-0.5`}
        style={{ minHeight: 44 }}
        onClick={() => isInCurrentMonth && onClick(date)}
        onMouseEnter={() => isInCurrentMonth && onHover(date)}
        onMouseLeave={() => onHover(null)}
        whileHover={isInCurrentMonth && !isSelected ? { scale: 1.08 } : {}}
        whileTap={isInCurrentMonth ? { scale: 0.95 } : {}}
      >
        {/* Today ring */}
        {isTodayDate && isInCurrentMonth && (
          <span className="absolute inset-0.5 rounded-lg ring-2 ring-indigo-400 pointer-events-none" />
        )}

        {/* Date number */}
        <span className="text-sm font-semibold leading-none">
          {format(date, 'd')}
        </span>

        {/* Holiday dot */}
        {holiday && isInCurrentMonth && (
          <motion.span
            className="mt-0.5 w-1 h-1 rounded-full bg-yellow-400"
            title={holiday}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          />
        )}
      </motion.button>
    </div>
  )
}
