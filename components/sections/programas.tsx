"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/section-wrapper"
import { programas } from "@/lib/data"
import { Clock, BookOpen, ArrowRight } from "lucide-react"

export function ProgramasSection() {
  return (
    <SectionWrapper className="bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Nuestros Programas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cada programa está diseñado para guiarte en un viaje de aprendizaje que integra conocimiento ancestral, 
            bienestar y consciencia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {programas.map((programa, index) => (
            <motion.div
              key={programa.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full group hover:shadow-xl transition-all duration-300 bg-card border-border rounded-2xl overflow-hidden">
                {/* Color Bar */}
                <div 
                  className="h-2" 
                  style={{ backgroundColor: programa.color }}
                />
                
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <Badge 
                      variant="secondary" 
                      className="text-xs"
                      style={{ 
                        backgroundColor: `${programa.color}20`,
                        color: programa.color,
                      }}
                    >
                      {programa.level}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{programa.duration}</span>
                    </div>
                  </div>
                  
                  <h3 className="font-serif text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {programa.title}
                  </h3>
                </CardHeader>
                
                <CardContent className="pt-0 flex flex-col h-full">
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {programa.description}
                  </p>
                  
                  {/* Topics */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">Temas del programa</span>
                    </div>
                    <ul className="grid grid-cols-2 gap-2">
                      {programa.topics.map((topic) => (
                        <li 
                          key={topic} 
                          className="text-sm text-muted-foreground flex items-center gap-2"
                        >
                          <span 
                            className="w-1.5 h-1.5 rounded-full" 
                            style={{ backgroundColor: programa.color }}
                          />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* CTA */}
                  <div className="mt-auto">
                    <Button
                      asChild
                      className="w-full rounded-full group/btn"
                      style={{ 
                        backgroundColor: programa.color,
                        color: '#FFFFFF',
                      }}
                    >
                      <Link href="/chat">
                        Más información
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-muted rounded-2xl p-8 lg:p-12 max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mb-4">
              ¿No sabes por dónde empezar?
            </h3>
            <p className="text-muted-foreground mb-6">
              Habla con Chef Kayari para recibir una recomendación personalizada basada en tus intereses y necesidades.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8">
              <Link href="/chat">
                Consultar con Kayari
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
