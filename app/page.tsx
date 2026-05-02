import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero"
import { PilaresSection } from "@/components/sections/pilares"
import { AgentBannerSection } from "@/components/sections/agent-banner"
import { ValoresSection } from "@/components/sections/valores"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PilaresSection />
        <AgentBannerSection />
        <ValoresSection />
      </main>
      <Footer />
    </>
  )
}
