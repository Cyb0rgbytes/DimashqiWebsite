import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Wallet, Navigation, QrCode } from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { VISIT, FACTS, UI } from '../i18n/content.js'
import { SectionHeading, Reveal, CornerFrame, CalligraphyWash } from './ui/Primitives.jsx'

/** Opening hours run 08:00 → 03:00, so "open" wraps past midnight. */
function useIsOpen() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const check = () => {
      const h = new Date().getHours()
      setOpen(h >= 8 || h < 3)
    }
    check()
    const id = setInterval(check, 60_000)
    return () => clearInterval(id)
  }, [])
  return open
}

export default function Visit() {
  const { t } = useLang()
  const isOpen = useIsOpen()

  const cards = [
    { icon: MapPin, label: VISIT.cards.address, value: FACTS.address },
    { icon: Clock, label: VISIT.cards.hours, value: FACTS.hours },
    {
      icon: Phone,
      label: VISIT.cards.phone,
      value: { ar: FACTS.phoneDisplay, en: FACTS.phoneDisplay },
      href: FACTS.phoneHref,
      numeric: true,
    },
    { icon: Wallet, label: VISIT.cards.price, value: FACTS.price },
  ]

  return (
    <section id="visit" className="section-pad relative overflow-hidden bg-night-900">
      <CalligraphyWash />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline-gold" />
      <div className="pointer-events-none absolute -end-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-gold-600/[0.08] blur-[130px]" />

      <div className="shell relative">
        <SectionHeading eyebrow={VISIT.eyebrow} title={VISIT.title} body={VISIT.body} />

        {/* Live status pill */}
        <Reveal delay={0.24}>
          <div className="mt-9 flex justify-center">
            <span className="relative inline-flex items-center gap-2.5 rounded-full border border-gold-500/30 bg-night-800/70 px-5 py-2.5 backdrop-blur-md">
              <span className="relative grid h-2.5 w-2.5 place-items-center">
                <span
                  className={`absolute h-full w-full rounded-full ${isOpen ? 'bg-emerald-400' : 'bg-damask-500'} animate-pulseRing`}
                />
                <span className={`h-2 w-2 rounded-full ${isOpen ? 'bg-emerald-400' : 'bg-damask-500'}`} />
              </span>
              <span className="font-eyebrow text-[0.65rem] uppercase tracking-widest text-cream-100">
                {isOpen ? t(UI.openNow) : t(UI.closedNow)}
              </span>
              <span className="h-3.5 w-px bg-gold-500/30" />
              <span className="text-xs text-cream-300/70">{t(FACTS.hoursShort)}</span>
            </span>
          </div>
        </Reveal>

        {/* Info cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => {
            const Icon = card.icon
            const Wrapper = card.href ? 'a' : 'div'
            return (
              <Reveal key={card.label.en} delay={i * 0.09}>
                <motion.div whileHover={{ y: -7 }} transition={{ type: 'spring', stiffness: 280, damping: 22 }}>
                  <Wrapper
                    {...(card.href ? { href: card.href } : {})}
                    className="glass-card group relative flex h-full flex-col gap-4 rounded-2xl p-6 transition-colors duration-400"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold-500/35 bg-night-900/50 text-gold-400 transition-colors duration-300 group-hover:border-gold-400 group-hover:text-gold-300">
                      <Icon size={19} strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="font-eyebrow text-[0.6rem] uppercase tracking-widest text-gold-500">
                        {t(card.label)}
                      </p>
                      <p
                        className={`mt-2 text-sm leading-relaxed text-cream-100/90 ${card.numeric ? 'num-ltr' : ''}`}
                      >
                        {t(card.value)}
                      </p>
                    </div>
                  </Wrapper>
                </motion.div>
              </Reveal>
            )
          })}
        </div>

        {/* Map + plus code */}
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Reveal delay={0.12}>
            <div className="relative h-[22rem] overflow-hidden rounded-[1.5rem] border border-gold-500/20 sm:h-[26rem]">
              <iframe
                title={t({ ar: 'خريطة الموقع', en: 'Location map' })}
                src={`https://maps.google.com/maps?q=${FACTS.mapQuery}&z=16&output=embed`}
                className="h-full w-full grayscale-[0.35] contrast-[1.05]"
                style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.7)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <CornerFrame />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass-card flex h-full flex-col justify-between gap-7 rounded-[1.5rem] p-7 sm:p-8">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold-500/35 bg-night-900/50 text-gold-400">
                  <QrCode size={19} strokeWidth={1.5} />
                </span>
                <p className="font-eyebrow mt-5 text-[0.6rem] uppercase tracking-widest text-gold-500">
                  {t(VISIT.cards.plusCode)}
                </p>
                <p className="font-display num-ltr mt-2 text-2xl text-cream-50">{FACTS.plusCode}</p>
                <div className="my-6 h-px hairline-gold" />
                <p className="text-sm leading-loose text-cream-200/70">{t(FACTS.address)}</p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${FACTS.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full"
                >
                  <Navigation size={15} />
                  {t(UI.directions)}
                </a>
                <a href={FACTS.phoneHref} className="btn-ghost w-full">
                  <Phone size={15} />
                  <span className="num-ltr">{FACTS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
