import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Gauge, Clock } from "lucide-react"

export function CatalogSection() {
  const boats = [
    {
      name: "BlueWave 28 Sport",
      description: "Estilo, velocidade e conforto para quem ama emoção.",
      image: "/luxury-sport-yacht-28-feet-speed.jpg",
      specs: [
        { icon: Gauge, label: "28 pés" },
        { icon: Clock, label: "2 motores Yamaha 250 HP" },
        { icon: Users, label: "até 9 pessoas" },
      ],
    },
    {
      name: "BlueWave 38 Cruiser",
      description: "Ideal para passeios longos e conforto total.",
      image: "/luxury-cruiser-yacht-38-feet-comfort.jpg",
      specs: [
        { icon: Gauge, label: "Suíte + cozinha" },
        { icon: Clock, label: "autonomia 10h" },
        { icon: Users, label: "design italiano" },
      ],
    },
    {
      name: "BlueWave 45 Luxury",
      description: "Padrão internacional de luxo e acabamento premium.",
      image: "/luxury-mega-yacht-45-feet-premium.jpg",
      specs: [
        { icon: Gauge, label: "2 cabines" },
        { icon: Clock, label: "Wi-Fi" },
        { icon: Users, label: "sistema multimídia" },
      ],
    },
  ]

  return (
    <section id="catalogo" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Escolha sua próxima aventura.
          </h2>
          <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto text-pretty">
            Modelos de lanchas projetados para diferentes estilos de navegação.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {boats.map((boat) => (
            <Card key={boat.name} className="overflow-hidden group hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={boat.image || "/placeholder.svg"}
                  alt={boat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{boat.name}</CardTitle>
                <p className="text-muted-foreground font-mono">{boat.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {boat.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <spec.icon className="w-4 h-4 text-accent" />
                      <span className="font-mono">{spec.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Ver Detalhes</Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            Ver Catálogo Completo
          </Button>
        </div>
      </div>
    </section>
  )
}
