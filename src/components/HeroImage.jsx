import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

// Hero images from Unsplash (reliable CDN, no-auth)
const SEASON_IMAGES = {
  winter: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800&q=80',
  spring: 'https://images.unsplash.com/photo-1490750967868-88df5691cc4c?w=800&q=80',
  summer: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
  autumn: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
}

const SEASON_QUOTES = {
  winter: '"Every winter has its spring."',
  spring: '"Spring is nature\'s way of saying let\'s party."',
  summer: '"Live in the sunshine, swim in the sea."',
  autumn: '"Autumn shows us how beautiful it is to let things go."',
}

export default function HeroImage() {
  const { theme, currentTheme } = useTheme()

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl glass-card h-full min-h-[280px] md:min-h-0 flex flex-col justify-end"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      whileHover={{ scale: 1.01 }}
    >
      {/* Background image */}
      <motion.div
        key={currentTheme}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${SEASON_IMAGES[currentTheme]})` }}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      {/* Gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t ${theme.heroGradient} opacity-90`} />

      {/* Floating decorative rings */}
      <motion.div
        className={`absolute top-6 right-6 w-20 h-20 rounded-full bg-gradient-to-br ${theme.accent} opacity-20 blur-xl`}
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`absolute top-14 right-14 w-10 h-10 rounded-full bg-gradient-to-br ${theme.accent} opacity-30 blur-md`}
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      {/* Season badge */}
      <motion.div
        className="absolute top-4 left-4 glass px-3 py-1.5 rounded-full text-xs font-medium text-white flex items-center gap-1.5"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <span className={`w-2 h-2 rounded-full bg-gradient-to-br ${theme.accent}`} />
        {theme.name}
      </motion.div>

      {/* Bottom content */}
      <div className="relative z-10 p-6">
        <motion.p
          key={currentTheme}
          className="text-sm text-slate-300 italic leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {SEASON_QUOTES[currentTheme]}
        </motion.p>

        {/* Decorative line */}
        <motion.div
          className={`mt-3 h-0.5 bg-gradient-to-r ${theme.accent} rounded-full w-16 opacity-60`}
          initial={{ width: 0 }}
          animate={{ width: 64 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        />
      </div>
    </motion.div>
  )
}
