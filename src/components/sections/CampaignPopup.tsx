"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X, ArrowRight, MessageCircle, ChevronDown,
  PenTool, Award, Package, Tag, BookOpen, FilePlus,
  ShoppingBag, Image, LayoutGrid, Megaphone, CreditCard,
} from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { campaigns } from "@/data/campaigns"
import type { LucideIcon } from "lucide-react"

const POPUP_INTERVAL_MS = 5 * 60 * 1000
const STORAGE_KEY = "vlass-popup-closed-at"
const INITIAL_DELAY_MS = 1800

const packageIcons: LucideIcon[] = [
  PenTool,      // Logo Identity Basic
  Award,        // Logo Identity Premium
  Package,      // Design Packaging
  Tag,          // Paket Stiker
  BookOpen,     // Design Menu
  FilePlus,     // Add-on Page Menu
  ShoppingBag,  // Marketplace Banner
  Image,        // Thumbnail Produk
  LayoutGrid,   // Social Media Template
  Megaphone,    // Promotion Poster
  CreditCard,   // Loyalty / Name Card
]

export function CampaignPopup() {
  const { lang } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  const activeCampaign = campaigns.find((c) => c.status === "active")

  const shouldShow = useCallback(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return true
      return Date.now() - parseInt(raw, 10) >= POPUP_INTERVAL_MS
    } catch {
      return true
    }
  }, [])

  useEffect(() => {
    if (!activeCampaign) return

    const timer = setTimeout(() => {
      if (shouldShow()) setIsOpen(true)
    }, INITIAL_DELAY_MS)

    const interval = setInterval(() => {
      if (shouldShow()) setIsOpen(true)
    }, 30_000)

    const onOpenEvent = () => setIsOpen(true)
    window.addEventListener("vlass:open-campaign", onOpenEvent)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
      window.removeEventListener("vlass:open-campaign", onOpenEvent)
    }
  }, [activeCampaign, shouldShow])

  const handleClose = () => {
    setIsOpen(false)
    setShowTerms(false)
    try {
      localStorage.setItem(STORAGE_KEY, Date.now().toString())
    } catch {}
  }

  if (!activeCampaign) return null

  const title = lang === "id" ? activeCampaign.title_id : activeCampaign.title_en
  const subtitle = lang === "id" ? activeCampaign.subtitle_id : activeCampaign.subtitle_en
  const ctaPrimary = lang === "id" ? activeCampaign.cta_primary_id : activeCampaign.cta_primary_en
  const terms = lang === "id" ? activeCampaign.terms_id : activeCampaign.terms_en

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40" onClick={handleClose} />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            className="relative w-full max-w-3xl bg-white rounded-[2rem] shadow-[0_32px_80px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Close */}
            <motion.button
              onClick={handleClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={14} className="text-neutral-500" />
            </motion.button>

            {/* Header — gradient banner */}
            <div
              className="relative px-5 md:px-8 pt-7 md:pt-9 pb-6 md:pb-7 shrink-0 overflow-hidden"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(239,246,255,0.9) 0%, rgba(245,243,255,0.9) 50%, rgba(255,247,237,0.9) 100%)",
              }}
            >
              <div
                className="absolute -top-16 -left-10 w-64 h-64 rounded-full blur-3xl opacity-40 pointer-events-none"
                style={{ background: "radial-gradient(circle, #93c5fd 0%, transparent 70%)" }}
              />
              <div className="relative">
                <span className="inline-block text-[10px] font-bold tracking-[0.16em] uppercase text-blue-600 bg-white/70 px-2.5 py-1 rounded-full mb-3">
                  {lang === "id" ? "Campaign" : "Campaign"}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-950 tracking-tight leading-[1.2] mb-2 pr-10">
                  {title}
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed max-w-lg">
                  {subtitle}
                </p>
              </div>
            </div>

            {/* Packages grid — scrollable */}
            <div className="px-5 md:px-8 py-5 md:py-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeCampaign.packages.map((pkg, i) => {
                  const Icon = packageIcons[i] ?? PenTool
                  return (
                    <motion.button
                      key={pkg.name}
                      onClick={() => {
                        handleClose()
                        window.dispatchEvent(new CustomEvent("vlass:open-project-form", {
                          detail: { campaignMode: true, preSelectedPackage: pkg.name }
                        }))
                      }}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: i * 0.03 }}
                      className="group relative flex flex-col gap-3 border border-neutral-200 hover:border-blue-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/5 rounded-2xl p-4 transition-all duration-200 cursor-pointer text-left overflow-hidden"
                    >
                      {/* Icon + name row */}
                      <div className="flex items-start gap-3">
                        <div
                          className="relative shrink-0 w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center overflow-hidden"
                        >
                          <div
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            style={{ backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" }}
                          />
                          <Icon size={16} className="relative text-blue-600 group-hover:text-white transition-colors duration-200" />
                        </div>
                        <p className="text-xs font-semibold text-neutral-700 leading-tight group-hover:text-neutral-950 transition-colors pt-0.5">
                          {pkg.name}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-[10px] text-neutral-400 leading-relaxed line-clamp-2">
                        {lang === "id" ? pkg.description_id : pkg.description_en}
                      </p>

                      {/* Price */}
                      <div className="mt-auto pt-2 border-t border-neutral-100 flex items-baseline gap-1">
                        <span className="text-sm font-bold text-neutral-950">{pkg.price}</span>
                        {pkg.note && (
                          <span className="text-[9px] text-neutral-400">{pkg.note}</span>
                        )}
                      </div>
                    </motion.button>
                  )
                })}
              </div>

              {/* Terms accordion */}
              <div className="mt-4 border border-neutral-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setShowTerms(!showTerms)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <span className="text-xs font-semibold text-neutral-600">
                    {lang === "id" ? "Syarat & Ketentuan" : "Terms & Conditions"}
                  </span>
                  <motion.div
                    animate={{ rotate: showTerms ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={15} className="text-neutral-400" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {showTerms && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 border-t border-neutral-100">
                        <ol className="flex flex-col gap-2.5 mt-4">
                          {terms.map((term, i) => (
                            <li key={i} className="flex gap-3 text-xs text-neutral-500 leading-relaxed">
                              <span className="text-neutral-300 font-mono shrink-0 pt-px">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              {term}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="h-px bg-neutral-100 mx-5 md:mx-8 shrink-0" />

            {/* Footer */}
            <div className="px-5 md:px-8 py-4 md:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shrink-0">
              <div>
                <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-[0.1em] mb-0.5">
                  {lang === "id" ? "Mulai dari" : "Starting from"}
                </p>
                <p className="text-base font-bold text-neutral-950">Rp100.000</p>
              </div>
              <motion.button
                onClick={() => {
                  handleClose()
                  window.dispatchEvent(new CustomEvent("vlass:open-project-form", {
                    detail: { campaignMode: true }
                  }))
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-semibold rounded-full transition-colors shrink-0 cursor-pointer"
              >
                <MessageCircle size={14} />
                {ctaPrimary}
                <ArrowRight size={13} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
