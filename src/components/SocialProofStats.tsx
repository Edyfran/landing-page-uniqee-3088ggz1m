import { useEffect, useState, useRef } from 'react'
import { useContent } from '@/contexts/ContentContext'
import { cn } from '@/lib/utils'
import {
  Users,
  Package,
  Star,
  Clock,
  Award,
  Heart,
  ThumbsUp,
  Zap,
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Package,
  Star,
  Clock,
  Award,
  Heart,
  ThumbsUp,
  Zap,
}

interface CounterProps {
  end: number
  suffix?: string
  prefix?: string
  duration?: number
  inView: boolean
}

function AnimatedCounter({
  end,
  suffix = '',
  prefix = '',
  duration = 2000,
  inView,
}: CounterProps) {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!inView || hasAnimated.current) return
    hasAnimated.current = true

    const startTime = Date.now()
    const startValue = 0

    const animate = () => {
      const now = Date.now()
      const progress = Math.min((now - startTime) / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentValue = Math.floor(startValue + (end - startValue) * easeOutQuart)

      setCount(currentValue)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [end, duration, inView])

  return (
    <span>
      {prefix}
      {count.toLocaleString('pt-BR')}
      {suffix}
    </span>
  )
}

export function SocialProofStats() {
  const { content } = useContent()
  const { socialProof } = content
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Intersection Observer for animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  if (!socialProof?.enabled) return null

  return (
    <section
      ref={sectionRef}
      className={cn(
        'py-16 md:py-20 relative overflow-hidden',
        socialProof.style === 'gradient'
          ? 'bg-gradient-to-r from-primary to-primary/80 text-white'
          : socialProof.style === 'dark'
            ? 'bg-foreground text-background'
            : 'bg-muted/50 text-foreground'
      )}
    >
      {/* Background decoration */}
      {socialProof.style === 'gradient' && (
        <>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
        </>
      )}

      <div className="container-custom relative z-10">
        {socialProof.title && (
          <h2
            className={cn(
              'text-2xl md:text-3xl font-bold text-center mb-12',
              socialProof.style === 'gradient' || socialProof.style === 'dark'
                ? 'text-white'
                : 'text-foreground'
            )}
          >
            {socialProof.title}
          </h2>
        )}

        <div
          className={cn(
            'grid gap-8 md:gap-12',
            socialProof.items.length === 3
              ? 'grid-cols-1 md:grid-cols-3'
              : 'grid-cols-2 md:grid-cols-4'
          )}
        >
          {socialProof.items.map((item, index) => {
            const Icon = iconMap[item.icon] || Star
            return (
              <div
                key={index}
                className={cn(
                  'flex flex-col items-center text-center',
                  'transform transition-all duration-500',
                  inView
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-8 opacity-0'
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className={cn(
                    'w-16 h-16 rounded-full flex items-center justify-center mb-4',
                    socialProof.style === 'gradient'
                      ? 'bg-white/20'
                      : socialProof.style === 'dark'
                        ? 'bg-white/10'
                        : 'bg-primary/10'
                  )}
                >
                  <Icon
                    className={cn(
                      'w-8 h-8',
                      socialProof.style === 'gradient' ||
                        socialProof.style === 'dark'
                        ? 'text-white'
                        : 'text-primary'
                    )}
                  />
                </div>
                <p
                  className={cn(
                    'text-4xl md:text-5xl font-bold mb-2',
                    socialProof.style === 'gradient' ||
                      socialProof.style === 'dark'
                      ? 'text-white'
                      : 'text-primary'
                  )}
                >
                  <AnimatedCounter
                    end={item.value}
                    suffix={item.suffix}
                    prefix={item.prefix}
                    inView={inView}
                  />
                </p>
                <p
                  className={cn(
                    'text-sm md:text-base font-medium',
                    socialProof.style === 'gradient' ||
                      socialProof.style === 'dark'
                      ? 'text-white/80'
                      : 'text-muted-foreground'
                  )}
                >
                  {item.label}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}



