"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { SectionWrapper } from "@/components/section-wrapper"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Flame, Leaf, Users, Sparkles } from "lucide-react"

const experienciasCarousel = [
  {
    id: 1,
    image: "/images/experiencia-fermentos.jpg?v=2",
    title: "Taller de Fermentos Sagrados",
    subtitle: "El arte ancestral de transformar con paciencia",
    description: "Sumérgete en el mundo de los fermentos con rituales que honran la tradición. Aprenderás a preparar kombucha, kéfir y fermentos colombianos ancestrales mientras conectas con la sabiduría de la espera y la transformación.",
    icon: Flame,
    color: "#B8960C",
    highlights: ["Fermentos vivos", "Ritual de intención", "Recetas ancestrales"],
  },
  {
    id: 2,
    image: "/images/experiencia-retiro.jpg?v=2",
    title: "Retiro de Cocina Consciente",
    subtitle: "Un día para reconectar con la tierra y contigo",
    description: "Una jornada completa donde la cocina se convierte en meditación. Desde el amanecer hasta el atardecer, cultivamos, cocinamos y compartimos en comunidad, honrando cada ingrediente como un regalo de la Pachamama.",
    icon: Leaf,
    color: "#4A6741",
    highlights: ["Meditación activa", "Cocina en comunidad", "Conexión con la tierra"],
  },
  {
    id: 3,
    image: "/images/experiencia-circulo.jpg",
    title: "Círculo de Sabores Ancestrales",
    subtitle: "Donde las recetas cuentan historias",
    description: "Un encuentro virtual donde compartimos recetas heredadas de nuestras abuelas. Cada participante trae una historia, un ingrediente, una memoria. Juntos tejemos un círculo de sabores que trasciende fronteras y generaciones.",
    icon: Users,
    color: "#8B3A2A",
    highlights: ["Historias compartidas", "Recetas de la memoria", "Comunidad global"],
  },
]

export function ExperienciasCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % experienciasCarousel.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + experienciasCarousel.length) % experienciasCarousel.length)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(nextSlide, 6000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  const currentExp = experienciasCarousel[currentIndex]
  const Icon = currentExp.icon

  return (
    <SectionWrapper className="bg-card py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Vive la Experiencia Kayari
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cada experiencia es un viaje sensorial donde la cocina se transforma en ritual, 
            la comida en medicina y el encuentro en sanación.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div 
          className="relative max-w-6xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Image Side */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentExp.image}
                    alt={currentExp.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Image Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    <div 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium mb-2"
                      style={{ backgroundColor: currentExp.color }}
                    >
                      <Icon className="w-4 h-4" />
                      {currentExp.title}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Arrows */}
              <Button
                variant="outline"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white border-0 rounded-full shadow-lg"
                onClick={prevSlide}
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white border-0 rounded-full shadow-lg"
                onClick={nextSlide}
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </Button>
            </div>

            {/* Content Side */}
            <div className="lg:pl-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${currentExp.color}20` }}
                  >
                    <Icon className="w-8 h-8" style={{ color: currentExp.color }} />
                  </div>

                  <h3 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mb-2">
                    {currentExp.title}
                  </h3>
                  <p 
                    className="font-serif text-lg italic mb-4"
                    style={{ color: currentExp.color }}
                  >
                    {currentExp.subtitle}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {currentExp.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {currentExp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-4 py-2 rounded-full text-sm font-medium"
                        style={{ 
                          backgroundColor: `${currentExp.color}15`,
                          color: currentExp.color,
                        }}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <Button
                    className="rounded-full px-8 text-white"
                    style={{ backgroundColor: currentExp.color }}
                    asChild
                  >
                    <a href="/chat">
                      Reservar esta experiencia
                    </a>
                  </Button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {experienciasCarousel.map((exp, index) => (
              <button
                key={exp.id}
                onClick={() => setCurrentIndex(index)}
                className="group relative"
              >
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? "scale-125" 
                      : "bg-border hover:bg-muted-foreground/50"
                  }`}
                  style={{
                    backgroundColor: index === currentIndex ? exp.color : undefined,
                  }}
                />
                <span className="sr-only">Ir a {exp.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
