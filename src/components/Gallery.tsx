import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog'
import { MessageCircle, ZoomIn } from 'lucide-react'
import { useContent } from '@/contexts/ContentContext'
import { useLinks } from '@/hooks/use-links'

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const { content } = useContent()
  const { gallery } = content
  const { openWhatsApp } = useLinks()

  return (
    <section id="galeria" className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {gallery.title}
          </h2>
          <p className="text-lg text-muted-foreground">{gallery.description}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-12">
          {gallery.images.map((img, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer shadow-subtle hover:shadow-medium transition-all"
              onClick={() => setSelectedImage(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ZoomIn className="text-white w-8 h-8" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-white"
            onClick={() =>
              openWhatsApp(
                'Olá, vi a galeria e gostaria de pedir algo parecido/melhor!',
              )
            }
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            {gallery.cta}
          </Button>
        </div>
      </div>

      <Dialog
        open={!!selectedImage}
        onOpenChange={(open) => !open && setSelectedImage(null)}
      >
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none text-white">
          <DialogTitle className="sr-only">Imagem da Galeria</DialogTitle>
          <DialogDescription className="sr-only">
            Visualização ampliada da imagem selecionada
          </DialogDescription>
          <div className="relative w-full h-full flex items-center justify-center">
            {selectedImage && (
              <img
                src={selectedImage}
                alt="Zoom"
                className="max-h-[85vh] w-auto rounded-lg shadow-2xl"
              />
            )}
            <DialogClose className="absolute -top-10 right-0 text-white hover:text-gray-300">
              <span className="sr-only">Fechar</span>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
