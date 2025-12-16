import {
  MessageSquare,
  Lightbulb,
  CheckSquare,
  PackageCheck,
} from 'lucide-react'

const steps = [
  {
    icon: MessageSquare,
    title: '1. Contato',
    description:
      'Você chama no WhatsApp e diz o que quer (camiseta, caneca ou kit).',
  },
  {
    icon: Lightbulb,
    title: '2. Ideia',
    description:
      'Você envia a ideia (tema, frase, foto, referência, cores, quantidade e data).',
  },
  {
    icon: CheckSquare,
    title: '3. Aprovação',
    description: 'A gente cria a prévia e envia para você aprovar ou ajustar.',
  },
  {
    icon: PackageCheck,
    title: '4. Entrega',
    description:
      'Produção e entrega/retirada conforme combinado. Pronto: personalizado do jeito certo.',
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section-padding bg-primary/5">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Simples, rápido e sem complicação
          </h2>
          <p className="text-lg text-muted-foreground">
            Entenda como transformamos sua ideia em realidade em apenas 4
            passos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-primary/20 -z-10" />

          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center bg-white p-6 rounded-xl shadow-subtle relative"
            >
              <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-md z-10">
                <step.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            * Prazos e valores variam conforme quantidade e complexidade da
            arte.
          </p>
        </div>
      </div>
    </section>
  )
}
