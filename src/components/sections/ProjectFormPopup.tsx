"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowRight, Check, Loader2 } from "lucide-react"
import { services } from "@/data/services"
import { campaigns } from "@/data/campaigns"
import { useLanguage } from "@/context/LanguageContext"
import type { LucideIcon } from "lucide-react"
import {
  PenTool, Award, Package, Tag, BookOpen, FilePlus,
  ShoppingBag, Image, LayoutGrid, Megaphone, CreditCard,
} from "lucide-react"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]

const campaignPackageIcons: LucideIcon[] = [
  PenTool, Award, Package, Tag, BookOpen, FilePlus,
  ShoppingBag, Image, LayoutGrid, Megaphone, CreditCard,
]

interface FormData {
  serviceCategoryId: string
  selectedDeliverables: string[]
  selectedPackages: string[]
  name: string
  email: string
  brand: string
  budget: string
  timeline: string
  notes: string
  website: string // honeypot — manusia tidak pernah mengisi ini
}

const EMPTY_FORM: FormData = {
  serviceCategoryId: "",
  selectedDeliverables: [],
  selectedPackages: [],
  name: "",
  email: "",
  brand: "",
  budget: "",
  timeline: "",
  notes: "",
  website: "",
}

const budgetOptions: Record<string, string[]> = {
  id: ["< Rp 1 juta", "Rp 1–5 juta", "Rp 5–15 juta", "> Rp 15 juta", "Ingin diskusi"],
  en: ["< Rp 1M", "Rp 1M–5M", "Rp 5M–15M", "> Rp 15M", "Let's discuss"],
}
const timelineOptions: Record<string, string[]> = {
  id: ["< 2 minggu", "1 bulan", "1–3 bulan", "Fleksibel"],
  en: ["< 2 weeks", "1 month", "1–3 months", "Flexible"],
}

