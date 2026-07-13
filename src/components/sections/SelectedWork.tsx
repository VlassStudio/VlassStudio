"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowRight, Check } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { type Lang } from "@/data/dictionary"
import { Container } from "@/components/ui/Container"
import { MotionReveal } from "@/components/ui/MotionReveal"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]

interface Product {
  id: number
  badge_id: string
  badge_en: string
  badgeColor: string
  category_id: string
  category_en: string
  title: string
  tagline_id: string
  tagline_en: string
  desc_id: string
  desc_en: string
  features_id: string[]
  features_en: string[]
  accentFrom: string
  accentTo: string
}

const products: Product[] = [
  {
    id: 1,
    badge_id: "E-Commerce Infrastructure",
    badge_en: "E-Commerce Infrastructure",
    badgeColor: "#2563eb",
    category_id: "B2B / Merchant SaaS",
    category_en: "B2B / Merchant SaaS",
    title: "Vlass OwnBox",
    tagline_id: "Hapus potongan komisi. Miliki toko, miliki pertumbuhanmu sendiri.",
    tagline_en: "Ditch the heavy admin fees. Own your store, own your growth.",
    desc_id:
      "Vlass OwnBox bukan sekadar platform toko online biasa — ini adalah E-Commerce Infrastructure Provider yang memberikan kedaulatan mutlak bagi pelaku bisnis. Hentikan ketergantungan pada marketplace konvensional yang memonopoli data dan memotong margin keuntungan kamu. Dengan OwnBox, kamu benar-benar memiliki platform, data pelanggan, dan pertumbuhan bisnis kamu sendiri — tanpa potongan komisi, tanpa intervensi pihak ketiga.",
    desc_en:
      "Vlass OwnBox is not just another online store platform — it's an E-Commerce Infrastructure Provider that gives businesses absolute sovereignty. Stop relying on conventional marketplaces that monopolize your data and cut into your margins. With OwnBox, you truly own your platform, your customer data, and your business growth — zero commission fees, zero third-party interference.",
    features_id: [
      "Bebas potongan komisi — margin 100% tetap milikmu",
      "Data sovereignty — data pelanggan & transaksi sepenuhnya milikmu",
      "Custom domain & white-label platform",
      "OwnBox Cloud — SaaS managed, siap pakai instan",
      "OwnBox Enterprise — on-premise, deploy di server sendiri",
      "Kontrol penuh atas sistem, database, dan source code",
    ],
    features_en: [
      "Zero commission fees — 100% margin stays yours",
      "Data sovereignty — customer & transaction data fully owned by you",
      "Custom domain & white-label platform",
      "OwnBox Cloud — SaaS managed, ready to launch instantly",
      "OwnBox Enterprise — on-premise, deployed on your own server",
      "Full control over system, database, and source code",
    ],
    accentFrom: "#1d4ed8",
    accentTo: "#4f46e5",
  },
  {
    id: 2,
    badge_id: "Wedding Platform",
    badge_en: "Wedding Platform",
    badgeColor: "#db2777",
    category_id: "Wedding Tech",
    category_en: "Wedding Tech",
    title: "Glyka Wedding Box",
    tagline_id: "Rencanakan pernikahan impian, lebih mudah dan berkesan.",
    tagline_en: "Plan your dream wedding, easier and more memorable.",
    desc_id:
      "Glyka Wedding Box adalah platform perencanaan pernikahan digital yang membantu pasangan mengelola seluruh persiapan hari istimewa — dari checklist, budget tracker, manajemen tamu, hingga undangan digital interaktif — semua dalam satu platform yang cantik dan mudah digunakan.",
    desc_en:
      "Glyka Wedding Box is a digital wedding planning platform that helps couples manage all wedding preparations — from checklists, budget tracking, guest management, to interactive digital invitations — all in one beautiful and easy-to-use platform.",
    features_id: [
      "Checklist pernikahan lengkap & terstruktur",
      "Budget tracker & estimasi biaya real-time",
      "Guest list, RSVP & manajemen tamu digital",
      "Undangan digital interaktif & shareable",
      "Timeline vendor & jadwal hari-H",
      "Kolaborasi bersama pasangan dalam satu akun",
    ],
    features_en: [
      "Complete & structured wedding checklist",
      "Real-time budget tracker & cost estimation",
      "Digital guest list, RSVP & management",
      "Interactive & shareable digital invitation",
      "Vendor timeline & wedding day schedule",
      "Collaborate with your partner in one account",
    ],
    accentFrom: "#be185d",
    accentTo: "#f43f5e",
  },
  {
    id: 3,
    badge_id: "Party Platform",
    badge_en: "Party Platform",
    badgeColor: "#7c3aed",
    category_id: "Birthday & Event Tech",
    category_en: "Birthday & Event Tech",
    title: "Glyka Party Box",
    tagline_id: "Pesta ulang tahun yang lebih seru, terorganisir, dan berkesan.",
    tagline_en: "Birthday parties made more fun, organized, and memorable.",
    desc_id:
      "Glyka Party Box adalah platform perencanaan pesta ulang tahun untuk anak-anak maupun dewasa — dilengkapi undangan digital interaktif, manajemen tamu & RSVP, budget planner, dan checklist acara. Semua yang kamu butuhkan untuk merayakan momen spesial dalam satu tempat yang menyenangkan.",
    desc_en:
      "Glyka Party Box is a birthday party planning platform for kids and adults — complete with interactive digital invitations, guest management & RSVP, budget planner, and event checklist. Everything you need to celebrate special moments in one fun, easy platform.",
    features_id: [
      "Undangan digital interaktif & animated",
      "Guest list, RSVP & konfirmasi tamu otomatis",
      "Budget planner & estimasi biaya acara",
      "Checklist persiapan pesta lengkap",
      "Tema pesta untuk anak-anak & dewasa",
      "Manajemen vendor & jadwal acara hari-H",
    ],
    features_en: [
      "Interactive & animated digital invitation",
      "Guest list, RSVP & automated confirmation",
      "Budget planner & event cost estimation",
      "Complete party preparation checklist",
      "Party themes for kids & adults",
      "Vendor management & event day schedule",
    ],
    accentFrom: "#7c3aed",
    accentTo: "#f97316",
  },
]

