import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../context/LanguageContext.jsx'
import { STORY } from '../i18n/content.js'
import { asset, Reveal, Ornament, CornerFrame, Logo, CalligraphyWash } from './ui/Primitives.jsx'

export default function Story() {
  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const glowY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%'])

  return (
    <section id="story" ref={ref} className="section-pad relative overflow-hidden bg-night-800">
      {/* Ambient gold bloom */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -start-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-gold-600/10 blur-[130px]"
      />
      <CalligraphyWash />
      <div className="arabesque pointer-events-none absolute inset-0 opacity-[0.035]" />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Media panel */}
        <Reveal className="relative order-1 lg:order-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-gold-500/20 sm:aspect-[4/5] lg:aspect-[3/4]">
            <motion.img
              style={{ y: imgY }}
              src={asset('damascus.jpg')}
              alt={t({ ar: 'الجامع الأموي في دمشق', en: 'The Umayyad Mosque, Damascus' })}
              className="h-[116%] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/20 to-transparent" />
            <CornerFrame />

            {/* Floating seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-6 start-6 grid h-24 w-24 place-items-center rounded-full border border-gold-500/40 bg-night-900/75 backdrop-blur-md sm:h-28 sm:w-28"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spinSlow" aria-hidden="true">
                <g fill="none" stroke="#C9A227" strokeWidth="0.6" opacity="0.6">
                  <circle cx="50" cy="50" r="46" strokeDasharray="2 6" />
                </g>
              </svg>
              <Logo className="h-16 w-16 sm:h-20 sm:w-20" alt={t(STORY.badge)} />
            </motion.div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="relative">
          <Reveal>
            <p className="font-eyebrow text-sm uppercase tracking-widest2 text-gold-500 sm:text-base">
              {t(STORY.eyebrow)}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-4 text-4xl leading-[1.5] sm:text-5xl md:text-6xl">
              <span className="text-gilded">{t(STORY.title)}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <Ornament className="mt-7 !justify-start" />
          </Reveal>

          {t(STORY.paragraphs).map((p, i) => (
            <Reveal key={i} delay={0.2 + i * 0.1}>
              <p className="font-body-serif mt-6 text-base leading-loose text-cream-200/80 sm:text-lg">
                {p}
              </p>
            </Reveal>
          ))}

          {/* Pull-quote rule */}
          <Reveal delay={0.45}>
            <div className="mt-10 flex items-center gap-4">
              <span className="hairline-gold h-px flex-1" />
              <span className="font-display text-2xl text-gold-400/70">✦</span>
              <span className="hairline-gold h-px flex-1" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
