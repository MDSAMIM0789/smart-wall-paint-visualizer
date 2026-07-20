import { motion } from 'framer-motion'
import Hero from './sections/Hero.jsx'
import WhyChooseUs from './sections/WhyChooseUs.jsx'
import HowItWorks from './sections/HowItWorks.jsx'
import PopularColors from './sections/PopularColors.jsx'
import PopularTextures from './sections/PopularTextures.jsx'
import FeaturedDesigns from './sections/FeaturedDesigns.jsx'
import Testimonials from './sections/Testimonials.jsx'
import FAQ from './sections/FAQ.jsx'
import CTA from './sections/CTA.jsx'

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <Hero />
      <WhyChooseUs />
      <HowItWorks />
      <PopularColors />
      <PopularTextures />
      <FeaturedDesigns />
      <Testimonials />
      <FAQ />
      <CTA />
    </motion.div>
  )
}
