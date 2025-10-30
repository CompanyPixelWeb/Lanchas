import { Button } from "@/components/ui/button"

export function FinalCTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/aerial-view-yacht-cutting-through-ocean-golden-lig.jpg" alt="Yacht aerial view" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-12 text-balance">
          Seu próximo destino começa aqui.
        </h2>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-primary font-semibold text-lg px-10 py-7 shadow-2xl"
          >
            🚤 Agendar Teste no Mar
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-10 py-7 bg-transparent"
          >
            📄 Solicitar Proposta Agora
          </Button>
        </div>
      </div>
    </section>
  )
}
