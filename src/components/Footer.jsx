import { Phone, MapPin, Clock, ArrowUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext.jsx'
import { BRAND, FACTS, NAV, UI } from '../i18n/content.js'
import { Ornament, Logo, CalligraphyWash } from './ui/Primitives.jsx'

export default function Footer() {
  const { t, lang } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-gold-500/20 bg-night-800">
      {/* Calligraphy wash */}
      <CalligraphyWash opacity={0.07} />
      <div className="absolute inset-0 bg-gradient-to-b from-night-800/90 to-night-900" />

      <div className="shell relative px-5 py-16 sm:px-8 sm:py-20">
        {/* Wordmark */}
        <div className="text-center">
          <Logo className="mx-auto mb-6 h-20 w-20 sm:h-24 sm:w-24" />
          <h2 className="font-display text-4xl leading-[1.5] sm:text-5xl">
            <span className="text-gilded">{t(BRAND).name}</span>
          </h2>
          <p className="font-eyebrow mt-3 text-[0.62rem] uppercase tracking-widest2 text-cream-300/55">
            {lang === 'ar' ? 'Al Dimashqi Restaurant — Abu Dhabi' : 'مطعم الدمشقي — أبوظبي'}
          </p>
          <Ornament className="mt-7" />
        </div>

        {/* Columns */}
        <div className="mt-14 grid gap-10 border-t border-cream-300/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <FooterCol icon={MapPin} title={{ ar: 'العنوان', en: 'Address' }}>
            <p className="leading-loose">{t(FACTS.address)}</p>
            <p className="num-ltr mt-2 text-cream-300/55">{FACTS.plusCode}</p>
          </FooterCol>

          <FooterCol icon={Clock} title={{ ar: 'ساعات العمل', en: 'Opening Hours' }}>
            <p className="leading-loose">{t(FACTS.hours)}</p>
            <p className="mt-2 text-cream-300/55">{t(FACTS.price)}</p>
          </FooterCol>

          <FooterCol icon={Phone} title={{ ar: 'تواصل معنا', en: 'Contact' }}>
            <a href={FACTS.phoneHref} className="num-ltr block transition-colors hover:text-gold-300">
              {FACTS.phoneDisplay}
            </a>
            <p className="mt-2 text-cream-300/55">{t({ ar: 'يقبل الحجوزات', en: 'Accepts reservations' })}</p>
          </FooterCol>

          <div>
            <p className="font-eyebrow text-[0.6rem] uppercase tracking-widest text-gold-500">
              {t({ ar: 'روابط سريعة', en: 'Quick Links' })}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-cream-200/70 lg:grid-cols-1">
              {NAV.slice(1).map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="transition-colors hover:text-gold-300"
                  >
                    {t(item)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center gap-5 border-t border-cream-300/10 pt-8 sm:flex-row sm:justify-between">
          <p className="text-center text-xs text-cream-300/45 sm:text-start">
            © {year} — {t(UI.copyright)}
          </p>
          <motion.button
            whileHover={{ y: -4 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 rounded-full border border-gold-500/30 px-4 py-2 text-xs text-cream-200/75 transition hover:border-gold-500 hover:text-gold-300"
          >
            <ArrowUp size={13} />
            {t({ ar: 'إلى الأعلى', en: 'Back to top' })}
          </motion.button>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ icon: Icon, title, children }) {
  const { t } = useLang()
  return (
    <div>
      <p className="font-eyebrow flex items-center gap-2 text-[0.6rem] uppercase tracking-widest text-gold-500">
        <Icon size={13} />
        {t(title)}
      </p>
      <div className="mt-4 text-sm text-cream-200/70">{children}</div>
    </div>
  )
}
