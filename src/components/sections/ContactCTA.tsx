"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { dictionary } from "@/data/dictionary"
import { siteConfig } from "@/data/site"
import { Container } from "@/components/ui/Container"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]

export function ContactCTA() {
  const { lang } = useLanguage()
  const t = dictionary[lang].cta
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, margin: "-60px" })

  return (
    <section
      id="contact"
      ref={ref}
      className="py-16 md:py-24 bg-white/85 relative overflow-hidden"
    >
      <Container>
        <div
          className="relative rounded-[2rem] border border-blue-100 overflow-hidden px-6 py-16 sm:px-12 md:px-16 md:py-24"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(239,246,255,0.9) 0%, rgba(245,243,255,0.9) 50%, rgba(255,247,237,0.9) 100%)",
          }}
        >
          {/* Soft gradient orb accent */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] blur-[130px] opacity-40"
              style={{ background: "radial-gradient(ellipse at center, #a5b4fc 0%, #93c5fd 55%, transparent 72%)" }}
            />
          </div>

          <div className="relative flex flex-col items-center text-center gap-10">

            {/* Headline */}
            <div className="flex flex-col items-center gap-4 max-w-3xl">
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #3b82f6 0%, #a855f7 50%, #f97316 100%)",
                }}
              >
                {t.headline}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="text-base md:text-lg text-neutral-500"
              >
                {t.sub}
              </motion.p>
            </div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.22, ease }}
              className="flex flex-col sm:flex-row items-center gap-3"
            >
              <motion.button
                onClick={() => window.dispatchEvent(new CustomEvent("vlass:open-project-form"))}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-neutral-950 text-white text-sm font-semibold rounded-full hover:bg-neutral-800 shadow-[0_2px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_32px_rgba(59,130,246,0.28)] transition-all cursor-pointer"
              >
                {t.button}
                <ArrowRight size={16} />
              </motion.button>
              <motion.button
                onClick={() => window.dispatchEvent(new CustomEvent("vlass:open-project-form"))}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer group"
              >
                {t.email}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
              </motion.button>
            </motion.div>

            {/* Contact links row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex items-center gap-4 text-sm text-neutral-400"
            >
              <motion.a
                href={`mailto:${siteConfig.contact.email}`}
                whileHover={{ x: 2 }}
                transition={{ duration: 0.15 }}
                className="hover:text-blue-600 transition-colors"
              >
                {siteConfig.contact.email}
              </motion.a>
              <span className="w-1 h-1 rounded-full bg-neutral-300" />
              <motion.a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.15 }}
                className="hover:text-blue-600 transition-colors"
              >
                Instagram
              </motion.a>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
