import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'

export function GeneralForms() {
  const { content, updateContent } = useContent()
  const { header, footer, contact } = content

  const updateHeader = (key: string, value: any) => {
    updateContent({ header: { ...header, [key]: value } })
  }

  const updateFooter = (value: string) => {
    updateContent({ footer: { ...footer, text: value } })
  }

  const updateMenuItem = (index: number, value: string) => {
    const newMenu = [...header.menu]
    newMenu[index] = { ...newMenu[index], label: value }
    updateHeader('menu', newMenu)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Cabeçalho (Header)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Botão Primário</Label>
              <Input
                value={header.primaryButton}
                onChange={(e) => updateHeader('primaryButton', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Botão Secundário</Label>
              <Input
                value={header.secondaryButton}
                onChange={(e) =>
                  updateHeader('secondaryButton', e.target.value)
                }
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Itens do Menu</Label>
            <div className="grid grid-cols-2 gap-2">
              {header.menu.map((item, idx) => (
                <Input
                  key={idx}
                  value={item.label}
                  onChange={(e) => updateMenuItem(idx, e.target.value)}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rodapé (Footer)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>Texto do Rodapé</Label>
            <Textarea
              value={footer.text}
              onChange={(e) => updateFooter(e.target.value)}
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
