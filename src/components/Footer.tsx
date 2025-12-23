import { Instagram, MessageCircle, Mail } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'

export function Footer() {
  const { content } = useContent()
  const { footer, branding, links } = content

  const openWhatsApp = () => {
    const encodedMessage = encodeURIComponent(
      'Olá, vi o site e gostaria de falar com vocês.',
    )
    const url = `https://wa.me/${links.whatsappNumber}?text=${encodedMessage}`
    window.open(url, '_blank')
  }

  const openInstagram = () => {
    if (links.instagramUrl) {
      window.open(links.instagramUrl, '_blank')
    }
  }

  const openEmail = () => {
    if (links.email) {
      window.location.href = `mailto:${links.email}`
    }
  }

  // Process copyright text with placeholders
  const copyrightText = footer.copyright
    .replace('{year}', new Date().getFullYear().toString())
    .replace('{siteName}', branding.siteName)

  return (
    <footer className="bg-white border-t border-border/40 py-12">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            {branding.logo ? (
              <img
                src={branding.logo}
                alt={branding.siteName}
                className="h-10 w-auto object-contain mb-3 mx-auto md:mx-0"
              />
            ) : (
              <h3 className="text-xl font-bold text-primary mb-2">
                {branding.siteName}
              </h3>
            )}
            <p className="text-muted-foreground text-sm max-w-md">
              {footer.text}
            </p>
          </div>

          {footer.showSocialLinks && (
            <div className="flex gap-4">
              {links.instagramUrl && (
                <button
                  onClick={openInstagram}
                  className="p-3 bg-muted rounded-full hover:bg-primary/10 hover:text-primary transition-colors text-muted-foreground"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </button>
              )}
              {links.whatsappNumber && (
                <button
                  onClick={openWhatsApp}
                  className="p-3 bg-muted rounded-full hover:bg-green-100 hover:text-whatsapp transition-colors text-muted-foreground"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                </button>
              )}
              {links.email && (
                <button
                  onClick={openEmail}
                  className="p-3 bg-muted rounded-full hover:bg-primary/10 hover:text-primary transition-colors text-muted-foreground"
                  aria-label="E-mail"
                >
                  <Mail className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-border/40 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>{copyrightText}</p>
        </div>
      </div>
    </footer>
  )
}
