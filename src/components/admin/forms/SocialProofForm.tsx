import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Plus, Trash2, BarChart3 } from 'lucide-react'

const AVAILABLE_ICONS = [
  { value: 'Users', label: '👥 Usuários' },
  { value: 'Package', label: '📦 Pacote' },
  { value: 'Star', label: '⭐ Estrela' },
  { value: 'Clock', label: '⏰ Relógio' },
  { value: 'Award', label: '🏆 Prêmio' },
  { value: 'Heart', label: '❤️ Coração' },
  { value: 'ThumbsUp', label: '👍 Like' },
  { value: 'Zap', label: '⚡ Raio' },
]

const STYLE_OPTIONS = [
  { value: 'gradient', label: 'Gradiente (Cor primária)' },
  { value: 'dark', label: 'Escuro' },
  { value: 'light', label: 'Claro' },
]

export function SocialProofForm() {
  const { content, updateContent } = useContent()
  const { socialProof } = content

  const updateSocialProof = (updates: Partial<typeof socialProof>) => {
    updateContent({ socialProof: { ...socialProof, ...updates } })
  }

  const updateItem = (index: number, updates: Partial<typeof socialProof.items[0]>) => {
    const newItems = [...socialProof.items]
    newItems[index] = { ...newItems[index], ...updates }
    updateSocialProof({ items: newItems })
  }

  const addItem = () => {
    updateSocialProof({
      items: [
        ...socialProof.items,
        {
          icon: 'Star',
          value: 100,
          suffix: '+',
          prefix: '',
          label: 'Nova Estatística',
        },
      ],
    })
  }

  const removeItem = (index: number) => {
    updateSocialProof({
      items: socialProof.items.filter((_, i) => i !== index),
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Prova Social (Estatísticas)
        </CardTitle>
        <CardDescription>
          Exiba números impressionantes para aumentar a credibilidade
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Enable Toggle */}
        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
          <div>
            <Label className="text-base">Mostrar seção de estatísticas</Label>
            <p className="text-sm text-muted-foreground">
              Exibe números animados como "500+ Clientes"
            </p>
          </div>
          <Switch
            checked={socialProof.enabled}
            onCheckedChange={(checked) => updateSocialProof({ enabled: checked })}
          />
        </div>

        {socialProof.enabled && (
          <>
            <Separator />

            {/* Style & Title */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Estilo Visual</Label>
                <Select
                  value={socialProof.style}
                  onValueChange={(value: 'gradient' | 'dark' | 'light') =>
                    updateSocialProof({ style: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STYLE_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Título da Seção (opcional)</Label>
                <Input
                  value={socialProof.title}
                  onChange={(e) => updateSocialProof({ title: e.target.value })}
                  placeholder="Ex: Nossos Números"
                />
              </div>
            </div>

            <Separator />

            {/* Items */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base">Estatísticas</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addItem}
                  disabled={socialProof.items.length >= 6}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Adicionar
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                Recomendado: 3 ou 4 estatísticas para melhor visualização
              </p>

              <div className="grid gap-4">
                {socialProof.items.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 border rounded-lg bg-card space-y-4 relative"
                  >
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(index)}
                      className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"
                      disabled={socialProof.items.length <= 1}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pr-10">
                      <div className="space-y-2">
                        <Label className="text-xs">Ícone</Label>
                        <Select
                          value={item.icon}
                          onValueChange={(value) =>
                            updateItem(index, { icon: value })
                          }
                        >
                          <SelectTrigger className="h-9">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {AVAILABLE_ICONS.map((icon) => (
                              <SelectItem key={icon.value} value={icon.value}>
                                {icon.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Valor</Label>
                        <Input
                          type="number"
                          value={item.value}
                          onChange={(e) =>
                            updateItem(index, {
                              value: parseInt(e.target.value) || 0,
                            })
                          }
                          className="h-9"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Prefixo</Label>
                        <Input
                          value={item.prefix}
                          onChange={(e) =>
                            updateItem(index, { prefix: e.target.value })
                          }
                          placeholder="R$"
                          className="h-9"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Sufixo</Label>
                        <Input
                          value={item.suffix}
                          onChange={(e) =>
                            updateItem(index, { suffix: e.target.value })
                          }
                          placeholder="+, %, h"
                          className="h-9"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs">Descrição</Label>
                      <Input
                        value={item.label}
                        onChange={(e) =>
                          updateItem(index, { label: e.target.value })
                        }
                        placeholder="Clientes Satisfeitos"
                      />
                    </div>

                    {/* Preview */}
                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground mb-1">
                        Preview:
                      </p>
                      <p className="text-2xl font-bold text-primary">
                        {item.prefix}
                        {item.value.toLocaleString('pt-BR')}
                        {item.suffix}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Preview */}
            <Separator />

            <div className="space-y-2">
              <Label>Pré-visualização Completa</Label>
              <div
                className={`p-6 rounded-lg ${
                  socialProof.style === 'gradient'
                    ? 'bg-gradient-to-r from-primary to-primary/80 text-white'
                    : socialProof.style === 'dark'
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-900'
                }`}
              >
                {socialProof.title && (
                  <h3 className="text-lg font-bold text-center mb-4">
                    {socialProof.title}
                  </h3>
                )}
                <div
                  className={`grid gap-4 ${
                    socialProof.items.length === 3
                      ? 'grid-cols-3'
                      : 'grid-cols-2 md:grid-cols-4'
                  }`}
                >
                  {socialProof.items.map((item, index) => (
                    <div key={index} className="text-center">
                      <p className="text-2xl font-bold">
                        {item.prefix}
                        {item.value.toLocaleString('pt-BR')}
                        {item.suffix}
                      </p>
                      <p
                        className={`text-xs ${
                          socialProof.style === 'gradient' ||
                          socialProof.style === 'dark'
                            ? 'text-white/70'
                            : 'text-gray-600'
                        }`}
                      >
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}



