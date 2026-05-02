import { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { ProgramasSection } from "@/components/sections/programas"

export const metadata: Metadata = {
  title: "Escuela Virtual | Kayari",
  description: "Formación en cocina ancestral colombiana, fermentos, Ayurveda y método cuántico alquimista.",
}

export default function EscuelaPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          title="Escuela Virtual Kayari"
          subtitle="Formación en cocina ancestral, fermentos, Ayurveda y método cuántico alquimista"
        />
        <ProgramasSection />
      </main>
      <Footer />
    </>
  )
}
