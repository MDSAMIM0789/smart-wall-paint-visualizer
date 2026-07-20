import { motion } from 'framer-motion'

const designs = [
  { id: 1, title: 'Coastal Living Room', colorA: '#B8D8E8', colorB: '#F5F1E9' },
  { id: 2, title: 'Moody Study', colorA: '#1E293B', colorB: '#4B3428' },
  { id: 3, title: 'Warm Minimal Kitchen', colorA: '#E8C170', colorB: '#F7F3E8' },
  { id: 4, title: 'Botanical Bedroom', colorA: '#9CAF88', colorB: '#EAF0EF' },
]

export default function FeaturedDesigns() {
  return (
    <section className="section">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Featured Designs</h2>
        <p className="mt-4 text-slate-500">Full-room palettes assembled by our design team for inspiration.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        {designs.map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card overflow-hidden group cursor-pointer"
          >
            <div className="h-56 flex">
              <div className="w-2/3 h-full" style={{ backgroundColor: d.colorA }} />
              <div className="w-1/3 h-full" style={{ backgroundColor: d.colorB }} />
            </div>
            <div className="p-5 flex items-center justify-between">
              <p className="font-semibold text-slate-800">{d.title}</p>
              <span className="text-xs text-primary font-semibold opacity-0 group-hover:opacity-100 transition-opacity">View Palette →</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
