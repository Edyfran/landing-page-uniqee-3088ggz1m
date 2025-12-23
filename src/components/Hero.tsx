import { Button } from '@/components/ui/button'
import { Check, ArrowDown, MessageCircle, Eye } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useLinks } from '@/hooks/use-links'
import { useEffect, useState } from 'react'

export function Hero() {
  const { content } = useContent()
  const { hero, branding } = content
  const { openWhatsApp } = useLinks()
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollToProducts = () => {
    document.querySelector('#produtos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent skew-x-12 hidden lg:block" />

      <div className="container-custom w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="flex flex-col gap-8">
          <h1
            className={`text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1] tracking-tight
              transition-all duration-700 ease-out
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            dangerouslySetInnerHTML={{ __html: hero.title }}
          />

          <p 
            className={`text-lg md:text-xl text-muted-foreground max-w-xl text-balance
              transition-all duration-700 ease-out delay-100
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {hero.subtitle}
          </p>

          <div className="flex flex-col gap-3">
            {hero.benefits.map((benefit, index) => (
              <div 
                key={index} 
                className={`flex items-start gap-3 transition-all duration-500 ease-out
                  ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="mt-1 bg-primary/10 p-1 rounded-full transition-transform duration-300 hover:scale-110 hover:bg-primary/20">
                  <Check className="w-4 h-4 text-primary" />
                </div>
                <span className="text-foreground/80 font-medium">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div 
            className={`flex flex-col sm:flex-row gap-4 pt-4 transition-all duration-700 ease-out delay-500
              ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Button
              size="lg"
              className="text-base h-14 px-8 bg-primary hover:bg-primary/90 
                transform transition-all duration-300 
                hover:scale-105 hover:-translate-y-1
                shadow-lg hover:shadow-xl hover:shadow-primary/25
                active:scale-95"
              onClick={() =>
                openWhatsApp('Olá, gostaria de personalizar um item!')
              }
            >
              <MessageCircle className="w-5 h-5 mr-2 transition-transform group-hover:rotate-12" />
              {hero.ctaPrimary}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base h-14 px-8 border-foreground/20 
                transform transition-all duration-300
                hover:bg-secondary/10 hover:text-secondary hover:border-secondary
                hover:scale-105 hover:-translate-y-1
                active:scale-95"
              onClick={scrollToProducts}
            >
              <Eye className="w-5 h-5 mr-2" />
              {hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div 
          className={`relative hidden md:flex items-center justify-center transition-all duration-1000 ease-out delay-300
            ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
        >
          <div className="relative w-full aspect-square max-w-[500px] group">
            <div className="absolute inset-0 bg-secondary/20 rounded-full filter blur-3xl animate-pulse transition-all duration-500 group-hover:bg-secondary/30 group-hover:blur-[60px]" />
            <img
              src={hero.image}
              alt={`Produtos personalizados ${branding.siteName}`}
              className="relative z-10 w-full h-full object-contain drop-shadow-2xl animate-float
                transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground/50 transition-colors hover:text-primary cursor-pointer" 
          onClick={scrollToProducts} />
      </div>
    </section>
  )
}
