import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { StickyNote, Trash2, Save, Plus, BookOpen, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function NotesPanel({ startDate, endDate, getNote, saveNote, getAllNotes, deleteNote, onClearSelection }) {
  const { theme } = useTheme()
  const [text, setText] = useState('')
  const [saved, setSaved] = useState(false)
  const [activeTab, setActiveTab] = useState('editor') // 'editor' | 'history'

  // Load note when selection changes
  useEffect(() => {
    if (startDate) {
      setText(getNote(startDate, endDate))
      setSaved(false)
    } else {
      setText('')
    }
  }, [startDate, endDate])

  const handleSave = () => {
    if (!startDate) return
    saveNote(startDate, endDate, text)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const getSelectionLabel = () => {
    if (!startDate) return null
    if (!endDate || format(startDate, 'yyyy-MM-dd') === format(endDate, 'yyyy-MM-dd')) {
      return format(startDate, 'MMMM d, yyyy')
    }
    return `${format(startDate, 'MMM d')} → ${format(endDate, 'MMM d, yyyy')}`
  }

  const allNotes = getAllNotes()
  const selectionLabel = getSelectionLabel()

  return (
    <motion.div
      className="glass-card h-full flex flex-col overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Panel Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg bg-gradient-to-br ${theme.accent} shadow`}>
              <StickyNote className="w-4 h-4 text-white" />
            </div>
            <h3 className="font-display font-semibold text-white text-sm">Notes</h3>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 glass rounded-lg p-0.5">
            {[
              { id: 'editor', label: 'Edit', icon: Plus },
              { id: 'history', label: `Saved (${allNotes.length})`, icon: BookOpen },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${theme.accent} text-white shadow`
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <tab.icon className="w-3 h-3" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selection label */}
        <AnimatePresence mode="wait">
          {selectionLabel ? (
            <motion.div
              key={selectionLabel}
              className="flex items-center justify-between"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
            >
              <span className={`text-xs font-medium bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>
                📅 {selectionLabel}
              </span>
              <button
                onClick={onClearSelection}
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ) : (
            <motion.p
              key="no-selection"
              className="text-xs text-slate-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Select a date or range to add a note
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === 'editor' ? (
            <motion.div
              key="editor"
              className="flex-1 flex flex-col p-4 gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <textarea
                value={text}
                onChange={e => { setText(e.target.value); setSaved(false) }}
                disabled={!startDate}
                placeholder={startDate ? 'Write your notes here...' : 'First, select a date on the calendar →'}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-slate-200 placeholder-slate-600 resize-none focus:outline-none focus:border-white/20 focus:bg-white/8 transition-all scrollbar-hide"
                style={{ minHeight: 140 }}
              />

              <motion.button
                onClick={handleSave}
                disabled={!startDate || !text.trim()}
                className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-medium text-sm transition-all ${
                  saved
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : startDate && text.trim()
                    ? `bg-gradient-to-r ${theme.accent} text-white shadow-lg hover:shadow-xl hover:scale-[1.02]`
                    : 'bg-white/5 text-slate-600 cursor-not-allowed'
                }`}
                whileTap={startDate && text.trim() ? { scale: 0.97 } : {}}
              >
                <Save className="w-4 h-4" />
                {saved ? '✓ Saved!' : 'Save Note'}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="history"
              className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-hide"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <AnimatePresence>
                {allNotes.length === 0 ? (
                  <motion.div
                    className="text-center py-8 text-slate-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">No saved notes yet</p>
                  </motion.div>
                ) : (
                  allNotes.map(note => (
                    <motion.div
                      key={note.key}
                      className="glass rounded-xl p-3 group"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      layout
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-medium bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent mb-1`}>
                            {note.isRange
                              ? `${note.start} → ${note.end}`
                              : note.start}
                          </p>
                          <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{note.text}</p>
                        </div>
                        <button
                          onClick={() => deleteNote(note.key)}
                          className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition-all p-1 rounded-lg hover:bg-red-400/10 flex-shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
