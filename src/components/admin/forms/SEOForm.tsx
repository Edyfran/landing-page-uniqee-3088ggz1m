import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Search, Share2, Globe } from 'lucide-react'

export function SEOForm() {
  const { content, updateContent } = useContent()
  const { seo, branding } = content

  const updateSEO = (updates: Partial<typeof seo>) => {
    updateContent({ seo: { ...seo, ...updates } })
  }

  // Character count helpers
  const titleLength = seo.title?.length || 0
  const descLength = seo.description?.length || 0
  const titleStatus =
    titleLength < 30 ? 'short' : titleLength > 60 ? 'long' : 'good'
  const descStatus =
    descLength < 120 ? 'short' : descLength > 160 ? 'long' : 'good'

  const statusColor = {
    short: 'bg-yellow-100 text-yellow-800',
    good: 'bg-green-100 text-green-800',
    long: 'bg-red-100 text-red-800',
  }

  return (
    <div className="space-y-6">
      {/* Google Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Pré-visualização no Google
          </CardTitle>
          <CardDescription>
            Assim seu site aparecerá nos resultados de busca
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-white border rounded-lg p-4 max-w-2xl">
            <div className="text-sm text-green-700 mb-1">
              {seo.siteUrl || 'https://seusite.com.br'}
            </div>
            <h3 className="text-xl text-blue-800 hover:underline cursor-pointer mb-1">
              {seo.title || `${branding.siteName} - ${branding.tagline}`}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2">
              {seo.description || 'Adicione uma descrição para seu site...'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Basic SEO */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            SEO Básico
          </CardTitle>
          <CardDescription>
            Configure as informações que aparecem nos buscadores
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Título da Página (Title Tag)</Label>
              <Badge className={statusColor[titleStatus]}>
                {titleLength}/60 caracteres
              </Badge>
            </div>
            <Input
              value={seo.title}
              onChange={(e) => updateSEO({ title: e.target.value })}
              placeholder="Nome do Site - Descrição Curta"
              maxLength={70}
            />
            <p className="text-xs text-muted-foreground">
              Recomendado: 50-60 caracteres. Aparece na aba do navegador e nos
              resultados de busca.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Descrição (Meta Description)</Label>
              <Badge className={statusColor[descStatus]}>
                {descLength}/160 caracteres
              </Badge>
            </div>
            <Textarea
              value={seo.description}
              onChange={(e) => updateSEO({ description: e.target.value })}
              placeholder="Descreva seu site em uma ou duas frases..."
              rows={3}
              maxLength={200}
            />
            <p className="text-xs text-muted-foreground">
              Recomendado: 150-160 caracteres. Aparece abaixo do título nos
              resultados de busca.
            </p>
          </div>

          <div className="space-y-2">
            <Label>Palavras-chave (Keywords)</Label>
            <Textarea
              value={seo.keywords}
              onChange={(e) => updateSEO({ keywords: e.target.value })}
              placeholder="palavra1, palavra2, palavra3..."
              rows={2}
            />
            <p className="text-xs text-muted-foreground">
              Separe as palavras-chave com vírgulas. Ex: camisetas
              personalizadas, canecas, presentes
            </p>
          </div>

          <div className="space-y-2">
            <Label>URL do Site</Label>
            <Input
              value={seo.siteUrl}
              onChange={(e) => updateSEO({ siteUrl: e.target.value })}
              placeholder="https://seusite.com.br"
            />
          </div>
        </CardContent>
      </Card>

      {/* Social Media Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="w-5 h-5" />
            Redes Sociais (Open Graph)
          </CardTitle>
          <CardDescription>
            Como seu site aparece quando compartilhado no Facebook, WhatsApp,
            LinkedIn, etc.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Social Preview Mock */}
          <div className="bg-gray-100 rounded-lg p-4 max-w-md">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              {seo.ogImage ? (
                <img
                  src={seo.ogImage}
                  alt="Preview"
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400">
                  Imagem de compartilhamento
                </div>
              )}
              <div className="p-3">
                <p className="text-xs text-gray-500 uppercase">
                  {seo.siteUrl?.replace('https://', '').replace('http://', '') ||
                    'seusite.com.br'}
                </p>
                <h4 className="font-semibold text-gray-900 line-clamp-2">
                  {seo.ogTitle || seo.title || 'Título do compartilhamento'}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {seo.ogDescription ||
                    seo.description ||
                    'Descrição do compartilhamento'}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Título para Redes Sociais</Label>
                <Input
                  value={seo.ogTitle}
                  onChange={(e) => updateSEO({ ogTitle: e.target.value })}
                  placeholder="Título chamativo para compartilhamento"
                />
                <p className="text-xs text-muted-foreground">
                  Se vazio, usa o título principal
                </p>
              </div>

              <div className="space-y-2">
                <Label>Descrição para Redes Sociais</Label>
                <Textarea
                  value={seo.ogDescription}
                  onChange={(e) => updateSEO({ ogDescription: e.target.value })}
                  placeholder="Descrição atrativa para quando compartilharem seu link"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>@ do Twitter/X (opcional)</Label>
                <Input
                  value={seo.twitterHandle}
                  onChange={(e) => updateSEO({ twitterHandle: e.target.value })}
                  placeholder="@seuperfil"
                />
              </div>
            </div>

            <div>
              <ImageUpload
                label="Imagem de Compartilhamento (OG Image)"
                value={seo.ogImage}
                onChange={(value) => updateSEO({ ogImage: value })}
                aspectRatio="video"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Tamanho recomendado: 1200x630 pixels. Esta imagem aparece quando
                seu link é compartilhado.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}



