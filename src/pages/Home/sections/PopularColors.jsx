import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { colors } from '../../../data/colors.js'
import { HiArrowRight } from 'react-icons/hi'

export default function PopularColors() {
  const popular = colors.filter((c) => c.collection.includes('Popular')).slice(0, 8)
  return (
    <section className="section">
      <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Popular Colors</h2>
          <p className="mt-3 text-slate-500">Shades our community keeps coming back to.</p>
        </div>
        <Link to="/colors" className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
          View Color Library <HiArrowRight />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {popular.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="group"
          >
            <div className="aspect-square rounded-2xl shadow-soft group-hover:shadow-lift group-hover:-translate-y-1 transition-all" style={{ backgroundColor: c.hex }} />
            <p className="text-xs font-medium text-slate-700 mt-2 truncate">{c.name}</p>
            <p className="text-[11px] text-slate-400">{c.hex}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
