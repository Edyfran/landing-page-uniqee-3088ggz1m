import { Button } from '@/components/ui/button'
import { openWhatsApp, INSTAGRAM_URL, CATALOG_URL } from '@/lib/whatsapp'
import { MessageCircle, Instagram, BookOpen } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="contato" className="section-padding bg-muted/50 text-center">
      <div className="container-custom max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
          Pronto(a) para criar o seu personalizado?
        </h2>
        <p className="text-xl text-muted-foreground mb-12">
          Chame agora e diga: produto, tema, quantidade e data. Se você ainda
          estiver em dúvida, a gente te orienta e monta as melhores opções.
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
            Chamar no WhatsApp
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg h-16 px-10 bg-white hover:bg-secondary/10 hover:text-secondary hover:border-secondary"
            onClick={() => window.open(INSTAGRAM_URL, '_blank')}
          >
            <Instagram className="w-6 h-6 mr-2" />
            Falar no Instagram
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="text-lg h-16 px-10"
            onClick={() => window.open(CATALOG_URL, '_blank')}
          >
            <BookOpen className="w-6 h-6 mr-2" />
            Ver catálogo
          </Button>
        </div>

        <p className="text-sm font-medium text-foreground/60 bg-white/50 inline-block px-4 py-2 rounded-full backdrop-blur-sm border border-border/50">
          ✨ Atendimento rápido. Prévia para aprovação. Personalização com
          identidade.
        </p>
      </div>
    </section>
  )
}
