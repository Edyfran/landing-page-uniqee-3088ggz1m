import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'

const testimonials = [
  {
    text: 'Amei o atendimento e a prévia ficou idêntica ao que eu imaginava. Chegou perfeito.',
    author: 'Cliente Satisfeita',
    rating: 5,
  },
  {
    text: 'Fiz para presente e foi um sucesso. Qualidade ótima e entrega no prazo.',
    author: 'Ricardo S.',
    rating: 5,
  },
  {
    text: 'Encomendei para evento e ficou tudo padronizado, bonito e bem feito.',
    author: 'Organização Eventos',
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="depoimentos" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Quem compra, recomenda
          </h2>
          <p className="text-lg text-muted-foreground">
            Nosso foco é fazer você se sentir seguro(a) desde o primeiro contato
            até o produto final.
          </p>
        </div>

        <div className="max-w-4xl mx-auto px-12">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="border-border/50 shadow-sm h-full">
                      <CardContent className="flex flex-col justify-between p-8 h-[300px]">
                        <div className="flex gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-secondary text-secondary"
                            />
                          ))}
                        </div>
                        <blockquote className="text-lg italic text-foreground/80 mb-6 flex-grow">
                          "{testimonial.text}"
                        </blockquote>
                        <div className="font-semibold text-primary">
                          — {testimonial.author}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 text-primary border-primary hover:bg-primary hover:text-white" />
            <CarouselNext className="hidden md:flex -right-12 text-primary border-primary hover:bg-primary hover:text-white" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
