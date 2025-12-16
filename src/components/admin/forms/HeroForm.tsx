import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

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

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Seção Hero (Topo)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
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
          <div className="grid md:grid-cols-2 gap-4">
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
          <div className="space-y-2">
            <Label>URL da Imagem</Label>
            <Input
              value={hero.image}
              onChange={(e) => handleChange('image', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Benefícios (Lista)</Label>
            {hero.benefits.map((benefit, index) => (
              <Input
                key={index}
                value={benefit}
                onChange={(e) => handleBenefitChange(index, e.target.value)}
                className="mb-2"
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
