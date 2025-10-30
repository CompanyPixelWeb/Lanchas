import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, RefreshCw, Truck } from "lucide-react"

export function FinancingSection() {
  const options = [
    {
      icon: CreditCard,
      title: "Financiamento Náutico",
      description: "Parcelas sob medida, aprovação rápida.",
    },
    {
      icon: RefreshCw,
      title: "Compra Facilitada",
      description: "Aceitamos consórcios e embarcações usadas.",
    },
    {
      icon: Truck,
      title: "Entrega Segura",
      description: "Transporte marítimo e terrestre com seguro total.",
    },
  ]

  return (
    <section id="financiamento" className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Facilitamos o sonho da sua lancha própria.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {options.map((option) => (
            <Card key={option.title} className="text-center hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <option.icon className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">{option.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-mono">{option.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold">
            Simular Financiamento
          </Button>
        </div>
      </div>
    </section>
  )
}
