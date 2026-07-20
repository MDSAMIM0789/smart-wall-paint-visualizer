import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { textures, textureCategories } from '../../data/textures.js'

export default function Textures() {
  const [category, setCategory] = useState('All')

  const filtered = useMemo(
    () => (category === 'All' ? textures : textures.filter((t) => t.category === category)),
    [category]
  )

  return (
    <div className="section">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-4xl font-bold text-slate-900">Texture Library</h1>
        <p className="mt-3 text-slate-500">Wood, marble, concrete, and patterned finishes to layer over flat color.</p>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {['All', ...textureCategories].map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${category === c ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-primary'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card overflow-hidden group">
            <div className="h-44" style={{ background: t.swatch }} />
            <div className="p-5 flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-800">{t.name}</p>
                <p className="text-xs text-slate-400">{t.category}</p>
              </div>
              <Link to="/visualizer" className="btn-primary py-2 px-4 text-xs">Apply</Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
