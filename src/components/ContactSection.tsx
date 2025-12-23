import { Button } from '@/components/ui/button'
import { MessageCircle, Instagram, BookOpen } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useLinks } from '@/hooks/use-links'

export function ContactSection() {
  const { content } = useContent()
  const { contact } = content
  const { links, openWhatsApp, openInstagram, openCatalog } = useLinks()

  return (
    <section id="contato" className="section-padding bg-muted/50 text-center">
      <div className="container-custom max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
          {contact.title}
        </h2>
        <p className="text-xl text-muted-foreground mb-12">
          {contact.description}
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
          <Button
            size="lg"
            className="text-lg h-16 px-10 bg-primary hover:bg-primary/90 shadow-lg hover:shadow-primary/25"
            onClick={() =>
              openWhatsApp('Olá, estou pronto(a) para criar meu personalizado!')
            }
          >
            <MessageCircle className="w-6 h-6 mr-2" />
            {contact.buttons.whatsapp}
          </Button>
          {links.instagramUrl && (
            <Button
              size="lg"
              variant="outline"
              className="text-lg h-16 px-10 bg-white hover:bg-secondary/10 hover:text-secondary hover:border-secondary"
              onClick={openInstagram}
            >
              <Instagram className="w-6 h-6 mr-2" />
              {contact.buttons.instagram}
            </Button>
          )}
          {links.catalogUrl && (
            <Button
              size="lg"
              variant="ghost"
              className="text-lg h-16 px-10"
              onClick={openCatalog}
            >
              <BookOpen className="w-6 h-6 mr-2" />
              {contact.buttons.catalog}
            </Button>
          )}
        </div>

        <p className="text-sm font-medium text-foreground/60 bg-white/50 inline-block px-4 py-2 rounded-full backdrop-blur-sm border border-border/50">
          {contact.confidence}
        </p>
      </div>
    </section>
  )
}
