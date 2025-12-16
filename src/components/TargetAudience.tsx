import { Users, Heart, Briefcase, Gamepad2 } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'

const iconMap: Record<string, any> = {
  Users,
  Heart,
  Briefcase,
  Gamepad2,
}

export function TargetAudience() {
  const { content } = useContent()
  const { audience } = content

  return (
    <section className="section-padding bg-muted/30 border-y border-border/40">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {audience.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {audience.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audience.items.map((item, index) => {
            const Icon = iconMap[item.icon] || Users
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-border/50 hover:shadow-subtle transition-shadow flex flex-col items-center text-center"
              >
                <div className="mb-6 p-4 bg-secondary/10 rounded-full text-secondary">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
