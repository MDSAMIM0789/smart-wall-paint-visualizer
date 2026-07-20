import { motion } from 'framer-motion'
import { HiX } from 'react-icons/hi'
import CompareSlider from '../../components/ui/CompareSlider.jsx'

export default function CompareModal({ beforeSrc, afterSrc, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-white font-semibold">Before &amp; After</h3>
          <button onClick={onClose} className="text-slate-300 hover:text-white"><HiX size={22} /></button>
        </div>
        <CompareSlider beforeSrc={beforeSrc} afterSrc={afterSrc} />
        <p className="text-xs text-slate-400 mt-3 text-center">Drag the handle to compare your original wall against the new design.</p>
      </motion.div>
    </motion.div>
  )
}
