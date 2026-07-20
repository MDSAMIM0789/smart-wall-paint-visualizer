import { AnimatePresence, motion } from 'framer-motion'
import { HiCheckCircle, HiXCircle, HiX } from 'react-icons/hi'

export default function Toast({ toasts, onDismiss }) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 w-80">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40 }}
            className="card p-4 flex items-start gap-3"
          >
            {t.type === 'error' ? (
              <HiXCircle className="text-red-500 shrink-0" size={22} />
            ) : (
              <HiCheckCircle className="text-emerald-500 shrink-0" size={22} />
            )}
            <p className="text-sm text-slate-700 flex-1">{t.message}</p>
            <button onClick={() => onDismiss(t.id)} className="text-slate-400 hover:text-slate-600 focus-ring rounded">
              <HiX size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
