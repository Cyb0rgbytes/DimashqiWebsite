import { motion } from 'framer-motion'
import { Coffee, CakeSlice, CupSoda } from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { HIGHLIGHTS } from '../i18n/content.js'
import { asset, SectionHeading, Reveal, CalligraphyWash } from './ui/Primitives.jsx'

const ICONS = { coffee: Coffee, dessert: CakeSlice, tea: CupSoda }

export default function Highlights() {
  const { t } = useLang()

  return (
    <section id="highlights" className="section-pad relative overflow-hidden bg-night-900">
      <CalligraphyWash />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline-gold" />
      <div className="shell relative">
        <SectionHeading eyebrow={HIGHLIGHTS.eyebrow} title={HIGHLIGHTS.title} />

        <div className="mt-16 grid gap-7 md:grid-cols-3 md:gap-6">
          {HIGHLIGHTS.items.map((item, i) => {
            const Icon = ICONS[item.key]
            return (
              <Reveal key={item.key} delay={i * 0.12}>
                <motion.article
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="glass-card group relative h-full overflow-hidden rounded-[1.5rem] transition-colors duration-500"
                >
                  {/* Photo. The medallion straddles the photo/text boundary, so it
                      lives outside the clipped box — inside it, overflow-hidden
                      sliced the circle and its icon exactly in half. */}
                  <div className="relative">
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <img
                        src={asset(item.image)}
                        alt={t(item.title)}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-night-800 via-night-800/45 to-transparent" />
                    </div>

                    {/* Icon medallion */}
                    <div className="absolute -bottom-8 start-7 grid h-16 w-16 place-items-center rounded-full border border-gold-500/45 bg-night-900/90 text-gold-400 backdrop-blur-sm transition-all duration-500 group-hover:border-gold-400 group-hover:text-gold-300">
                      <Icon size={26} strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="px-7 pb-8 pt-14">
                    <h3 className="font-display text-2xl text-cream-50 transition-colors duration-300 group-hover:text-gold-300 sm:text-[1.6rem]">
                      {t(item.title)}
                    </h3>
                    <p className="mt-3.5 text-sm leading-loose text-cream-200/70">{t(item.body)}</p>
                  </div>

                  {/* Sweep highlight */}
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-300/[0.07] to-transparent transition-transform duration-[1.1s] group-hover:translate-x-full" />
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
