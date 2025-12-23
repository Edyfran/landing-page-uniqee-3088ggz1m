import { useContent } from '@/contexts/ContentContext'
import { useCallback } from 'react'

export function useLinks() {
  const { content } = useContent()
  const { links } = content

  const openWhatsApp = useCallback(
    (message?: string) => {
      const msg = message || links.whatsappDefaultMessage
      const encodedMessage = encodeURIComponent(msg)
      const url = `https://wa.me/${links.whatsappNumber}?text=${encodedMessage}`
      window.open(url, '_blank')
    },
    [links.whatsappNumber, links.whatsappDefaultMessage]
  )

  const openInstagram = useCallback(() => {
    if (links.instagramUrl) {
      window.open(links.instagramUrl, '_blank')
    }
  }, [links.instagramUrl])

  const openCatalog = useCallback(() => {
    if (links.catalogUrl) {
      window.open(links.catalogUrl, '_blank')
    }
  }, [links.catalogUrl])

  const openEmail = useCallback(() => {
    if (links.email) {
      window.location.href = `mailto:${links.email}`
    }
  }, [links.email])

  return {
    links,
    openWhatsApp,
    openInstagram,
    openCatalog,
    openEmail,
  }
}



