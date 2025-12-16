import { Button } from '@/components/ui/button'
import { Check, ArrowDown, MessageCircle, Eye } from 'lucide-react'
import { openWhatsApp } from '@/lib/whatsapp'

const benefits = [
  'Arte enviada para aprovação antes da produção',
  'Personalização para todas as idades e estilos',
  'Pedidos individuais ou em quantidade (eventos e empresas)',
]

export function Hero() {
  const scrollToProducts = () => {
    document.querySelector('#produtos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent skew-x-12 hidden lg:block" />

      <div className="container-custom w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="flex flex-col gap-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1] tracking-tight">
            Personalizados com identidade. <br />
            <span className="text-primary">Do seu jeito.</span> <br />
            Para qualquer ocasião.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl text-balance">
            Na Uniqee, você cria camisetas e canecas personalizadas para
            presentear, marcar eventos ou fortalecer sua marca. Atendimento
            rápido, arte aprovada antes de produzir e resultado com acabamento
            profissional.
          </p>

          <div className="flex flex-col gap-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="mt-1 bg-primary/10 p-1 rounded-full">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground/80 font-medium">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              size="lg"
              className="text-base h-14 px-8 bg-primary hover:bg-primary/90 hover:scale-105 transition-all shadow-lg hover:shadow-primary/25"
              onClick={() =>
                openWhatsApp('Olá, gostaria de personalizar um item!')
              }
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Quero personalizar agora
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base h-14 px-8 border-foreground/20 hover:bg-secondary/10 hover:text-secondary hover:border-secondary transition-all"
              onClick={scrollToProducts}
            >
              <Eye className="w-5 h-5 mr-2" />
              Ver modelos
            </Button>
          </div>
        </div>

        <div className="relative hidden md:flex items-center justify-center animate-fade-in delay-200">
          {/* Visual Element Placeholder */}
          <div className="relative w-full aspect-square max-w-[500px]">
            <div className="absolute inset-0 bg-secondary/20 rounded-full filter blur-3xl animate-pulse" />
            <img
              src="https://img.usecurling.com/p/600/600?q=custom%20t-shirt%20mug%20gift"
              alt="Produtos personalizados Uniqee"
              className="relative z-10 w-full h-full object-contain drop-shadow-2xl animate-float"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground/50" />
      </div>
    </section>
  )
}
