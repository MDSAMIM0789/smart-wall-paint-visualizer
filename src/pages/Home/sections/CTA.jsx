import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-card bg-gradient-to-br from-primary to-secondary p-12 md:p-16 text-center text-white relative overflow-hidden"
      >
        <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-white/10" />
        <h2 className="text-3xl md:text-4xl font-bold relative">Ready to see your walls in a new light?</h2>
        <p className="mt-4 text-white/80 max-w-xl mx-auto relative">Upload a photo now, no account required to try your first design.</p>
        <Link to="/visualizer" className="btn-accent mt-8 inline-flex relative">Start Visualizing</Link>
      </motion.div>
    </section>
  )
}
