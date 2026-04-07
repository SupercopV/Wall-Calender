# 📅 Interactive Calendar

A beautiful, production-ready interactive calendar built with **React (Vite)**, **Tailwind CSS v3**, and **Framer Motion**.

---

## ✨ Features

- **Seasonal Themes** — Winter / Spring / Summer / Autumn with live theme switcher
- **Date Range Selection** — Click start date, then end date. Highlights the range in between
- **Calendar Navigation** — Smooth slide animation between months
- **Notes with localStorage** — Write notes for any date or date range. Persisted across sessions
- **Holiday Highlights** — US holidays shown with a subtle yellow dot
- **Weekend Highlights** — Saturday/Sunday shown in pink
- **Background Particles** — Animated canvas particle system themed to the season
- **Today Indicator** — Current date highlighted with a glow ring
- **Hover Preview** — Range preview before confirming end date
- **Fully Responsive** — 3-column desktop layout stacks gracefully on mobile
- **Glassmorphism UI** — Frosted glass cards with floating hover lift effect

---

## 🚀 Setup

```bash
# 1. Clone or open the project folder
cd Calender

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── Header.jsx        # Top bar: logo, month nav, theme switcher
│   ├── HeroImage.jsx     # Seasonal hero image panel
│   ├── CalendarGrid.jsx  # 7x6 calendar grid with slide animation
│   ├── DateCell.jsx      # Individual cell: range, holiday, weekend logic
│   ├── NotesPanel.jsx    # Notes editor + history with localStorage
│   └── Particles.jsx     # Canvas particle background
├── context/
│   └── ThemeContext.jsx  # Season-aware theme provider
├── hooks/
│   ├── useCalendar.js    # Date range selection, grid state
│   └── useNotes.js       # localStorage note management
├── App.jsx               # Layout orchestrator
├── main.jsx              # Entry point
└── index.css             # Tailwind + glassmorphism utilities
```

---

## 🧩 Logic Explained

### Date Range Selection (useCalendar.js)
- First click sets startDate
- Second click sets endDate (swaps if end is before start)
- While selecting, hovering over dates shows a live preview range
- Single click on same date = single day mode

### Notes (useNotes.js)
- Keys are YYYY-MM-DD for single or YYYY-MM-DD__YYYY-MM-DD for ranges
- localStorage auto-saves on every change
- NotesPanel loads the note for the current selection automatically

### Seasonal Themes (ThemeContext.jsx)
- Detects the current month and defaults to the matching season
- User can override via the 4-dot theme switcher in the header
- Each season has: background gradient, accent gradient, particle color, hero image

---

## Tech Stack

| Tool | Version |
|---|---|
| React | 19 |
| Vite | 6 |
| Tailwind CSS | 3 |
| Framer Motion | 12 |
| date-fns | 4 |
| lucide-react | latest |
