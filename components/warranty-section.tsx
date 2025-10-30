import { Shield, Wrench, Award, CheckCircle } from "lucide-react"

export function WarrantySection() {
  const features = [
    { icon: Shield, text: "Estrutura em fibra reforçada." },
    { icon: Wrench, text: "Motores com garantia de fábrica." },
    { icon: Award, text: "Homologação ANTAQ e ISO 9001." },
    { icon: CheckCircle, text: "2 anos de garantia em casco e acabamento." },
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Excelência Náutica, certificada.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <p className="font-mono text-sm">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
