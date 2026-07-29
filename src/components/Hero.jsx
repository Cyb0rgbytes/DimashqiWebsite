import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone, UtensilsCrossed, ChevronDown, Clock, MapPin } from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { HERO, UI, FACTS, MARQUEE } from '../i18n/content.js'
import { asset, Ornament } from './ui/Primitives.jsx'

export default function Hero() {
  const { t, lang, isRtl } = useLang()
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.24])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '38%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden">
      {/* Calligraphy backdrop */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 will-change-transform">
        <img
          src={asset('calligraphy.jpg')}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Tone + vignette */}
      <div className="absolute inset-0 bg-night-900/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-night-900/85 via-night-900/35 to-night-900" />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(120% 80% at 50% 40%, transparent 30%, #0B0908 100%)' }}
      />
      <div className="arabesque pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="grain absolute inset-0" />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 pb-28 pt-32 text-center sm:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="font-eyebrow flex items-center gap-3 text-[0.65rem] uppercase tracking-widest2 text-gold-400 sm:text-xs"
        >
          <MapPin size={13} />
          {t(HERO.eyebrow)}
        </motion.p>

        {/* Restaurant name — word-by-word reveal.
            Arabic is cursive: splitting a word into per-character spans breaks
            the contextual letter joining, so the unit of animation is the word. */}
        <h1 className="font-display mt-7 text-[clamp(3rem,13vw,9rem)] leading-[1.25] text-cream-50">
          <span className="sr-only">{t(HERO.title)}</span>
          <span aria-hidden="true" className="flex flex-wrap justify-center gap-x-[0.28em]">
            {t(HERO.title)
              .split(' ')
              .map((word, i) => (
                <motion.span
                  key={`${lang}-${i}`}
                  initial={{ opacity: 0, y: 52, rotateX: -65, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                  transition={{
                    delay: 0.5 + i * 0.16,
                    duration: 1.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-gilded inline-block"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {word}
                </motion.span>
              ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.15, duration: 1 }}
        >
          <Ornament className="mt-7" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9 }}
          className="font-body-serif mt-7 max-w-2xl text-balance text-xl italic text-gold-300 sm:text-2xl md:text-3xl"
        >
          {t(HERO.subtitle)}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.45, duration: 0.9 }}
          className="mt-6 max-w-2xl text-balance text-sm leading-loose text-cream-200/75 sm:text-base"
        >
          {t(HERO.body)}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.9 }}
          className="mt-11 flex flex-col items-center gap-3.5 sm:flex-row"
        >
          <a href={FACTS.phoneHref} className="btn-gold w-full sm:w-auto">
            <Phone size={16} />
            {t(UI.reserve)}
          </a>
          <button
            onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-ghost w-full sm:w-auto"
          >
            <UtensilsCrossed size={16} />
            {t(UI.viewMenu)}
          </button>
        </motion.div>

        {/* Quick facts */}
        <motion.dl
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75, duration: 0.9 }}
          className="mt-16 grid w-full max-w-2xl grid-cols-3 divide-x divide-gold-500/20 rounded-2xl border border-gold-500/15 bg-night-900/40 py-5 backdrop-blur-md rtl:divide-x-reverse"
        >
          {HERO.stats.map((s) => (
            <div key={s.label.en} className="px-2 text-center">
              <dt className="font-display text-2xl text-gold-300 sm:text-3xl">{t(s.value)}</dt>
              <dd className="font-eyebrow mt-1.5 text-[0.6rem] uppercase tracking-widest text-cream-300/65 sm:text-[0.68rem]">
                {t(s.label)}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1, duration: 1 }}
        className="absolute inset-x-0 bottom-7 z-10 mx-auto flex w-fit flex-col items-center gap-1.5 text-cream-300/60 transition hover:text-gold-300"
      >
        <span className="font-eyebrow text-[0.6rem] uppercase tracking-widest2">{t(UI.scroll)}</span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ duration: 1.9, repeat: Infinity }}>
          <ChevronDown size={18} />
        </motion.span>
      </motion.button>

      {/* Gilded marquee strip */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-y border-gold-500/20 bg-night-800/80 py-3 backdrop-blur-sm">
        <div className="mask-fade-x flex overflow-hidden">
          <div className={`flex shrink-0 items-center gap-8 pe-8 ${isRtl ? 'animate-marqueeRtl' : 'animate-marquee'}`}>
            {[...MARQUEE[lang], ...MARQUEE[lang]].map((word, i) => (
              <span
                key={i}
                className={`whitespace-nowrap text-sm ${
                  word === '✦'
                    ? 'text-gold-500'
                    : 'font-eyebrow uppercase tracking-widest text-cream-200/70'
                }`}
              >
                {word}
              </span>
            ))}
          </div>
          <div className={`flex shrink-0 items-center gap-8 pe-8 ${isRtl ? 'animate-marqueeRtl' : 'animate-marquee'}`} aria-hidden="true">
            {[...MARQUEE[lang], ...MARQUEE[lang]].map((word, i) => (
              <span
                key={i}
                className={`whitespace-nowrap text-sm ${
                  word === '✦'
                    ? 'text-gold-500'
                    : 'font-eyebrow uppercase tracking-widest text-cream-200/70'
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
