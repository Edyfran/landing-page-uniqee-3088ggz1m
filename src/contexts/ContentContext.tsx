import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'
import { defaultContent, ContentState } from '@/data/defaultContent'

type ThemeKey = keyof ContentState['theme']

interface ContentContextType {
  content: ContentState
  updateContent: (newContent: Partial<ContentState>) => void
  updateTheme: (key: ThemeKey, value: string) => void
  updateBranding: (updates: Partial<ContentState['branding']>) => void
  updateLinks: (updates: Partial<ContentState['links']>) => void
  resetContent: () => void
}

const ContentContext = createContext<ContentContextType | undefined>(undefined)

// Deep merge function for nested objects
function deepMerge<T>(target: T, source: Partial<T>): T {
  const result = { ...target }
  for (const key in source) {
    if (source[key] !== undefined) {
      if (
        typeof source[key] === 'object' &&
        source[key] !== null &&
        !Array.isArray(source[key])
      ) {
        result[key] = deepMerge(
          result[key] as object,
          source[key] as object,
        ) as T[Extract<keyof T, string>]
      } else {
        result[key] = source[key] as T[Extract<keyof T, string>]
      }
    }
  }
  return result
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentState>(defaultContent)

  // Load from local storage on mount
  useEffect(() => {
    const storedContent = localStorage.getItem('uniqee-content')
    if (storedContent) {
      try {
        const parsed = JSON.parse(storedContent)
        // Deep merge with default to ensure structural integrity
        setContent(deepMerge(defaultContent, parsed))
      } catch (e) {
        console.error('Failed to parse content from local storage', e)
      }
    }
  }, [])

  // Load Google Font dynamically
  const loadGoogleFont = (fontName: string) => {
    const linkId = `google-font-${fontName.replace(/\s+/g, '-')}`
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link')
      link.id = linkId
      link.rel = 'stylesheet'
      link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@400;500;600;700;800&display=swap`
      document.head.appendChild(link)
    }
  }

  // Update theme CSS variables whenever content.theme changes
  useEffect(() => {
    if (content.theme) {
      const root = document.documentElement
      
      // Colors
      root.style.setProperty('--primary', content.theme.primary)
      root.style.setProperty('--secondary', content.theme.secondary)
      root.style.setProperty('--background', content.theme.background)
      root.style.setProperty('--foreground', content.theme.foreground)
      root.style.setProperty('--muted', content.theme.muted)
      root.style.setProperty('--muted-foreground', content.theme.mutedForeground)
      root.style.setProperty('--card', content.theme.card)
      root.style.setProperty('--card-foreground', content.theme.cardForeground)
      root.style.setProperty('--border', content.theme.border)
      root.style.setProperty('--input', content.theme.border)
      root.style.setProperty('--ring', content.theme.primary)
      root.style.setProperty('--accent', content.theme.secondary)
      
      // Border radius
      root.style.setProperty('--radius', content.theme.borderRadius)
      
      // Font - load from Google Fonts
      if (content.theme.fontFamily) {
        loadGoogleFont(content.theme.fontFamily)
        root.style.setProperty('--font-sans', `"${content.theme.fontFamily}", system-ui, sans-serif`)
        document.body.style.fontFamily = `"${content.theme.fontFamily}", system-ui, sans-serif`
      }
      if (content.theme.fontFamilyHeading && content.theme.fontFamilyHeading !== content.theme.fontFamily) {
        loadGoogleFont(content.theme.fontFamilyHeading)
      }
    }
  }, [content.theme])

  // Update favicon when branding changes
  useEffect(() => {
    if (content.branding?.favicon) {
      const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement
      if (link) {
        link.href = content.branding.favicon
      }
    }
    // Update page title
    if (content.branding?.siteName) {
      document.title = `${content.branding.siteName} - ${content.branding.tagline || 'Personalizados'}`
    }
  }, [content.branding])

  const updateContent = (newContent: Partial<ContentState>) => {
    setContent((prev) => {
      const updated = deepMerge(prev, newContent)
      localStorage.setItem('uniqee-content', JSON.stringify(updated))
      return updated
    })
  }

  const updateTheme = (key: ThemeKey, value: string) => {
    setContent((prev) => {
      const updated = {
        ...prev,
        theme: {
          ...prev.theme,
          [key]: value,
        },
      }
      localStorage.setItem('uniqee-content', JSON.stringify(updated))
      return updated
    })
  }

  const updateBranding = (updates: Partial<ContentState['branding']>) => {
    setContent((prev) => {
      const updated = {
        ...prev,
        branding: {
          ...prev.branding,
          ...updates,
        },
      }
      localStorage.setItem('uniqee-content', JSON.stringify(updated))
      return updated
    })
  }

  const updateLinks = (updates: Partial<ContentState['links']>) => {
    setContent((prev) => {
      const updated = {
        ...prev,
        links: {
          ...prev.links,
          ...updates,
        },
      }
      localStorage.setItem('uniqee-content', JSON.stringify(updated))
      return updated
    })
  }

  const resetContent = () => {
    setContent(defaultContent)
    localStorage.removeItem('uniqee-content')
    // Reset CSS variables
    const root = document.documentElement
    root.style.removeProperty('--primary')
    root.style.removeProperty('--secondary')
    root.style.removeProperty('--background')
    root.style.removeProperty('--foreground')
    document.body.style.fontFamily = ''
  }

  return (
    <ContentContext.Provider
      value={{ content, updateContent, updateTheme, updateBranding, updateLinks, resetContent }}
    >
      {children}
    </ContentContext.Provider>
  )
}

export function useContent() {
  const context = useContext(ContentContext)
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider')
  }
  return context
}
