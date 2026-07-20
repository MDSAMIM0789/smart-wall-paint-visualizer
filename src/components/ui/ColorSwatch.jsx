import { HiHeart, HiOutlineHeart } from 'react-icons/hi'
import { motion } from 'framer-motion'

export default function ColorSwatch({ color, favorited, onToggleFavorite, onApply }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="card overflow-hidden group">
      <div className="h-28 relative" style={{ backgroundColor: color.hex }}>
        <button
          onClick={() => onToggleFavorite?.(color.id)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center focus-ring"
          aria-label="Toggle favorite"
        >
          {favorited ? <HiHeart className="text-accent" /> : <HiOutlineHeart className="text-slate-500" />}
        </button>
      </div>
      <div className="p-4">
        <p className="font-semibold text-slate-800 text-sm">{color.name}</p>
        <p className="text-xs text-slate-400 mt-0.5">{color.hex} · RGB {color.rgb}</p>
        <button onClick={() => onApply?.(color)} className="btn-primary w-full mt-3 py-2 text-xs">
          Apply Color
        </button>
      </div>
    </motion.div>
  )
}
