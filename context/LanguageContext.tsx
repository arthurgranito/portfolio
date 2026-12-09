'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Locale, messages, Messages } from '@/lib/translations'

interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Messages
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    // Read after hydration so the server-rendered HTML (English) always matches.
    const stored = localStorage.getItem('locale') as Locale | null
    const preferred: Locale | null =
      stored === 'en' || stored === 'pt' ? stored : navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : null
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (preferred) setLocaleState(preferred)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
  }, [locale])

  const setLocale = (l: Locale) => {
    setLocaleState(l)
    localStorage.setItem('locale', l)
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: messages[locale] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
