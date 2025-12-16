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
import { Button } from '@/components/ui/button'
import { hexToHsl } from '@/lib/theme-utils'
import { RotateCcw } from 'lucide-react'

export function ThemeForm() {
  const { content, updateTheme, resetContent } = useContent()
  const { theme } = content

  const handleColorChange = (key: 'primary' | 'secondary', hex: string) => {
    const hsl = hexToHsl(hex)
    if (hsl) {
      updateTheme(key, hsl)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personalização de Tema</CardTitle>
        <CardDescription>Altere as cores principais do site.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-2">
            <Label>Cor Primária (Destaques, Botões)</Label>
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-lg border shadow-sm"
                style={{ backgroundColor: `hsl(${theme.primary})` }}
              />
              <Input
                type="color"
                className="w-20 h-10 p-1 cursor-pointer"
                onChange={(e) => handleColorChange('primary', e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Cor Secundária (Detalhes, Fundo)</Label>
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-lg border shadow-sm"
                style={{ backgroundColor: `hsl(${theme.secondary})` }}
              />
              <Input
                type="color"
                className="w-20 h-10 p-1 cursor-pointer"
                onChange={(e) => handleColorChange('secondary', e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t">
          <Button variant="destructive" onClick={resetContent}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Restaurar Padrões do Site
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
