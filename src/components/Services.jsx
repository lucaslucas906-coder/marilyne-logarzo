import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift, Heart, Users } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

/* ─── DATA ──────────────────────────────────────────────────────────────── */

const signatureMassages = [
  {
    name: "L'INSTINCT SUR MESURE",
    type: 'Personnalisé',
    description: "Massage entièrement adapté à vos tensions, vos envies et votre énergie du jour.",
  },
  {
    name: "ONDE D'ÉVASION",
    type: 'Californien',
    description: "Massage lent et fluide enveloppant tout le corps, pression légère à modérée, lâcher-prise complet.",
  },
  {
    name: "ÉLAN PROFOND",
    type: 'Deep Tissue',
    description: "Massage lent et profond avec très peu d'huile, forte pression, libère les tensions profondes.",
  },
  {
    name: "ÉNERGIE NORDIQUE",
    type: 'Suédois',
    description: "Massage dynamique, pressions variées et étirements doux, idéal pour les sportifs.",
  },
  {
    name: "IMMERSION INDONÉSIENNE",
    type: 'Balinais',
    description: "Techniques douces et pressions rythmées, inspiré d'un voyage à Bali, notes de frangipanier.",
  },
]

const specificMassages = [
  {
    name: 'ÉCLAT AUTHENTIQUE',
    duration: '1h30',
    price: '150 €',
    description: "Massage du dos + soin du visage + massage visage et cuir chevelu avec Gua-Sha.",
  },
  {
    name: 'ÉVEIL MATERNITÉ',
    duration: '1h30',
    price: '140 €',
    description: "Massage corps et visage pour femmes enceintes (non pratiqué avant le 1er trimestre), huile de jojoba neutre et coussin de grossesse.",
  },
  {
    name: 'VAGUE DE LÉGÈRETÉ',
    duration: '1h',
    price: '95 €',
    description: "Massage drainant Vodder, sans huile, stimule les ganglions lymphatiques.",
  },
  {
    name: 'LIGNE HARMONIE',
    duration: '1h',
    price: '95 €',
    description: "Massage amincissant/raffermissant, lisse et tonifie la silhouette.",
  },
  {
    name: 'JEUNESSE IMPÉRIALE',
    duration: '1h15',
    price: '130 €',
    description: "Massage japonais Kobido, nettoyage en profondeur avec gommage + masque frais.",
  },
  {
    name: 'ÉQUILIBRE VITAL',
    duration: '1h',
    price: '110 €',
    description: "Massage des pieds, réflexologie plantaire.",
  },
]

const addOns = [
  { name: 'LIGNE DÉLICATE', price: '20 €', description: 'Épilation des sourcils' },
  { name: 'TOUCHE DE LUMIÈRE', price: '30 €', description: 'Masque frais du visage' },
  { name: 'BRISE RAFRAÎCHISSANTE', price: '30 €', description: 'Soin jambes légères cryothérapie' },
  { name: 'SOURCE VOLCANIQUE', price: '30 €', description: 'Pierres chaudes' },
  { name: 'DOUCEUR EXFOLIANTE', price: '40 €', description: 'Gommage du corps' },
  { name: 'SÉRÉNITÉ DES EXTRÉMITÉS', price: '30 €/zone', description: 'Manucure et/ou pédicure express' },
]

const maquillage = [
  {
    name: 'ÉCLAT DU JOUR',
    price: '80 €',
    description: "Maquillage naturel et lumineux avec conseils personnalisés",
  },
  {
    name: 'SOIRÉE ÉLÉGANTE',
    price: '90 €',
    description: "Maquillage sophistiqué pour événement ou shooting",
  },
  {
    name: "JOUR D'EXCEPTION",
    price: 'Mariée 120 € · Essai 80 €',
    description: "Le jour le plus beau mérite le soin le plus précis.",
  },
  {
    name: 'FORFAITS GROUPE',
    price: 'Sur devis',
    description: "Enterrement de vie de jeune fille, groupe d'amis, équipe…",
  },
  {
    name: 'CRÉATIONS ARTISTIQUES & ÉVÉNEMENTIELLES',
    price: 'Sur devis',
    description: "Halloween, carnaval, gala, body painting, belly painting femmes enceintes, enfants avec parent.",
  },
]

const infoCards = [
  {
    icon: Heart,
    title: 'Parenthèse Maternité',
    text: "Le massage Éveil Maternité est réservé à partir du 3e trimestre. Le belly painting est disponible à partir du 5e mois.",
  },
  {
    icon: Gift,
    title: 'Moment à Offrir',
    text: "Offrez un moment de bien-être avec nos cartes cadeaux, disponibles pour toutes les prestations.",
  },
  {
    icon: Users,
    title: 'Partage Précieux',
    text: "Massages en duo sur demande, en collaboration avec Julia (yoga) et Marie (nutrition).",
  },
]

const tabs = [
  { key: 'massages', label: 'Massages' },
  { key: 'maquillage', label: 'Maquillage' },
  { key: 'addons', label: 'Add-Ons' },
]

/* ─── COMPONENT ─────────────────────────────────────────────────────────── */

