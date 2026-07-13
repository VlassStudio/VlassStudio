"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/context/LanguageContext"
import { dictionary } from "@/data/dictionary"
import { cn } from "@/lib/utils"

export function Navbar() {
  const { lang, toggleLang } = useLanguage()
  const t = dictionary[lang].nav
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40)
  })

  useEffect(() => {
    const ids = ["services", "work", "clients", "process", "about"]
    const onScroll = () => {
      const offset = window.innerHeight * 0.35
      let current = ""
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = id
      }
      setActiveSection(current)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [menuOpen])

  const navLinks = [
    { label: t.services, id: "services" },
    { label: lang === "id" ? "Produk" : "Products", id: "work" },
    { label: t.clients, id: "clients" },
    { label: t.process, id: "process" },
    { label: t.about, id: "about" },
  ]

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  const openProjectForm = () => {
    setMenuOpen(false)
    window.dispatchEvent(new CustomEvent("vlass:open-project-form"))
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md transition-all duration-300",
          scrolled
            ? "border-b border-neutral-200/80 shadow-[0_1px_12px_rgba(0,0,0,0.06)]"
            : "border-b border-transparent"
        )}
      >
        <div className="mx-auto w-full px-5 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-16">

            {/* Logo — always dark version since hero is now white */}
            <motion.button
              onClick={() => scrollTo("hero")}
              whileHover={{ opacity: 0.72 }}
              transition={{ duration: 0.15 }}
              className="cursor-pointer shrink-0"
              aria-label="Vlass Studio"
            >
              <Image
                src="/image/logo.png"
                alt="Vlass Studio"
                width={160}
                height={50}
                className="h-9 w-auto object-contain"
                priority
              />
            </motion.button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <motion.button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    "px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-150 cursor-pointer",
                    activeSection === link.id
                      ? "text-blue-600 bg-blue-50/60"
                      : "text-neutral-500 hover:text-blue-600 hover:bg-blue-50/60"
                  )}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                onClick={openProjectForm}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.15 }}
                className="px-3.5 py-2 text-sm font-medium text-neutral-500 hover:text-blue-600 hover:bg-blue-50/60 rounded-lg transition-all duration-150 cursor-pointer"
              >
                {t.contact}
              </motion.button>
            </nav>

            {/* Right: Lang + Campaign + CTA */}
            <div className="hidden md:flex items-center gap-2.5">
              <motion.button
                onClick={toggleLang}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="text-xs font-bold tracking-widest px-3 py-1.5 rounded-full border border-neutral-200 text-neutral-500 hover:border-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                {t.langLabel}
              </motion.button>
              <motion.button
                onClick={() => window.dispatchEvent(new CustomEvent("vlass:open-campaign"))}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="text-sm font-semibold px-3 py-1.5 rounded-full border border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-400 transition-colors cursor-pointer"
              >
                Campaign
              </motion.button>
              <motion.button
                onClick={() => window.dispatchEvent(new CustomEvent("vlass:open-project-form"))}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 text-sm font-semibold rounded-full bg-neutral-950 text-white hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                {t.cta}
              </motion.button>
            </div>

            {/* Mobile: lang + hamburger */}
            <div className="flex md:hidden items-center gap-2">
              <motion.button
                onClick={toggleLang}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="text-xs font-bold tracking-widest px-2.5 py-1 rounded-full border border-neutral-200 text-neutral-500 cursor-pointer"
              >
                {t.langLabel}
              </motion.button>
              <motion.button
                onClick={() => setMenuOpen(!menuOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-lg text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu — white Apple style */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white flex flex-col"
          >
            <div className="flex items-center justify-between h-16 px-5 border-b border-neutral-100">
              <Image
                src="/image/logo.png"
                alt="Vlass Studio"
                width={120}
                height={38}
                className="h-8 w-auto object-contain"
              />
              <motion.button
                onClick={() => setMenuOpen(false)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="p-2 text-neutral-500 hover:text-neutral-950 cursor-pointer"
              >
                <X size={20} />
              </motion.button>
            </div>

            <nav className="flex flex-col px-5 pt-6 gap-0 flex-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.04 + 0.04 }}
                  onClick={() => scrollTo(link.id)}
                  className="text-left text-xl font-semibold text-neutral-800 hover:text-blue-600 py-4 border-b border-neutral-100 transition-colors cursor-pointer tracking-tight"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: navLinks.length * 0.04 + 0.04 }}
                onClick={openProjectForm}
                className="text-left text-xl font-semibold text-neutral-800 hover:text-blue-600 py-4 border-b border-neutral-100 transition-colors cursor-pointer tracking-tight"
              >
                {t.contact}
              </motion.button>

              <div className="flex flex-col gap-2 mt-8">
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25, delay: 0.36 }}
                  onClick={() => {
                    setMenuOpen(false)
                    window.dispatchEvent(new CustomEvent("vlass:open-campaign"))
                  }}
                  className="w-full py-3.5 border border-blue-200 text-blue-600 font-semibold rounded-full text-center cursor-pointer text-sm hover:bg-blue-50 transition-colors"
                >
                  Campaign
                </motion.button>
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25, delay: 0.42 }}
                  onClick={() => {
                    setMenuOpen(false)
                    window.dispatchEvent(new CustomEvent("vlass:open-project-form"))
                  }}
                  className="w-full py-4 bg-neutral-950 text-white font-bold rounded-full text-center cursor-pointer text-sm hover:bg-neutral-800 transition-colors"
                >
                  {t.cta}
                </motion.button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