function StoreIllustration({ lang }: { lang: Lang }) {
  return (
    <div className="w-[200px] bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.10)] overflow-hidden">
      <div className="bg-neutral-100 px-3 py-2 flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-neutral-300" />
        <div className="w-2 h-2 rounded-full bg-neutral-300" />
        <div className="w-2 h-2 rounded-full bg-neutral-300" />
        <div className="flex-1 mx-2 bg-white rounded-md py-0.5 text-center text-[7px] text-neutral-400 font-medium">
          yourstore.com
        </div>
      </div>
      <div className="bg-blue-600 px-3 py-2 flex items-center justify-between">
        <div className="flex gap-1 items-center">
          <div className="w-4 h-4 rounded bg-white/30" />
          <div className="w-12 h-1.5 bg-white/60 rounded-full" />
        </div>
        <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full border border-white/60" />
        </div>
      </div>
      <div className="p-3 grid grid-cols-3 gap-1.5">
        {["bg-blue-100","bg-indigo-100","bg-violet-100","bg-sky-100","bg-blue-50","bg-indigo-50"].map((c, i) => (
          <div key={i} className={`aspect-square rounded-lg ${c} flex items-end p-1`}>
            <div className="w-full h-1 bg-neutral-200 rounded-full" />
          </div>
        ))}
      </div>
      <div className="px-3 pb-3 flex items-center justify-between">
        <div>
          <div className="h-1.5 w-14 bg-neutral-200 rounded-full mb-1" />
          <div className="h-1.5 w-8 bg-blue-300 rounded-full" />
        </div>
        <div className="px-2.5 py-1 bg-blue-600 rounded-full text-[7px] text-white font-bold">
          {lang === "id" ? "Beli" : "Buy"}
        </div>
      </div>
    </div>
  )
}

