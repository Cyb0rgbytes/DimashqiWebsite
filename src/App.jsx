import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { useLang } from './context/LanguageContext.jsx'
import { FACTS, UI, BRAND } from './i18n/content.js'
import { Logo } from './components/ui/Primitives.jsx'


import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Story from './components/Story.jsx'
import Highlights from './components/Highlights.jsx'
import Gallery from './components/Gallery.jsx'
import MenuSection from './components/MenuSection.jsx'
import Experience from './components/Experience.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Preloader />
      {/* No key={lang} remount and no page-level opacity animation here: swapping
          the language should be instant. A full-page fade would re-run every
          section's reveal on each toggle, and any interruption to that animation
          leaves the whole page stuck semi-transparent. */}
      <main>
        <Nav />
        <Hero />
        <Story />
        <Highlights />
        <Gallery />
        <MenuSection />
        <Experience />
        <Visit />
        <Footer />
      </main>
      <FloatingCall />
    </>
  )
}

/** Brief gilded curtain on first paint so fonts and the hero image settle. */
function Preloader() {
  const { t } = useLang()
  const [done, setDone] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setDone(true), 1400)
    return () => clearTimeout(id)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] grid place-items-center bg-night-900"
          exit={{ opacity: 0, filter: 'blur(12px)' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative grid place-items-center">
            <svg viewBox="0 0 160 160" className="h-40 w-40" aria-hidden="true">
              <motion.path
                d="M80 10 L150 80 L80 150 L10 80 Z"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.15, ease: 'easeInOut' }}
              />
              <motion.path
                d="M80 34 L126 80 L80 126 L34 80 Z"
                fill="none"
                stroke="#C9A227"
                strokeWidth="0.8"
                opacity="0.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, delay: 0.18, ease: 'easeInOut' }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="absolute"
            >
              <Logo className="h-20 w-20" alt={t(BRAND).name} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Sticky call button — appears once the hero is behind you. */
function FloatingCall() {
  const { t } = useLang()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={FACTS.phoneHref}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 340, damping: 24 }}
          className="fixed bottom-6 end-6 z-40 grid h-14 w-14 place-items-center rounded-full text-night-900 shadow-2xl sm:hidden"
          style={{ backgroundImage: 'linear-gradient(135deg, #E2C77C, #A8801C)' }}
          aria-label={t(UI.callUs)}
        >
          <span className="absolute inset-0 animate-pulseRing rounded-full bg-gold-400/40" />
          <Phone size={21} className="relative" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
