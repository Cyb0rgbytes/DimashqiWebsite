import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { MENU, UI } from '../i18n/content.js'
import { asset, SectionHeading, CalligraphyWash } from './ui/Primitives.jsx'
import Lightbox from './ui/Lightbox.jsx'

export default function MenuSection() {
  const { t, isRtl } = useLang()
  const [open, setOpen] = useState(null)
  const trackRef = useRef(null)

  const scrollByCard = (dir) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('[data-card]')
    const amount = (card?.offsetWidth ?? 320) + 20
    // scrollLeft runs negative in RTL, so flip the sign to keep "next" intuitive.
    track.scrollBy({ left: (isRtl ? -1 : 1) * dir * amount, behavior: 'smooth' })
  }

  return (
    <section id="menu" className="section-pad relative overflow-hidden bg-night-900">
      {/* Calligraphy wash */}
      <CalligraphyWash opacity={0.06} />
      <div className="absolute inset-0 bg-gradient-to-b from-night-900 via-night-900/85 to-night-900" />

      <div className="shell relative">
        <SectionHeading eyebrow={MENU.eyebrow} title={MENU.title} body={MENU.body} />

        {/* Carousel */}
        <div className="relative mt-16">
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {MENU.pages.map((page, i) => (
              <MenuCard key={page.image} page={page} index={i} onOpen={() => setOpen(i)} />
            ))}
          </div>

          {/* Arrows */}
          <div className="mt-2 flex items-center justify-center gap-3">
            <button
              onClick={() => scrollByCard(-1)}
              aria-label={t(UI.prev)}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold-500/35 text-cream-100 transition hover:border-gold-500 hover:bg-gold-500/10"
            >
              {isRtl ? <ChevronRight size={19} /> : <ChevronLeft size={19} />}
            </button>
            <span className="font-eyebrow text-[0.6rem] uppercase tracking-widest2 text-cream-300/50">
              {MENU.pages.length} {t({ ar: 'صفحات', en: 'pages' })}
            </span>
            <button
              onClick={() => scrollByCard(1)}
              aria-label={t(UI.next)}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold-500/35 text-cream-100 transition hover:border-gold-500 hover:bg-gold-500/10"
            >
              {isRtl ? <ChevronLeft size={19} /> : <ChevronRight size={19} />}
            </button>
          </div>
        </div>
      </div>

      <Lightbox items={MENU.pages} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </section>
  )
}

/** A menu page that tilts toward the cursor in 3D. */
function MenuCard({ page, index, onOpen }) {
  const { t } = useLang()
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ rx: -py * 11, ry: px * 13 })
  }

  return (
    <motion.button
      data-card
      ref={ref}
      onClick={onOpen}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      className="group relative w-[74vw] shrink-0 snap-center sm:w-[46vw] md:w-[31vw] lg:w-[23rem]"
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-gold-500/20 bg-night-800 shadow-2xl transition-colors duration-500 group-hover:border-gold-500/55">
        {/* The scans are square; object-contain shows the whole page rather than
            cropping a quarter of it away to fit a landscape box. */}
        <div className="aspect-square overflow-hidden bg-cream-50">
          <img
            src={asset(page.image)}
            alt={t(page.title)}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-[1.2s] group-hover:scale-105"
          />
        </div>

        {/* Gilded overlay bar */}
        <div className="flex items-center justify-between gap-3 border-t border-gold-500/20 bg-night-800/95 px-5 py-4">
          <div className="text-start">
            <p className="font-eyebrow text-[0.55rem] uppercase tracking-widest text-gold-500">
              {t(UI.menuPage)} {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="font-display mt-1 text-lg text-cream-50">{t(page.title)}</h3>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold-500/35 text-gold-400 transition group-hover:border-gold-400 group-hover:bg-gold-500/10">
            <ZoomIn size={15} />
          </span>
        </div>

        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-200/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
      </div>
    </motion.button>
  )
}
