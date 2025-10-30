import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"

export function LocationSection() {
  return (
    <section id="contato" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Visite nosso showroom</h2>
          <p className="text-xl text-muted-foreground font-mono text-pretty">Veja de perto a sofisticação BlueWave.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg overflow-hidden shadow-xl">
            <div className="aspect-video bg-muted-foreground/10 flex items-center justify-center">
              <img src="/marina-showroom-location-map.jpg" alt="Location map" className="w-full h-full object-cover" />
            </div>
            <div className="p-8 text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <MapPin className="w-6 h-6 text-accent" />
                <p className="text-lg font-mono">Marina BlueWave — Avenida Atlântica, 5000 — Balneário Camboriú – SC</p>
              </div>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Agendar Visita
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
