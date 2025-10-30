import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PartnersSection } from "@/components/partners-section"
import { CatalogSection } from "@/components/catalog-section"
import { ExperienceSection } from "@/components/experience-section"
import { CustomizationSection } from "@/components/customization-section"
import { GallerySection } from "@/components/gallery-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FinancingSection } from "@/components/financing-section"
import { WarrantySection } from "@/components/warranty-section"
import { LeadMagnetSection } from "@/components/lead-magnet-section"
import { LocationSection } from "@/components/location-section"
import { FinalCTASection } from "@/components/final-cta-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <PartnersSection />
      <CatalogSection />
      <ExperienceSection />
      <CustomizationSection />
      <GallerySection />
      <TestimonialsSection />
      <FinancingSection />
      <WarrantySection />
      <LeadMagnetSection />
      <LocationSection />
      <FinalCTASection />
      <Footer />
    </main>
  )
}
