import { Button } from "@/components/ui/button"

export function CustomizationSection() {
  const colors = [
    { name: "Couro Beige", color: "#D4C5B0" },
    { name: "Madeira Teca", color: "#8B6F47" },
    { name: "Fibra Carbono", color: "#2C2C2C" },
    { name: "Metálico Azul", color: "#4A6FA5" },
    { name: "Branco Pérola", color: "#F5F5F5" },
  ]

  return (
    <section id="personalizacao" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Cada detalhe, do seu jeito.
          </h2>
          <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto text-pretty">
            Escolha acabamentos, cores, motores e tecnologia de acordo com o seu gosto.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
            <img src="/luxury-yacht-interior-customization-premium.jpg" alt="Customization options" className="w-full h-full object-cover" />
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">Opções de Personalização</h3>
            <div className="space-y-4 mb-8">
              {colors.map((color) => (
                <div key={color.name} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full border-2 border-border shadow-md"
                    style={{ backgroundColor: color.color }}
                  />
                  <span className="font-mono text-lg">{color.name}</span>
                </div>
              ))}
            </div>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full md:w-auto">
              Monte Sua Lancha
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
