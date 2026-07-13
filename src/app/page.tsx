import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { BrandStatement } from "@/components/sections/BrandStatement"
import { Services } from "@/components/sections/Services"
import { SelectedWork } from "@/components/sections/SelectedWork"
import { Clients } from "@/components/sections/Clients"
import { Testimonials } from "@/components/sections/Testimonials"
import { Process } from "@/components/sections/Process"
import { About } from "@/components/sections/About"
import { ContactCTA } from "@/components/sections/ContactCTA"
import { CampaignPopup } from "@/components/sections/CampaignPopup"
import { ProjectFormPopup } from "@/components/sections/ProjectFormPopup"
import { BackToTop } from "@/components/ui/BackToTop"
import { CustomCursor } from "@/components/ui/CustomCursor"
import { AuroraBackground } from "@/components/ui/AuroraBackground"

export default function Home() {
  return (
    <main className="relative">
      <AuroraBackground />
      <CustomCursor />
      <CampaignPopup />
      <ProjectFormPopup />
      <Navbar />
      <Hero />
      <Services />
      <SelectedWork />
      <BrandStatement />
      <Clients />
      <Testimonials />
      <Process />
      <About />
      <ContactCTA />
      <Footer />
      <BackToTop />
    </main>
  )
}
