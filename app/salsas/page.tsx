import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { SalsasGridSection } from "@/components/sections/salsas-grid"

export const metadata: Metadata = {
  title: "Salsas Artesanales | Kayari",
  description: "Salsas artesanales elaboradas con ingredientes ancestrales colombianos. Cada frasco guarda una historia, un territorio y una memoria colectiva.",
}

export default function SalsasPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          title="Salsas Artesanales Kayari"
          subtitle="Cada frasco guarda una historia, un territorio y una memoria colectiva"
        />
        <SalsasGridSection />
      </main>
      <Footer />
    </>
  )
}
