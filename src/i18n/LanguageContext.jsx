import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations, LOCALES, DEFAULT_LANG, LANGS } from './translations.js'

const STORAGE_KEY = 'facts-lang'
const LanguageContext = createContext(null)

const supported = LANGS.map((l) => l.code)

function getInitialLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (supported.includes(saved)) return saved
  const nav = (window.navigator.language || '').slice(0, 2).toLowerCase()
  return supported.includes(nav) ? nav : DEFAULT_LANG
}

// Resol una clau amb punts (ex: 'home.titleA') dins l'objecte de traduccions
// i hi interpola variables {nom}.
function resolve(dict, key, vars) {
  const value = key.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), dict)
  if (typeof value !== 'string') return key
  if (!vars) return value
  return value.replace(/\{(\w+)\}/g, (_, name) => (name in vars ? vars[name] : `{${name}}`))
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const value = useMemo(() => {
    const dict = translations[lang] || translations[DEFAULT_LANG]
    return {
      lang,
      setLang,
      locale: LOCALES[lang] || 'en-GB',
      t: (key, vars) => resolve(dict, key, vars),
    }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider')
  return ctx
}
