import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'dimashqi.lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'ar'
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ar'
  })

  const isRtl = lang === 'ar'

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = isRtl ? 'rtl' : 'ltr'
    root.dataset.lang = lang
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang, isRtl])

  const toggle = useCallback(() => setLang((l) => (l === 'ar' ? 'en' : 'ar')), [])

  /** Pick the active string from a { ar, en } pair. Passes plain strings through. */
  const t = useCallback(
    (pair) => (pair && typeof pair === 'object' && !Array.isArray(pair) ? pair[lang] : pair),
    [lang],
  )

  const value = useMemo(() => ({ lang, isRtl, toggle, setLang, t }), [lang, isRtl, toggle, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}
