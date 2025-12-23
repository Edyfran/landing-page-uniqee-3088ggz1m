import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { Plus, Trash2 } from 'lucide-react'

export function HeroForm() {
  const { content, updateContent } = useContent()
  const { hero } = content

  const handleChange = (key: keyof typeof hero, value: string) => {
    updateContent({
      hero: { ...hero, [key]: value },
    })
  }

  const handleBenefitChange = (index: number, value: string) => {
    const newBenefits = [...hero.benefits]
    newBenefits[index] = value
    updateContent({
      hero: { ...hero, benefits: newBenefits },
    })
  }

  const addBenefit = () => {
    updateContent({
      hero: { ...hero, benefits: [...hero.benefits, ''] },
    })
  }

  const removeBenefit = (index: number) => {
    const newBenefits = hero.benefits.filter((_, i) => i !== index)
    updateContent({
      hero: { ...hero, benefits: newBenefits },
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Seção Hero (Topo)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Título Principal (HTML permitido)</Label>
                <Textarea
                  value={hero.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Subtítulo</Label>
                <Textarea
                  value={hero.subtitle}
                  onChange={(e) => handleChange('subtitle', e.target.value)}
                  rows={3}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Texto Botão Primário</Label>
                  <Input
                    value={hero.ctaPrimary}
                    onChange={(e) => handleChange('ctaPrimary', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Texto Botão Secundário</Label>
                  <Input
                    value={hero.ctaSecondary}
                    onChange={(e) => handleChange('ctaSecondary', e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div>
              <ImageUpload
                label="Imagem do Hero"
                value={hero.image}
                onChange={(value) => handleChange('image', value)}
                aspectRatio="square"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Benefícios (Lista)</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addBenefit}
              >
                <Plus className="w-4 h-4 mr-1" />
                Adicionar
              </Button>
            </div>
            {hero.benefits.map((benefit, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={benefit}
                  onChange={(e) => handleBenefitChange(index, e.target.value)}
                  placeholder={`Benefício ${index + 1}`}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeBenefit(index)}
                  className="shrink-0 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
