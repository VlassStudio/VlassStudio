export interface ValueProp {
  id: string
  title_id: string
  title_en: string
  desc_id: string
  desc_en: string
  icon: "check" | "clock" | "heart"
}

export const valueProps: ValueProp[] = [
  {
    id: "v1",
    title_id: "Proses yang Transparan",
    title_en: "A Transparent Process",
    desc_id: "Setiap tahap—dari discover hingga deliver—dikomunikasikan dengan jelas, jadi kamu selalu tahu progress project-mu.",
    desc_en: "Every stage—from discover to deliver—is communicated clearly, so you always know where your project stands.",
    icon: "check",
  },
  {
    id: "v2",
    title_id: "Revisi Terstruktur",
    title_en: "Structured Revisions",
    desc_id: "Putaran review dan revisi yang rapi memastikan hasil akhir sesuai ekspektasi, tanpa bolak-balik tanpa arah.",
    desc_en: "Organized review and revision rounds ensure the final result matches expectations, without endless back-and-forth.",
    icon: "clock",
  },
  {
    id: "v3",
    title_id: "Fokus pada Hasil",
    title_en: "Focused on Outcomes",
    desc_id: "Setiap desain dibuat dengan tujuan bisnis yang jelas—bukan sekadar estetika, tapi untuk mendukung pertumbuhan brand-mu.",
    desc_en: "Every design is built with a clear business goal—not just aesthetics, but to support your brand's growth.",
    icon: "heart",
  },
]
