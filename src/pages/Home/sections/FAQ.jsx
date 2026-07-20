import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown } from 'react-icons/hi'

const faqs = [
  { q: 'Does the color look exactly like the real paint?', a: 'We render colors against your photo\'s existing light and shadow, so results are very close, though monitor calibration and lighting conditions can shift perception slightly. We recommend a physical swatch test before a full repaint.' },
  { q: 'What image formats can I upload?', a: 'JPG, PNG, and WEBP up to 15MB. For best region-select accuracy, use a well-lit photo taken straight-on.' },
  { q: 'Can I save multiple versions of the same room?', a: 'Yes. Every applied color combination can be saved as a separate project from your dashboard, so you can compare options side by side later.' },
  { q: 'Is my uploaded photo private?', a: 'Photos are tied to your account only and are never shared publicly. You can delete any project and its image permanently at any time.' },
  { q: 'Do you support textures and wallpaper, not just flat color?', a: 'Yes, the Texture Library includes wood, marble, concrete, stone, fabric, and wallpaper patterns you can apply the same way as paint colors.' },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section className="section max-w-3xl">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Frequently Asked Questions</h2>
      </div>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="card overflow-hidden">
            <button
              className="w-full flex items-center justify-between p-5 text-left font-medium text-slate-800 focus-ring"
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              aria-expanded={openIndex === i}
            >
              {f.q}
              <motion.span animate={{ rotate: openIndex === i ? 180 : 0 }}>
                <HiChevronDown className="text-slate-400" />
              </motion.span>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm text-slate-500 leading-relaxed">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
