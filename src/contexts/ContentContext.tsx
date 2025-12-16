import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'
import { defaultContent, ContentState } from '@/data/defaultContent'

interface ContentContextType {
  content: ContentState
  updateContent: (newContent: Partial<ContentState>) => void
  updateTheme: (key: 'primary' | 'secondary', value: string) => void
  resetContent: () => void
}

const ContentContext = createContext<ContentContextType | undefined>(undefined)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentState>(defaultContent)

  // Load from local storage on mount
  useEffect(() => {
    const storedContent = localStorage.getItem('uniqee-content')
    if (storedContent) {
      try {
        const parsed = JSON.parse(storedContent)
        // Merge with default to ensure structural integrity
        setContent((prev) => ({ ...prev, ...parsed }))
      } catch (e) {
        console.error('Failed to parse content from local storage', e)
      }
    }
  }, [])

  // Update theme CSS variables whenever content.theme changes
  useEffect(() => {
    if (content.theme) {
      document.documentElement.style.setProperty(
        '--primary',
        content.theme.primary,
      )
      document.documentElement.style.setProperty(
        '--secondary',
        content.theme.secondary,
      )
      // We also need to update the ring color to match primary
      document.documentElement.style.setProperty(
        '--ring',
        content.theme.primary,
      )
    }
  }, [content.theme])

  const updateContent = (newContent: Partial<ContentState>) => {
    setContent((prev) => {
      const updated = { ...prev, ...newContent }
      localStorage.setItem('uniqee-content', JSON.stringify(updated))
      return updated
    })
  }

  const updateTheme = (key: 'primary' | 'secondary', value: string) => {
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

  const resetContent = () => {
    setContent(defaultContent)
    localStorage.removeItem('uniqee-content')
  }

  return (
    <ContentContext.Provider
      value={{ content, updateContent, updateTheme, resetContent }}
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
