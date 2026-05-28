import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="bg-warm-dark py-24 md:py-36">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <AnimatedSection className="mb-16">
          <p className="font-sans text-champagne text-[10px] tracking-[0.4em] uppercase mb-4">
            Prenez contact
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-light mb-6">
            Réserver une Séance
          </h2>
          <div className="w-14 h-px bg-champagne mx-auto" />
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <p className="font-sans text-sm text-white/60 mb-12 leading-relaxed">
            Contactez-moi par email ou Instagram
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16">
            {/* Email */}
            <motion.a
              href="mailto:marilynelogarzo@icloud.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 font-sans text-sm text-warm-dark bg-champagne px-8 py-4 hover:bg-champagne-dark transition-colors w-full sm:w-auto justify-center"
            >
              <Mail size={16} />
              marilynelogarzo@icloud.com
            </motion.a>

            {/* Instagram */}
            <motion.a
              href="https://www.instagram.com/marilyne_logarzo_/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 font-sans text-sm text-champagne border border-champagne/70 px-8 py-4 hover:bg-champagne hover:text-warm-dark transition-all w-full sm:w-auto justify-center"
            >
              <InstagramIcon size={16} />
              @marilyne_logarzo_
            </motion.a>
          </div>

          <div className="relative">
            <div className="w-14 h-px bg-champagne/30 mx-auto mb-10" />
            <p className="font-serif text-2xl md:text-3xl text-white/70 font-light italic">
              "À très vite pour un moment détente"
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
