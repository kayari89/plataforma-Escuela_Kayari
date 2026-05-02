"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/section-wrapper"
import { salsas } from "@/lib/data"
import { Sparkles } from "lucide-react"

export function SalsasGridSection() {
  return (
    <SectionWrapper className="bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {salsas.map((salsa, index) => (
            <motion.div
              key={salsa.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Card className="h-full group hover:shadow-xl transition-all duration-300 bg-card border-border rounded-2xl overflow-hidden">
                {/* Product Image Area */}
                <div 
                  className="aspect-square relative overflow-hidden flex items-center justify-center"
                  style={{ backgroundColor: `${salsa.color}15` }}
                >
                  <motion.div
                    className="text-8xl"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    🫙
                  </motion.div>
                  
                  {/* Badge */}
                  <Badge 
                    className="absolute top-4 right-4 font-medium"
                    style={{ 
                      backgroundColor: salsa.color,
                      color: '#FFFFFF',
                    }}
                  >
                    {salsa.badge}
                  </Badge>
                </div>
                
                <CardContent className="p-6">
                  {/* Dosha Badge */}
                  <Badge 
                    variant="outline" 
                    className="mb-3 text-xs"
                    style={{ borderColor: salsa.color, color: salsa.color }}
                  >
                    <Sparkles className="w-3 h-3 mr-1" />
                    Dosha: {salsa.dosha}
                  </Badge>
                  
                  {/* Name */}
                  <h3 className="font-serif text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {salsa.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {salsa.description}
                  </p>
                  
                  {/* CTA */}
                  <Button
                    asChild
                    variant="outline"
                    className="w-full rounded-full"
                    style={{ borderColor: salsa.color, color: salsa.color }}
                  >
                    <Link href="/chat">Consultar disponibilidad</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-secondary/10 rounded-2xl p-8 lg:p-12 max-w-3xl mx-auto border border-secondary/20">
            <div className="text-4xl mb-4">🌿</div>
            <h3 className="font-serif text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Salsas con Alma Ancestral
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Cada salsa es elaborada artesanalmente en pequeños lotes, con ingredientes 
              seleccionados según los principios ayurvédicos y las tradiciones culinarias colombianas.
            </p>
            <Button asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-8">
              <Link href="/chat">
                Preguntar a Kayari
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
