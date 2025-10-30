import { Button } from "@/components/ui/button"
import { Sparkles, Zap, Home } from "lucide-react"

export function ExperienceSection() {
  const features = [
    {
      icon: Sparkles,
      title: "Design Assinado",
      description: "Linhas elegantes e materiais nobres.",
    },
    {
      icon: Zap,
      title: "Desempenho Náutico Superior",
      description: "Motores potentes e estabilidade incomparável.",
    },
    {
      icon: Home,
      title: "Conforto Premium",
      description: "Cabines climatizadas e tecnologia de bordo.",
    },
  ]

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/sunset-view-from-yacht-deck-panoramic-ocean.jpg" alt="Sunset from yacht deck" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
          Mais do que uma lancha.
          <br />
          <span className="text-accent">Uma extensão do seu estilo de vida.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16 mb-12">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-white">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                <feature.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-white/80 font-mono text-pretty">{feature.description}</p>
            </div>
          ))}
        </div>

        <Button
          size="lg"
          className="bg-accent hover:bg-accent/90 text-primary font-semibold text-lg px-8 py-6 shadow-2xl"
        >
          Agende um Test Drive no Mar
        </Button>
      </div>
    </section>
  )
}
