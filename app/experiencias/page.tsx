import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { ExperienciasCarousel } from "@/components/sections/experiencias-carousel"
import { ExperienciasGridSection } from "@/components/sections/experiencias-grid"

export const metadata: Metadata = {
  title: "Experiencias | Kayari",
  description: "Talleres y retiros donde la cocina se convierte en ritual consciente. Experiencias gastronómicas que conectan con la memoria ancestral.",
}

export default function ExperienciasPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          title="Experiencias Gastronómicas Kayari"
          subtitle="Talleres y retiros donde la cocina se convierte en ritual consciente"
        />
        <ExperienciasCarousel />
        <ExperienciasGridSection />
      </main>
      <Footer />
    </>
  )
}
