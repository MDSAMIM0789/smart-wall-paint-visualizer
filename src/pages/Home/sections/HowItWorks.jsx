import { motion } from 'framer-motion'
import { HiOutlineUpload, HiOutlineCursorClick, HiOutlineColorSwatch, HiOutlineDownload } from 'react-icons/hi'

const steps = [
  { icon: HiOutlineUpload, title: 'Upload a Photo', desc: 'Snap or upload any room image, phone photos work great.' },
  { icon: HiOutlineCursorClick, title: 'Select the Wall', desc: 'Use brush, polygon, or one-click region select to mark surfaces.' },
  { icon: HiOutlineColorSwatch, title: 'Apply a Color', desc: 'Pick from the library, search hex, or dial in RGB manually.' },
  { icon: HiOutlineDownload, title: 'Compare & Download', desc: 'Slide before/after, then save or export your favorite look.' },
]

export default function HowItWorks() {
  return (
    <section className="bg-white">
      <div className="section">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">How It Works</h2>
          <p className="mt-4 text-slate-500">Four steps between a blank wall and a finished decision.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-px bg-slate-200" />
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary text-white flex items-center justify-center shadow-glow relative z-10">
                <s.icon size={26} />
              </div>
              <p className="mt-5 font-semibold text-slate-900">{s.title}</p>
              <p className="mt-2 text-sm text-slate-500">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
