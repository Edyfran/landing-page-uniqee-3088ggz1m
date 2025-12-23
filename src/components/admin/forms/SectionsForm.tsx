import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { Plus, Trash2 } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { SocialProofForm } from './SocialProofForm'

export function SectionsForm() {
  const { content, updateContent } = useContent()
  const { values, combos, audience, howItWorks, testimonials, faq } = content

  // Values section handlers
  const updateValues = (updates: Partial<typeof values>) => {
    updateContent({ values: { ...values, ...updates } })
  }

  const updateValueItem = (index: number, value: string) => {
    const newItems = [...values.items]
    newItems[index] = value
    updateValues({ items: newItems })
  }

  const addValueItem = () => {
    updateValues({ items: [...values.items, ''] })
  }

  const removeValueItem = (index: number) => {
    updateValues({ items: values.items.filter((_, i) => i !== index) })
  }

  // Combos section handlers
  const updateCombos = (updates: Partial<typeof combos>) => {
    updateContent({ combos: { ...combos, ...updates } })
  }

  const updateComboItem = (index: number, value: string) => {
    const newItems = [...combos.items]
    newItems[index] = value
    updateCombos({ items: newItems })
  }

  const addComboItem = () => {
    updateCombos({ items: [...combos.items, ''] })
  }

  const removeComboItem = (index: number) => {
    updateCombos({ items: combos.items.filter((_, i) => i !== index) })
  }

  // Audience section handlers
  const updateAudience = (updates: Partial<typeof audience>) => {
    updateContent({ audience: { ...audience, ...updates } })
  }

  const updateAudienceItem = (
    index: number,
    key: 'title' | 'text',
    value: string
  ) => {
    const newItems = [...audience.items]
    newItems[index] = { ...newItems[index], [key]: value }
    updateAudience({ items: newItems })
  }

  // How It Works section handlers
  const updateHowItWorks = (updates: Partial<typeof howItWorks>) => {
    updateContent({ howItWorks: { ...howItWorks, ...updates } })
  }

  const updateHowItWorksItem = (
    index: number,
    key: 'title' | 'description',
    value: string
  ) => {
    const newItems = [...howItWorks.items]
    newItems[index] = { ...newItems[index], [key]: value }
    updateHowItWorks({ items: newItems })
  }

  // Testimonials section handlers
  const updateTestimonials = (updates: Partial<typeof testimonials>) => {
    updateContent({ testimonials: { ...testimonials, ...updates } })
  }

  const updateTestimonialItem = (
    index: number,
    key: 'text' | 'author',
    value: string
  ) => {
    const newItems = [...testimonials.items]
    newItems[index] = { ...newItems[index], [key]: value }
    updateTestimonials({ items: newItems })
  }

  const addTestimonialItem = () => {
    updateTestimonials({
      items: [...testimonials.items, { text: '', author: '', rating: 5 }],
    })
  }

  const removeTestimonialItem = (index: number) => {
    updateTestimonials({
      items: testimonials.items.filter((_, i) => i !== index),
    })
  }

  // FAQ section handlers
  const updateFaq = (updates: Partial<typeof faq>) => {
    updateContent({ faq: { ...faq, ...updates } })
  }

  const updateFaqItem = (
    index: number,
    key: 'question' | 'answer',
    value: string
  ) => {
    const newItems = [...faq.items]
    newItems[index] = { ...newItems[index], [key]: value }
    updateFaq({ items: newItems })
  }

  const addFaqItem = () => {
    updateFaq({ items: [...faq.items, { question: '', answer: '' }] })
  }

  const removeFaqItem = (index: number) => {
    updateFaq({ items: faq.items.filter((_, i) => i !== index) })
  }

  return (
    <div className="space-y-6">
      {/* Social Proof / Statistics */}
      <SocialProofForm />

      <Accordion type="single" collapsible className="w-full space-y-4">
        {/* Values / Proposta de Valor */}
        <AccordionItem value="values" className="border rounded-lg px-4">
          <AccordionTrigger className="text-lg font-medium">
            Proposta de Valor (Diferenciais)
        </AccordionTrigger>
        <AccordionContent className="space-y-4 pb-4">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Título da Seção</Label>
                <Input
                  value={values.title}
                  onChange={(e) => updateValues({ title: e.target.value })}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Itens/Diferenciais</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addValueItem}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Adicionar
                  </Button>
                </div>
                {values.items.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={item}
                      onChange={(e) => updateValueItem(index, e.target.value)}
                      placeholder={`Diferencial ${index + 1}`}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeValueItem(index)}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <ImageUpload
                label="Imagem da Seção"
                value={values.image}
                onChange={(value) => updateValues({ image: value })}
                aspectRatio="video"
              />
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Combos */}
      <AccordionItem value="combos" className="border rounded-lg px-4">
        <AccordionTrigger className="text-lg font-medium">
          Combos e Condições Especiais
        </AccordionTrigger>
        <AccordionContent className="space-y-4 pb-4">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Título da Seção</Label>
                <Input
                  value={combos.title}
                  onChange={(e) => updateCombos({ title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Descrição</Label>
                <Textarea
                  value={combos.description}
                  onChange={(e) => updateCombos({ description: e.target.value })}
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label>Texto do Botão CTA</Label>
                <Input
                  value={combos.cta}
                  onChange={(e) => updateCombos({ cta: e.target.value })}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Itens do Combo</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addComboItem}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Adicionar
                  </Button>
                </div>
                {combos.items.map((item, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={item}
                      onChange={(e) => updateComboItem(index, e.target.value)}
                      placeholder={`Item ${index + 1}`}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeComboItem(index)}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <ImageUpload
                label="Imagem da Seção"
                value={combos.image}
                onChange={(value) => updateCombos({ image: value })}
                aspectRatio="video"
              />
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Público-alvo */}
      <AccordionItem value="audience" className="border rounded-lg px-4">
        <AccordionTrigger className="text-lg font-medium">
          Público-Alvo
        </AccordionTrigger>
        <AccordionContent className="space-y-4 pb-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Título da Seção</Label>
              <Input
                value={audience.title}
                onChange={(e) => updateAudience({ title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Descrição</Label>
              <Input
                value={audience.description}
                onChange={(e) => updateAudience({ description: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Itens do Público</Label>
            {audience.items.map((item, index) => (
              <Card key={index} className="p-4">
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Título</Label>
                    <Input
                      value={item.title}
                      onChange={(e) =>
                        updateAudienceItem(index, 'title', e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Descrição</Label>
                    <Input
                      value={item.text}
                      onChange={(e) =>
                        updateAudienceItem(index, 'text', e.target.value)
                      }
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Como Funciona */}
      <AccordionItem value="howItWorks" className="border rounded-lg px-4">
        <AccordionTrigger className="text-lg font-medium">
          Como Funciona
        </AccordionTrigger>
        <AccordionContent className="space-y-4 pb-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Título da Seção</Label>
              <Input
                value={howItWorks.title}
                onChange={(e) => updateHowItWorks({ title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Descrição</Label>
              <Input
                value={howItWorks.description}
                onChange={(e) =>
                  updateHowItWorks({ description: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Nota de Rodapé</Label>
            <Input
              value={howItWorks.note}
              onChange={(e) => updateHowItWorks({ note: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <Label>Passos</Label>
            {howItWorks.items.map((item, index) => (
              <Card key={index} className="p-4">
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Título do Passo</Label>
                    <Input
                      value={item.title}
                      onChange={(e) =>
                        updateHowItWorksItem(index, 'title', e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Descrição</Label>
                    <Input
                      value={item.description}
                      onChange={(e) =>
                        updateHowItWorksItem(index, 'description', e.target.value)
                      }
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Depoimentos */}
      <AccordionItem value="testimonials" className="border rounded-lg px-4">
        <AccordionTrigger className="text-lg font-medium">
          Depoimentos
        </AccordionTrigger>
        <AccordionContent className="space-y-4 pb-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Título da Seção</Label>
              <Input
                value={testimonials.title}
                onChange={(e) => updateTestimonials({ title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Descrição</Label>
              <Input
                value={testimonials.description}
                onChange={(e) =>
                  updateTestimonials({ description: e.target.value })
                }
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Depoimentos</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addTestimonialItem}
              >
                <Plus className="w-4 h-4 mr-1" />
                Adicionar
              </Button>
            </div>
            {testimonials.items.map((item, index) => (
              <Card key={index} className="p-4 relative">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeTestimonialItem(index)}
                  className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
                <div className="space-y-3 pr-8">
                  <div className="space-y-1">
                    <Label className="text-xs">Texto do Depoimento</Label>
                    <Textarea
                      value={item.text}
                      onChange={(e) =>
                        updateTestimonialItem(index, 'text', e.target.value)
                      }
                      rows={2}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Autor</Label>
                    <Input
                      value={item.author}
                      onChange={(e) =>
                        updateTestimonialItem(index, 'author', e.target.value)
                      }
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* FAQ */}
      <AccordionItem value="faq" className="border rounded-lg px-4">
        <AccordionTrigger className="text-lg font-medium">
          Perguntas Frequentes (FAQ)
        </AccordionTrigger>
        <AccordionContent className="space-y-4 pb-4">
          <div className="space-y-2">
            <Label>Título da Seção</Label>
            <Input
              value={faq.title}
              onChange={(e) => updateFaq({ title: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Perguntas e Respostas</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addFaqItem}
              >
                <Plus className="w-4 h-4 mr-1" />
                Adicionar
              </Button>
            </div>
            {faq.items.map((item, index) => (
              <Card key={index} className="p-4 relative">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFaqItem(index)}
                  className="absolute top-2 right-2 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
                <div className="space-y-3 pr-8">
                  <div className="space-y-1">
                    <Label className="text-xs">Pergunta</Label>
                    <Input
                      value={item.question}
                      onChange={(e) =>
                        updateFaqItem(index, 'question', e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Resposta</Label>
                    <Textarea
                      value={item.answer}
                      onChange={(e) =>
                        updateFaqItem(index, 'answer', e.target.value)
                      }
                      rows={2}
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
      </Accordion>
    </div>
  )
}

