import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Shirt, Coffee, Gift, Users, Building, Sparkles } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useLinks } from '@/hooks/use-links'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

// Map string keys to components
const iconMap: Record<string, any> = {
  Shirt,
  Coffee,
  Gift,
  Users,
  Building,
  Sparkles,
}

export function ProductsSection() {
  const { content } = useContent()
  const { products } = content
  const { openWhatsApp } = useLinks()
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="produtos" className="section-padding bg-background" ref={sectionRef}>
      <div className="container-custom">
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ease-out
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {products.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {products.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.items.map((product, index) => {
            const Icon = iconMap[product.icon] || Shirt
            return (
              <Card
                key={index}
                className={`group border-border/60 transition-all duration-500 ease-out
                  hover:shadow-xl hover:-translate-y-2 hover:border-primary/30
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 
                    group-hover:bg-primary group-hover:scale-110 
                    transition-all duration-300">
                    <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {product.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full bg-primary/10 text-primary 
                      hover:bg-primary hover:text-white hover:scale-[1.02]
                      active:scale-[0.98]
                      font-semibold transition-all duration-300"
                    onClick={() => openWhatsApp(product.message)}
                  >
                    {product.action}
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
