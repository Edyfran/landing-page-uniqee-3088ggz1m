import {
  MessageSquare,
  Lightbulb,
  CheckSquare,
  PackageCheck,
} from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'

const iconMap: Record<string, any> = {
  MessageSquare,
  Lightbulb,
  CheckSquare,
  PackageCheck,
}

export function HowItWorks() {
  const { content } = useContent()
  const { howItWorks } = content

  return (
    <section id="como-funciona" className="section-padding bg-primary/5">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {howItWorks.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {howItWorks.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-primary/20 -z-10" />

          {howItWorks.items.map((step, index) => {
            const Icon = iconMap[step.icon] || MessageSquare
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center bg-white p-6 rounded-xl shadow-subtle relative"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-md z-10">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">{howItWorks.note}</p>
        </div>
      </div>
    </section>
  )
}
