"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Sparkles } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { dictionary } from "@/data/dictionary"
import { Container } from "@/components/ui/Container"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]

export function About() {
  const { lang } = useLanguage()
  const t = dictionary[lang].about
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, margin: "-80px" })

  const stats = [
    { value: "4", label: lang === "id" ? "Layanan" : "Services" },
    { value: "2024", label: lang === "id" ? "Berdiri" : "Founded" },
    { value: "IDN", label: t.location },
  ]

  return (
    <section
      id="about"
      ref={ref}
      className="py-16 md:py-24 bg-neutral-50/85 relative overflow-hidden"
    >
      {/* Fade from white (Process above) */}
      {/* Fade into white (ContactCTA below) */}

      <Container>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-8 md:gap-16 items-start">

          {/* Left: icon anchor + headline */}
          <div className="flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, ease }}
              className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20"
              style={{ backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" }}
            >
              <Sparkles size={20} className="text-white" strokeWidth={1.8} />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08, ease }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-950 tracking-tight leading-tight text-left"
            >
              {t.headline}
            </motion.h2>
          </div>

          {/* Right: body + stats card */}
          <div className="flex flex-col gap-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.18, ease }}
              className="text-base md:text-lg text-neutral-500 leading-relaxed text-left md:pt-2"
            >
              {t.body}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3, ease }}
              className="flex items-stretch divide-x divide-neutral-200 border border-neutral-200 rounded-2xl overflow-hidden w-fit bg-white/60"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center gap-1 px-6 md:px-9 py-5">
                  <span className="text-2xl md:text-3xl font-bold text-neutral-950">
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold whitespace-nowrap">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
