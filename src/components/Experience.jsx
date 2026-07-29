import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bike,
  Star,
  UtensilsCrossed,
  ConciergeBell,
  Sparkles,
  Users,
  CalendarCheck,
  CreditCard,
  Baby,
  CircleParking,
  Check,
} from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { EXPERIENCE } from '../i18n/content.js'
import { SectionHeading, Reveal, CalligraphyWash } from './ui/Primitives.jsx'

const ICONS = {
  Bike,
  Star,
  UtensilsCrossed,
  ConciergeBell,
  Sparkles,
  Users,
  CalendarCheck,
  CreditCard,
  Baby,
  CircleParking,
}

export default function Experience() {
  const { t } = useLang()
  const [activeKey, setActiveKey] = useState(EXPERIENCE.groups[0].key)
  const active = EXPERIENCE.groups.find((g) => g.key === activeKey) ?? EXPERIENCE.groups[0]
  const ActiveIcon = ICONS[active.icon]

  return (
    <section id="experience" className="section-pad relative overflow-hidden bg-night-800">
      <CalligraphyWash />
      <div className="arabesque pointer-events-none absolute inset-0 opacity-[0.035]" />
      <div className="pointer-events-none absolute -start-24 bottom-0 h-96 w-96 rounded-full bg-gold-600/10 blur-[130px]" />

      <div className="shell relative">
        <SectionHeading eyebrow={EXPERIENCE.eyebrow} title={EXPERIENCE.title} body={EXPERIENCE.body} />

        <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-10">
          {/* Category rail */}
          <Reveal>
            <div className="flex gap-2.5 overflow-x-auto pb-3 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
              {EXPERIENCE.groups.map((group) => {
                const Icon = ICONS[group.icon]
                const isActive = group.key === activeKey
                return (
                  <button
                    key={group.key}
                    onClick={() => setActiveKey(group.key)}
                    className={`relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3.5 text-start text-sm transition-colors duration-300 lg:w-full ${
                      isActive ? 'text-gold-200' : 'text-cream-200/65 hover:text-cream-50'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="exp-active"
                        className="absolute inset-0 -z-10 rounded-xl border border-gold-500/35 bg-gold-500/10"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      />
                    )}
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors duration-300 ${
                        isActive
                          ? 'border-gold-500/50 bg-night-900/60 text-gold-300'
                          : 'border-cream-300/15 text-cream-300/60'
                      }`}
                    >
                      <Icon size={16} strokeWidth={1.6} />
                    </span>
                    <span className="whitespace-nowrap font-semibold lg:whitespace-normal">
                      {t(group.title)}
                    </span>
                    <span
                      className={`ms-auto hidden rounded-full px-2 py-0.5 text-[0.6rem] transition-colors lg:inline ${
                        isActive ? 'bg-gold-500/20 text-gold-300' : 'bg-cream-300/5 text-cream-300/45'
                      }`}
                    >
                      {group.items.length}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* Panel */}
          <Reveal delay={0.1}>
            <div className="glass-card relative min-h-[24rem] overflow-hidden rounded-[1.5rem] p-7 sm:p-10">
              <div className="arabesque pointer-events-none absolute inset-0 opacity-[0.04]" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeKey}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-gold-500/40 bg-night-900/60 text-gold-300">
                      <ActiveIcon size={24} strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-cream-50 sm:text-3xl">
                        {t(active.title)}
                      </h3>
                      <p className="font-eyebrow mt-1 text-[0.6rem] uppercase tracking-widest text-gold-500">
                        {active.items.length} {t({ ar: 'عنصراً', en: 'items' })}
                      </p>
                    </div>
                  </div>

                  <div className="my-7 h-px hairline-gold" />

                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {active.items.map((item, i) => (
                      <motion.li
                        key={item.en}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + i * 0.045, duration: 0.45 }}
                        className="group flex items-center gap-3 rounded-xl border border-cream-300/8 bg-night-900/35 px-4 py-3 transition-colors duration-300 hover:border-gold-500/30 hover:bg-gold-500/[0.06]"
                      >
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-gold-500/50 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-night-900">
                          <Check size={11} strokeWidth={3} />
                        </span>
                        <span className="text-sm text-cream-100/90">{t(item)}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
