import { Button } from '@/components/ui/button'
import { openWhatsApp } from '@/lib/whatsapp'
import { Package, Users, Building2, ChevronRight } from 'lucide-react'

export function CombosAndConditions() {
  return (
    <section className="section-padding bg-gradient-to-r from-primary/90 to-primary text-white">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Combos e pedidos em quantidade
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Vai presentear ou organizar evento? Temos condições especiais para
            pedidos em quantidade e sugestões de kits que valorizam ainda mais a
            entrega.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-lg backdrop-blur-sm">
              <Package className="w-8 h-8 text-white" />
              <span className="text-lg font-medium">
                Kits presenteáveis (camiseta + caneca)
              </span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-lg backdrop-blur-sm">
              <Users className="w-8 h-8 text-white" />
              <span className="text-lg font-medium">
                Eventos e turmas (personalização por tema e quantidade)
              </span>
            </div>
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-lg backdrop-blur-sm">
              <Building2 className="w-8 h-8 text-white" />
              <span className="text-lg font-medium">
                Empresas (brindes e kits com identidade visual)
              </span>
            </div>
          </div>

          <Button
            size="lg"
            variant="secondary"
            className="text-secondary-foreground font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            onClick={() =>
              openWhatsApp(
                'Olá, gostaria de saber sobre combos e pedidos em quantidade!',
              )
            }
          >
            Pedir orçamento
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <div className="hidden lg:block relative">
          <img
            src="https://img.usecurling.com/p/800/600?q=bulk%20t-shirts%20order"
            alt="Pedidos em quantidade"
            className="rounded-2xl shadow-strong rotate-2 hover:rotate-0 transition-transform duration-500 border-4 border-white/20"
          />
        </div>
      </div>
    </section>
  )
}