function PlannerIllustration({ lang }: { lang: Lang }) {
  const items = ["Venue", "Catering", "Photographer", "Decoration"]
  return (
    <div className="w-[188px] bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.10)] overflow-hidden">
      <div className="bg-gradient-to-r from-pink-500 to-rose-400 px-4 py-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-white text-[8px] font-bold tracking-wide">Wedding Planner</span>
          <div className="w-4 h-4 rounded-full bg-white/20" />
        </div>
        <div className="h-1 bg-white/20 rounded-full mb-0.5">
          <div className="h-1 bg-white/70 rounded-full w-3/5" />
        </div>
        <span className="text-white/70 text-[7px]">
          {lang === "id" ? "60% selesai · 42 hari lagi" : "60% done · 42 days left"}
        </span>
      </div>
      <div className="p-3 flex flex-col gap-2">
        {items.map((item, i) => {
          const checked = i < 2
          return (
            <div key={item} className="flex items-center gap-2">
              <div className={`w-3.5 h-3.5 rounded-md border-2 flex items-center justify-center shrink-0 ${checked ? "bg-pink-500 border-pink-500" : "border-neutral-300"}`}>
                {checked && <Check size={8} className="text-white" strokeWidth={3} />}
              </div>
              <div className={`h-1.5 rounded-full flex-1 ${checked ? "bg-neutral-200" : "bg-neutral-100"}`} />
              <span className="text-[7px] text-neutral-400 w-14 text-right">{item}</span>
            </div>
          )
        })}
      </div>
      <div className="px-3 pb-3">
        <div className="bg-neutral-50 rounded-xl p-2">
          <div className="flex justify-between mb-1">
            <span className="text-[7px] text-neutral-400">Budget</span>
            <span className="text-[7px] text-pink-500 font-bold">Rp 45jt / 80jt</span>
          </div>
          <div className="h-1.5 bg-neutral-200 rounded-full">
            <div className="h-1.5 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full w-[56%]" />
          </div>
        </div>
      </div>
    </div>
  )
}

