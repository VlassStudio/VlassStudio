"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowUpRight, ExternalLink, Mail } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { dictionary } from "@/data/dictionary"
import { siteConfig } from "@/data/site"
import { Container } from "@/components/ui/Container"

export function Footer() {
  const { lang } = useLanguage()
  const t = dictionary[lang]

  const navLinks = [
    { label: t.nav.services, id: "services" },
    { label: t.nav.clients, id: "clients" },
    { label: t.nav.process, id: "process" },
    { label: t.nav.about, id: "about" },
  ]

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  const openProjectForm = () =>
    window.dispatchEvent(new CustomEvent("vlass:open-project-form"))

  return (
    <footer className="bg-[#fafafa] border-t border-neutral-200/60">
      <Container className="pt-16 pb-8">

        {/* Top: brand statement + CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-12 border-b border-neutral-200">
          <div className="flex flex-col gap-4 max-w-md">
            <Image
              src="/image/logo.png"
              alt="Vlass Studio"
              width={140}
              height={44}
              className="h-9 w-auto object-contain object-left"
            />
            <p className="text-sm text-neutral-500 leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          <motion.button
            onClick={openProjectForm}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-950 text-white text-sm font-semibold rounded-full hover:bg-neutral-800 transition-colors cursor-pointer w-fit shrink-0"
          >
            {t.nav.cta}
            <ArrowUpRight size={15} />
          </motion.button>
        </div>

        {/* Middle: nav + contact columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pb-12">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-[0.14em]">
              {t.footer.menu}
            </span>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <motion.button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.15 }}
                  className="text-sm text-neutral-600 hover:text-blue-600 transition-colors text-left cursor-pointer w-fit"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                onClick={openProjectForm}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.15 }}
                className="text-sm text-neutral-600 hover:text-blue-600 transition-colors text-left cursor-pointer w-fit"
              >
                {t.nav.contact}
              </motion.button>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-[0.14em]">
              {t.footer.contact}
            </span>
            <div className="flex flex-col gap-2.5">
              <motion.a
                href={`mailto:${siteConfig.contact.email}`}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-blue-600 transition-colors w-fit"
              >
                <Mail size={14} className="text-neutral-400" />
                {siteConfig.contact.email}
              </motion.a>
              {siteConfig.social
                .filter((s) => s.href)
                .map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-blue-600 transition-colors w-fit"
                  >
                    <ExternalLink size={14} className="text-neutral-400" />
                    {s.label}
                  </motion.a>
                ))}
            </div>
          </div>

          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-[0.14em]">
              {lang === "id" ? "Lokasi" : "Location"}
            </span>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {lang === "id" ? "Berbasis di Indonesia" : "Based in Indonesia"}
              <br />
              {lang === "id" ? "Melayani klien secara global" : "Serving clients worldwide"}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-neutral-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <p className="text-xs text-neutral-400">{t.footer.copyright}</p>
          <p className="text-xs text-neutral-400">Creative Digital Studio · Indonesia</p>
        </div>

      </Container>
    </footer>
  )
}
