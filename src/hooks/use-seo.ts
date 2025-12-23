import { useEffect } from 'react'
import { useContent } from '@/contexts/ContentContext'

/**
 * Hook to dynamically update SEO meta tags based on content context
 */
export function useSEO() {
  const { content } = useContent()
  const { seo, branding, theme } = content

  useEffect(() => {
    if (!seo) return

    // Helper to update or create meta tag
    const updateMetaTag = (
      selector: string,
      attribute: string,
      value: string
    ) => {
      let element = document.querySelector(selector) as HTMLMetaElement | null
      if (element) {
        element.setAttribute(attribute, value)
      } else {
        // Create meta tag if it doesn't exist
        element = document.createElement('meta')
        const [attrName, attrValue] = selector
          .replace('meta[', '')
          .replace(']', '')
          .split('=')
        element.setAttribute(attrName, attrValue.replace(/"/g, ''))
        element.setAttribute(attribute, value)
        document.head.appendChild(element)
      }
    }

    // Update page title
    document.title = seo.title || `${branding.siteName} - ${branding.tagline}`

    // Primary Meta Tags
    updateMetaTag('meta[name="title"]', 'content', seo.title)
    updateMetaTag('meta[name="description"]', 'content', seo.description)
    updateMetaTag('meta[name="keywords"]', 'content', seo.keywords)
    updateMetaTag('meta[name="author"]', 'content', branding.siteName)

    // Open Graph / Facebook
    updateMetaTag('meta[property="og:title"]', 'content', seo.ogTitle || seo.title)
    updateMetaTag(
      'meta[property="og:description"]',
      'content',
      seo.ogDescription || seo.description
    )
    updateMetaTag('meta[property="og:image"]', 'content', seo.ogImage)
    updateMetaTag('meta[property="og:url"]', 'content', seo.siteUrl)
    updateMetaTag('meta[property="og:site_name"]', 'content', branding.siteName)

    // Twitter
    updateMetaTag(
      'meta[property="twitter:title"]',
      'content',
      seo.ogTitle || seo.title
    )
    updateMetaTag(
      'meta[property="twitter:description"]',
      'content',
      seo.ogDescription || seo.description
    )
    updateMetaTag('meta[property="twitter:image"]', 'content', seo.ogImage)
    updateMetaTag('meta[property="twitter:url"]', 'content', seo.siteUrl)

    // Twitter handle if provided
    if (seo.twitterHandle) {
      updateMetaTag('meta[name="twitter:site"]', 'content', seo.twitterHandle)
      updateMetaTag('meta[name="twitter:creator"]', 'content', seo.twitterHandle)
    }

    // Theme color based on primary color
    if (theme?.primary) {
      // Convert HSL to hex for theme-color meta tag
      const hslToHex = (hsl: string): string => {
        const parts = hsl.split(' ')
        if (parts.length < 3) return '#FF6B6B'

        const h = parseFloat(parts[0]) / 360
        const s = parseFloat(parts[1].replace('%', '')) / 100
        const l = parseFloat(parts[2].replace('%', '')) / 100

        let r, g, b

        if (s === 0) {
          r = g = b = l
        } else {
          const hue2rgb = (p: number, q: number, t: number) => {
            if (t < 0) t += 1
            if (t > 1) t -= 1
            if (t < 1 / 6) return p + (q - p) * 6 * t
            if (t < 1 / 2) return q
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
            return p
          }

          const q = l < 0.5 ? l * (1 + s) : l + s - l * s
          const p = 2 * l - q
          r = hue2rgb(p, q, h + 1 / 3)
          g = hue2rgb(p, q, h)
          b = hue2rgb(p, q, h - 1 / 3)
        }

        const toHex = (x: number) => {
          const hex = Math.round(x * 255).toString(16)
          return hex.length === 1 ? '0' + hex : hex
        }

        return `#${toHex(r)}${toHex(g)}${toHex(b)}`
      }

      const themeColor = hslToHex(theme.primary)
      updateMetaTag('meta[name="theme-color"]', 'content', themeColor)
      updateMetaTag('meta[name="msapplication-TileColor"]', 'content', themeColor)
    }
  }, [seo, branding, theme])
}



