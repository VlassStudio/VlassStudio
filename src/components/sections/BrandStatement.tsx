"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/context/LanguageContext"
import { dictionary } from "@/data/dictionary"
import { Container } from "@/components/ui/Container"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]

export function BrandStatement() {
  const { lang } = useLanguage()
  const t = dictionary[lang].brandStatement
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, margin: "-80px" })

  return (
    <section
      id="brand-statement"
      ref={ref}
      className="py-20 md:py-32 bg-neutral-50/85 overflow-hidden relative"
    >
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-14 items-start">

          {/* Vertical accent rule */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, ease }}
            className="hidden md:block pt-3"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.15, ease }}
              className="w-px h-full origin-top"
              style={{ backgroundImage: "linear-gradient(180deg, #3b82f6 0%, #a855f7 50%, #f97316 100%)" }}
            />
          </motion.div>

          <div className="flex flex-col gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease }}
              className="font-display italic font-medium text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] tracking-tight leading-[1.05] bg-clip-text text-transparent text-left"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #3b82f6 0%, #a855f7 50%, #f97316 100%)",
              }}
            >
              {t.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.32, ease }}
              className="text-base md:text-lg text-neutral-500 leading-relaxed text-left max-w-xl"
            >
              {t.body}
            </motion.p>
          </div>
        </div>
      </Container>
    </section>
  )
}
