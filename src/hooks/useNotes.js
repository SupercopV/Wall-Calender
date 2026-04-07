import { useState, useEffect } from 'react'
import { format } from 'date-fns'

const STORAGE_KEY = 'calendar_notes'

export function useNotes() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const getNoteKey = (startDate, endDate) => {
    if (!startDate) return null
    if (!endDate || format(startDate, 'yyyy-MM-dd') === format(endDate, 'yyyy-MM-dd')) {
      return format(startDate, 'yyyy-MM-dd')
    }
    return `${format(startDate, 'yyyy-MM-dd')}__${format(endDate, 'yyyy-MM-dd')}`
  }

  const getNote = (startDate, endDate) => {
    const key = getNoteKey(startDate, endDate)
    return key ? (notes[key] || '') : ''
  }

  const saveNote = (startDate, endDate, text) => {
    const key = getNoteKey(startDate, endDate)
    if (!key) return
    setNotes(prev => {
      if (!text.trim()) {
        const { [key]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [key]: text }
    })
  }

  const getAllNotes = () => {
    return Object.entries(notes).map(([key, text]) => {
      const parts = key.split('__')
      return {
        key,
        start: parts[0],
        end: parts[1] || parts[0],
        text,
        isRange: !!parts[1],
      }
    }).sort((a, b) => b.start.localeCompare(a.start))
  }

  const deleteNote = (key) => {
    setNotes(prev => {
      const { [key]: _, ...rest } = prev
      return rest
    })
  }

  return { notes, getNote, saveNote, getAllNotes, deleteNote }
}
