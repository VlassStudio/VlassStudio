"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { type Lang } from "@/data/dictionary"

interface LanguageContextValue {
  lang: Lang
  toggleLang: () => void
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  toggleLang: () => {},
  setLang: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id")

  useEffect(() => {
    // Hidrasi preferensi bahasa dari localStorage hanya bisa setelah mount —
    // nilai server selalu "id", jadi setState di sini memang diperlukan.
    const saved = localStorage.getItem("vlass-lang") as Lang | null
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved === "id" || saved === "en") setLangState(saved)
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem("vlass-lang", l)
  }

  const toggleLang = () => setLang(lang === "id" ? "en" : "id")

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
