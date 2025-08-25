'use client'

import { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { Locale, getTranslations } from '../i18n'

interface LanguageContextType {
    locale: Locale
    setLocale: (locale: Locale) => void
    t: any
    isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [locale, setLocale] = useState<Locale>('en')
    const t = getTranslations(locale)
    const isRTL = locale === 'ar'

    useEffect(() => {
        document.documentElement.lang = locale
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    }, [locale, isRTL])

    return (
        <LanguageContext.Provider value={{ locale, setLocale, t, isRTL }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}