export interface Package {
  name: string
  description_id: string
  description_en: string
  price: string
  note?: string
}

export interface Campaign {
  id: string
  status: "active" | "inactive"
  label_id: string
  label_en: string
  title_id: string
  title_en: string
  subtitle_id: string
  subtitle_en: string
  start_date: string
  end_date: string
  cta_primary_id: string
  cta_primary_en: string
  cta_secondary_id: string
  cta_secondary_en: string
  cta_url: string
  packages: Package[]
  terms_id: string[]
  terms_en: string[]
}

export const campaigns: Campaign[] = [
  {
    id: "creative-starter",
    status: "active",
    label_id: "Campaign Bulanan",
    label_en: "Monthly Campaign",
    title_id: "Creative Starter",
    title_en: "Creative Starter",
    subtitle_id:
      "Paket desain praktis untuk brand, bisnis, dan toko online yang ingin tampil lebih profesional dengan proses yang simple dan hasil yang rapi.",
    subtitle_en:
      "Practical design packages for brands, businesses, and online stores that want to look more professional with a simple process and polished result.",
    start_date: "2026-06-01",
    end_date: "2026-06-30",
    cta_primary_id: "Konsultasi Sekarang",
    cta_primary_en: "Start Consultation",
    cta_secondary_id: "Lihat Paket",
    cta_secondary_en: "View Packages",
    cta_url: "mailto:vlassstudio@gmail.com",
    packages: [
      {
        name: "Logo Identity Basic",
        description_id: "Desain logo original tanpa guideline. File master AI, EPS, PNG, JPG, high-resolution, siap revisi.",
        description_en: "Original logo design without brand guideline. Master files in AI, EPS, PNG, JPG, high-resolution, with revisions.",
        price: "Rp750.000",
      },
      {
        name: "Logo Identity Premium",
        description_id: "Desain logo + brand guideline, termasuk buku panduan brand.",
        description_en: "Logo design + brand guideline, including a complete brand book.",
        price: "Rp1.000.000",
      },
      {
        name: "Design Packaging",
        description_id: "Desain satu kemasan seperti botol, paper bag, atau pouch.",
        description_en: "Design for one packaging type such as bottle, paper bag, or pouch.",
        price: "Rp150.000",
      },
      {
        name: "Paket Stiker 5 in 1",
        description_id: "5 variasi desain stiker dalam satu bundle.",
        description_en: "5 sticker design variations in one bundle.",
        price: "Rp200.000",
      },
      {
        name: "Design Menu Standard",
        description_id: "Paket 2 halaman, cover + 1 halaman menu.",
        description_en: "2-page package, cover + 1 menu page.",
        price: "Rp300.000",
      },
      {
        name: "Add-on Page Menu",
        description_id: "Tambahan halaman menu.",
        description_en: "Additional menu page.",
        price: "Rp100.000",
        note: "/ page",
      },
      {
        name: "Marketplace Banner",
        description_id: "1 desain banner toko untuk Shopee / Tokopedia.",
        description_en: "1 store banner design for Shopee / Tokopedia.",
        price: "Rp150.000",
      },
      {
        name: "Thumbnail Produk",
        description_id: "1 desain cover produk, main image + benefit.",
        description_en: "1 product cover design, main image + benefit.",
        price: "Rp100.000",
      },
      {
        name: "Social Media Template",
        description_id: "Template estetik, konsisten, dan siap pakai.",
        description_en: "Aesthetic, consistent, ready-to-use template.",
        price: "Rp200.000",
      },
      {
        name: "Promotion Poster",
        description_id: "1 desain poster promo / grand opening.",
        description_en: "1 promotional poster / grand opening design.",
        price: "Rp150.000",
      },
      {
        name: "Loyalty / Name Card",
        description_id: "Desain kartu stempel, kartu loyalty, atau kartu nama.",
        description_en: "Stamp card, loyalty card, or business card design.",
        price: "Rp150.000",
      },
    ],
    terms_id: [
      "Client wajib menyediakan materi lengkap seperti nama brand, logo jika sudah ada, daftar menu, dan foto produk.",
      "Pengerjaan dimulai setelah pembayaran DP atau pelunasan dikonfirmasi.",
      "Revisi berlaku untuk perubahan minor seperti warna, tata letak, dan teks.",
      "Revisi tidak berlaku untuk perubahan konsep total dari awal.",
      "Estimasi waktu pengerjaan disepakati di awal, tergantung antrean dan tingkat kerumitan desain.",
      "File akhir dikirim dalam format high-resolution dan siap cetak setelah pelunasan dilakukan.",
      "Desain yang telah lunas sepenuhnya menjadi hak milik client, namun Vlass Studio berhak menjadikannya sebagai portfolio.",
    ],
    terms_en: [
      "Client must provide complete materials such as brand name, existing logo, menu list, and product photos.",
      "Work starts after the down payment or full payment is confirmed.",
      "Revisions apply to minor changes such as color, layout, and text.",
      "Revisions do not apply to a full concept change from the beginning.",
      "Timeline will be agreed at the beginning, depending on queue and design complexity.",
      "Final files will be delivered in high-resolution format after full payment.",
      "Fully paid designs belong to the client, while Vlass Studio may use them as portfolio materials.",
    ],
  },
]
