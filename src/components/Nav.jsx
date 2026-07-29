import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Phone, Languages } from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { NAV, UI, BRAND, FACTS } from '../i18n/content.js'
import { Logo } from './ui/Primitives.jsx'

export default function Nav() {
  const { t, lang, toggle } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav link for whichever section owns the viewport.
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0.05, 0.25, 0.5] },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? 'border-b border-gold-500/15 bg-night-900/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="shell flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
          {/* Wordmark */}
          <button onClick={() => go('home')} className="group flex items-center gap-3 text-start">
            <Seal />
            <span className="leading-tight">
              <span className="font-display block text-lg leading-[1.6] text-gilded sm:text-xl">
                {t(BRAND).name}
              </span>
              <span className="font-eyebrow block text-[0.6rem] uppercase tracking-widest2 text-cream-300/60">
                {lang === 'ar' ? 'Abu Dhabi' : 'أبوظبي'}
              </span>
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    active === item.id ? 'text-gold-300' : 'text-cream-200/75 hover:text-cream-50'
                  }`}
                >
                  {t(item)}
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-gold-500/35 bg-gold-500/10"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className="group flex items-center gap-2 rounded-full border border-gold-500/35 px-3.5 py-2 text-xs font-semibold text-cream-100 transition hover:border-gold-500 hover:bg-gold-500/10 sm:px-4"
              aria-label={t(UI.langToggle)}
            >
              <Languages size={15} className="transition-transform group-hover:rotate-12" />
              <span>{t(UI.langToggle)}</span>
            </button>

            <a href={FACTS.phoneHref} className="btn-gold hidden !px-5 !py-2 text-xs sm:inline-flex">
              <Phone size={14} />
              {t(UI.callUs)}
            </a>

            <button
              onClick={() => setOpen(true)}
              className="rounded-full border border-gold-500/35 p-2 text-cream-100 transition hover:border-gold-500 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>

        {/* Scroll progress rail */}
        <motion.div
          style={{ scaleX: progress }}
          className="h-[2px] origin-[0%] bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700 rtl:origin-[100%]"
        />
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-night-900/95 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 32 }}
              className="absolute inset-y-0 end-0 flex w-[82%] max-w-sm flex-col border-s border-gold-500/20 bg-night-800 p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl text-gilded">{t(BRAND).short}</span>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-gold-500/35 p-2 text-cream-100"
                  aria-label={t(UI.close)}
                >
                  <X size={18} />
                </button>
              </div>

              <ul className="mt-10 flex flex-col gap-1">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1, duration: 0.5 }}
                  >
                    <button
                      onClick={() => go(item.id)}
                      className={`font-display w-full border-b border-cream-300/10 py-4 text-start text-2xl transition-colors ${
                        active === item.id ? 'text-gold-300' : 'text-cream-100'
                      }`}
                    >
                      {t(item)}
                    </button>
                  </motion.li>
                ))}
              </ul>

              <a href={FACTS.phoneHref} className="btn-gold mt-auto w-full">
                <Phone size={15} />
                {t(UI.callUs)}
                <span className="num-ltr">{FACTS.phoneDisplay}</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/** The house mark inside a slowly rotating dashed ring. */
function Seal() {
  return (
    <span className="relative grid h-11 w-11 shrink-0 place-items-center">
      <svg viewBox="0 0 44 44" className="absolute inset-0 h-full w-full animate-spinSlow" aria-hidden="true">
        <g fill="none" stroke="#C9A227" strokeWidth="0.9" opacity="0.75">
          <circle cx="22" cy="22" r="21" strokeDasharray="3 4" />
        </g>
      </svg>
      <Logo className="h-8 w-8" />
    </span>
  )
}
