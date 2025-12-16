import { CheckCircle2 } from 'lucide-react'

const values = [
  'Personalização de verdade: nome, frase, foto, tema e estilo do seu jeito.',
  'Atendimento consultivo: você não precisa ter a ideia perfeita — a gente te ajuda.',
  'Aprovação antes de produzir: você confere a prévia e só então seguimos.',
  'Qualidade e acabamento: foco em um resultado bonito e durável.',
  'Flexibilidade: fazemos de 1 unidade a pedidos em quantidade, conforme sua necessidade.',
]

export function ValueProposition() {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1 relative">
          {/* Visual for Values */}
          <img
            src="https://img.usecurling.com/p/600/500?q=quality%20t-shirt%20design"
            alt="Qualidade Uniqee"
            className="rounded-2xl shadow-strong object-cover w-full h-auto"
          />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-2xl -z-10" />
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl -z-10" />
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Por que escolher a Uniqee?
          </h2>
          <div className="space-y-6">
            {values.map((value, index) => (
              <div key={index} className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-lg text-foreground/80">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
