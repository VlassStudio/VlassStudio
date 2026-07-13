"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, X, CheckCircle2, TrendingUp } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { services } from "@/data/services"
import { MotionReveal } from "@/components/ui/MotionReveal"

const ease = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]

interface ServiceDetail {
  tagline_id: string
  tagline_en: string
  why_id: string
  why_en: string
  benefits_id: { title: string; desc: string }[]
  benefits_en: { title: string; desc: string }[]
  deliverable_benefits_id: { name: string; benefit: string }[]
  deliverable_benefits_en: { name: string; benefit: string }[]
  for_who_id: string[]
  for_who_en: string[]
}

const serviceDetails: ServiceDetail[] = [
  // 01 Brand & Graphic Design
  {
    tagline_id: "Identitas visual yang kuat adalah aset bisnis paling berharga.",
    tagline_en: "A strong visual identity is your most valuable business asset.",
    why_id: "Di era visual yang penuh sesak ini, brand yang tidak memiliki identitas yang konsisten dan profesional akan mudah terlupakan. Desain bukan hanya estetika — ia adalah komunikasi. Logo yang tepat, warna yang konsisten, dan materi desain yang rapi membangun kepercayaan, membedakanmu dari kompetitor, dan membuat brand-mu terasa premium sebelum klien atau pelanggan bahkan berbicara denganmu.",
    why_en: "In today's visually saturated era, brands without a consistent and professional identity are easily forgotten. Design isn't just aesthetics — it's communication. The right logo, consistent colors, and polished design materials build trust, differentiate you from competitors, and make your brand feel premium before clients or customers even speak to you.",
    benefits_id: [
      { title: "Kepercayaan Instan", desc: "Brand yang terlihat profesional dipercaya lebih cepat. Desain yang rapi = kredibilitas." },
      { title: "Diferensiasi Kompetitor", desc: "Tampil berbeda di pasar yang ramai. Visual yang unik membuat orang ingat kamu." },
      { title: "Konsistensi di Semua Platform", desc: "Dari Instagram hingga kemasan produk — brand-mu terlihat sama dan kuat di mana saja." },
      { title: "Nilai Brand Meningkat", desc: "Brand yang terdesain baik bisa menjustifikasi harga lebih tinggi di mata konsumen." },
    ],
    benefits_en: [
      { title: "Instant Trust", desc: "A professionally designed brand is trusted faster. Polished design = credibility." },
      { title: "Competitor Differentiation", desc: "Stand out in a crowded market. A unique visual makes people remember you." },
      { title: "Cross-Platform Consistency", desc: "From Instagram to product packaging — your brand looks the same and strong everywhere." },
      { title: "Increased Brand Value", desc: "A well-designed brand can justify higher prices in the eyes of consumers." },
    ],
    deliverable_benefits_id: [
      { name: "Logo & Visual Identity", benefit: "Wajah utama brand yang berkesan, mudah dikenali, dan timeless." },
      { name: "Brand Guideline", benefit: "Panduan penggunaan brand agar selalu konsisten di semua touchpoint." },
      { name: "Campaign Asset", benefit: "Materi kampanye yang menarik perhatian dan mendorong konversi." },
      { name: "Poster & Packaging", benefit: "Tampilan produk yang premium di rak, feed, dan flyer." },
      { name: "Social Media Design", benefit: "Konten visual yang scroll-stopping dan memperkuat identitas brand." },
      { name: "Marketing Collateral", benefit: "Materi pemasaran yang profesional dan siap cetak atau digital." },
    ],
    deliverable_benefits_en: [
      { name: "Logo & Visual Identity", benefit: "The main face of your brand — memorable, recognizable, and timeless." },
      { name: "Brand Guideline", benefit: "Usage guide to keep your brand consistent across all touchpoints." },
      { name: "Campaign Assets", benefit: "Campaign materials that grab attention and drive conversions." },
      { name: "Poster & Packaging", benefit: "Premium product appearance on shelves, feeds, and flyers." },
      { name: "Social Media Design", benefit: "Scroll-stopping visual content that reinforces brand identity." },
      { name: "Marketing Collateral", benefit: "Professional marketing materials ready for print or digital use." },
    ],
    for_who_id: ["Brand baru yang ingin tampil profesional sejak awal", "Bisnis yang ingin rebranding atau refresh visual", "UMKM dan toko online yang ingin naik kelas", "Startup yang butuh identitas kuat untuk investor dan market"],
    for_who_en: ["New brands wanting to look professional from day one", "Businesses looking to rebrand or refresh their visuals", "SMEs and online stores ready to level up", "Startups needing a strong identity for investors and market"],
  },

  // 02 3D & Product Visualization
  {
    tagline_id: "Tunjukkan produkmu sebelum diproduksi — dalam kualitas foto yang nyata.",
    tagline_en: "Showcase your product before it's produced — in photo-realistic quality.",
    why_id: "Foto produk konvensional mahal, butuh waktu lama, dan terbatas. 3D visualization memungkinkan kamu menampilkan produk dari segala sudut, dalam berbagai warna, dengan background apapun — tanpa harus memproduksi fisiknya dulu. Hasilnya lebih konsisten, lebih fleksibel, dan sering kali terlihat lebih baik dari foto asli. Ini bukan tren — ini standar baru dalam visual produk.",
    why_en: "Conventional product photography is expensive, time-consuming, and limited. 3D visualization lets you showcase your product from any angle, in various colors, with any background — without physical production first. The results are more consistent, more flexible, and often look better than real photos. This isn't a trend — it's the new standard in product visuals.",
    benefits_id: [
      { title: "Hemat Biaya Produksi", desc: "Tidak perlu sewa studio atau produksi fisik. Ubah warna, bentuk, atau angle kapan saja." },
      { title: "Visual Premium Tanpa Batas", desc: "Tidak ada keterbatasan lokasi, cahaya, atau cuaca. Hasilnya selalu sempurna." },
      { title: "Percepat Time-to-Market", desc: "Tampilkan produk ke buyer atau investor sebelum produksi selesai." },
      { title: "Konten Marketing Unlimited", desc: "Satu model 3D bisa menghasilkan ratusan visual berbeda untuk semua kebutuhan." },
    ],
    benefits_en: [
      { title: "Save Production Costs", desc: "No studio rental or physical production needed. Change colors, shape, or angle anytime." },
      { title: "Unlimited Premium Visuals", desc: "No limitations of location, light, or weather. Results are always perfect." },
      { title: "Accelerate Time-to-Market", desc: "Showcase your product to buyers or investors before production is complete." },
      { title: "Unlimited Marketing Content", desc: "One 3D model can produce hundreds of different visuals for all needs." },
    ],
    deliverable_benefits_id: [
      { name: "3D Modeling", benefit: "Model digital produk yang akurat dan detail sebagai aset jangka panjang." },
      { name: "Product Rendering", benefit: "Foto produk photo-realistic yang siap digunakan untuk semua platform." },
      { name: "Mockup Produk", benefit: "Tampilkan produk dalam konteks nyata — di tangan, di meja, di rak." },
      { name: "Interior Visualization", benefit: "Presentasikan desain ruangan sebelum dibangun dengan akurat dan meyakinkan." },
      { name: "Exterior Visualization", benefit: "Visual eksterior bangunan atau properti yang memukau untuk pemasaran." },
      { name: "Visual Presentasi", benefit: "Materi presentasi 3D berkualitas tinggi untuk investor, buyer, atau klien." },
    ],
    deliverable_benefits_en: [
      { name: "3D Modeling", benefit: "Accurate and detailed digital product model as a long-term asset." },
      { name: "Product Rendering", benefit: "Photo-realistic product images ready for use across all platforms." },
      { name: "Product Mockups", benefit: "Show your product in real context — in hand, on a table, on a shelf." },
      { name: "Interior Visualization", benefit: "Present room designs before construction, accurately and convincingly." },
      { name: "Exterior Visualization", benefit: "Stunning exterior visuals of buildings or properties for marketing." },
      { name: "Presentation Visuals", benefit: "High-quality 3D presentation materials for investors, buyers, or clients." },
    ],
    for_who_id: ["Brand produk yang butuh visual tanpa biaya foto besar", "Properti dan arsitektur yang ingin marketing visual kuat", "Startup yang perlu presentasi produk ke investor", "E-commerce yang ingin visual produk lebih konsisten dan menarik"],
    for_who_en: ["Product brands needing visuals without high photography costs", "Property and architecture projects wanting strong visual marketing", "Startups needing product presentations for investors", "E-commerce wanting more consistent and compelling product visuals"],
  },

  // 03 Website & App Interface
  {
    tagline_id: "Website bukan sekadar online — ini kantor digitalmu yang bekerja 24/7.",
    tagline_en: "A website isn't just being online — it's your digital office working 24/7.",
    why_id: "Di dunia digital hari ini, website adalah kesan pertama yang diterima oleh calon klien, partner, atau investor. Website yang lambat, tidak responsif, atau terlihat asal-asalan akan langsung merusak kredibilitas brand-mu. Sebaliknya, website yang clean, cepat, dan well-designed akan membuat pengunjung percaya, tertarik, dan mengambil action — bahkan tanpa kamu harus hadir.",
    why_en: "In today's digital world, a website is the first impression received by potential clients, partners, or investors. A slow, unresponsive, or poorly designed website will immediately damage your brand's credibility. Conversely, a clean, fast, and well-designed website makes visitors trust you, get interested, and take action — even without you being present.",
    benefits_id: [
      { title: "Kredibilitas Profesional", desc: "Website yang baik membuat brand-mu terlihat serius dan layak dipercaya." },
      { title: "Konversi Lebih Tinggi", desc: "UX yang tepat mengarahkan pengunjung ke action yang kamu inginkan — beli, hubungi, daftar." },
      { title: "Hadir 24/7 Tanpa Batas", desc: "Website bekerja saat kamu tidur. Calon klien bisa menemukan dan menilai brand-mu kapan saja." },
      { title: "Fondasi Digital yang Kuat", desc: "Semua aktivitas digital — iklan, social media, email — muaranya ke website yang solid." },
    ],
    benefits_en: [
      { title: "Professional Credibility", desc: "A great website makes your brand look serious and trustworthy." },
      { title: "Higher Conversions", desc: "The right UX directs visitors to your desired action — buy, contact, sign up." },
      { title: "Present 24/7 Without Limits", desc: "Your website works while you sleep. Potential clients can find and evaluate your brand anytime." },
      { title: "Strong Digital Foundation", desc: "All digital activities — ads, social media, email — converge at a solid website." },
    ],
    deliverable_benefits_id: [
      { name: "Landing Page", benefit: "Halaman yang fokus mengkonversi pengunjung menjadi leads atau pembeli." },
      { name: "Company Profile", benefit: "Presentasi digital perusahaan yang profesional dan meyakinkan." },
      { name: "Static Website", benefit: "Website cepat, ringan, dan mudah dikelola untuk kebutuhan informasi." },
      { name: "UI Design", benefit: "Tampilan antarmuka yang intuitif, konsisten, dan menyenangkan digunakan." },
      { name: "App Prototype", benefit: "Prototype interaktif untuk validasi ide sebelum development penuh." },
      { name: "Web Prototype", benefit: "Preview website yang bisa diklik dan dirasakan sebelum di-build." },
    ],
    deliverable_benefits_en: [
      { name: "Landing Page", benefit: "A focused page that converts visitors into leads or buyers." },
      { name: "Company Profile", benefit: "A professional and convincing digital company presentation." },
      { name: "Static Website", benefit: "Fast, lightweight, and easy-to-manage website for information needs." },
      { name: "UI Design", benefit: "An intuitive, consistent, and enjoyable interface." },
      { name: "App Prototype", benefit: "Interactive prototype to validate ideas before full development." },
      { name: "Web Prototype", benefit: "A clickable website preview to experience before building." },
    ],
    for_who_id: ["Bisnis yang belum punya website atau ingin redesign", "Brand yang ingin meningkatkan konversi dari traffic digital", "Startup yang butuh prototype untuk pitching atau testing", "Perusahaan yang ingin company profile digital yang representatif"],
    for_who_en: ["Businesses without a website or wanting a redesign", "Brands wanting to increase conversions from digital traffic", "Startups needing a prototype for pitching or testing", "Companies wanting a representative digital company profile"],
  },

  // 04 Motion & Content Production
  {
    tagline_id: "Konten yang bergerak 10x lebih menarik perhatian dari gambar diam.",
    tagline_en: "Moving content captures 10x more attention than static images.",
    why_id: "Algoritma media sosial memprioritaskan video dan motion content. Brand yang hanya mengandalkan foto statis akan tertinggal. Motion graphic, animasi, dan video yang dikerjakan dengan baik tidak hanya menarik perhatian — mereka menyampaikan pesan lebih cepat, lebih mudah diingat, dan mendorong engagement yang jauh lebih tinggi. Ini bukan kemewahan — ini kebutuhan marketing modern.",
    why_en: "Social media algorithms prioritize video and motion content. Brands relying only on static images will fall behind. Well-crafted motion graphics, animations, and videos don't just attract attention — they deliver messages faster, are more memorable, and drive far higher engagement. This isn't a luxury — it's a modern marketing necessity.",
    benefits_id: [
      { title: "Engagement Lebih Tinggi", desc: "Video dan animasi menghasilkan engagement 3–5x lebih tinggi dari konten statis." },
      { title: "Pesan Lebih Mudah Dipahami", desc: "Informasi kompleks lebih mudah dicerna dalam format visual yang bergerak." },
      { title: "Brand Terasa Lebih Hidup", desc: "Motion content memberikan dimensi baru pada brand — terasa dinamis dan modern." },
      { title: "Konten Serbaguna", desc: "Satu video bisa dipotong jadi reels, story, thumbnail, dan iklan secara bersamaan." },
    ],
    benefits_en: [
      { title: "Higher Engagement", desc: "Video and animation generate 3–5x higher engagement than static content." },
      { title: "Easier Message Delivery", desc: "Complex information is easier to digest in moving visual formats." },
      { title: "Brand Feels More Alive", desc: "Motion content adds a new dimension to your brand — dynamic and modern." },
      { title: "Versatile Content", desc: "One video can be cut into reels, stories, thumbnails, and ads simultaneously." },
    ],
    deliverable_benefits_id: [
      { name: "Animation", benefit: "Ceritakan brand atau produkmu dalam visual yang memikat dan tak terlupakan." },
      { name: "Motion Graphic", benefit: "Infografis bergerak yang menjelaskan produk atau layanan dengan menarik." },
      { name: "Video Editing", benefit: "Footage yang sudah ada diolah jadi konten profesional yang siap publish." },
      { name: "Social Media Content", benefit: "Konten visual harian yang konsisten dengan identitas brand dan siap posting." },
      { name: "Campaign Video", benefit: "Video iklan atau kampanye yang dirancang untuk mendorong awareness dan konversi." },
      { name: "Reels Content", benefit: "Short-form video yang dioptimalkan untuk algoritma dan engagement tinggi." },
    ],
    deliverable_benefits_en: [
      { name: "Animation", benefit: "Tell your brand or product story in a captivating and unforgettable visual." },
      { name: "Motion Graphics", benefit: "Moving infographics that explain products or services compellingly." },
      { name: "Video Editing", benefit: "Existing footage transformed into professional content ready to publish." },
      { name: "Social Media Content", benefit: "Daily visual content consistent with brand identity and ready to post." },
      { name: "Campaign Video", benefit: "Ad or campaign video designed to drive awareness and conversions." },
      { name: "Reels Content", benefit: "Short-form video optimized for algorithm performance and high engagement." },
    ],
    for_who_id: ["Brand yang ingin meningkatkan presence di social media", "Bisnis yang butuh video iklan atau campaign visual", "Perusahaan yang ingin menjelaskan produk/layanan secara visual", "Brand yang ingin konten feed yang konsisten dan on-brand"],
    for_who_en: ["Brands wanting to grow their social media presence", "Businesses needing ad videos or visual campaigns", "Companies wanting to explain products/services visually", "Brands wanting consistent and on-brand feed content"],
  },
]

