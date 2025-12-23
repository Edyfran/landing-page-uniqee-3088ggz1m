import { CheckCircle2 } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

export function ValueProposition() {
  const { content } = useContent()
  const { values } = content
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.15 })

  return (
    <section className="section-padding bg-background relative overflow-hidden" ref={sectionRef}>
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div 
          className={`order-2 lg:order-1 relative transition-all duration-700 ease-out
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
        >
          <div className="group relative overflow-hidden rounded-2xl">
            <img
              src={values.image}
              alt="Qualidade Uniqee"
              className="rounded-2xl shadow-strong object-cover w-full h-auto 
                transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 
              group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-2xl -z-10 
            animate-pulse" />
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10 
            animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div 
          className={`order-1 lg:order-2 transition-all duration-700 ease-out delay-200
            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {values.title}
          </h2>
          <div className="space-y-6">
            {values.items.map((value, index) => (
              <div 
                key={index} 
                className={`flex gap-4 group cursor-default transition-all duration-500 ease-out
                  hover:translate-x-2
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5 
                  transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <p className="text-lg text-foreground/80 group-hover:text-foreground transition-colors duration-300">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
