import { motion } from 'framer-motion'
import { HiOutlineSparkles, HiOutlineLightningBolt, HiOutlineShieldCheck, HiOutlineColorSwatch } from 'react-icons/hi'

const features = [
  { icon: HiOutlineSparkles, title: 'True-to-Wall Rendering', desc: 'Our blend engine preserves shadows and texture so painted colors look real, not flat.' },
  { icon: HiOutlineLightningBolt, title: 'Instant Preview', desc: 'See changes update live as you pick, no waiting, no page reloads.' },
  { icon: HiOutlineColorSwatch, title: '2,000+ Curated Colors', desc: 'Search by name, hex, or mood, from soft neutrals to bold statement shades.' },
  { icon: HiOutlineShieldCheck, title: 'Private by Default', desc: 'Your room photos stay in your account. Delete anytime, no exceptions.' },
]

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Why Choose SmartPaint</h2>
        <p className="mt-4 text-slate-500">Built for people who want confidence before commitment, not another swatch card taped to a wall.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="card p-7 hover:shadow-lift hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">
              <f.icon size={24} />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
