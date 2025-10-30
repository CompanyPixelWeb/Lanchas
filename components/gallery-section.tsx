"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const images = [
    { src: "/yacht-sailing-open-sea-adventure.jpg", alt: "Navegação em mar aberto" },
    { src: "/luxury-yacht-interior-premium-finish.jpg", alt: "Interior com acabamento de luxo" },
    { src: "/family-on-yacht-deck-smiling-happy.jpg", alt: "Deck com família sorrindo" },
    { src: "/yacht-at-night-illuminated-lights.jpg", alt: "Noite iluminada a bordo" },
  ]

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length)
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)

  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Viva essa experiência</h2>
          <p className="text-xl text-accent font-mono italic text-pretty">
            "Momentos que o dinheiro compra, mas o tempo eterniza."
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
            <img
              src={images[currentIndex].src || "/placeholder.svg"}
              alt={images[currentIndex].alt}
              className="w-full h-full object-cover"
            />
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
            onClick={prev}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
            onClick={next}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          <div className="flex justify-center gap-2 mt-6">
            {images.map((_, idx) => (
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
