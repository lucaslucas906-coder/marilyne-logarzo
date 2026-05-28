import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.55], ['0%', '15%'])

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="accueil" ref={ref} className="relative h-screen overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 scale-110 will-change-transform">
        {/* Fallback gradient — visible uniquement si la vidéo ne charge pas */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1c1915] via-[#2d1e14] to-[#3d2a1a]" />
        {/* Vidéo plein écran par-dessus le fallback */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="/hero-poster.png"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Overlay sombre semi-transparent pour lisibilité du texte */}
        <div className="absolute inset-0 bg-warm-dark/50" />
      </motion.div>

      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-b from-transparent to-champagne/40 origin-top"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-t from-transparent to-champagne/40 origin-bottom"
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.38em' }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="font-sans text-champagne text-[10px] md:text-xs tracking-[0.38em] uppercase mb-8"
        >
          Esthéticienne &amp; Spa Praticienne · Côte d'Azur
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif text-6xl md:text-8xl lg:text-9xl text-white font-light leading-none tracking-tight"
        >
          Marilyne
          <br />
          <span className="text-champagne italic">Logarzo</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="w-20 h-px bg-champagne mx-auto my-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="font-serif text-lg md:text-2xl text-white/75 font-light italic max-w-xl leading-relaxed mb-12"
        >
          À domicile, en hôtel ou en entreprise
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          onClick={scrollToServices}
          whileHover={{ scale: 1.03, backgroundColor: '#9a7050' }}
          whileTap={{ scale: 0.97 }}
          className="font-sans text-[11px] tracking-[0.3em] uppercase text-warm-dark bg-champagne px-12 py-4 transition-colors"
        >
          Découvrir mes prestations
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        onClick={scrollToServices}
        aria-label="Défiler vers le bas"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-champagne transition-colors z-10 focus:outline-none"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={26} />
        </motion.div>
      </motion.button>
    </section>
  )
}
