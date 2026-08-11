import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from './translations.js'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'pojui-portfolio-lang'
const SUPPORTED = ['en', 'zh-TW', 'zh-CN']

function detectInitialLang() {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (SUPPORTED.includes(stored)) return stored
  const nav = window.navigator.language || ''
  if (nav.startsWith('zh')) {
    return /^zh-(CN|Hans|SG)/i.test(nav) ? 'zh-CN' : 'zh-TW'
  }
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectInitialLang)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = (path) => {
    const entry = path.split('.').reduce((node, part) => node?.[part], translations)
    if (!entry) return path
    return entry[lang] ?? entry.en ?? path
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}

export function pick(field, lang) {
  if (field == null) return field
  if (typeof field === 'object' && !Array.isArray(field)) {
    return field[lang] ?? field.en ?? ''
  }
  return field
}
