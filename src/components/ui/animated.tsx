import { ReactNode, CSSProperties } from 'react'
import { useScrollAnimation } from '@/hooks/use-scroll-animation'
import { cn } from '@/lib/utils'

type AnimationType =
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'fade'
  | 'scale'
  | 'scale-up'
  | 'blur'

interface AnimatedProps {
  children: ReactNode
  animation?: AnimationType
  delay?: number
  duration?: number
  className?: string
  threshold?: number
  once?: boolean
  as?: keyof JSX.IntrinsicElements
}

const animationStyles: Record<AnimationType, { hidden: CSSProperties; visible: CSSProperties }> = {
  'fade-up': {
    hidden: { opacity: 0, transform: 'translateY(30px)' },
    visible: { opacity: 1, transform: 'translateY(0)' },
  },
  'fade-down': {
    hidden: { opacity: 0, transform: 'translateY(-30px)' },
    visible: { opacity: 1, transform: 'translateY(0)' },
  },
  'fade-left': {
    hidden: { opacity: 0, transform: 'translateX(-30px)' },
    visible: { opacity: 1, transform: 'translateX(0)' },
  },
  'fade-right': {
    hidden: { opacity: 0, transform: 'translateX(30px)' },
    visible: { opacity: 1, transform: 'translateX(0)' },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scale: {
    hidden: { opacity: 0, transform: 'scale(0.9)' },
    visible: { opacity: 1, transform: 'scale(1)' },
  },
  'scale-up': {
    hidden: { opacity: 0, transform: 'scale(0.8) translateY(20px)' },
    visible: { opacity: 1, transform: 'scale(1) translateY(0)' },
  },
  blur: {
    hidden: { opacity: 0, filter: 'blur(10px)' },
    visible: { opacity: 1, filter: 'blur(0)' },
  },
}

export function Animated({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 600,
  className,
  threshold = 0.1,
  once = true,
  as: Tag = 'div',
}: AnimatedProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold,
    triggerOnce: once,
  })

  const styles = animationStyles[animation]
  const currentStyle = isVisible ? styles.visible : styles.hidden

  return (
    <Tag
      ref={ref as any}
      className={cn('transition-all will-change-transform', className)}
      style={{
        ...currentStyle,
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {children}
    </Tag>
  )
}

// Staggered container for multiple animated children
interface StaggeredContainerProps {
  children: ReactNode[]
  animation?: AnimationType
  staggerDelay?: number
  duration?: number
  className?: string
  itemClassName?: string
  threshold?: number
}

export function StaggeredContainer({
  children,
  animation = 'fade-up',
  staggerDelay = 100,
  duration = 600,
  className,
  itemClassName,
  threshold = 0.1,
}: StaggeredContainerProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold,
    triggerOnce: true,
  })

  const styles = animationStyles[animation]

  return (
    <div ref={ref} className={className}>
      {children.map((child, index) => {
        const currentStyle = isVisible ? styles.visible : styles.hidden
        return (
          <div
            key={index}
            className={cn('transition-all will-change-transform', itemClassName)}
            style={{
              ...currentStyle,
              transitionDuration: `${duration}ms`,
              transitionDelay: `${index * staggerDelay}ms`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {child}
          </div>
        )
      })}
    </div>
  )
}

// Section wrapper with built-in animation
interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  id?: string
  animation?: AnimationType
  delay?: number
}

export function AnimatedSection({
  children,
  className,
  id,
  animation = 'fade-up',
  delay = 0,
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>({
    threshold: 0.05,
    rootMargin: '50px',
    triggerOnce: true,
  })

  const styles = animationStyles[animation]
  const currentStyle = isVisible ? styles.visible : styles.hidden

  return (
    <section
      ref={ref}
      id={id}
      className={cn('transition-all will-change-transform', className)}
      style={{
        ...currentStyle,
        transitionDuration: '800ms',
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {children}
    </section>
  )
}



