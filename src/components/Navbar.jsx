import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'À Propos' },
  { href: '#temoignages', label: 'Témoignages' },
  { href: '#contact', label: 'Contact' },
]

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleLink = (href) => {
    setMenuOpen(false)
    scrollTo(href)
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-warm-dark/95 backdrop-blur-sm shadow-2xl' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => handleLink('#accueil')} className="text-left group">
          <span className="font-serif text-xl text-champagne tracking-widest uppercase block leading-none">
            Marilyne
          </span>
          <span className="font-sans text-[9px] text-white/50 tracking-[0.35em] uppercase block mt-0.5">
            Logarzo
          </span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <button
                onClick={() => handleLink(href)}
                className="font-sans text-[11px] tracking-[0.25em] text-white/75 hover:text-champagne transition-colors uppercase"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => handleLink('#contact')}
          className="hidden md:block font-sans text-[11px] tracking-[0.25em] text-champagne border border-champagne/70 px-5 py-2 hover:bg-champagne hover:text-warm-dark transition-all uppercase"
        >
          Réserver
        </button>

        {/* Burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-1"
          aria-label="Ouvrir le menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-warm-dark/97 backdrop-blur-sm overflow-hidden border-t border-white/5"
          >
            <ul className="px-6 py-4 flex flex-col gap-1">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <button
                    onClick={() => handleLink(href)}
                    className="font-sans text-[11px] tracking-[0.25em] text-white/75 hover:text-champagne transition-colors uppercase w-full text-left py-3 border-b border-white/5"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li className="pt-3">
                <button
                  onClick={() => handleLink('#contact')}
                  className="font-sans text-[11px] tracking-[0.25em] text-champagne border border-champagne/70 px-5 py-2.5 hover:bg-champagne hover:text-warm-dark transition-all uppercase w-full"
                >
                  Réserver
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
