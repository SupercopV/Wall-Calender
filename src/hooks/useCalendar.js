import { useState, useEffect, useCallback } from 'react'
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  isWeekend,
  format,
  isToday,
  isBefore,
  isAfter,
} from 'date-fns'

export function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
  const [hoverDate, setHoverDate] = useState(null)
  const [selecting, setSelecting] = useState(false)

  const prevMonth = () => setCurrentDate(d => subMonths(d, 1))
  const nextMonth = () => setCurrentDate(d => addMonths(d, 1))

  const handleDateClick = useCallback((date) => {
    if (!selecting || !startDate) {
      // First click - set start date
      setStartDate(date)
      setEndDate(null)
      setSelecting(true)
    } else {
      // Second click - set end date
      if (isBefore(date, startDate)) {
        setEndDate(startDate)
        setStartDate(date)
      } else if (isSameDay(date, startDate)) {
        setStartDate(date)
        setEndDate(null)
        setSelecting(false)
        return
      } else {
        setEndDate(date)
      }
      setSelecting(false)
    }
  }, [selecting, startDate])

  const clearSelection = useCallback(() => {
    setStartDate(null)
    setEndDate(null)
    setSelecting(false)
    setHoverDate(null)
  }, [])

  // Build calendar grid (6 weeks x 7 days)
  const getCalendarDays = () => {
    const monthStart = startOfMonth(currentDate)
    const monthEnd = endOfMonth(currentDate)
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 })
    const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })

    const days = []
    let day = gridStart
    while (day <= gridEnd) {
      days.push(day)
      day = addDays(day, 1)
    }
    // Ensure 42 cells always
    while (days.length < 42) {
      days.push(addDays(days[days.length - 1], 1))
    }
    return days.slice(0, 42)
  }

  const getDateState = (date) => {
    const isInCurrentMonth = isSameMonth(date, currentDate)
    const isStart = startDate && isSameDay(date, startDate)
    const isEnd = endDate && isSameDay(date, endDate)
    const isSingleSelected = isStart && !endDate
    const isWeekendDay = isWeekend(date)
    const isTodayDate = isToday(date)

    // Effective end for hover preview
    const effectiveEnd = endDate || (selecting && hoverDate)
    const isInRange = startDate && effectiveEnd &&
      !isSameDay(date, startDate) && !isSameDay(date, effectiveEnd) &&
      isWithinInterval(date, {
        start: isBefore(startDate, effectiveEnd) ? startDate : effectiveEnd,
        end: isBefore(startDate, effectiveEnd) ? effectiveEnd : startDate,
      })

    return {
      isInCurrentMonth,
      isStart,
      isEnd,
      isSingleSelected,
      isInRange,
      isWeekendDay,
      isTodayDate,
    }
  }

  return {
    currentDate,
    startDate,
    endDate,
    hoverDate,
    selecting,
    setHoverDate,
    prevMonth,
    nextMonth,
    handleDateClick,
    clearSelection,
    getCalendarDays,
    getDateState,
  }
}
