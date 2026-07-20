import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineSearch } from 'react-icons/hi'
import { colors, colorFamilies, colorCollections } from '../../data/colors.js'
import ColorSwatch from '../../components/ui/ColorSwatch.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function Colors() {
  const [search, setSearch] = useState('')
  const [family, setFamily] = useState('All')
  const [collection, setCollection] = useState('All')
  const { favorites, toggleFavorite } = useApp()

  const filtered = useMemo(() => {
    return colors.filter((c) => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.hex.toLowerCase().includes(search.toLowerCase())
      const matchesFamily = family === 'All' || c.family === family
      const matchesCollection = collection === 'All' || c.collection.includes(collection)
      return matchesSearch && matchesFamily && matchesCollection
    })
  }, [search, family, collection])

  return (
    <div className="section">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-4xl font-bold text-slate-900">Color Library</h1>
        <p className="mt-3 text-slate-500">Search 2,000+ curated shades, then apply straight to your project.</p>
      </div>

      <div className="max-w-xl mx-auto relative mb-8">
        <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or hex code"
          className="w-full rounded-card border border-slate-200 pl-11 pr-4 py-3 text-sm focus-ring shadow-soft"
        />
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-3">
        {['All', ...colorFamilies].map((f) => (
          <button key={f} onClick={() => setFamily(f)} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${family === f ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-primary'}`}>
            {f}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {['All', ...colorCollections].map((c) => (
          <button key={c} onClick={() => setCollection(c)} className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${collection === c ? 'bg-accent text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-accent'}`}>
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-slate-400 py-16">No colors match your search.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {filtered.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.4) }}>
              <ColorSwatch color={c} favorited={favorites.includes(c.id)} onToggleFavorite={toggleFavorite} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