export function ProjectFormPopup() {
  const { lang } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [campaignMode, setCampaignMode] = useState(false)
  const [form, setForm] = useState<FormData>(EMPTY_FORM)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")

  const activeCampaign = campaigns.find(c => c.status === "active")

  const open = useCallback((detail?: { campaignMode?: boolean; preSelectedPackage?: string }) => {
    const isCampaign = !!detail?.campaignMode
    setCampaignMode(isCampaign)
    setForm({
      ...EMPTY_FORM,
      selectedPackages: detail?.preSelectedPackage ? [detail.preSelectedPackage] : [],
    })
    setStep(1)
    setSent(false)
    setError("")
    setIsOpen(true)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent).detail as { campaignMode?: boolean; preSelectedPackage?: string } | undefined
      open(detail)
    }
    window.addEventListener("vlass:open-project-form", onOpen)
    return () => window.removeEventListener("vlass:open-project-form", onOpen)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  // Service mode helpers
  const activeService = services.find(s => s.id === form.serviceCategoryId)
  const deliverables = activeService
    ? (lang === "id" ? activeService.deliverables_id : activeService.deliverables_en)
    : []

  const toggleDeliverable = (item: string) =>
    setForm(prev => ({
      ...prev,
      selectedDeliverables: prev.selectedDeliverables.includes(item)
        ? prev.selectedDeliverables.filter(d => d !== item)
        : [...prev.selectedDeliverables, item],
    }))

  const selectCategory = (id: string) =>
    setForm(prev => ({ ...prev, serviceCategoryId: id, selectedDeliverables: [] }))

  // Campaign mode helpers
  const togglePackage = (name: string) =>
    setForm(prev => ({
      ...prev,
      selectedPackages: prev.selectedPackages.includes(name)
        ? prev.selectedPackages.filter(p => p !== name)
        : [...prev.selectedPackages, name],
    }))

  const canStep1 = campaignMode
    ? form.selectedPackages.length > 0
    : form.serviceCategoryId !== "" && form.selectedDeliverables.length > 0
  const canStep2 = form.name.trim() !== "" && form.email.trim() !== ""

  const handleSubmit = async () => {
    setSending(true)
    setError("")
    try {
      const payload = campaignMode
        ? {
            name: form.name,
            email: form.email,
            brand: form.brand.trim(),
            budget: form.budget,
            timeline: form.timeline,
            category: activeCampaign?.title_id ?? "Campaign",
            services: form.selectedPackages.join(", "),
            notes: form.notes.trim(),
            lang,
            campaignMode: true,
            website: form.website,
          }
        : {
            name: form.name,
            email: form.email,
            brand: form.brand.trim(),
            budget: form.budget,
            timeline: form.timeline,
            category: activeService?.title ?? "",
            services: form.selectedDeliverables.join(", "),
            notes: form.notes.trim(),
            lang,
            website: form.website,
          }

      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("failed")
      setSent(true)
    } catch {
      setError(
        lang === "id"
          ? "Gagal mengirim. Coba lagi atau hubungi kami langsung."
          : "Failed to send. Please try again or contact us directly."
      )
    } finally {
      setSending(false)
    }
  }

  // Step 1 summary label
  const step1Summary = campaignMode
    ? form.selectedPackages.join(" · ")
    : `${activeService?.title ?? ""} ${form.selectedDeliverables.length > 0 ? `· ${form.selectedDeliverables.join(", ")}` : ""}`

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/40"
            onClick={close}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-xl bg-white rounded-[2rem] shadow-[0_32px_80px_rgba(0,0,0,0.18)] overflow-hidden pointer-events-auto max-h-[92vh] flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              {/* Step label — top-left, level with close button */}
              {!sent && (
                <div className="absolute top-5 left-5 sm:left-8 z-10">
                  <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400">
                    {lang === "id" ? `Langkah ${step}/2` : `Step ${step}/2`}
                  </span>
                </div>
              )}

              {/* Close */}
              <motion.button
                onClick={close}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                <X size={14} />
              </motion.button>

              <AnimatePresence mode="wait">

                {/* ── SUCCESS ── */}
                {sent && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-10 flex flex-col items-center text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center">
                      <Check size={28} className="text-blue-600" strokeWidth={2.5} />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-neutral-950 tracking-tight mb-2">
                        {lang === "id" ? "Terkirim!" : "Sent!"}
                      </h2>
                      <p className="text-sm text-neutral-500 max-w-xs">
                        {lang === "id"
                          ? "Pesan kamu sudah kami terima. Tim Vlass Studio akan segera menghubungi kamu."
                          : "We've received your message. The Vlass Studio team will get back to you shortly."}
                      </p>
                    </div>
                    <motion.button
                      onClick={close}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      className="mt-2 px-8 py-3 rounded-full bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      {lang === "id" ? "Tutup" : "Close"}
                    </motion.button>
                  </motion.div>
                )}

                {/* ── STEP 1 ── */}
                {!sent && step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col overflow-hidden"
                  >
                    {/* Header */}
                    <div className="px-5 sm:px-8 pt-12 sm:pt-14 pb-5 pr-14 sm:pr-16 shrink-0">
                      <h2 className="text-2xl font-bold text-neutral-950 tracking-tight leading-snug">
                        {campaignMode
                          ? (lang === "id" ? "Pilih Paket Campaign" : "Choose a Campaign Package")
                          : (lang === "id" ? "Pilih Layanan" : "Choose a Service")}
                      </h2>
                      <p className="text-sm text-neutral-500 mt-1.5">
                        {campaignMode
                          ? (lang === "id"
                              ? "Pilih paket yang ingin dikonsultasikan. Bisa lebih dari satu."
                              : "Select the packages you'd like to discuss. Multiple allowed.")
                          : (lang === "id"
                              ? "Pilih kategori lalu tentukan layanan yang ingin dikonsultasikan."
                              : "Pick a category, then select the services you'd like to discuss.")}
                      </p>
                    </div>

                    {/* Scrollable content */}
                    <div className="overflow-y-auto flex-1 px-5 sm:px-8 pb-6">

                      {/* ── CAMPAIGN MODE: package grid ── */}
                      {campaignMode && activeCampaign && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {activeCampaign.packages.map((pkg, i) => {
                            const Icon = campaignPackageIcons[i] ?? PenTool
                            const checked = form.selectedPackages.includes(pkg.name)
                            return (
                              <button
                                key={pkg.name}
                                onClick={() => togglePackage(pkg.name)}
                                className={[
                                  "flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all duration-150 cursor-pointer group",
                                  checked
                                    ? "border-blue-500 bg-blue-50"
                                    : "border-neutral-200 hover:border-blue-300 hover:-translate-y-0.5 hover:shadow-sm",
                                ].join(" ")}
                              >
                                <div
                                  className={[
                                    "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                                    checked ? "" : "bg-neutral-100 group-hover:bg-blue-100",
                                  ].join(" ")}
                                  style={checked ? { backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" } : undefined}
                                >
                                  <Icon size={14} className={checked ? "text-white" : "text-neutral-500 group-hover:text-blue-600"} />
                                </div>
                                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                                  <span className={[
                                    "text-xs font-semibold leading-tight",
                                    checked ? "text-blue-700" : "text-neutral-700",
                                  ].join(" ")}>
                                    {pkg.name}
                                  </span>
                                  <span className="text-[10px] font-bold text-blue-600">{pkg.price}</span>
                                </div>
                                <div className={[
                                  "w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                                  checked ? "bg-blue-600 border-blue-600" : "border-neutral-300",
                                ].join(" ")}>
                                  {checked && <Check size={9} className="text-white" strokeWidth={3} />}
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      )}

                      {/* ── SERVICE MODE: category + deliverables ── */}
                      {!campaignMode && (
                        <>
                          <div className="grid grid-cols-2 gap-2 mb-5">
                            {services.map(s => {
                              const Icon = s.icon
                              const isActive = form.serviceCategoryId === s.id
                              return (
                                <button
                                  key={s.id}
                                  onClick={() => selectCategory(s.id)}
                                  className={[
                                    "flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all duration-150 cursor-pointer",
                                    isActive
                                      ? "border-blue-500 bg-blue-50"
                                      : "border-neutral-200 hover:border-neutral-300 hover:-translate-y-0.5 hover:shadow-sm",
                                  ].join(" ")}
                                >
                                  <div
                                    className={[
                                      "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                                      isActive ? "" : "bg-neutral-100",
                                    ].join(" ")}
                                    style={isActive ? { backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" } : undefined}
                                  >
                                    <Icon size={16} className={isActive ? "text-white" : "text-neutral-500"} />
                                  </div>
                                  <span className={[
                                    "text-sm font-semibold leading-tight transition-colors",
                                    isActive ? "text-blue-700" : "text-neutral-700",
                                  ].join(" ")}>
                                    {s.title}
                                  </span>
                                </button>
                              )
                            })}
                          </div>

                          <AnimatePresence>
                            {form.serviceCategoryId && (
                              <motion.div
                                key={form.serviceCategoryId}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-neutral-400 mb-2.5">
                                  {lang === "id" ? "Pilih layanan (bisa lebih dari satu)" : "Select services (multiple allowed)"}
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                  {deliverables.map(item => {
                                    const checked = form.selectedDeliverables.includes(item)
                                    return (
                                      <button
                                        key={item}
                                        onClick={() => toggleDeliverable(item)}
                                        className={[
                                          "flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left text-sm transition-all duration-150 cursor-pointer",
                                          checked
                                            ? "border-blue-500 bg-blue-50 text-blue-700 font-medium"
                                            : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:-translate-y-0.5",
                                        ].join(" ")}
                                      >
                                        <div className={[
                                          "w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors",
                                          checked ? "bg-blue-600 border-blue-600" : "border-neutral-300",
                                        ].join(" ")}>
                                          {checked && <Check size={10} className="text-white" strokeWidth={3} />}
                                        </div>
                                        {item}
                                      </button>
                                    )
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="px-5 sm:px-8 pb-6 sm:pb-8 pt-4 shrink-0 border-t border-neutral-100">
                      <motion.button
                        onClick={() => setStep(2)}
                        disabled={!canStep1}
                        whileHover={canStep1 ? { scale: 1.03 } : {}}
                        whileTap={canStep1 ? { scale: 0.97 } : {}}
                        className={[
                          "w-full py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer",
                          canStep1
                            ? "bg-neutral-950 text-white hover:bg-neutral-800"
                            : "bg-neutral-100 text-neutral-400 cursor-not-allowed",
                        ].join(" ")}
                      >
                        {lang === "id" ? "Lanjut" : "Continue"}
                        <ArrowRight size={15} />
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* ── STEP 2 ── */}
                {!sent && step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col overflow-hidden"
                  >
                    {/* Header */}
                    <div className="px-5 sm:px-8 pt-12 sm:pt-14 pb-5 pr-14 sm:pr-16 shrink-0">
                      <h2 className="text-2xl font-bold text-neutral-950 tracking-tight leading-snug">
                        {lang === "id" ? "Detail Kamu" : "Your Details"}
                      </h2>
                      <p className="text-sm text-neutral-500 mt-1.5">
                        {lang === "id"
                          ? "Pesan akan langsung dikirim ke email Vlass Studio."
                          : "Your message will be sent directly to Vlass Studio."}
                      </p>
                    </div>

                    {/* Scrollable body */}
                    <div className="overflow-y-auto flex-1 px-5 sm:px-8 pb-4">

                      {/* Selection summary */}
                      <div className="bg-neutral-50 border border-neutral-100 rounded-2xl px-4 py-3 mb-5">
                        <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-[0.1em] mb-1">
                          {campaignMode
                            ? (lang === "id" ? "Paket dipilih" : "Selected packages")
                            : (lang === "id" ? "Layanan dipilih" : "Selected services")}
                        </p>
                        {!campaignMode && (
                          <p className="text-sm font-semibold text-neutral-700">{activeService?.title}</p>
                        )}
                        <p className="text-sm text-neutral-500 mt-0.5 leading-relaxed">{step1Summary}</p>
                      </div>

                      {/* Honeypot — tersembunyi dari manusia, perangkap untuk bot */}
                      <input
                        type="text"
                        name="website"
                        value={form.website}
                        onChange={e => setForm(prev => ({ ...prev, website: e.target.value }))}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute -left-[9999px] top-0 h-0 w-0 opacity-0 pointer-events-none"
                      />

                      {/* Inputs — text fields first */}
                      <div className="flex flex-col gap-3 mb-4">
                        <input
                          type="text"
                          placeholder={lang === "id" ? "Nama kamu *" : "Your name *"}
                          value={form.name}
                          onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full px-4 py-3.5 rounded-2xl border border-neutral-200 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                        <input
                          type="email"
                          placeholder={lang === "id" ? "Email kamu *" : "Your email *"}
                          value={form.email}
                          onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full px-4 py-3.5 rounded-2xl border border-neutral-200 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                        <input
                          type="text"
                          placeholder={lang === "id" ? "Nama brand / perusahaan (opsional)" : "Brand / company name (optional)"}
                          value={form.brand}
                          onChange={e => setForm(prev => ({ ...prev, brand: e.target.value }))}
                          className="w-full px-4 py-3.5 rounded-2xl border border-neutral-200 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                        />
                        <textarea
                          rows={4}
                          placeholder={lang === "id"
                            ? "Ceritakan project kamu — apa yang ingin dibuat, referensi yang kamu suka, atau detail lain yang relevan (opsional)"
                            : "Tell us about your project — what you want to create, references you like, or any other relevant details (optional)"}
                          value={form.notes}
                          onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
                          className="w-full px-4 py-3.5 rounded-2xl border border-neutral-200 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                        />
                      </div>

                      {/* Budget */}
                      <div className="mb-3">
                        <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-neutral-400 mb-2.5 px-0.5">
                          {lang === "id" ? "Estimasi Budget" : "Budget Range"}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {budgetOptions[lang].map(opt => (
                            <button
                              key={opt}
                              onClick={() => setForm(prev => ({ ...prev, budget: prev.budget === opt ? "" : opt }))}
                              className={[
                                "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 cursor-pointer",
                                form.budget === opt
                                  ? "bg-blue-600 text-white border-blue-600"
                                  : "border-neutral-200 text-neutral-600 hover:border-blue-300 hover:text-blue-600",
                              ].join(" ")}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Timeline */}
                      <div className="mb-2">
                        <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-neutral-400 mb-2.5 px-0.5">
                          {lang === "id" ? "Target Timeline" : "Timeline"}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {timelineOptions[lang].map(opt => (
                            <button
                              key={opt}
                              onClick={() => setForm(prev => ({ ...prev, timeline: prev.timeline === opt ? "" : opt }))}
                              className={[
                                "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 cursor-pointer",
                                form.timeline === opt
                                  ? "bg-blue-600 text-white border-blue-600"
                                  : "border-neutral-200 text-neutral-600 hover:border-blue-300 hover:text-blue-600",
                              ].join(" ")}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      {error && <p className="text-xs text-red-500 mt-3">{error}</p>}
                    </div>

                    {/* Footer */}
                    <div className="px-5 sm:px-8 pb-6 sm:pb-8 pt-4 shrink-0 border-t border-neutral-100">
                      <div className="flex gap-2">
                        <motion.button
                          onClick={() => setStep(1)}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className="px-5 py-3.5 rounded-full border border-neutral-200 text-sm font-medium text-neutral-600 hover:border-neutral-400 transition-colors cursor-pointer"
                        >
                          {lang === "id" ? "Kembali" : "Back"}
                        </motion.button>
                        <motion.button
                          onClick={handleSubmit}
                          disabled={!canStep2 || sending}
                          whileHover={canStep2 && !sending ? { scale: 1.03 } : {}}
                          whileTap={canStep2 && !sending ? { scale: 0.97 } : {}}
                          className={[
                            "flex-1 py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors",
                            canStep2 && !sending
                              ? "bg-neutral-950 text-white hover:bg-neutral-800 cursor-pointer"
                              : "bg-neutral-100 text-neutral-400 cursor-not-allowed",
                          ].join(" ")}
                        >
                          {sending
                            ? <><Loader2 size={15} className="animate-spin" /> {lang === "id" ? "Mengirim..." : "Sending..."}</>
                            : <>{lang === "id" ? "Kirim Pesan" : "Send Message"} <ArrowRight size={15} /></>
                          }
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
