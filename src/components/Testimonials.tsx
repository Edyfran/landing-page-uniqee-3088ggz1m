import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Card, CardContent } from '@/components/ui/card'
import { Star, Quote } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function Testimonials() {
  const { content } = useContent()
  const { testimonials } = content
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="depoimentos" className="section-padding bg-muted/30" ref={sectionRef}>
      <div className="container-custom">
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ease-out
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {testimonials.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {testimonials.description}
          </p>
        </div>

        <div 
          className={`max-w-4xl mx-auto px-12 transition-all duration-700 ease-out delay-200
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.items.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="border-border/50 shadow-sm h-full group
                      transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/30">
                      <CardContent className="flex flex-col justify-between p-8 h-[300px] relative overflow-hidden">
                        {/* Decorative quote icon */}
                        <Quote className="absolute -top-2 -right-2 w-16 h-16 text-primary/5 
                          transition-all duration-500 group-hover:text-primary/10 group-hover:scale-110" />
                        
                        <div className="flex gap-1 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-secondary text-secondary
                                transition-transform duration-300 hover:scale-125"
                              style={{ transitionDelay: `${i * 50}ms` }}
                            />
                          ))}
                        </div>
                        <blockquote className="text-lg italic text-foreground/80 mb-6 flex-grow relative z-10">
                          "{testimonial.text}"
                        </blockquote>
                        <div className="font-semibold text-primary transition-all duration-300 
                          group-hover:translate-x-1">
                          — {testimonial.author}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 text-primary border-primary 
              hover:bg-primary hover:text-white transition-all duration-300 
              hover:scale-110 active:scale-95" />
            <CarouselNext className="hidden md:flex -right-12 text-primary border-primary 
              hover:bg-primary hover:text-white transition-all duration-300 
              hover:scale-110 active:scale-95" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
