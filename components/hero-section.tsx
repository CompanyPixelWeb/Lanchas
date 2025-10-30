import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/luxury-yacht-sailing-crystal-blue-ocean-aerial-dro.jpg" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight text-balance">
          Viva o prazer de navegar.
          <br />
          <span className="text-accent">Sinta a liberdade no mar.</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto text-pretty font-mono">
          Lanchas exclusivas, design impecável e performance incomparável. Descubra a sua BlueWave.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary font-semibold text-lg px-8 py-6 shadow-2xl"
          >
            Ver Catálogo de Lanchas
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-8 py-6 bg-transparent"
          >
            Solicitar Cotação
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-col items-center gap-3 text-white/90">
          <p className="text-sm font-mono">Mais de 300 embarcações entregues com excelência em todo o Brasil.</p>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-sm font-semibold">4.9/5 de satisfação</span>
            <span className="text-sm">— Tradição e confiança desde 2008.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
