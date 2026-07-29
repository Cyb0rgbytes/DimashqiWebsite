import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLang } from '../../context/LanguageContext.jsx'
import { UI } from '../../i18n/content.js'
import { asset } from './Primitives.jsx'

/**
 * Full-screen image viewer with keyboard + swipe navigation.
 * `items` is an array of { image, title } and `index` is the open slide (null = closed).
 */
export default function Lightbox({ items, index, onClose, onIndexChange, caption = true }) {
  const { t, isRtl } = useLang()
  const open = index !== null && index >= 0
  const item = open ? items[index] : null

  const go = useCallback(
    (dir) => {
      if (!open) return
      onIndexChange((index + dir + items.length) % items.length)
    },
    [open, index, items.length, onIndexChange],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // In RTL the on-screen "next" sits to the left, so mirror the arrows.
      if (e.key === 'ArrowRight') go(isRtl ? -1 : 1)
      if (e.key === 'ArrowLeft') go(isRtl ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, go, onClose, isRtl])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-night-900/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={onClose}
            aria-label={t(UI.close)}
            className="absolute end-5 top-5 z-10 rounded-full border border-gold-500/40 p-2.5 text-cream-100 transition hover:border-gold-500 hover:bg-gold-500/10"
          >
            <X size={20} />
          </button>

          {items.length > 1 && (
            <>
              <NavButton side="start" onClick={() => go(-1)} label={t(UI.prev)} isRtl={isRtl} />
              <NavButton side="end" onClick={() => go(1)} label={t(UI.next)} isRtl={isRtl} />
            </>
          )}

          <motion.figure
            key={index}
            className="relative mx-auto flex max-h-[88vh] w-[92vw] max-w-5xl flex-col items-center gap-5"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(isRtl ? -1 : 1)
              if (info.offset.x > 80) go(isRtl ? 1 : -1)
            }}
          >
            <img
              src={asset(item.image)}
              alt={t(item.title) || ''}
              // w-auto pinned every image to its intrinsic size, so a small scan
              // opened as a postage stamp. w-full + object-contain scales it to
              // fill the overlay; max-w keeps a wide image inside the figure.
              className="h-auto max-h-[78vh] w-full max-w-[min(92vw,64rem)] rounded-lg border border-gold-500/25 object-contain shadow-2xl"
              draggable={false}
            />
            {caption && item.title && (
              <figcaption className="font-display text-center text-lg text-gold-300 sm:text-xl">
                {t(item.title)}
                <span className="ms-3 font-eyebrow text-xs tracking-widest text-cream-300/60">
                  {index + 1} / {items.length}
                </span>
              </figcaption>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function NavButton({ side, onClick, label, isRtl }) {
  // "start" is visually left in LTR and right in RTL; the chevron follows suit.
  const pointsLeft = side === 'start' ? !isRtl : isRtl
  const Icon = pointsLeft ? ChevronLeft : ChevronRight
  return (
    <button
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      aria-label={label}
      className={`absolute ${side === 'start' ? 'start-3 sm:start-6' : 'end-3 sm:end-6'} top-1/2 z-10 -translate-y-1/2 rounded-full border border-gold-500/35 bg-night-800/70 p-3 text-cream-100 transition hover:border-gold-500 hover:bg-gold-500/15`}
    >
      <Icon size={22} />
    </button>
  )
}
