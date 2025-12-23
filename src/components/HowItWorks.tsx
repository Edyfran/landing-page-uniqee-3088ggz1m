import {
  MessageSquare,
  Lightbulb,
  CheckSquare,
  PackageCheck,
} from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'

const iconMap: Record<string, any> = {
  MessageSquare,
  Lightbulb,
  CheckSquare,
  PackageCheck,
}

export function HowItWorks() {
  const { content } = useContent()
  const { howItWorks } = content
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 })

  return (
    <section id="como-funciona" className="section-padding bg-primary/5" ref={sectionRef}>
      <div className="container-custom">
        <div 
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ease-out
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {howItWorks.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {howItWorks.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Animated connecting line */}
          <div 
            className={`hidden lg:block absolute top-12 left-0 h-0.5 bg-primary/20 -z-10 
              transition-all duration-1000 ease-out origin-left
              ${isVisible ? 'w-full' : 'w-0'}`}
            style={{ transitionDelay: '400ms' }}
          />

          {howItWorks.items.map((step, index) => {
            const Icon = iconMap[step.icon] || MessageSquare
            return (
              <div
                key={index}
                className={`flex flex-col items-center text-center bg-white p-6 rounded-xl shadow-subtle relative
                  group cursor-default
                  transition-all duration-500 ease-out
                  hover:shadow-xl hover:-translate-y-2
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-md z-10
                  transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30">
                  <Icon className="w-8 h-8 transition-transform duration-300 group-hover:rotate-12" />
                </div>
                <h3 className="text-xl font-bold mb-3 transition-colors duration-300 group-hover:text-primary">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>
                
                {/* Step number indicator */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-white text-sm font-bold
                  flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100
                  transition-all duration-300 transform scale-0 group-hover:scale-100">
                  {index + 1}
                </div>
              </div>
            )
          })}
        </div>

        <div 
          className={`text-center mt-12 transition-all duration-700 ease-out delay-700
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <p className="text-sm text-muted-foreground">{howItWorks.note}</p>
        </div>
      </div>
    </section>
  )
}
