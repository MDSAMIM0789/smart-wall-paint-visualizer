import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { textures } from '../../../data/textures.js'
import { HiArrowRight } from 'react-icons/hi'

export default function PopularTextures() {
  const featured = textures.slice(0, 6)
  return (
    <section className="bg-white">
      <div className="section">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Popular Textures</h2>
            <p className="mt-3 text-slate-500">Beyond flat color, finishes with real depth.</p>
          </div>
          <Link to="/textures" className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            View Texture Library <HiArrowRight />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card overflow-hidden group"
            >
              <div className="h-40" style={{ background: t.swatch }} />
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm text-slate-800">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
