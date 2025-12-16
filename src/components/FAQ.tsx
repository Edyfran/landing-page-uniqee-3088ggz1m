import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: '1. Vocês fazem 1 unidade?',
    answer: 'Sim. Fazemos pedidos individuais e também em quantidade.',
  },
  {
    question: '2. Como sei como vai ficar?',
    answer: 'Você recebe uma prévia para aprovar antes da produção.',
  },
  {
    question: '3. Posso enviar uma imagem ou referência?',
    answer: 'Pode sim. Envie foto, print, frase, tema ou qualquer inspiração.',
  },
  {
    question: '4. Qual o prazo?',
    answer:
      'Depende do volume do pedido e do tipo de personalização. Informamos o prazo no orçamento.',
  },
  {
    question: '5. Vocês entregam?',
    answer: 'Combinamos entrega ou retirada conforme sua cidade e necessidade.',
  },
  {
    question: '6. Posso pedir para evento/empresa?',
    answer: 'Sim. Organizamos por tema, quantidade e padronização da arte.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Dúvidas frequentes
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-b border-border"
            >
              <AccordionTrigger className="text-left text-lg font-medium py-6 hover:no-underline hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
