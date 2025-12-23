import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Plus, Trash2 } from 'lucide-react'

export function GeneralForms() {
  const { content, updateContent } = useContent()
  const { header, footer, contact } = content

  const updateHeader = (key: string, value: any) => {
    updateContent({ header: { ...header, [key]: value } })
  }

  const updateFooter = (updates: Partial<typeof footer>) => {
    updateContent({ footer: { ...footer, ...updates } })
  }

  const updateMenuItem = (index: number, key: 'label' | 'href', value: string) => {
    const newMenu = [...header.menu]
    newMenu[index] = { ...newMenu[index], [key]: value }
    updateHeader('menu', newMenu)
  }

  const addMenuItem = () => {
    const newMenu = [...header.menu, { label: 'Novo Item', href: '#' }]
    updateHeader('menu', newMenu)
  }

  const removeMenuItem = (index: number) => {
    const newMenu = header.menu.filter((_, i) => i !== index)
    updateHeader('menu', newMenu)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Cabeçalho (Header)</CardTitle>
          <CardDescription>Configure o menu e botões do topo do site</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Texto do Botão WhatsApp</Label>
              <Input
                value={header.primaryButton}
                onChange={(e) => updateHeader('primaryButton', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Texto do Botão Catálogo</Label>
              <Input
                value={header.secondaryButton}
                onChange={(e) =>
                  updateHeader('secondaryButton', e.target.value)
                }
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Itens do Menu de Navegação</Label>
              <Button type="button" variant="outline" size="sm" onClick={addMenuItem}>
                <Plus className="w-4 h-4 mr-1" />
                Adicionar
              </Button>
            </div>
            <div className="space-y-2">
              {header.menu.map((item, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <Input
                    value={item.label}
                    onChange={(e) => updateMenuItem(idx, 'label', e.target.value)}
                    placeholder="Nome do item"
                    className="flex-1"
                  />
                  <Input
                    value={item.href}
                    onChange={(e) => updateMenuItem(idx, 'href', e.target.value)}
                    placeholder="#secao"
                    className="w-32"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeMenuItem(idx)}
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Use # seguido do id da seção (ex: #produtos, #contato) para links internos
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rodapé (Footer)</CardTitle>
          <CardDescription>Configure o texto e elementos do rodapé</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Descrição do Rodapé</Label>
            <Textarea
              value={footer.text}
              onChange={(e) => updateFooter({ text: e.target.value })}
              rows={2}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Texto de Copyright</Label>
            <Input
              value={footer.copyright}
              onChange={(e) => updateFooter({ copyright: e.target.value })}
            />
            <p className="text-xs text-muted-foreground">
              Use {'{year}'} para ano atual e {'{siteName}'} para o nome do site
            </p>
          </div>

          <div className="flex items-center justify-between py-2">
            <div>
              <Label>Mostrar ícones das redes sociais</Label>
              <p className="text-xs text-muted-foreground">
                WhatsApp, Instagram e E-mail no rodapé
              </p>
            </div>
            <Switch
              checked={footer.showSocialLinks}
              onCheckedChange={(checked) => updateFooter({ showSocialLinks: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contato</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Título</Label>
            <Input
              value={contact.title}
              onChange={(e) =>
                updateContent({
                  contact: { ...contact, title: e.target.value },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Descrição</Label>
            <Textarea
              value={contact.description}
              onChange={(e) =>
                updateContent({
                  contact: { ...contact, description: e.target.value },
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Mensagem de Confiança</Label>
            <Input
              value={contact.confidence}
              onChange={(e) =>
                updateContent({
                  contact: { ...contact, confidence: e.target.value },
                })
              }
            />
          </div>
          <div className="grid md:grid-cols-3 gap-2">
            <div className="space-y-2">
              <Label>Botão WhatsApp</Label>
              <Input
                value={contact.buttons.whatsapp}
                onChange={(e) =>
                  updateContent({
                    contact: {
                      ...contact,
                      buttons: { ...contact.buttons, whatsapp: e.target.value },
                    },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Botão Instagram</Label>
              <Input
                value={contact.buttons.instagram}
                onChange={(e) =>
                  updateContent({
                    contact: {
                      ...contact,
                      buttons: {
                        ...contact.buttons,
                        instagram: e.target.value,
                      },
                    },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Botão Catálogo</Label>
              <Input
                value={contact.buttons.catalog}
                onChange={(e) =>
                  updateContent({
                    contact: {
                      ...contact,
                      buttons: { ...contact.buttons, catalog: e.target.value },
                    },
                  })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
