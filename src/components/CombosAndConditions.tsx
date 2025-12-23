import { Button } from '@/components/ui/button'
import { Package, Users, Building2, ChevronRight } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useLinks } from '@/hooks/use-links'

const icons = [Package, Users, Building2]

export function CombosAndConditions() {
  const { content } = useContent()
  const { combos } = content
  const { openWhatsApp } = useLinks()

  return (
    <section className="section-padding bg-gradient-to-r from-primary/90 to-primary text-white">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {combos.title}
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            {combos.description}
          </p>

          <div className="space-y-4 mb-8">
            {combos.items.map((item, index) => {
              const Icon = icons[index % icons.length]
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-white/10 p-4 rounded-lg backdrop-blur-sm"
                >
                  <Icon className="w-8 h-8 text-white" />
                  <span className="text-lg font-medium">{item}</span>
                </div>
              )
            })}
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
            {combos.cta}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <div className="hidden lg:block relative">
          <img
            src={combos.image}
            alt="Pedidos em quantidade"
            className="rounded-2xl shadow-strong rotate-2 hover:rotate-0 transition-transform duration-500 border-4 border-white/20"
          />
        </div>
      </div>
    </section>
  )
}
