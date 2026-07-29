import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ConciergeBell,
  Images,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { EXPLORE, NAV } from '../i18n/content.js'
import Hero from '../components/Hero.jsx'
import {
  CalligraphyWash,
  CornerFrame,
  Reveal,
  SectionHeading,
} from '../components/ui/Primitives.jsx'

const ICONS = { BookOpen, Sparkles, Images, UtensilsCrossed, ConciergeBell, MapPin }

export default function HomePage() {
  return (
    <>
      <Hero />
      <Explore />
    </>
  )
}

/** Six cards, one per inner page — the home page's map of the site. */
function Explore() {
  const { t, isRtl } = useLang()
  const Arrow = isRtl ? ArrowLeft : ArrowRight

  return (
    <section id="explore" className="section-pad relative overflow-hidden bg-night-900">
      <CalligraphyWash />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline-gold" />
      <div className="pointer-events-none absolute -start-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-gold-600/[0.07] blur-[130px]" />

      <div className="shell relative">
        <SectionHeading eyebrow={EXPLORE.eyebrow} title={EXPLORE.title} body={EXPLORE.body} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORE.cards.map((card, i) => {
            const Icon = ICONS[card.icon]
            const path = NAV.find((n) => n.id === card.id)?.path ?? '/'
            return (
              <Reveal key={card.id} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -7 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="h-full"
                >
                  <Link
                    to={path}
                    className="glass-card group relative flex h-full flex-col gap-4 rounded-2xl p-7 transition-colors duration-400"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold-500/35 bg-night-900/50 text-gold-400 transition-colors duration-300 group-hover:border-gold-400 group-hover:text-gold-300">
                      <Icon size={19} strokeWidth={1.5} />
                    </span>

                    <div>
                      <h3 className="font-display text-2xl leading-[1.3] text-cream-50 transition-colors group-hover:text-gold-300">
                        {t(card.title)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-loose text-cream-200/70">{t(card.body)}</p>
                    </div>

                    <span className="font-eyebrow mt-auto flex items-center gap-2 pt-2 text-[0.62rem] uppercase tracking-widest text-gold-500 transition-colors group-hover:text-gold-300">
                      {t({ ar: 'افتح الصفحة', en: 'Open the page' })}
                      <Arrow size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </span>

                    <CornerFrame className="opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                  </Link>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
