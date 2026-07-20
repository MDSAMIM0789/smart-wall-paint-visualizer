import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="section text-center py-32">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-slate-500 mb-8">This wall hasn't been painted yet.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </motion.div>
  )
}
