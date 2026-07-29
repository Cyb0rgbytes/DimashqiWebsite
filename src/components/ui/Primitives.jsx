import { motion } from 'framer-motion'
import { useLang } from '../../context/LanguageContext.jsx'

export const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`

/* ---------- motion presets ---------- */

export const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

export const stagger = (delayChildren = 0.05, staggerChildren = 0.09) => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
})

/** Reveals children once they scroll into view. */
export function Reveal({ children, className = '', delay = 0, y = 34, once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Top clearance for an inner page. The sections were written to sit under a
 * full-bleed hero, so none of them reserve room for the fixed header.
 */
export function PageShell({ children, className = '' }) {
  return <div className={`pt-24 sm:pt-28 ${className}`}>{children}</div>
}

/* ---------- brand marks ---------- */

/**
 * The house mark. logo.jpg is a square with a white field, so it always wears a
 * circular frame — dropped flat onto the night palette it would read as a slab.
 */
export function Logo({ className = '', alt = '' }) {
  return (
    <img
      src={asset('logo.jpg')}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      className={`rounded-full object-cover ring-1 ring-gold-500/40 ${className}`}
    />
  )
}

/** Faint calligraphy texture behind a section. */
export function CalligraphyWash({ file = 'calligraphy2.webp', opacity = 0.05, className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <img src={asset(file)} alt="" className="h-full w-full object-cover" style={{ opacity }} />
    </div>
  )
}

/* ---------- ornaments ---------- */

/** Damascene ornamental divider — a lozenge flanked by two gold hairlines. */
export function Ornament({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="hairline-gold h-px w-16 sm:w-28" />
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="shrink-0">
        <g fill="none" stroke="#C9A227" strokeWidth="1">
          <path d="M17 2 L32 17 L17 32 L2 17 Z" opacity="0.85" />
          <path d="M17 8 L26 17 L17 26 L8 17 Z" opacity="0.55" />
          <circle cx="17" cy="17" r="2.4" fill="#C9A227" stroke="none" />
        </g>
      </svg>
      <span className="hairline-gold h-px w-16 sm:w-28" />
    </div>
  )
}

/** Section eyebrow + title + optional lead paragraph. */
export function SectionHeading({ eyebrow, title, body, align = 'center', className = '' }) {
  const { t } = useLang()
  const centered = align === 'center'
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      <Reveal>
        <p className="font-eyebrow text-sm uppercase tracking-widest2 text-gold-500 sm:text-base">
          {t(eyebrow)}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display mt-4 text-4xl leading-[1.3] text-cream-50 sm:text-5xl md:text-6xl">
          <span className="text-gilded">{t(title)}</span>
        </h2>
      </Reveal>
      {centered && (
        <Reveal delay={0.14}>
          <Ornament className="mt-6" />
        </Reveal>
      )}
      {body && (
        <Reveal delay={0.2}>
          <p className="font-body-serif mt-6 text-base leading-loose text-cream-200/80 sm:text-lg">
            {t(body)}
          </p>
        </Reveal>
      )}
    </div>
  )
}

/** Corner brackets that frame a media panel. */
export function CornerFrame({ className = '' }) {
  const corner = 'absolute h-8 w-8 border-gold-500/60'
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <span className={`${corner} left-3 top-3 border-l border-t`} />
      <span className={`${corner} right-3 top-3 border-r border-t`} />
      <span className={`${corner} bottom-3 left-3 border-b border-l`} />
      <span className={`${corner} bottom-3 right-3 border-b border-r`} />
    </div>
  )
}
