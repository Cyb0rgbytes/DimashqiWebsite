import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Languages } from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { NAV, UI, BRAND, FACTS } from '../i18n/content.js'
import { Logo } from './ui/Primitives.jsx'

export default function Nav() {
  const { t, lang, toggle } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the drawer whenever a link actually takes us somewhere.
  useEffect(() => setOpen(false), [pathname])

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
          <Link to="/" className="group flex items-center gap-3 text-start">
            <Seal />
            <span className="leading-tight">
              <span className="font-display block text-lg font-bold leading-[1.35] text-gilded sm:text-xl">
                {t(BRAND).name}
              </span>
              <span className="font-eyebrow block text-[0.6rem] uppercase tracking-widest2 text-cream-300/60">
                {lang === 'ar' ? 'Abu Dhabi' : 'أبوظبي'}
              </span>
            </span>
          </Link>

          {/* Desktop tabs — a bordered rail so the row reads as page tabs, and
              real <a href> so hover previews the URL and middle-click works. */}
          <ul className="hidden items-center gap-0.5 rounded-full border border-gold-500/15 bg-night-900/40 p-1 backdrop-blur-md lg:flex">
            {NAV.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative block rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                      isActive ? 'text-gold-300' : 'text-cream-200/75 hover:text-cream-50'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {t(item)}
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full border border-gold-500/35 bg-gold-500/10"
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-4 bottom-[5px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-gold-400 to-transparent"
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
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
                <span className="font-display text-xl font-bold text-gilded">{t(BRAND).short}</span>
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
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `font-display flex w-full items-center justify-between border-b border-cream-300/10 py-4 text-start text-2xl transition-colors ${
                          isActive ? 'text-gold-300' : 'text-cream-100'
                        }`
                      }
                    >
                      {/* The path is shown deliberately: it tells you these
                          entries are pages, not scroll positions. */}
                      <span>{t(item)}</span>
                      <span className="font-eyebrow num-ltr text-[0.6rem] uppercase tracking-widest text-cream-300/35">
                        {item.path}
                      </span>
                    </NavLink>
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
