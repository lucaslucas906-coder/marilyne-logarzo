import { Star } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export default function Testimonials() {
  return (
    <section id="temoignages" className="bg-cream py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="font-sans text-champagne text-[10px] tracking-[0.4em] uppercase mb-4">
            Ce qu'ils disent
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-warm-dark font-light mb-6">
            Témoignages
          </h2>
          <div className="w-14 h-px bg-champagne mx-auto" />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-white border border-champagne-light/60 px-10 md:px-20 py-16 text-center">
            <div className="flex justify-center gap-1.5 mb-8 opacity-30">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-champagne fill-champagne" />
              ))}
            </div>
            <p className="font-serif text-2xl md:text-3xl text-warm-dark/40 font-light italic">
              Les avis arrivent bientôt…
            </p>
            <div className="w-10 h-px bg-champagne-light mx-auto mt-8" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
