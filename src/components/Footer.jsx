import { Mail, Phone } from 'lucide-react'

function InstagramIcon({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'À Propos' },
  { href: '#temoignages', label: 'Témoignages' },
  { href: '#contact', label: 'Contact' },
]

function scrollTo(href) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#100e0c] border-t border-white/5 py-14 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/5">
          {/* Brand */}
          <div>
            <p className="font-serif text-xl text-champagne tracking-widest uppercase leading-none">
              Marilyne
            </p>
            <p className="font-sans text-[9px] text-white/40 tracking-[0.35em] uppercase mt-1">
              Logarzo
            </p>
            <p className="font-sans text-xs text-white/35 mt-4 leading-relaxed">
              Esthéticienne & Spa Praticienne
              <br />
              Côte d'Azur · Nice – Cannes – Monaco
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-[9px] text-white/35 tracking-[0.3em] uppercase mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="font-sans text-xs text-white/45 hover:text-champagne transition-colors tracking-widest uppercase"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-[9px] text-white/35 tracking-[0.3em] uppercase mb-5">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+33624710208"
                className="flex items-center gap-3 font-sans text-xs text-white/40 hover:text-champagne transition-colors"
              >
                <Phone size={13} />
                06 24 71 02 08
              </a>
              <a
                href="mailto:marilynelogarzo@icloud.com"
                className="flex items-center gap-3 font-sans text-xs text-white/40 hover:text-champagne transition-colors"
              >
                <Mail size={13} />
                marilynelogarzo@icloud.com
              </a>
              <a
                href="https://www.instagram.com/marilyne_logarzo_/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-sans text-xs text-white/40 hover:text-champagne transition-colors"
              >
                <InstagramIcon size={13} />
                @marilyne_logarzo_
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8">
          <p className="font-sans text-[10px] text-white/25">
            © {year} Marilyne Logarzo — Tous droits réservés
          </p>
          <p className="font-sans text-[10px] text-white/20">
            Golfe-Juan · Côte d'Azur
          </p>
        </div>
      </div>
    </footer>
  )
}
