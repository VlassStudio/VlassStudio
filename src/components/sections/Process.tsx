"use client"

import { useState } from "react"
import { Search, Lightbulb, Layers, Send, X, ArrowRight, CheckCircle2 } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/context/LanguageContext"
import { dictionary } from "@/data/dictionary"
import { Container } from "@/components/ui/Container"
import { MotionReveal } from "@/components/ui/MotionReveal"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]
const stepIcons: LucideIcon[] = [Search, Lightbulb, Layers, Send]

interface StepDetail {
  tagline_id: string
  tagline_en: string
  what_id: string
  what_en: string
  activities_id: string[]
  activities_en: string[]
  client_id: string[]
  client_en: string[]
  outcome_id: string
  outcome_en: string
}

const stepDetails: StepDetail[] = [
  {
    tagline_id: "Kami mulai dengan benar-benar memahami kamu.",
    tagline_en: "We start by truly understanding you.",
    what_id: "Tahap Discover adalah fondasi dari seluruh proses kreatif. Kami tidak langsung mendesain — kami menggali dulu. Siapa kamu, apa yang ingin kamu capai, siapa target audiensmu, dan bagaimana kompetitormu bergerak. Semakin dalam kami memahami brand-mu, semakin tepat dan kuat output yang kami hasilkan.",
    what_en: "The Discover phase is the foundation of the entire creative process. We don't jump straight into design — we dig first. Who you are, what you want to achieve, who your target audience is, and how your competitors move. The deeper we understand your brand, the more precise and powerful our output will be.",
    activities_id: [
      "Brand discovery session (diskusi mendalam tentang visi, misi, dan value brand)",
      "Analisis kompetitor dan tren industri yang relevan",
      "Penelitian target audiens — siapa mereka, apa yang mereka suka",
      "Pengumpulan referensi visual dan inspirasi arah desain",
      "Pemetaan kebutuhan project secara menyeluruh",
    ],
    activities_en: [
      "Brand discovery session (in-depth discussion on vision, mission, and brand values)",
      "Competitor analysis and relevant industry trend research",
      "Target audience research — who they are, what they like",
      "Visual reference and design direction inspiration gathering",
      "Comprehensive project needs mapping",
    ],
    client_id: [
      "Nama brand & deskripsi singkat bisnis",
      "Target audiens yang dituju",
      "Referensi visual atau brand yang disukai",
      "Contoh kompetitor (jika ada)",
      "Materi existing seperti logo, foto produk, dll.",
    ],
    client_en: [
      "Brand name & brief business description",
      "Target audience",
      "Visual references or brands you admire",
      "Competitor examples (if any)",
      "Existing materials like logo, product photos, etc.",
    ],
    outcome_id: "Kami akan memiliki pemahaman penuh tentang brand-mu dan siap membangun fondasi kreatif yang solid untuk langkah berikutnya.",
    outcome_en: "We'll have a full understanding of your brand and be ready to build a solid creative foundation for the next step.",
  },
  {
    tagline_id: "Sebelum eksekusi, kita sepakati arahnya dulu.",
    tagline_en: "Before execution, we align on direction first.",
    what_id: "Di tahap Direction, kami menerjemahkan semua temuan dari Discover menjadi sebuah arahan visual yang jelas. Kami menyusun moodboard, memilih palet warna, menentukan gaya tipografi, dan mendefinisikan estetika keseluruhan. Ini adalah tahap di mana kamu bisa melihat visi brand-mu mulai terbentuk — sebelum satu pixel pun dieksekusi.",
    what_en: "In the Direction phase, we translate all findings from Discover into a clear visual direction. We build a moodboard, select color palettes, define typography style, and establish the overall aesthetic. This is where you start seeing your brand vision take shape — before a single pixel is executed.",
    activities_id: [
      "Penyusunan moodboard dan arahan visual keseluruhan",
      "Pemilihan palet warna yang sesuai dengan karakter brand",
      "Penentuan gaya tipografi dan hierarki visual",
      "Definisi tone of voice dan estetika konten",
      "Presentasi konsep kreatif untuk persetujuan klien",
    ],
    activities_en: [
      "Moodboard creation and overall visual direction",
      "Color palette selection aligned with brand character",
      "Typography style and visual hierarchy definition",
      "Tone of voice and content aesthetic definition",
      "Creative concept presentation for client approval",
    ],
    client_id: [
      "Feedback terhadap pilihan arah visual yang kami presentasikan",
      "Preferensi warna, feel, atau gaya jika ada",
      "Persetujuan konsep sebelum lanjut ke tahap eksekusi",
    ],
    client_en: [
      "Feedback on the visual direction options we present",
      "Color, feel, or style preferences if any",
      "Concept approval before moving to execution",
    ],
    outcome_id: "Kamu dan kami memiliki pandangan yang sama tentang seperti apa hasil akhir yang akan dibuat. Tidak ada kejutan di akhir.",
    outcome_en: "You and we have the same vision of what the final result will look like. No surprises at the end.",
  },
  {
    tagline_id: "Saatnya semua ide jadi kenyataan.",
    tagline_en: "Time to turn ideas into reality.",
    what_id: "Tahap Create adalah di mana keahlian kami benar-benar bekerja. Berbekal arahan yang sudah disepakati, kami mengeksekusi desain, membangun website, membuat 3D render, atau memproduksi konten — dengan standar kualitas tinggi dan perhatian penuh terhadap detail. Proses ini berlangsung secara iteratif dengan putaran revisi yang terstruktur.",
    what_en: "The Create phase is where our expertise truly works. Armed with the agreed direction, we execute the design, build the website, produce 3D renders, or create content — with high quality standards and full attention to detail. This process runs iteratively with structured revision rounds.",
    activities_id: [
      "Eksekusi desain penuh berdasarkan konsep yang telah disetujui",
      "Produksi aset visual dalam kualitas tinggi",
      "Sesi review berkala — klien melihat progress dan memberikan feedback",
      "Putaran revisi terstruktur untuk penyempurnaan",
      "Quality check menyeluruh sebelum diserahkan ke tahap Deliver",
    ],
    activities_en: [
      "Full design execution based on the approved concept",
      "High-quality visual asset production",
      "Regular review sessions — client sees progress and gives feedback",
      "Structured revision rounds for refinement",
      "Comprehensive quality check before moving to Deliver",
    ],
    client_id: [
      "Konten atau teks final yang akan digunakan",
      "Foto produk atau aset visual yang dibutuhkan",
      "Feedback yang jelas dan spesifik pada setiap sesi review",
      "Ketersediaan untuk merespons dalam waktu yang disepakati",
    ],
    client_en: [
      "Final content or copy to be used",
      "Product photos or required visual assets",
      "Clear and specific feedback at each review session",
      "Availability to respond within the agreed timeframe",
    ],
    outcome_id: "Output desain yang matang, telah melalui proses review yang ketat, dan siap untuk finalisasi.",
    outcome_en: "Mature design output that has gone through a rigorous review process and is ready for finalization.",
  },
  {
    tagline_id: "Serah terima yang rapi, bukan sekadar kirim file.",
    tagline_en: "A clean handover, not just sending files.",
    what_id: "Tahap Deliver bukan sekadar mengirimkan file. Kami memastikan semua output terorganisir dengan baik, dalam format yang tepat, dan siap digunakan langsung. Kami juga memberikan panduan penggunaan agar kamu bisa memaksimalkan aset yang kami buat — bahkan setelah project selesai.",
    what_en: "The Deliver phase is more than just sending files. We ensure all outputs are well-organized, in the right formats, and ready to use immediately. We also provide usage guidance so you can maximize the assets we created — even after the project ends.",
    activities_id: [
      "Pengemasan semua file output secara rapi dan terstruktur",
      "Export ke berbagai format sesuai kebutuhan (print, digital, web)",
      "Panduan penggunaan aset (do's & don'ts)",
      "Serah terima project secara resmi dan terdokumentasi",
      "Support pasca-delivery untuk pertanyaan penggunaan file",
    ],
    activities_en: [
      "Clean and structured packaging of all output files",
      "Export to various formats as needed (print, digital, web)",
      "Asset usage guide (do's & don'ts)",
      "Official and documented project handover",
      "Post-delivery support for file usage questions",
    ],
    client_id: [
      "Persetujuan final terhadap semua output",
      "Konfirmasi pelunasan pembayaran",
      "Konfirmasi platform atau format file yang dibutuhkan",
    ],
    client_en: [
      "Final approval on all outputs",
      "Full payment confirmation",
      "Confirmation of required platforms or file formats",
    ],
    outcome_id: "Kamu mendapatkan semua file master yang terorganisir, siap pakai, dan sepenuhnya menjadi hak milikmu.",
    outcome_en: "You receive all organized master files, ready to use, and fully owned by you.",
  },
]

