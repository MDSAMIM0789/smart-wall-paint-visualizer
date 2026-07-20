import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi'
import { testimonials } from '../../../data/testimonials.js'

export default function Testimonials() {
  return (
    <section className="bg-white">
      <div className="section">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What People Are Saying</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card p-7"
            >
              <div className="flex gap-1 text-accent mb-4">
                {Array.from({ length: t.rating }).map((_, k) => <HiStar key={k} size={16} />)}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">"{t.quote}"</p>
              <div>
                <p className="font-semibold text-sm text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
