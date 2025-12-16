import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Menu, MessageCircle, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'
import { openWhatsApp, CATALOG_URL } from '@/lib/whatsapp'

const navItems = [
  { label: 'Produtos', href: '#produtos' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        isScrolled
          ? 'bg-white/90 backdrop-blur-md h-16 shadow-subtle border-border/40'
          : 'bg-white h-20',
      )}
    >
      <div className="container-custom h-full flex items-center justify-between">
        {/* Logo */}
        <div
          className="font-bold text-2xl text-foreground cursor-pointer hover:scale-105 transition-transform text-primary"
          onClick={handleLogoClick}
        >
          Uniqee
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Button
            variant="ghost"
            className="text-foreground hover:text-primary hover:bg-primary/10"
            onClick={() => window.open(CATALOG_URL, '_blank')}
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Ver catálogo
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg transition-all"
            onClick={() =>
              openWhatsApp(
                'Olá! Gostaria de pedir um orçamento para personalização.',
              )
            }
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Pedir orçamento no WhatsApp
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="w-6 h-6" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader className="text-left mb-8">
                <SheetTitle className="text-2xl font-bold text-primary">
                  Uniqee
                </SheetTitle>
                <SheetDescription>
                  Personalizados com identidade.
                </SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className="text-lg font-medium text-foreground hover:text-primary text-left py-2 border-b border-border/50"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="mt-8 flex flex-col gap-4">
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-white"
                    onClick={() =>
                      openWhatsApp(
                        'Olá! Gostaria de pedir um orçamento para personalização.',
                      )
                    }
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => window.open(CATALOG_URL, '_blank')}
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    Ver catálogo
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
