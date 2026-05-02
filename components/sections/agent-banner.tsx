"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/section-wrapper"
import { MessageCircle, BookOpen, Leaf, Heart, Sparkles } from "lucide-react"

const offerings = [
  {
    icon: BookOpen,
    title: "Escuela Virtual",
    description: "Programas de cocina ancestral, fermentos, Ayurveda y el Método Cuántico Alquimista"
  },
  {
    icon: Leaf,
    title: "Experiencias Kayari",
    description: "Talleres, retiros y círculos de sabores para reconectar con la tierra"
  },
  {
    icon: Heart,
    title: "Salsas Artesanales",
    description: "Productos elaborados con ingredientes ancestrales para equilibrar los doshas"
  }
]

export function AgentBannerSection() {
  return (
    <SectionWrapper className="bg-[#F9F4ED]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Imagen de la Chef */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/chef-kayari.png"
                alt="Yenifercorabed Caviedes - Chef Kayari"
                width={600}
                height={750}
                className="w-full h-auto object-cover"
                priority
              />
              {/* Overlay con gradiente sutil */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
            
            {/* Badge decorativo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-2xl p-4 shadow-xl"
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
          </motion.div>

          {/* Contenido */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Nombre y título */}
            <div>
              <p className="text-secondary font-medium text-sm uppercase tracking-wider mb-2">
                Fundadora de Kayari
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Yenifercorabed Caviedes
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Chef colombiana, investigadora de la conexión entre cocina ancestral, 
                medicina ayurvédica y bienestar integral. Con experiencia como jefe de cocina 
                en universidad indígena, creo Kayari como un espacio donde la gastronomía 
                se convierte en camino de sanación y reconexión.
              </p>
            </div>

            {/* Lema destacado */}
            <div className="bg-primary/10 border-l-4 border-primary rounded-r-xl p-6">
              <p className="font-serif text-xl md:text-2xl text-primary italic">
                "Cocinar también es recordar. Donde los sabores despiertan la memoria."
              </p>
            </div>

            {/* Lo que ofrece la escuela */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Lo que ofrecemos
              </h3>
              <div className="space-y-4">
                {offerings.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8"
              >
                <Link href="/chat">
                  <MessageCircle className="mr-2 w-5 h-5" />
                  Habla con Chef Kayari
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground rounded-full px-8"
              >
                <Link href="/escuela">
                  <BookOpen className="mr-2 w-5 h-5" />
                  Conoce la Escuela
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
