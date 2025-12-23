import { useAuth } from '@/contexts/AuthContext'
import { useContent } from '@/contexts/ContentContext'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  LogOut,
  Palette,
  Type,
  Image as ImageIcon,
  Fingerprint,
  RefreshCw,
  Eye,
  Search,
} from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import { HeroForm } from '@/components/admin/forms/HeroForm'
import { ProductsForm } from '@/components/admin/forms/ProductsForm'
import { GeneralForms } from '@/components/admin/forms/GeneralForms'
import { ThemeForm } from '@/components/admin/forms/ThemeForm'
import { GalleryForm } from '@/components/admin/forms/GalleryForm'
import { SectionsForm } from '@/components/admin/forms/SectionsForm'
import { BrandingForm } from '@/components/admin/forms/BrandingForm'
import { SEOForm } from '@/components/admin/forms/SEOForm'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { toast } from 'sonner'

export default function AdminDashboard() {
  const { logout } = useAuth()
  const { resetContent } = useContent()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleReset = () => {
    resetContent()
    toast.success('Conteúdo restaurado para o padrão!')
  }

  const { content } = useContent()

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="bg-white border-b sticky top-0 z-10 px-4 md:px-6 py-4 shadow-sm">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            {content.branding.logo ? (
              <img
                src={content.branding.logo}
                alt="Logo"
                className="h-8 w-auto"
              />
            ) : null}
            <h1 className="text-xl font-bold text-primary">
              {content.branding.siteName} Admin
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to="/" target="_blank">
                <Eye className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Ver Site</span>
              </Link>
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-muted-foreground"
                >
                  <RefreshCw className="w-4 h-4 mr-1" />
                  <span className="hidden sm:inline">Resetar</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Restaurar conteúdo padrão?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Esta ação irá restaurar todo o conteúdo para os valores
                    originais. Todas as alterações feitas serão perdidas.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction onClick={handleReset}>
                    Restaurar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-destructive"
            >
              <LogOut className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Sair</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <Tabs defaultValue="branding" className="w-full">
          <TabsList className="grid w-full grid-cols-5 lg:w-[800px] mb-8">
            <TabsTrigger value="branding" className="gap-2">
              <Fingerprint className="w-4 h-4" />
              <span className="hidden sm:inline">Identidade</span>
            </TabsTrigger>
            <TabsTrigger value="seo" className="gap-2">
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">SEO</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="gap-2">
              <Type className="w-4 h-4" />
              <span className="hidden sm:inline">Conteúdo</span>
            </TabsTrigger>
            <TabsTrigger value="gallery" className="gap-2">
              <ImageIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Galeria</span>
            </TabsTrigger>
            <TabsTrigger value="theme" className="gap-2">
              <Palette className="w-4 h-4" />
              <span className="hidden sm:inline">Aparência</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="branding">
            <BrandingForm />
          </TabsContent>

          <TabsContent value="seo">
            <SEOForm />
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="general">
                <AccordionTrigger className="text-lg font-medium">
                  Header, Menu e Footer
                </AccordionTrigger>
                <AccordionContent className="p-2">
                  <GeneralForms />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="hero">
                <AccordionTrigger className="text-lg font-medium">
                  Hero (Topo Principal)
                </AccordionTrigger>
                <AccordionContent className="p-2">
                  <HeroForm />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="products">
                <AccordionTrigger className="text-lg font-medium">
                  Produtos e Serviços
                </AccordionTrigger>
                <AccordionContent className="p-2">
                  <ProductsForm />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="sections">
                <AccordionTrigger className="text-lg font-medium">
                  Outras Seções do Site
                </AccordionTrigger>
                <AccordionContent className="p-2">
                  <SectionsForm />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>

          <TabsContent value="gallery">
            <GalleryForm />
          </TabsContent>

          <TabsContent value="theme">
            <ThemeForm />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
