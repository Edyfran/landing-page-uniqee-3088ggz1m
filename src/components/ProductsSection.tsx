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

const products = [
  {
    icon: Shirt,
    title: 'Camisetas personalizadas',
    description:
      'Camisetas com frases, nomes, temas, profissões, datas e estampas exclusivas.',
    action: 'Quero minha camiseta',
    message: 'Olá, gostaria de personalizar uma camiseta!',
  },
  {
    icon: Coffee,
    title: 'Canecas personalizadas',
    description:
      'Canecas com foto, mensagem, arte temática ou identidade da sua empresa.',
    action: 'Quero minha caneca',
    message: 'Olá, gostaria de personalizar uma caneca!',
  },
  {
    icon: Gift,
    title: 'Kits presenteáveis',
    description:
      'Combine camiseta + caneca para surpreender com um presente completo.',
    action: 'Quero um kit',
    message: 'Olá, gostaria de saber mais sobre kits presenteáveis!',
  },
  {
    icon: Users,
    title: 'Eventos e turmas',
    description:
      'Aniversários, formaturas, equipes, igrejas e grupos: personalização por tema e quantidade.',
    action: 'Fazer pedido para evento',
    message: 'Olá, gostaria de fazer um pedido para um evento!',
  },
  {
    icon: Building,
    title: 'Empresas e brindes',
    description:
      'Canecas e camisetas para ações promocionais, kits internos e lembranças corporativas.',
    action: 'Orçamento para empresa',
    message: 'Olá, gostaria de um orçamento para minha empresa!',
  },
  {
    icon: Sparkles,
    title: 'Temas variados',
    description:
      'Geek, gamer, fitness, romântico, minimalista, divertido: do clássico ao criativo.',
    action: 'Escolher um tema',
    message: 'Olá, gostaria de ver opções de temas!',
  },
]

export function ProductsSection() {
  return (
    <section id="produtos" className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Escolha o que você quer personalizar
          </h2>
          <p className="text-lg text-muted-foreground">
            Do presente único ao pedido em quantidade: você escolhe o produto, o
            tema e o estilo. A gente transforma sua ideia em algo que dá orgulho
            de usar e de entregar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card
              key={index}
              className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border-border/60"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <product.icon className="w-6 h-6 text-primary group-hover:text-white" />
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
          ))}
        </div>
      </div>
    </section>
  )
}
