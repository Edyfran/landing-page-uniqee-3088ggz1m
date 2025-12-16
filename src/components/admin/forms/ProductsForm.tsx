import { useContent } from '@/contexts/ContentContext'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function ProductsForm() {
  const { content, updateContent } = useContent()
  const { products } = content

  const handleProductChange = (index: number, key: string, value: string) => {
    const newItems = [...products.items]
    newItems[index] = { ...newItems[index], [key]: value }
    updateContent({
      products: { ...products, items: newItems },
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Produtos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Título da Seção</Label>
          <Input
            value={products.title}
            onChange={(e) =>
              updateContent({
                products: { ...products, title: e.target.value },
              })
            }
          />
        </div>
        <div className="space-y-2">
          <Label>Descrição da Seção</Label>
          <Textarea
            value={products.description}
            onChange={(e) =>
              updateContent({
                products: { ...products, description: e.target.value },
              })
            }
          />
        </div>

        <Label className="block pt-4">Cards de Produtos</Label>
        <Accordion type="single" collapsible className="w-full">
          {products.items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>
                {item.title || `Produto ${index + 1}`}
              </AccordionTrigger>
              <AccordionContent className="space-y-4 p-4 border rounded-md my-2">
                <div className="space-y-2">
                  <Label>Título</Label>
                  <Input
                    value={item.title}
                    onChange={(e) =>
                      handleProductChange(index, 'title', e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Descrição</Label>
                  <Textarea
                    value={item.description}
                    onChange={(e) =>
                      handleProductChange(index, 'description', e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Texto do Botão</Label>
                  <Input
                    value={item.action}
                    onChange={(e) =>
                      handleProductChange(index, 'action', e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Mensagem WhatsApp</Label>
                  <Input
                    value={item.message}
                    onChange={(e) =>
                      handleProductChange(index, 'message', e.target.value)
                    }
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
