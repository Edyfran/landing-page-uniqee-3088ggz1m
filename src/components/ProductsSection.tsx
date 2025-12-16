import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { openWhatsApp } from '@/lib/whatsapp'
import { Shirt, Coffee, Gift, Users, Building, Sparkles } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'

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

  return (
    <section id="produtos" className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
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
                className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border-border/60"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary group-hover:text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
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
                    className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-white font-semibold"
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
