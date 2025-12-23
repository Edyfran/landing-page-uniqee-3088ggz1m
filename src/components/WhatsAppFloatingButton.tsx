import { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useLinks } from '@/hooks/use-links'
import { cn } from '@/lib/utils'

export function WhatsAppFloatingButton() {
  const { content } = useContent()
  const { openWhatsApp } = useLinks()
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  // Get floating button settings from content or use defaults
  const settings = content.floatingWhatsApp || {
    enabled: true,
    showAfterScroll: 100,
    position: 'right',
    message: '',
    tooltipText: 'Fale conosco!',
    showTooltipAfter: 3000,
  }

  // Show button after scrolling
  useEffect(() => {
    if (!settings.enabled) return

    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsVisible(scrollY > (settings.showAfterScroll || 100))
    }

    // Initial check
    handleScroll()

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [settings.enabled, settings.showAfterScroll])

  // Show tooltip after delay
  useEffect(() => {
    if (!isVisible || !settings.tooltipText) return

    const timer = setTimeout(() => {
      setShowTooltip(true)
    }, settings.showTooltipAfter || 3000)

    return () => clearTimeout(timer)
  }, [isVisible, settings.tooltipText, settings.showTooltipAfter])

  if (!settings.enabled) return null

  const positionClasses =
    settings.position === 'left' ? 'left-4 md:left-6' : 'right-4 md:right-6'

  const handleClick = () => {
    openWhatsApp(settings.message || undefined)
  }

  const dismissTooltip = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowTooltip(false)
  }

  return (
    <div
      className={cn(
        'fixed bottom-4 md:bottom-6 z-50 transition-all duration-500',
        positionClasses,
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-20 opacity-0 pointer-events-none'
      )}
    >
      {/* Tooltip */}
      {showTooltip && settings.tooltipText && (
        <div
          className={cn(
            'absolute bottom-full mb-3 transition-all duration-300',
            settings.position === 'left' ? 'left-0' : 'right-0',
            showTooltip ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          )}
        >
          <div className="relative bg-white rounded-lg shadow-lg border border-border/50 p-3 pr-8 max-w-[200px]">
            <button
              onClick={dismissTooltip}
              className="absolute top-1 right-1 p-1 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted transition-colors"
              aria-label="Fechar"
            >
              <X className="w-3 h-3" />
            </button>
            <p className="text-sm text-foreground font-medium">
              {settings.tooltipText}
            </p>
            {/* Arrow */}
            <div
              className={cn(
                'absolute -bottom-2 w-4 h-4 bg-white border-r border-b border-border/50 transform rotate-45',
                settings.position === 'left' ? 'left-5' : 'right-5'
              )}
            />
          </div>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className={cn(
          'group flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white',
          'rounded-full shadow-lg hover:shadow-xl transition-all duration-300',
          'hover:scale-105 active:scale-95',
          isExpanded ? 'px-5 py-4' : 'p-4'
        )}
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle
          className={cn(
            'transition-transform duration-300',
            isExpanded ? 'w-6 h-6' : 'w-7 h-7'
          )}
        />
        <span
          className={cn(
            'font-semibold whitespace-nowrap overflow-hidden transition-all duration-300',
            isExpanded ? 'max-w-[150px] opacity-100' : 'max-w-0 opacity-0'
          )}
        >
          WhatsApp
        </span>
      </button>

      {/* Pulse animation ring */}
      <div
        className={cn(
          'absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none',
          isExpanded && 'hidden'
        )}
      />
    </div>
  )
}



