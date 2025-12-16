import { Instagram, MessageCircle } from 'lucide-react'
import { openWhatsApp, INSTAGRAM_URL } from '@/lib/whatsapp'
import { useContent } from '@/contexts/ContentContext'

export function Footer() {
  const { content } = useContent()
  const { footer } = content

  return (
    <footer className="bg-white border-t border-border/40 py-12">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-primary mb-2">
              Uniqee Personalizados
            </h3>
            <p className="text-muted-foreground text-sm max-w-md">
              {footer.text}
            </p>
          </div>

          <div className="flex gap-6">
            <button
              onClick={() => window.open(INSTAGRAM_URL, '_blank')}
              className="p-3 bg-muted rounded-full hover:bg-primary/10 hover:text-primary transition-colors text-muted-foreground"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </button>
            <button
              onClick={() =>
                openWhatsApp('Olá, vi o site e gostaria de falar com vocês.')
              }
              className="p-3 bg-muted rounded-full hover:bg-green-100 hover:text-whatsapp transition-colors text-muted-foreground"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="border-t border-border/40 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Uniqee Personalizados. Todos os
            direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
