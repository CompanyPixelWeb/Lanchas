"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: "Ricardo M.",
      text: "Comprei minha primeira lancha aqui e o atendimento foi impecável. Navegar virou um estilo de vida.",
      rating: 5,
    },
    {
      name: "Marina D.",
      text: "O conforto é surreal. A personalização me fez sentir que a lancha foi feita pra mim.",
      rating: 5,
    },
    {
      name: "Eduardo L.",
      text: "Serviço pós-venda excelente. Recomendo de olhos fechados.",
      rating: 5,
    },
  ]

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="depoimentos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Quem vive BlueWave, não troca por nada.
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="border-2">
            <CardContent className="p-8 md:p-12">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-center mb-6 font-mono text-pretty">
                "{testimonials[currentIndex].text}"
              </p>
              <p className="text-center font-bold text-accent">— {testimonials[currentIndex].name}</p>
            </CardContent>
          </Card>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 bg-transparent"
            onClick={prev}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 bg-transparent"
            onClick={next}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentIndex ? "bg-accent w-8" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
