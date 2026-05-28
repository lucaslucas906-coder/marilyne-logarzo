import AnimatedSection from './AnimatedSection'

export default function About() {
  return (
    <section id="about" className="bg-warm-dark py-24 md:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Image */}
          <AnimatedSection direction="right" className="relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              {/* Fallback en dessous */}
              <div className="absolute inset-0 bg-gradient-to-br from-warm-mid via-[#2d1e14] to-[#1c1915] flex items-center justify-center">
                <span className="font-serif text-8xl text-champagne/15 select-none">ML</span>
              </div>
              {/* Photo par-dessus */}
              <img
                src="/about-photo.png"
                alt="Marilyne Logarzo — Esthéticienne & Spa Praticienne"
                className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 md:-left-6 bg-champagne px-7 py-5">
              <p className="font-serif text-4xl text-warm-dark font-light leading-none">10+</p>
              <p className="font-sans text-[9px] text-warm-dark/75 tracking-[0.3em] uppercase mt-1">
                Années d'expérience
              </p>
            </div>
          </AnimatedSection>

          {/* Text */}
          <AnimatedSection direction="left" className="lg:pl-6">
            <p className="font-sans text-champagne text-[10px] tracking-[0.4em] uppercase mb-6">
              À Propos
            </p>

            <h2 className="font-serif text-4xl md:text-5xl text-white font-light leading-tight mb-6">
              Une passion,
              <br />
              <em className="text-champagne not-italic">un engagement</em>
            </h2>

            <div className="w-14 h-px bg-champagne mb-8" />

            <p className="font-sans text-sm text-white/65 leading-[1.9]">
              Originaire de Nice, esthéticienne et spa praticienne diplômée, j'évolue depuis plus de
              dix ans dans l'univers du bien-être, à Courchevel, en Corse et sur la Côte d'Azur. Ces
              expériences m'ont permis de travailler au sein d'établissements d'excellence et de
              collaborer avec de belles marques cosmétiques, tout en affinant ma vision du soin et
              l'importance portée à chaque détail. Aujourd'hui, je donne vie à ma micro-entreprise
              pour vous proposer des soins du visage et du corps, des massages et du maquillage, à
              domicile, en hôtel ou en entreprise, entre Nice, Cannes et Monaco.
            </p>

            {/* Languages */}
            <div className="flex flex-wrap gap-2 mt-8">
              {['Français', 'English', 'Italiano'].map((lang) => (
                <span
                  key={lang}
                  className="font-sans text-[10px] tracking-[0.2em] uppercase text-champagne border border-champagne/30 px-3 py-1"
                >
                  {lang}
                </span>
              ))}
            </div>

            {/* Location note */}
            <p className="font-sans text-xs text-white/35 mt-6 leading-relaxed italic">
              Basée à Golfe-Juan · Se déplace sur Nice et alentours
              <br />
              Frais de déplacement calculés selon distance, communiqués à l'avance.
            </p>

            {/* Stats */}
            <div className="flex gap-10 mt-10 pt-10 border-t border-white/10">
              {[
                { value: '10+', label: "Ans d'expérience" },
                { value: 'Nice — Monaco', label: 'Zone de déplacement' },
                { value: '3', label: 'Langues' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-serif text-2xl text-champagne leading-tight">{value}</p>
                  <p className="font-sans text-[10px] text-white/40 tracking-widest uppercase mt-1 leading-snug">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
