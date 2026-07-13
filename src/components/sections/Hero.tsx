"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { dictionary } from "@/data/dictionary"
import { Container } from "@/components/ui/Container"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]

export function Hero() {
  const { lang } = useLanguage()
  const t = dictionary[lang].hero

  const scrollToServices = () =>
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
  const openProjectForm = () =>
    window.dispatchEvent(new CustomEvent("vlass:open-project-form"))

  return (
    <section id="hero" className="relative bg-transparent overflow-hidden pt-24 pb-10 md:pt-36 md:pb-14">

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center gap-7 max-w-4xl mx-auto">

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[6rem] xl:text-[7rem] font-bold tracking-tight leading-[1.08] pb-2 bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0f2744 0%, #1e4d7b 50%, #4a8ab5 100%)",
            }}
          >
            {t.headline}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease }}
            className="text-base md:text-lg text-neutral-500 leading-relaxed max-w-xl"
          >
            {t.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <motion.button
              onClick={openProjectForm}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-neutral-950 text-white text-sm font-semibold rounded-full hover:bg-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_32px_rgba(59,130,246,0.28)] transition-all cursor-pointer"
            >
              {t.ctaSecondary}
              <ArrowRight size={15} />
            </motion.button>
            <button
              onClick={scrollToServices}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer group"
            >
              {lang === "id" ? "Pelajari Layanan" : "Explore Services"}
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </motion.div>

        </div>
      </Container>
    </section>
  )
}
