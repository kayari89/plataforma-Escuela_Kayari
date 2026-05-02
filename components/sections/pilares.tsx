"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SectionWrapper } from "@/components/section-wrapper"
import { pilares } from "@/lib/data"
import { ArrowRight } from "lucide-react"

export function PilaresSection() {
  return (
    <SectionWrapper className="bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tres caminos hacia una cocina consciente
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pilares.map((pilar, index) => (
            <motion.div
              key={pilar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Card className="h-full group hover:shadow-lg transition-all duration-300 bg-card border-border rounded-2xl overflow-hidden">
                <CardContent className="p-8 flex flex-col h-full">
                  {/* Icon */}
                  <div className="text-5xl mb-6">{pilar.icon}</div>
                  
                  {/* Badge */}
                  {pilar.badge && (
                    <Badge className="w-fit mb-4 bg-accent text-accent-foreground">
                      {pilar.badge}
                    </Badge>
                  )}
                  
                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                    {pilar.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                    {pilar.description}
                  </p>
                  
                  {/* CTA */}
                  <Button
                    asChild
                    variant="ghost"
                    className="w-fit p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent group/btn"
                  >
                    <Link href={pilar.cta.href}>
                      {pilar.cta.text}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
