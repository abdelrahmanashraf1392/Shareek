import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react'
import ltrCss from 'bootstrap/dist/css/bootstrap.min.css?url'
import rtlCss from 'bootstrap/dist/css/bootstrap.rtl.min.css?url'
import { translations } from './translations.js'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'shareek-lang'

function readStoredLang() {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'ar' || v === 'en' ? v : 'en'
  } catch {
    return 'en'
  }
}

function applyDocument(lang) {
  const html = document.documentElement
  html.lang = lang
  html.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = translations[lang].meta.title

  let link = document.getElementById('bootstrap-css')
  if (!link) {
    link = document.createElement('link')
    link.id = 'bootstrap-css'
    link.rel = 'stylesheet'
    document.head.prepend(link)
  }
  const href = lang === 'ar' ? rtlCss : ltrCss
  if (link.getAttribute('href') !== href) link.setAttribute('href', href)
}

function lookup(obj, path) {
  return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj)
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang)

  useLayoutEffect(() => {
    applyDocument(lang)
  }, [lang])

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {}
  }, [])

  const t = useCallback(
    (key, vars) => {
      let s = lookup(translations[lang], key) ?? lookup(translations.en, key) ?? key
      if (vars && typeof s === 'string') {
        for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v)
      }
      return s
    },
    [lang],
  )

  const pick = useCallback((obj) => (obj && typeof obj === 'object' ? (obj[lang] ?? obj.en) : obj), [lang])

  const money = useCallback((n) => `${n.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')} ${t('common.egp')}`, [lang, t])

  const date = useCallback((iso) => new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB'), [lang])

  const value = useMemo(
    () => ({
      lang,
      isRtl: lang === 'ar',
      setLang,
      toggleLang: () => setLang(lang === 'ar' ? 'en' : 'ar'),
      t,
      pick,
      money,
      date,
    }),
    [lang, setLang, t, pick, money, date],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