export function Process() {
  const { lang } = useLanguage()
  const t = dictionary[lang].process
  const [activeStep, setActiveStep] = useState<number | null>(null)

  const detail = activeStep !== null ? stepDetails[activeStep] : null
  const step = activeStep !== null ? t.steps[activeStep] : null
  const Icon = activeStep !== null ? stepIcons[activeStep] : null

  return (
    <>
      <section id="process" className="py-16 md:py-20 bg-white/85 overflow-hidden">
        <Container>
          <div className="flex flex-col gap-16 md:gap-20">

            {/* Header */}
            <MotionReveal className="flex flex-col gap-3">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-950 tracking-tight">
                {t.headline}
              </h2>
              <p className="text-base text-neutral-500 max-w-sm">
                {lang === "id"
                  ? "Klik setiap tahap untuk tahu lebih detail prosesnya."
                  : "Click each step to learn more about the process."}
              </p>
            </MotionReveal>

            {/* Desktop */}
            <div className="hidden md:flex items-stretch">
              {t.steps.map((step, i) => {
                const StepIcon = stepIcons[i]
                const isLast = i === t.steps.length - 1
                return (
                  <MotionReveal key={step.number} delay={i * 0.1} className={isLast ? "flex-1" : "flex-1 flex items-stretch"}>
                    <div className="flex-1 flex flex-col gap-5 border border-neutral-200 rounded-2xl p-6 hover:border-blue-200 hover:bg-blue-50/30 transition-colors duration-200">
                      <motion.button
                        onClick={() => setActiveStep(i)}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.93 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 transition-shadow cursor-pointer group"
                        style={{ backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" }}
                        aria-label={`Detail ${step.name}`}
                      >
                        <StepIcon size={22} className="text-white" strokeWidth={1.8} />
                      </motion.button>
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                            {step.number}
                          </span>
                          <h3
                            className="text-base font-bold text-neutral-950 cursor-pointer hover:text-blue-600 transition-colors"
                            onClick={() => setActiveStep(i)}
                          >
                            {step.name}
                          </h3>
                        </div>
                        <p className="text-sm text-neutral-500 leading-relaxed">{step.description}</p>
                        <button
                          onClick={() => setActiveStep(i)}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 mt-1 w-fit cursor-pointer group"
                        >
                          {lang === "id" ? "Selengkapnya" : "Learn more"}
                          <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform duration-200" />
                        </button>
                      </div>
                    </div>
                    {!isLast && (
                      <div className="flex items-center justify-center w-8 shrink-0">
                        <ArrowRight size={16} className="text-neutral-300" />
                      </div>
                    )}
                  </MotionReveal>
                )
              })}
            </div>

            {/* Mobile */}
            <div className="flex md:hidden flex-col gap-4">
              {t.steps.map((step, i) => {
                const StepIcon = stepIcons[i]
                return (
                  <MotionReveal key={step.number} delay={i * 0.08}>
                    <div className="flex gap-5 border border-neutral-200 rounded-2xl p-5">
                      <motion.button
                        onClick={() => setActiveStep(i)}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.93 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-md shadow-blue-600/20 cursor-pointer"
                        style={{ backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" }}
                      >
                        <StepIcon size={22} className="text-white" strokeWidth={1.8} />
                      </motion.button>
                      <div className="flex flex-col gap-1 pt-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                            {step.number}
                          </span>
                          <h3 className="text-base font-bold text-neutral-950">{step.name}</h3>
                        </div>
                        <p className="text-sm text-neutral-500 leading-relaxed">{step.description}</p>
                        <button
                          onClick={() => setActiveStep(i)}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 mt-1 w-fit cursor-pointer group"
                        >
                          {lang === "id" ? "Selengkapnya" : "Learn more"}
                          <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform duration-200" />
                        </button>
                      </div>
                    </div>
                  </MotionReveal>
                )
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Step Detail Popup */}
      <AnimatePresence>
        {activeStep !== null && detail && step && Icon && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-black/40"
              onClick={() => setActiveStep(null)}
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
                  onClick={() => setActiveStep(null)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <X size={14} />
                </motion.button>

                {/* Scrollable content */}
                <div className="overflow-y-auto flex-1 p-5 sm:p-8 md:p-10">

                  {/* Icon + step */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20 shrink-0"
                      style={{ backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" }}
                    >
                      <Icon size={22} className="text-white" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-blue-600 mb-0.5">
                        {step.number} — {lang === "id" ? "Tahapan" : "Phase"}
                      </p>
                      <h2 className="text-2xl md:text-3xl font-bold text-neutral-950 tracking-tight">
                        {step.name}
                      </h2>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="text-base md:text-lg font-semibold text-neutral-700 leading-snug mb-4">
                    {lang === "id" ? detail.tagline_id : detail.tagline_en}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-neutral-500 leading-relaxed mb-8">
                    {lang === "id" ? detail.what_id : detail.what_en}
                  </p>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* What we do */}
                    <div className="bg-neutral-50 rounded-2xl p-5">
                      <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-4">
                        {lang === "id" ? "Yang kami lakukan" : "What we do"}
                      </p>
                      <ul className="flex flex-col gap-2">
                        {(lang === "id" ? detail.activities_id : detail.activities_en).map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 rounded-xl px-2 py-1.5 hover:bg-white transition-colors duration-150 cursor-default">
                            <CheckCircle2 size={14} className="text-blue-500 mt-0.5 shrink-0" />
                            <span className="text-sm text-neutral-600 leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What client needs */}
                    <div className="bg-blue-50 rounded-2xl p-5">
                      <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-blue-400 mb-4">
                        {lang === "id" ? "Yang kamu siapkan" : "What you prepare"}
                      </p>
                      <ul className="flex flex-col gap-3">
                        {(lang === "id" ? detail.client_id : detail.client_en).map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                            <span className="text-sm text-blue-700 leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Outcome */}
                  <div className="mt-6 border border-neutral-200 rounded-2xl px-5 py-4 flex items-start gap-3">
                    <div className="w-1 h-full min-h-[32px] bg-blue-600 rounded-full shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-1">
                        {lang === "id" ? "Hasil yang kamu dapatkan" : "What you get"}
                      </p>
                      <p className="text-sm text-neutral-700 leading-relaxed font-medium">
                        {lang === "id" ? detail.outcome_id : detail.outcome_en}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 sm:px-8 md:px-10 py-4 sm:py-5 border-t border-neutral-100 flex items-center justify-between gap-4 shrink-0">
                  <div className="flex gap-2">
                    {t.steps.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveStep(i)}
                        className={[
                          "w-2 h-2 rounded-full transition-all duration-200 cursor-pointer",
                          i === activeStep ? "bg-blue-600 w-5" : "bg-neutral-200 hover:bg-neutral-300",
                        ].join(" ")}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {activeStep > 0 && (
                      <motion.button
                        onClick={() => setActiveStep(activeStep - 1)}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-4 py-2 rounded-full border border-neutral-200 text-sm font-medium text-neutral-600 hover:border-neutral-400 transition-colors cursor-pointer"
                      >
                        ← {lang === "id" ? "Sebelumnya" : "Previous"}
                      </motion.button>
                    )}
                    {activeStep < t.steps.length - 1 ? (
                      <motion.button
                        onClick={() => setActiveStep(activeStep + 1)}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-5 py-2 rounded-full bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        {lang === "id" ? "Berikutnya" : "Next"} →
                      </motion.button>
                    ) : (
                      <motion.button
                        onClick={() => {
                          setActiveStep(null)
                          window.dispatchEvent(new CustomEvent("vlass:open-project-form"))
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-5 py-2 rounded-full bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                      >
                        {lang === "id" ? "Mulai Project →" : "Start a Project →"}
                      </motion.button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
