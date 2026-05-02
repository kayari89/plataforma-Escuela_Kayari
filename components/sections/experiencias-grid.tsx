"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/section-wrapper"
import { experiencias } from "@/lib/data"
import { Clock, MapPin, Monitor, ArrowRight } from "lucide-react"

const typeIcons = {
  Virtual: Monitor,
  Presencial: MapPin,
}

const typeColors = {
  Virtual: "#4A6741",
  Presencial: "#8B3A2A",
}

export function ExperienciasGridSection() {
  return (
    <SectionWrapper className="bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {experiencias.map((exp, index) => {
            const Icon = typeIcons[exp.type as keyof typeof typeIcons]
            const color = typeColors[exp.type as keyof typeof typeColors]
            
            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="h-full group hover:shadow-xl transition-all duration-300 bg-card border-border rounded-2xl overflow-hidden flex flex-col">
                  {/* Color Bar */}
                  <div 
                    className="h-2" 
                    style={{ backgroundColor: color }}
                  />
                  
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Badge 
                        className="flex items-center gap-1"
                        style={{ 
                          backgroundColor: `${color}20`,
                          color: color,
                        }}
                      >
                        <Icon className="w-3 h-3" />
                        {exp.type}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                  </CardHeader>
                  
                  <CardContent className="pt-0 flex flex-col flex-grow">
                    <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                      {exp.description}
                    </p>
                    
                    <Button
                      asChild
                      className="w-full rounded-full group/btn"
                      style={{ 
                        backgroundColor: color,
                        color: '#FFFFFF',
                      }}
                    >
                      <Link href="/chat">
                        Reservar
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-accent/10 rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto border border-accent/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  Experiencias Personalizadas
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  ¿Buscas algo especial? Podemos crear una experiencia única para tu grupo, 
                  empresa o evento. Contacta a Chef Kayari para diseñar juntos tu experiencia ideal.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
                <Button asChild variant="outline" className="rounded-full px-6 border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                  <Link href="/escuela">Ver programas</Link>
                </Button>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-6">
                  <Link href="/chat">Contactar a Kayari</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
