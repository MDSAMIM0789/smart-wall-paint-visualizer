import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineMenu, HiOutlineX, HiOutlineUserCircle } from 'react-icons/hi'
import { PiPaintBrushDuotone } from 'react-icons/pi'

const links = [
  { to: '/colors', label: 'Colors' },
  { to: '/textures', label: 'Textures' },
  { to: '/visualizer', label: 'Visualizer' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      <nav className="glass shadow-soft">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl text-slate-900">
            <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white">
              <PiPaintBrushDuotone size={20} />
            </span>
            Smart<span className="text-primary">Paint</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `focus-ring rounded-md transition-colors hover:text-primary ${isActive ? 'text-primary' : ''}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="btn-secondary py-2.5 px-5 text-sm">
              <HiOutlineUserCircle size={18} /> Log In
            </Link>
            <Link to="/visualizer" className="btn-primary py-2.5 px-5 text-sm">
              Upload Wall
            </Link>
          </div>

          <button
            className="md:hidden focus-ring rounded-md p-2 text-slate-700"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <HiOutlineX size={26} /> : <HiOutlineMenu size={26} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-slate-200 bg-white"
            >
              <div className="flex flex-col p-6 gap-4">
                {links.map((l) => (
                  <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="font-medium text-slate-700">
                    {l.label}
                  </NavLink>
                ))}
                <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary justify-center">Log In</Link>
                <Link to="/visualizer" onClick={() => setOpen(false)} className="btn-primary justify-center">Upload Wall</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
