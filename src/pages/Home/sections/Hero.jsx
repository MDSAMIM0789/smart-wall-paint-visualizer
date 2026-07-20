import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineUpload, HiArrowRight } from 'react-icons/hi'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-grid-fade [background-size:22px_22px] opacity-40" />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-24 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-primary/10 rounded-full px-4 py-1.5 mb-6">
            New · Real-time wall painting
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
            Visualize Your <span className="text-primary">Perfect Wall</span> Colors
          </h1>
          <p className="mt-6 text-lg text-slate-500 max-w-lg">
            Upload a photo of any room, paint the walls in seconds, and compare
            shades side by side before a single drop hits the surface.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/visualizer" className="btn-primary text-base">
              <HiOutlineUpload size={20} /> Upload Wall
            </Link>
            <Link to="/colors" className="btn-secondary text-base">
              Explore Colors <HiArrowRight size={18} />
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-8 text-sm text-slate-500">
            <div><p className="text-2xl font-bold text-slate-900 font-display">40K+</p>Rooms visualized</div>
            <div><p className="text-2xl font-bold text-slate-900 font-display">2,000+</p>Curated colors</div>
            <div><p className="text-2xl font-bold text-slate-900 font-display">4.9/5</p>Average rating</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-card overflow-hidden shadow-lift border border-slate-100">
            <svg viewBox="0 0 600 460" className="w-full h-auto">
              <rect width="600" height="460" fill="#F5F1E9" />
              <rect x="0" y="0" width="600" height="300" fill="#B8D8E8" />
              <rect x="0" y="300" width="600" height="160" fill="#C9AE8C" />
              <rect x="60" y="60" width="160" height="200" rx="6" fill="#EAF0EF" stroke="#cbd5e1" strokeWidth="4" />
              <rect x="380" y="90" width="150" height="150" rx="6" fill="#3E6E8E" opacity="0.85" />
              <rect x="250" y="230" width="110" height="150" rx="8" fill="#4B3428" />
              <rect x="270" y="250" width="70" height="90" rx="4" fill="#7A5A44" />
              <circle cx="500" cy="60" r="26" fill="#F0B65C" />
            </svg>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -bottom-6 -left-6 card p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: '#3E6E8E' }} />
            <div>
              <p className="text-xs text-slate-400">Applied color</p>
              <p className="text-sm font-semibold">Harbor Blue</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
