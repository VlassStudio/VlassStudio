import type { Metadata } from "next"
import { Inter, Fraunces } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"
import { LanguageProvider } from "@/context/LanguageContext"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
})

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://vlassstudio.com"),
  title: "Vlass Studio — Creative Digital Studio",
  description:
    "Vlass Studio adalah creative digital studio yang membantu brand tampil lebih premium melalui desain visual, 3D, website, animasi, dan konten digital.",
  keywords: [
    "Vlass Studio",
    "Creative Studio Indonesia",
    "Design Agency",
    "Jasa Desain Logo",
    "Jasa Desain Packaging",
    "Jasa Website Company Profile",
    "Jasa 3D Product Render",
  ],
  icons: {
    icon: "/image/icon.png",
    shortcut: "/image/icon.png",
    apple: "/image/apple-icon.png",
  },
  openGraph: {
    title: "Vlass Studio — Creative Digital Studio",
    description:
      "Creative digital studio untuk brand yang ingin tampil premium.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vlass Studio — Creative Digital Studio",
    description: "Creative digital studio untuk brand yang ingin tampil premium.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${inter.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
