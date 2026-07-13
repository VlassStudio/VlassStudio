import { Brush, Box, Monitor, Film, type LucideIcon } from "lucide-react"

export interface Service {
  id: string
  number: string
  title: string
  description_id: string
  description_en: string
  deliverables_id: string[]
  deliverables_en: string[]
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: "brand-graphic-design",
    number: "01",
    title: "Brand & Graphic Design",
    description_id:
      "Logo, visual identity, brand guideline, campaign asset, poster, packaging, dan kebutuhan desain digital yang clean dan konsisten.",
    description_en:
      "Logo, visual identity, brand guideline, campaign assets, poster, packaging, and digital design needs — clean and consistent.",
    deliverables_id: [
      "Logo & Visual Identity",
      "Brand Guideline",
      "Campaign Asset",
      "Poster & Packaging",
      "Social Media Design",
      "Marketing Collateral",
    ],
    deliverables_en: [
      "Logo & Visual Identity",
      "Brand Guideline",
      "Campaign Assets",
      "Poster & Packaging",
      "Social Media Design",
      "Marketing Collateral",
    ],
    icon: Brush,
  },
  {
    id: "3d-product-visualization",
    number: "02",
    title: "3D & Product Visualization",
    description_id:
      "3D modeling, product render, mockup produk, interior/exterior visualization, dan visual presentasi yang realistis dan detail.",
    description_en:
      "3D modeling, product rendering, product mockups, interior/exterior visualization, and realistic presentation visuals.",
    deliverables_id: [
      "3D Modeling",
      "Product Render",
      "Mockup Produk",
      "Interior Visualization",
      "Exterior Visualization",
      "Visual Presentasi",
    ],
    deliverables_en: [
      "3D Modeling",
      "Product Rendering",
      "Product Mockups",
      "Interior Visualization",
      "Exterior Visualization",
      "Presentation Visuals",
    ],
    icon: Box,
  },
  {
    id: "website-app-interface",
    number: "03",
    title: "Website & App Interface",
    description_id:
      "Landing page, company profile, static website, UI design, dan prototype web/app yang modern, cepat, dan responsive.",
    description_en:
      "Landing pages, company profiles, static websites, UI design, and web/app prototypes — modern, fast, and responsive.",
    deliverables_id: [
      "Landing Page",
      "Company Profile",
      "Static Website",
      "UI Design",
      "App Prototype",
      "Web Prototype",
    ],
    deliverables_en: [
      "Landing Page",
      "Company Profile",
      "Static Website",
      "UI Design",
      "App Prototype",
      "Web Prototype",
    ],
    icon: Monitor,
  },
  {
    id: "motion-content-production",
    number: "04",
    title: "Motion & Content Production",
    description_id:
      "Animation, motion graphic, video editing, social media content, dan campaign video yang engaging dan on-brand.",
    description_en:
      "Animation, motion graphics, video editing, social media content, and campaign videos — engaging and on-brand.",
    deliverables_id: [
      "Animation",
      "Motion Graphic",
      "Video Editing",
      "Social Media Content",
      "Campaign Video",
      "Reels Content",
    ],
    deliverables_en: [
      "Animation",
      "Motion Graphics",
      "Video Editing",
      "Social Media Content",
      "Campaign Video",
      "Reels Content",
    ],
    icon: Film,
  },
]
