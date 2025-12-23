import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImageUpload } from '@/components/admin/ImageUpload'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { useState } from 'react'

export function GalleryForm() {
  const { content, updateContent } = useContent()
  const { gallery } = content
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)

  const updateGallery = (updates: Partial<typeof gallery>) => {
    updateContent({ gallery: { ...gallery, ...updates } })
  }

  const updateImage = (
    index: number,
    key: 'src' | 'alt',
    value: string
  ) => {
    const newImages = [...gallery.images]
    newImages[index] = { ...newImages[index], [key]: value }
    updateGallery({ images: newImages })
  }

  const addImage = () => {
    updateGallery({
      images: [...gallery.images, { src: '', alt: '' }],
    })
  }

  const removeImage = (index: number) => {
    const newImages = gallery.images.filter((_, i) => i !== index)
    updateGallery({ images: newImages })
  }

  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === index) return

    const newImages = [...gallery.images]
    const [draggedItem] = newImages.splice(draggedIndex, 1)
    newImages.splice(index, 0, draggedItem)
    updateGallery({ images: newImages })
    setDraggedIndex(index)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Galeria</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Título da Seção</Label>
              <Input
                value={gallery.title}
                onChange={(e) => updateGallery({ title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Texto do Botão CTA</Label>
              <Input
                value={gallery.cta}
                onChange={(e) => updateGallery({ cta: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Descrição</Label>
            <Textarea
              value={gallery.description}
              onChange={(e) => updateGallery({ description: e.target.value })}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Imagens da Galeria</CardTitle>
          <Button type="button" onClick={addImage} size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Adicionar Imagem
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Arraste as imagens para reordenar. Clique em cada imagem para trocar
            ou use uma URL externa.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.images.map((image, index) => (
              <div
                key={index}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`
                  relative border rounded-lg p-4 bg-card transition-all
                  ${draggedIndex === index ? 'opacity-50 scale-95' : ''}
                  ${draggedIndex !== null && draggedIndex !== index ? 'border-primary/50' : ''}
                `}
              >
                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    type="button"
                    className="p-1.5 rounded bg-muted hover:bg-muted-foreground/20 cursor-grab active:cursor-grabbing"
                    title="Arrastar para reordenar"
                  >
                    <GripVertical className="w-4 h-4 text-muted-foreground" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="p-1.5 rounded bg-muted hover:bg-destructive/20 hover:text-destructive"
                    title="Remover imagem"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3 pt-6">
                  <ImageUpload
                    value={image.src}
                    onChange={(value) => updateImage(index, 'src', value)}
                    aspectRatio="square"
                  />

                  <div className="space-y-1">
                    <Label className="text-xs">Texto alternativo (alt)</Label>
                    <Input
                      value={image.alt}
                      onChange={(e) => updateImage(index, 'alt', e.target.value)}
                      placeholder="Descrição da imagem"
                      className="h-8 text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {gallery.images.length === 0 && (
            <div className="text-center py-12 border-2 border-dashed rounded-lg">
              <p className="text-muted-foreground mb-4">
                Nenhuma imagem na galeria ainda
              </p>
              <Button type="button" onClick={addImage} variant="outline">
                <Plus className="w-4 h-4 mr-1" />
                Adicionar primeira imagem
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}



