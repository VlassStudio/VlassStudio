"use client"

import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"
import { CheckCircle2, Clock, Heart, type LucideIcon } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { valueProps } from "@/data/testimonials"
import { Container } from "@/components/ui/Container"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]

const icons: Record<string, LucideIcon> = {
  check: CheckCircle2,
  clock: Clock,
  heart: Heart,
}

export function Testimonials() {
  const { lang } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: false, margin: "-60px" })

  return (
    <section ref={ref} className="py-16 md:py-20 bg-white/85">
      <Container>
        <div className="flex flex-col gap-14">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease }}
            className="flex flex-col gap-2"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-950 tracking-tight">
              {lang === "id" ? "Cara Kami Bekerja." : "How We Work."}
            </h2>
            <p className="text-base text-neutral-500 max-w-md">
              {lang === "id"
                ? "Prinsip yang kami pegang di setiap project, untuk brand yang ingin tampil lebih kuat."
                : "The principles we hold on every project, for brands that want to stand out."}
            </p>
          </motion.div>

          {/* Value prop cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {valueProps.map((v, i) => {
              const Icon = icons[v.icon]
              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  whileHover={{ y: -6, transition: { duration: 0.22, ease: "easeOut" } }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease }}
                  className="flex flex-col gap-5 bg-neutral-50 border border-neutral-100 rounded-3xl p-7 hover:shadow-lg hover:shadow-neutral-100 hover:border-neutral-200 transition-shadow transition-border duration-300 cursor-default"
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20"
                    style={{ backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" }}
                  >
                    <Icon size={20} className="text-white" strokeWidth={1.8} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-bold text-neutral-950 tracking-tight">
                      {lang === "id" ? v.title_id : v.title_en}
                    </h3>
                    <p className="text-sm text-neutral-500 leading-relaxed">
                      {lang === "id" ? v.desc_id : v.desc_en}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
