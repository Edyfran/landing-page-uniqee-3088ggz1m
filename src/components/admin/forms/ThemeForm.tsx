import { useContent } from '@/contexts/ContentContext'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { hexToHsl, hslToHex } from '@/lib/theme-utils'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const GOOGLE_FONTS = [
  'Inter',
  'Roboto',
  'Open Sans',
  'Lato',
  'Montserrat',
  'Poppins',
  'Raleway',
  'Nunito',
  'Playfair Display',
  'Merriweather',
  'Source Sans Pro',
  'PT Sans',
  'Oswald',
  'Quicksand',
  'Work Sans',
  'DM Sans',
  'Space Grotesk',
  'Outfit',
  'Plus Jakarta Sans',
  'Sora',
]

const BORDER_RADIUS_OPTIONS = [
  { value: '0', label: 'Nenhum (0)' },
  { value: '0.25rem', label: 'Pequeno (4px)' },
  { value: '0.5rem', label: 'Médio (8px)' },
  { value: '0.75rem', label: 'Grande (12px)' },
  { value: '1rem', label: 'Extra grande (16px)' },
  { value: '1.5rem', label: 'Arredondado (24px)' },
  { value: '9999px', label: 'Pílula (máximo)' },
]

interface ColorPickerProps {
  label: string
  description?: string
  value: string
  onChange: (hsl: string) => void
}

function ColorPicker({ label, description, value, onChange }: ColorPickerProps) {
  const hexValue = hslToHex(value)

  const handleChange = (hex: string) => {
    const hsl = hexToHsl(hex)
    if (hsl) {
      onChange(hsl)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <Label className="text-sm font-medium">{label}</Label>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-10 h-10 rounded-lg border shadow-sm"
            style={{ backgroundColor: `hsl(${value})` }}
          />
          <Input
            type="color"
            value={hexValue}
            onChange={(e) => handleChange(e.target.value)}
            className="w-14 h-10 p-1 cursor-pointer"
          />
        </div>
      </div>
    </div>
  )
}

export function ThemeForm() {
  const { content, updateTheme } = useContent()
  const { theme } = content

  return (
    <div className="space-y-6">
      <Tabs defaultValue="colors" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="colors">Cores</TabsTrigger>
          <TabsTrigger value="typography">Tipografia</TabsTrigger>
          <TabsTrigger value="layout">Layout</TabsTrigger>
        </TabsList>

        {/* Colors Tab */}
        <TabsContent value="colors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cores Principais</CardTitle>
              <CardDescription>
                Defina as cores de destaque do site
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <ColorPicker
                  label="Cor Primária"
                  description="Botões, links e destaques"
                  value={theme.primary}
                  onChange={(value) => updateTheme('primary', value)}
                />
                <ColorPicker
                  label="Cor Secundária"
                  description="Detalhes e acentos"
                  value={theme.secondary}
                  onChange={(value) => updateTheme('secondary', value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cores de Fundo</CardTitle>
              <CardDescription>
                Personalize as cores de fundo das seções
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <ColorPicker
                  label="Fundo Principal"
                  description="Cor de fundo do site"
                  value={theme.background}
                  onChange={(value) => updateTheme('background', value)}
                />
                <ColorPicker
                  label="Fundo dos Cards"
                  description="Cor de fundo dos cards"
                  value={theme.card}
                  onChange={(value) => updateTheme('card', value)}
                />
              </div>
              <Separator />
              <div className="grid md:grid-cols-2 gap-6">
                <ColorPicker
                  label="Cor Muted (Sutil)"
                  description="Fundos secundários"
                  value={theme.muted}
                  onChange={(value) => updateTheme('muted', value)}
                />
                <ColorPicker
                  label="Bordas"
                  description="Cor das bordas e separadores"
                  value={theme.border}
                  onChange={(value) => updateTheme('border', value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cores de Texto</CardTitle>
              <CardDescription>
                Personalize as cores dos textos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <ColorPicker
                  label="Texto Principal"
                  description="Títulos e textos importantes"
                  value={theme.foreground}
                  onChange={(value) => updateTheme('foreground', value)}
                />
                <ColorPicker
                  label="Texto Secundário"
                  description="Descrições e textos menores"
                  value={theme.mutedForeground}
                  onChange={(value) => updateTheme('mutedForeground', value)}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <ColorPicker
                  label="Texto nos Cards"
                  description="Textos dentro de cards"
                  value={theme.cardForeground}
                  onChange={(value) => updateTheme('cardForeground', value)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Typography Tab */}
        <TabsContent value="typography" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fontes</CardTitle>
              <CardDescription>
                Escolha as fontes do Google Fonts para seu site
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Fonte Principal</Label>
                  <Select
                    value={theme.fontFamily}
                    onValueChange={(value) => updateTheme('fontFamily', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {GOOGLE_FONTS.map((font) => (
                        <SelectItem key={font} value={font}>
                          <span style={{ fontFamily: font }}>{font}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Usada em todo o site
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Fonte dos Títulos</Label>
                  <Select
                    value={theme.fontFamilyHeading}
                    onValueChange={(value) => updateTheme('fontFamilyHeading', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {GOOGLE_FONTS.map((font) => (
                        <SelectItem key={font} value={font}>
                          <span style={{ fontFamily: font }}>{font}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Usada em h1, h2, h3, etc.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Pré-visualização</Label>
                <div
                  className="p-6 border rounded-lg bg-card"
                  style={{ fontFamily: theme.fontFamily }}
                >
                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ fontFamily: theme.fontFamilyHeading }}
                  >
                    Título de Exemplo
                  </h3>
                  <p className="text-muted-foreground">
                    Este é um parágrafo de exemplo usando a fonte selecionada.
                    Você pode ver como ficará o texto do seu site aqui.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Layout Tab */}
        <TabsContent value="layout" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Bordas Arredondadas</CardTitle>
              <CardDescription>
                Defina o arredondamento dos elementos do site
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>Raio das Bordas</Label>
                <Select
                  value={theme.borderRadius}
                  onValueChange={(value) => updateTheme('borderRadius', value)}
                >
                  <SelectTrigger className="w-full md:w-[300px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {BORDER_RADIUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Pré-visualização</Label>
                <div className="flex gap-4 flex-wrap">
                  <div
                    className="w-24 h-24 bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium"
                    style={{ borderRadius: theme.borderRadius }}
                  >
                    Card
                  </div>
                  <button
                    className="px-6 py-3 bg-primary text-primary-foreground font-medium"
                    style={{ borderRadius: theme.borderRadius }}
                  >
                    Botão
                  </button>
                  <input
                    type="text"
                    placeholder="Input"
                    className="px-4 py-2 border bg-background"
                    style={{ borderRadius: theme.borderRadius }}
                    readOnly
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
