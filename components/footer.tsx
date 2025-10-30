import { Anchor } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Anchor className="w-8 h-8 text-accent" />
              <span className="text-xl font-bold">BlueWave Náutica</span>
            </div>
            <p className="text-white/70 text-sm font-mono">Tradição e excelência em embarcações de luxo desde 2008.</p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">Contato</h3>
            <div className="space-y-2 text-sm font-mono text-white/80">
              <p>(47) 99999-9999</p>
              <p>contato@bluewave.com.br</p>
            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-bold mb-4">Endereço</h3>
            <p className="text-sm font-mono text-white/80">
              Marina BlueWave
              <br />
              Balneário Camboriú/SC
            </p>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold mb-4">Redes Sociais</h3>
            <div className="flex gap-4 text-sm font-mono text-white/80">
              <a href="#" className="hover:text-accent transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                YouTube
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                LinkedIn
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/60 font-mono mb-2">
            Imagens meramente ilustrativas. Modelos e especificações podem variar conforme estoque e montagem
            personalizada.
          </p>
          <p className="text-sm text-white/60">© 2025 BlueWave Náutica — Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
