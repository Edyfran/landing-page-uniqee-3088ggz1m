import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MessageCircle } from 'lucide-react'

export function BrandingForm() {
  const { content, updateBranding, updateLinks, updateContent } = useContent()
  const { branding, links, floatingWhatsApp } = content

  const updateFloatingWhatsApp = (updates: Partial<typeof floatingWhatsApp>) => {
    updateContent({ floatingWhatsApp: { ...floatingWhatsApp, ...updates } })
  }

  return (
    <div className="space-y-6">
      {/* Brand Identity */}
      <Card>
        <CardHeader>
          <CardTitle>Identidade da Marca</CardTitle>
          <CardDescription>
            Configure o nome, logo e slogan que aparecerão no site
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Nome do Site/Marca</Label>
                <Input
                  value={branding.siteName}
                  onChange={(e) => updateBranding({ siteName: e.target.value })}
                  placeholder="Nome da sua marca"
                />
              </div>

              <div className="space-y-2">
                <Label>Slogan/Tagline</Label>
                <Input
                  value={branding.tagline}
                  onChange={(e) => updateBranding({ tagline: e.target.value })}
                  placeholder="Frase de efeito da marca"
                />
              </div>
            </div>

            <div className="space-y-4">
              <ImageUpload
                label="Logo (recomendado: PNG transparente)"
                value={branding.logo}
                onChange={(value) => updateBranding({ logo: value })}
                aspectRatio="video"
              />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <Label>Favicon (ícone da aba do navegador)</Label>
            <p className="text-xs text-muted-foreground mb-2">
              Imagem quadrada, idealmente 32x32 ou 64x64 pixels
            </p>
            <div className="max-w-[200px]">
              <ImageUpload
                value={branding.favicon}
                onChange={(value) => updateBranding({ favicon: value })}
                aspectRatio="square"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Links */}
      <Card>
        <CardHeader>
          <CardTitle>Links e Contato</CardTitle>
          <CardDescription>
            Configure os links de contato e redes sociais
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Número do WhatsApp</Label>
                <Input
                  value={links.whatsappNumber}
                  onChange={(e) => updateLinks({ whatsappNumber: e.target.value })}
                  placeholder="5511999999999"
                />
                <p className="text-xs text-muted-foreground">
                  Formato: código do país + DDD + número (sem espaços ou símbolos)
                </p>
              </div>

              <div className="space-y-2">
                <Label>Mensagem Padrão do WhatsApp</Label>
                <Input
                  value={links.whatsappDefaultMessage}
                  onChange={(e) => updateLinks({ whatsappDefaultMessage: e.target.value })}
                  placeholder="Mensagem que aparece ao abrir o WhatsApp"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>URL do Instagram</Label>
                <Input
                  value={links.instagramUrl}
                  onChange={(e) => updateLinks({ instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/seuperfil"
                />
              </div>

              <div className="space-y-2">
                <Label>@ do Instagram</Label>
                <Input
                  value={links.instagramHandle}
                  onChange={(e) => updateLinks({ instagramHandle: e.target.value })}
                  placeholder="@seuperfil"
                />
              </div>
            </div>
          </div>

          <Separator />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>URL do Catálogo (PDF ou página)</Label>
              <Input
                value={links.catalogUrl}
                onChange={(e) => updateLinks({ catalogUrl: e.target.value })}
                placeholder="https://exemplo.com/catalogo.pdf"
              />
            </div>

            <div className="space-y-2">
              <Label>E-mail de Contato (opcional)</Label>
              <Input
                type="email"
                value={links.email}
                onChange={(e) => updateLinks({ email: e.target.value })}
                placeholder="contato@exemplo.com"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Floating WhatsApp Button */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            Botão Flutuante do WhatsApp
          </CardTitle>
          <CardDescription>
            Configure o botão de WhatsApp que fica fixo na tela para facilitar o
            contato
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div>
              <Label className="text-base">Ativar botão flutuante</Label>
              <p className="text-sm text-muted-foreground">
                Mostra um botão de WhatsApp fixo no canto da tela
              </p>
            </div>
            <Switch
              checked={floatingWhatsApp.enabled}
              onCheckedChange={(checked) =>
                updateFloatingWhatsApp({ enabled: checked })
              }
            />
          </div>

          {floatingWhatsApp.enabled && (
            <>
              <Separator />

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Posição do Botão</Label>
                  <Select
                    value={floatingWhatsApp.position}
                    onValueChange={(value: 'left' | 'right') =>
                      updateFloatingWhatsApp({ position: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="right">Canto direito</SelectItem>
                      <SelectItem value="left">Canto esquerdo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Mostrar após scroll (pixels)</Label>
                  <Input
                    type="number"
                    min="0"
                    value={floatingWhatsApp.showAfterScroll}
                    onChange={(e) =>
                      updateFloatingWhatsApp({
                        showAfterScroll: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="100"
                  />
                  <p className="text-xs text-muted-foreground">
                    0 = sempre visível
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Mensagem ao clicar</Label>
                <Input
                  value={floatingWhatsApp.message}
                  onChange={(e) =>
                    updateFloatingWhatsApp({ message: e.target.value })
                  }
                  placeholder="Olá! Vi o site e gostaria de saber mais."
                />
                <p className="text-xs text-muted-foreground">
                  Deixe vazio para usar a mensagem padrão do WhatsApp
                </p>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Balão de Chamada (Tooltip)</Label>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">
                      Texto do balão
                    </Label>
                    <Input
                      value={floatingWhatsApp.tooltipText}
                      onChange={(e) =>
                        updateFloatingWhatsApp({ tooltipText: e.target.value })
                      }
                      placeholder="Precisa de ajuda? Fale conosco!"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">
                      Mostrar após (segundos)
                    </Label>
                    <Input
                      type="number"
                      min="0"
                      value={(floatingWhatsApp.showTooltipAfter || 0) / 1000}
                      onChange={(e) =>
                        updateFloatingWhatsApp({
                          showTooltipAfter:
                            (parseInt(e.target.value) || 0) * 1000,
                        })
                      }
                      placeholder="3"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Deixe o texto vazio para não mostrar o balão
                </p>
              </div>

              {/* Preview */}
              <div className="p-4 bg-muted/30 rounded-lg">
                <Label className="text-sm mb-3 block">Pré-visualização</Label>
                <div className="flex items-end gap-3 justify-end">
                  {floatingWhatsApp.tooltipText && (
                    <div className="bg-white rounded-lg shadow-lg border p-3 max-w-[180px] text-sm">
                      {floatingWhatsApp.tooltipText}
                    </div>
                  )}
                  <div className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg">
                    <MessageCircle className="w-7 h-7" />
                  </div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

