/**
 * Utility functions for WhatsApp integration
 */

export const openWhatsApp = (message: string) => {
  const encodedMessage = encodeURIComponent(message)
  // Standard WhatsApp Web/API URL.
  // In a real app, you might want to check if it's mobile to use wa.me or api.whatsapp.com
  // Using api.whatsapp.com usually works for both universal links.
  const phoneNumber = '5511999999999' // Replace with actual phone number if provided, using dummy for now
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
  window.open(url, '_blank')
}

export const CATALOG_URL = 'https://example.com/catalogo.pdf'
export const INSTAGRAM_URL = 'https://instagram.com/uniqee'