function PartyBoxIllustration({ lang }: { lang: Lang }) {
  const guests = lang === "id"
    ? ["Budi & Keluarga", "Sari", "Tim Kantor"]
    : ["The Millers", "Sarah", "Office Team"]
  return (
    <div className="w-[188px] bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.10)] overflow-hidden">
      <div className="bg-gradient-to-r from-violet-500 to-orange-400 px-4 py-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-white text-[8px] font-bold tracking-wide">Party Planner</span>
          <div className="flex gap-0.5">
            {["🎈","🎂","🎉"].map((e, i) => (
              <span key={i} className="text-[8px]">{e}</span>
            ))}
          </div>
        </div>
        <div className="h-1 bg-white/20 rounded-full mb-0.5">
          <div className="h-1 bg-white/70 rounded-full w-4/5" />
        </div>
        <span className="text-white/70 text-[7px]">
          {lang === "id" ? "12 tamu konfirmasi · 3 hari lagi" : "12 guests confirmed · 3 days left"}
        </span>
      </div>
      {/* Digital invite preview */}
      <div className="mx-3 mt-3 bg-gradient-to-br from-violet-50 to-orange-50 rounded-xl p-2 border border-violet-100 mb-2">
        <div className="text-[6px] font-bold text-violet-500 uppercase tracking-wider mb-0.5">
          {lang === "id" ? "Undangan Digital" : "Digital Invitation"}
        </div>
        <div className="text-[8px] font-bold text-neutral-800">
          {lang === "id" ? "Kamu Diundang! 🎂" : "You're Invited! 🎂"}
        </div>
        <div className="text-[6px] text-neutral-400 mt-0.5">
          {lang === "id" ? "Ketuk untuk bagikan · 24 dibuka" : "Tap to share · 24 opened"}
        </div>
      </div>
      {/* Guest list */}
      <div className="px-3 pb-3 flex flex-col gap-1.5">
        {guests.map((g, i) => (
          <div key={g} className="flex items-center gap-2">
            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 text-[6px] font-bold text-white ${i < 2 ? "bg-violet-500" : "bg-orange-400"}`}>
              {g[0]}
            </div>
            <div className="h-1.5 rounded-full flex-1 bg-neutral-100" />
            <span className={`text-[6px] font-semibold ${i < 2 ? "text-violet-500" : "text-orange-400"}`}>
              {i < 2 ? (lang === "id" ? "Hadir" : "Going") : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SelectedWork() {
  const { lang } = useLanguage()
  const [active, setActive] = useState<Product | null>(null)

  return (
    <>
      <section id="work" className="py-16 md:py-20 bg-white/85">
        <Container>
          <div className="flex flex-col gap-10 md:gap-14">

            {/* Header */}
            <MotionReveal className="flex flex-col gap-2">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-950 tracking-tight">
                {lang === "id" ? "Produk Kami." : "Our Products."}
              </h2>
              <p className="text-base text-neutral-500">
                {lang === "id"
                  ? "Platform digital yang kami bangun untuk membantu bisnis dan individu berkembang lebih cepat."
                  : "Digital platforms we build to help businesses and individuals grow faster."}
              </p>
            </MotionReveal>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {products.map((product, i) => (
                <MotionReveal key={product.id} delay={i * 0.1}>
                  <motion.button
                    onClick={() => setActive(product)}
                    whileHover={{ y: -6, transition: { duration: 0.22, ease: "easeOut" } }}
                    whileTap={{ scale: 0.99 }}
                    className="group w-full text-left cursor-pointer bg-[#f5f5f7] rounded-3xl overflow-hidden flex flex-col hover:shadow-xl hover:shadow-black/[0.06] transition-shadow duration-300"
                  >
                    {/* Illustration area — colored bg + animated blobs */}
                    <div
                      className="w-full relative flex items-center justify-center py-10 px-6 min-h-[260px] overflow-hidden"
                      style={{
                        background: product.id === 1
                          ? "linear-gradient(135deg, #eff6ff 0%, #eef2ff 60%, #f5f3ff 100%)"
                          : product.id === 2
                          ? "linear-gradient(135deg, #fff0f6 0%, #fce7f3 60%, #fdf2f8 100%)"
                          : "linear-gradient(135deg, #f5f3ff 0%, #fdf4ff 50%, #fff7ed 100%)",
                      }}
                    >
                      {/* Blob 1 */}
                      <motion.div
                        className="absolute rounded-full blur-3xl"
                        style={{
                          width: 160,
                          height: 160,
                          background: product.id === 1 ? "#93c5fd" : product.id === 2 ? "#f9a8d4" : "#c4b5fd",
                          opacity: 0.45,
                          top: "10%",
                          left: "5%",
                        }}
                        animate={{ x: [0, 18, -8, 0], y: [0, -14, 10, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                      />
                      {/* Blob 2 */}
                      <motion.div
                        className="absolute rounded-full blur-3xl"
                        style={{
                          width: 120,
                          height: 120,
                          background: product.id === 1 ? "#818cf8" : product.id === 2 ? "#fda4af" : "#fdba74",
                          opacity: 0.35,
                          bottom: "8%",
                          right: "8%",
                        }}
                        animate={{ x: [0, -16, 12, 0], y: [0, 12, -10, 0] }}
                        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                      />
                      {/* Blob 3 — small accent */}
                      <motion.div
                        className="absolute rounded-full blur-2xl"
                        style={{
                          width: 80,
                          height: 80,
                          background: product.id === 1 ? "#c7d2fe" : product.id === 2 ? "#fbcfe8" : "#e9d5ff",
                          opacity: 0.5,
                          top: "55%",
                          left: "15%",
                        }}
                        animate={{ x: [0, 10, -6, 0], y: [0, -8, 6, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                      />
                      {/* Mockup */}
                      <div className="relative z-10">
                        {product.id === 1 ? <StoreIllustration lang={lang} /> : product.id === 2 ? <PlannerIllustration lang={lang} /> : <PartyBoxIllustration lang={lang} />}
                      </div>
                    </div>

                    {/* Text area */}
                    <div className="px-7 pb-7 flex flex-col gap-1 text-center items-center">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: product.badgeColor }}
                      >
                        {lang === "id" ? product.badge_id : product.badge_en}
                      </span>
                      <h3 className="text-base md:text-lg font-bold text-neutral-950 tracking-tight leading-snug">
                        {product.title}
                      </h3>
                      <p className="text-sm text-neutral-500 leading-snug">
                        {lang === "id" ? product.tagline_id : product.tagline_en}
                      </p>
                      <div
                        className="flex items-center gap-1 mt-2 text-sm font-semibold transition-colors"
                        style={{ color: product.badgeColor }}
                      >
                        {lang === "id" ? "Pelajari lebih" : "Learn more"}
                        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </div>
                  </motion.button>
                </MotionReveal>
              ))}
            </div>

          </div>
        </Container>
      </section>

      {/* Product Detail Popup */}
      <AnimatePresence>
        {active && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-black/40"
              onClick={() => setActive(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-[0_32px_80px_rgba(0,0,0,0.18)] overflow-hidden pointer-events-auto max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
              >
                {/* Close */}
                <motion.button
                  onClick={() => setActive(null)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <X size={14} />
                </motion.button>

                {/* Gradient header */}
                <div
                  className="relative w-full h-40 shrink-0 flex items-end"
                  style={{
                    background: `linear-gradient(135deg, ${active.accentFrom}, ${active.accentTo})`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="relative px-7 pb-5">
                    <span
                      className="text-[10px] font-bold tracking-[0.16em] uppercase text-white/65 block mb-1"
                    >
                      {lang === "id" ? active.category_id : active.category_en}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                      {active.title}
                    </h2>
                  </div>
                </div>

                {/* Scrollable content */}
                <div className="overflow-y-auto flex-1 p-6 md:p-8">
                  <p className="text-base md:text-lg font-semibold text-neutral-800 leading-snug mb-3">
                    {lang === "id" ? active.tagline_id : active.tagline_en}
                  </p>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-7">
                    {lang === "id" ? active.desc_id : active.desc_en}
                  </p>

                  <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-3">
                    {lang === "id" ? "Fitur & Keunggulan" : "Features & Benefits"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(lang === "id" ? active.features_id : active.features_en).map((f, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, delay: i * 0.04 }}
                        className="flex items-start gap-2.5 bg-neutral-50 rounded-xl px-4 py-3 hover:bg-neutral-100 transition-colors duration-150 cursor-default"
                      >
                        <Check size={13} className="text-blue-500 mt-0.5 shrink-0" strokeWidth={2.5} />
                        <span className="text-sm text-neutral-700">{f}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-6 md:px-8 py-5 border-t border-neutral-100 flex items-center justify-between gap-4 shrink-0">
                  <p className="text-xs text-neutral-400">
                    {lang === "id" ? "Tertarik? Diskusikan dengan kami." : "Interested? Let's talk about it."}
                  </p>
                  <motion.button
                    onClick={() => {
                      setActive(null)
                      window.dispatchEvent(new CustomEvent("vlass:open-project-form"))
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    {lang === "id" ? "Hubungi Kami" : "Contact Us"}
                    <ArrowRight size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