export function Services() {
  const { lang } = useLanguage()
  const [active, setActive] = useState(0)
  const [showDetail, setShowDetail] = useState(false)

  const service = services[active]
  const detail = serviceDetails[active]
  const deliverables = lang === "id" ? service.deliverables_id : service.deliverables_en
  const description = lang === "id" ? service.description_id : service.description_en
  const ServiceIcon = service.icon

  return (
    <>
      <section id="services" className="pt-6 pb-16 md:pt-8 md:pb-20 bg-white/85">
        <div className="w-full px-5 md:px-12 lg:px-20 flex flex-col gap-6 md:gap-8">

          {/* Pill selector */}
          <MotionReveal delay={0.08}>
            <div className="flex items-stretch bg-neutral-100 rounded-2xl p-1.5 gap-1">
              {services.map((s, i) => {
                const Icon = s.icon
                const isActive = active === i
                return (
                  <button
                    key={s.id}
                    onClick={() => { setActive(i); setShowDetail(false) }}
                    className="relative flex-1 flex flex-col items-center gap-2.5 py-5 px-2 rounded-xl cursor-pointer focus:outline-none overflow-hidden hover:bg-neutral-50 transition-colors duration-150"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="service-indicator"
                        className="absolute inset-0 bg-white rounded-xl shadow-sm"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2.5">
                      <Icon size={22} className={["transition-colors duration-200", isActive ? "text-blue-600" : "text-neutral-400"].join(" ")} />
                      <span className={["hidden sm:block text-[11px] md:text-xs font-semibold text-center leading-tight transition-colors duration-200", isActive ? "text-blue-600" : "text-neutral-400"].join(" ")}>
                        {s.title}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </MotionReveal>

          {/* Content panel — unified card so tab + content read as one system */}
          <div className="border border-neutral-200 rounded-3xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr]"
              >
                {/* Left — identity */}
                <div className="flex flex-col justify-between gap-8 p-8 md:p-10 bg-neutral-50/60 border-b md:border-b-0 md:border-r border-neutral-200">
                  <div className="flex flex-col gap-4">
                    <span className="text-sm font-bold text-blue-600 tracking-wider">
                      {service.number}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-neutral-950 tracking-tight leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-base text-neutral-500 leading-relaxed">{description}</p>
                  </div>
                  <motion.button
                    onClick={() => setShowDetail(true)}
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group cursor-pointer w-fit"
                  >
                    {lang === "id" ? "Pelajari lebih" : "Learn more"}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </motion.button>
                </div>

                {/* Right: deliverables */}
                <div className="p-8 md:p-10">
                  <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-5">
                    {lang === "id" ? "Yang kamu dapatkan" : "What you get"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {deliverables.map((item, i) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.04, ease: "easeOut" }}
                        className="flex items-center gap-3 bg-neutral-50 hover:bg-neutral-100 rounded-xl px-4 py-3 transition-colors duration-150"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        <span className="text-sm text-neutral-700 font-medium">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Service Detail Popup */}
      <AnimatePresence>
        {showDetail && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-black/40"
              onClick={() => setShowDetail(false)}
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
                  onClick={() => setShowDetail(false)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <X size={14} />
                </motion.button>

                {/* Scrollable body */}
                <div className="overflow-y-auto flex-1 p-5 sm:p-8 md:p-10">

                  {/* Header */}
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20 shrink-0"
                      style={{ backgroundImage: "linear-gradient(135deg, #1e4d7b 0%, #3b82f6 100%)" }}
                    >
                      <ServiceIcon size={22} className="text-white" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-blue-600 mb-0.5">
                        {service.number} — {lang === "id" ? "Layanan" : "Service"}
                      </p>
                      <h2 className="text-2xl md:text-3xl font-bold text-neutral-950 tracking-tight">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="text-base md:text-lg font-semibold text-neutral-700 leading-snug mb-3">
                    {lang === "id" ? detail.tagline_id : detail.tagline_en}
                  </p>

                  {/* Why */}
                  <p className="text-sm text-neutral-500 leading-relaxed mb-8">
                    {lang === "id" ? detail.why_id : detail.why_en}
                  </p>

                  {/* Benefits */}
                  <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-3">
                    {lang === "id" ? "Manfaat untuk brand kamu" : "Benefits for your brand"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {(lang === "id" ? detail.benefits_id : detail.benefits_en).map((b, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
                        className="bg-blue-50 rounded-2xl p-4 cursor-default"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <TrendingUp size={13} className="text-blue-600 shrink-0" />
                          <span className="text-sm font-bold text-blue-700">{b.title}</span>
                        </div>
                        <p className="text-xs text-blue-600/70 leading-relaxed">{b.desc}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Deliverable benefits */}
                  <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-3">
                    {lang === "id" ? "Apa yang kamu dapatkan" : "What you get"}
                  </p>
                  <div className="flex flex-col gap-2.5 mb-8">
                    {(lang === "id" ? detail.deliverable_benefits_id : detail.deliverable_benefits_en).map((d, i) => (
                      <div key={i} className="flex items-start gap-3 bg-neutral-50 hover:bg-neutral-100 rounded-xl px-4 py-3 transition-colors duration-150 cursor-default">
                        <CheckCircle2 size={14} className="text-blue-500 mt-0.5 shrink-0" />
                        <div>
                          <span className="text-sm font-semibold text-neutral-800">{d.name}</span>
                          <span className="text-neutral-300 mx-1.5">—</span>
                          <span className="text-sm text-neutral-500">{d.benefit}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* For who */}
                  <div className="border border-neutral-200 rounded-2xl p-5">
                    <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-neutral-400 mb-3">
                      {lang === "id" ? "Cocok untuk" : "Best for"}
                    </p>
                    <div className="flex flex-col gap-2">
                      {(lang === "id" ? detail.for_who_id : detail.for_who_en).map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                          <span className="text-sm text-neutral-600">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-8 md:px-10 py-5 border-t border-neutral-100 flex items-center justify-between gap-4 shrink-0">
                  {/* Service switcher */}
                  <div className="flex gap-1.5">
                    {services.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setActive(i) }}
                        className={[
                          "h-1.5 rounded-full transition-all duration-200 cursor-pointer",
                          i === active ? "bg-blue-600 w-5" : "bg-neutral-200 hover:bg-neutral-300 w-1.5",
                        ].join(" ")}
                      />
                    ))}
                  </div>
                  <motion.button
                    onClick={() => {
                      setShowDetail(false)
                      window.dispatchEvent(new CustomEvent("vlass:open-project-form"))
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    {lang === "id" ? "Mulai Project" : "Start a Project"}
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