export default function Services() {
  const [activeTab, setActiveTab] = useState('massages')

  return (
    <section id="services" className="bg-cream py-24 md:py-36">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="font-sans text-champagne text-[10px] tracking-[0.4em] uppercase mb-4">
            Ce que je propose
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-warm-dark font-light mb-6">
            Mes Prestations
          </h2>
          <div className="w-14 h-px bg-champagne mx-auto" />
        </AnimatedSection>

        {/* Tabs */}
        <AnimatedSection delay={0.15} className="flex justify-center mb-14">
          <div className="flex border border-champagne-light flex-wrap justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`font-sans text-[11px] tracking-[0.22em] uppercase px-8 py-3.5 transition-all ${
                  activeTab === tab.key
                    ? 'bg-champagne text-warm-dark'
                    : 'bg-transparent text-warm-muted hover:text-champagne'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Tab Content */}
        <AnimatePresence mode="wait">

          {/* ── MASSAGES ── */}
          {activeTab === 'massages' && (
            <motion.div
              key="massages"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.4 }}
            >
              {/* Intro */}
              <p className="font-serif text-center italic text-warm-muted text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
                "Chaque soin débute par une méditation guidée et un rituel de respiration consciente."
              </p>

              {/* Signature massages */}
              <div className="mb-14">
                <div className="flex items-center gap-5 mb-4">
                  <h3 className="font-serif text-2xl text-warm-dark whitespace-nowrap">
                    Massage Signature
                  </h3>
                  <div className="flex-1 h-px bg-champagne-light" />
                </div>

                {/* Pricing tiers */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {[
                    { duration: '1h', price: '100 €' },
                    { duration: '1h30', price: '140 €' },
                    { duration: '2h', price: '180 €' },
                  ].map(({ duration, price }) => (
                    <div
                      key={duration}
                      className="flex items-center gap-2 border border-champagne-light bg-white px-5 py-2.5"
                    >
                      <span className="font-sans text-[10px] tracking-widest text-warm-muted uppercase">
                        {duration}
                      </span>
                      <span className="text-champagne/40 text-xs">·</span>
                      <span className="font-serif text-champagne text-lg">{price}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {signatureMassages.map((m, i) => (
                    <motion.article
                      key={m.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.45 }}
                      whileHover={{ y: -4, boxShadow: '0 16px 36px rgba(196,149,106,0.1)' }}
                      className="bg-white border border-champagne-light/50 p-7 cursor-default transition-shadow"
                    >
                      <div className="w-5 h-px bg-champagne mb-5" />
                      <p className="font-sans text-[10px] tracking-[0.25em] text-champagne uppercase mb-1">
                        {m.type}
                      </p>
                      <h4 className="font-serif text-lg text-warm-dark mb-3 leading-snug">
                        {m.name}
                      </h4>
                      <p className="font-sans text-sm text-warm-muted leading-relaxed">
                        {m.description}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </div>

              {/* Specific massages */}
              <div>
                <div className="flex items-center gap-5 mb-8">
                  <h3 className="font-serif text-2xl text-warm-dark whitespace-nowrap">
                    Massage Spécifique
                  </h3>
                  <div className="flex-1 h-px bg-champagne-light" />
                </div>

                <div className="space-y-0 max-w-3xl">
                  {specificMassages.map((m, i) => (
                    <motion.div
                      key={m.name}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.45 }}
                      className={`flex flex-col sm:flex-row sm:items-start gap-3 py-5 group ${
                        i < specificMassages.length - 1
                          ? 'border-b border-champagne-light/40'
                          : ''
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline gap-3 mb-1.5">
                          <h4 className="font-serif text-lg text-warm-dark group-hover:text-champagne transition-colors">
                            {m.name}
                          </h4>
                          <span className="font-sans text-[10px] tracking-widest text-warm-muted/70 uppercase">
                            {m.duration}
                          </span>
                        </div>
                        <p className="font-sans text-sm text-warm-muted leading-relaxed">
                          {m.description}
                        </p>
                      </div>
                      <span className="font-serif text-champagne text-xl sm:ml-6 flex-shrink-0">
                        {m.price}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── MAQUILLAGE ── */}
          {activeTab === 'maquillage' && (
            <motion.div
              key="maquillage"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl mx-auto"
            >
              <div className="space-y-0">
                {maquillage.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.09, duration: 0.45 }}
                    className={`flex flex-col sm:flex-row sm:items-start gap-3 py-6 group ${
                      i < maquillage.length - 1 ? 'border-b border-champagne-light/40' : ''
                    }`}
                  >
                    <div className="flex-1">
                      <h4 className="font-serif text-lg text-warm-dark group-hover:text-champagne transition-colors mb-2">
                        {item.name}
                      </h4>
                      <p className="font-sans text-sm text-warm-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="font-serif text-champagne text-lg sm:ml-6 flex-shrink-0 sm:text-right max-w-[120px]">
                      {item.price}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── ADD-ONS ── */}
          {activeTab === 'addons' && (
            <motion.div
              key="addons"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto"
            >
              {addOns.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  whileHover={{ y: -4, boxShadow: '0 16px 36px rgba(196,149,106,0.1)' }}
                  className="bg-white border border-champagne-light/50 p-7 cursor-default transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-5 h-px bg-champagne mt-3" />
                    <span className="font-serif text-champagne text-xl">{item.price}</span>
                  </div>
                  <h4 className="font-serif text-base text-warm-dark mb-2 leading-snug">
                    {item.name}
                  </h4>
                  <p className="font-sans text-sm text-warm-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}

        </AnimatePresence>

        {/* ── INFO CARDS ── */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {infoCards.map(({ icon: Icon, title, text }, i) => (
            <AnimatedSection key={title} delay={i * 0.1}>
              <div className="border border-champagne-light/50 bg-white/60 p-7 text-center h-full">
                <div className="w-10 h-10 border border-champagne/30 flex items-center justify-center mx-auto mb-5">
                  <Icon size={18} className="text-champagne" />
                </div>
                <h4 className="font-serif text-lg text-warm-dark mb-3">{title}</h4>
                <p className="font-sans text-sm text-warm-muted leading-relaxed">{text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
