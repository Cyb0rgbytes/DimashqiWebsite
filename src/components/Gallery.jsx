import { useState } from 'react'
import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { GALLERY } from '../i18n/content.js'
import { asset, SectionHeading, CalligraphyWash } from './ui/Primitives.jsx'
import Lightbox from './ui/Lightbox.jsx'

// A deliberately irregular mosaic — a few tiles break the grid so it reads as
// a curated wall rather than a spreadsheet of photos.
const SPANS = [
  'md:col-span-2 md:row-span-2',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-2',
  'md:col-span-2 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-2 md:row-span-1',
]

export default function Gallery() {
  const { t } = useLang()
  const [open, setOpen] = useState(null)

  return (
    <section id="gallery" className="section-pad relative overflow-hidden bg-night-800">
      <CalligraphyWash />
      <div className="arabesque pointer-events-none absolute inset-0 opacity-[0.03]" />
      <div className="pointer-events-none absolute -end-32 top-1/3 h-96 w-96 rounded-full bg-damask-500/10 blur-[120px]" />

      <div className="shell relative">
        <SectionHeading eyebrow={GALLERY.eyebrow} title={GALLERY.title} body={GALLERY.note} />

        {/* Dense packing backfills the gaps the mixed row/col spans would
            otherwise leave in the mosaic. */}
        <div className="mt-16 grid auto-rows-[190px] grid-flow-row-dense grid-cols-2 gap-3.5 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {GALLERY.items.map((item, i) => (
            <motion.button
              key={item.image}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (i % 5) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-gold-500/12 ${SPANS[i] ?? ''}`}
            >
              <img
                src={asset(item.image)}
                alt={t(item.title)}
                loading="lazy"
                style={{ objectPosition: item.focus ?? 'center' }}
                className="h-full w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.14]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night-900/95 via-night-900/25 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Caption — the lift runs upward only. A downward offset would push
                  Arabic descenders past the tile's overflow-hidden edge. */}
              <div className="absolute inset-x-0 bottom-0 px-4 pb-5 pt-4 text-start transition-transform duration-500 group-hover:-translate-y-1 sm:px-5 sm:pb-6 sm:pt-5">
                <span className="font-eyebrow inline-block rounded-full border border-gold-500/35 bg-night-900/60 px-2.5 py-1 text-[0.65rem] uppercase tracking-widest text-gold-300 backdrop-blur-sm">
                  {t(item.tag)}
                </span>
                <h3 className="font-display mt-2 text-base leading-[1.6] text-cream-50 sm:text-lg">
                  {t(item.title)}
                </h3>
              </div>

              {/* Zoom affordance */}
              <span className="absolute end-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-full border border-gold-500/40 bg-night-900/60 text-gold-300 opacity-0 backdrop-blur-sm transition-all duration-400 group-hover:opacity-100">
                <Expand size={15} />
              </span>

              <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold-400/0 transition-all duration-500 group-hover:ring-gold-400/45" />
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox items={GALLERY.items} index={open} onClose={() => setOpen(null)} onIndexChange={setOpen} />
    </section>
  )
}
