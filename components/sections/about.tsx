"use client"

import { motion } from "framer-motion"
import { SectionWrapper } from "@/components/section-wrapper"
import { sobreKayari } from "@/lib/data"
import { Quote } from "lucide-react"

export function AboutSection() {
  return (
    <SectionWrapper className="bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-secondary/20 to-primary/20 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4">🌿</div>
                  <p className="font-serif text-2xl text-primary italic">Chef Kayari</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-24 h-24 border-2 border-accent/30 rounded-full" />
              <div className="absolute bottom-4 right-4 w-32 h-32 border-2 border-primary/20 rounded-full" />
            </div>
            {/* Quote badge */}
            <div className="absolute -bottom-6 -right-6 lg:right-auto lg:-left-6 bg-accent text-accent-foreground p-6 rounded-2xl shadow-lg max-w-xs">
              <Quote className="w-6 h-6 mb-2 opacity-60" />
              <p className="font-serif text-sm italic">
                {sobreKayari.quote}
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:py-8"
          >
            <span className="inline-block text-sm uppercase tracking-widest text-accent font-medium mb-4">
              {sobreKayari.label}
            </span>
            
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {sobreKayari.title}
            </h2>
            
            <p className="text-lg text-secondary font-medium mb-8">
              {sobreKayari.subtitle}
            </p>
            
            <div className="space-y-4">
              {sobreKayari.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
