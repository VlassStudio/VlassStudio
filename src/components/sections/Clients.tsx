"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion"
import { useLanguage } from "@/context/LanguageContext"
import { dictionary } from "@/data/dictionary"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/ui/SectionTitle"

// Logo di-generate satu warna (lihat public/image/ClientMono) supaya konsisten
// secara visual dan agar logo yang aslinya putih-polos tetap terlihat.
const clientLogos = [
  { file: "Zero Sweet.png", name: "Zero Sweet" },
  { file: "Cooldown.png", name: "Cooldown" },
  { file: "Se.png", name: "Se" },
  { file: "Engelsen Frame Website.png", name: "Engelsen Frame" },
  { file: "VH 2.png", name: "VH" },
  { file: "Shapeys.png", name: "Shapeys" },
  { file: "scogen-logo-footer.png", name: "Scogen" },
  { file: "Rafala Zajaca.png", name: "Rafala Zajaca" },
  { file: "Jims-Pay-Plan_logo-300x197.png", name: "Jims Pay Plan" },
  { file: "Farrah Gray Advisors Capital Coaching - png.png", name: "Farrah Gray Advisors" },
  { file: "Faralda.png", name: "Faralda" },
  { file: "Gobo Revolution.png", name: "Gobo Revolution" },
  { file: "Steelwerks.png", name: "Steelwerks" },
  { file: "Legal Touch.png", name: "Legal Touch" },
  { file: "Roombase.png", name: "Roombase" },
  { file: "acai-logo-dark.png", name: "Acai" },
  { file: "Secondsips.png", name: "Secondsips" },
  { file: "SaintRose.png", name: "Saint Rose" },
]

const LOGO_COUNT = clientLogos.length
const marqueeItems = [...clientLogos, ...clientLogos, ...clientLogos]

export function Clients() {
  const { lang } = useLanguage()
  const t = dictionary[lang].clients

  return (
    <section id="clients" className="py-16 md:py-20 bg-neutral-50/85 relative">
      <Container className="mb-12">
        <SectionTitle
          headline={t.headline}
          subheadline={t.subheadline}
        />
      </Container>

      {/* Fade into white (Testimonials below) */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />

      {/* Marquee - full width */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-neutral-50 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-neutral-50 to-transparent pointer-events-none" />
        <ClientMarquee />
      </div>
    </section>
  )
}

function ClientMarquee() {
  const baseX = useMotionValue(0)
  const isPaused = useRef(false)

  useAnimationFrame(() => {
    if (!isPaused.current) {
      const current = baseX.get()
      const cardWidth = 240
      const totalWidth = cardWidth * LOGO_COUNT
      const next = current - 0.5
      baseX.set(next <= -totalWidth ? 0 : next)
    }
  })

  const x = useTransform(baseX, (v) => `${v}px`)

  return (
    <div
      className="flex overflow-hidden py-3"
      onMouseEnter={() => { isPaused.current = true }}
      onMouseLeave={() => { isPaused.current = false }}
    >
      <motion.div className="flex items-center gap-0 will-change-transform" style={{ x }}>
        {marqueeItems.map((logo, i) => (
          <div
            key={i}
            className="group relative w-[240px] h-[88px] shrink-0 flex items-center justify-center px-8 cursor-default select-none"
          >
            {/* Monochrome — default state */}
            <Image
              src={`/image/ClientMono/${encodeURIComponent(logo.file)}`}
              alt={logo.name}
              width={200}
              height={72}
              className="absolute h-16 max-h-16 w-auto max-w-[190px] object-contain opacity-60 transition-opacity duration-300 group-hover:opacity-0"
            />
            {/* Full color — on hover */}
            <Image
              src={`/image/Client/${encodeURIComponent(logo.file)}`}
              alt={logo.name}
              width={200}
              height={72}
              className="absolute h-16 max-h-16 w-auto max-w-[190px] object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}
