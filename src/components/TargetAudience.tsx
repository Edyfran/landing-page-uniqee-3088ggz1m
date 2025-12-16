import { Users, Heart, Briefcase, Gamepad2 } from 'lucide-react'

const audiences = [
  {
    icon: Heart,
    title: 'Presentes com significado',
    text: 'Aniversários, datas especiais, casal, amigos, família.',
  },
  {
    icon: Users,
    title: 'Eventos memoráveis',
    text: 'Turmas, equipes, igrejas, confraternizações, formaturas.',
  },
  {
    icon: Briefcase,
    title: 'Empresas que querem presença',
    text: 'Brindes, uniformes, ações e kits personalizados.',
  },
  {
    icon: Gamepad2,
    title: 'Quem ama um tema específico',
    text: 'Geek, gamer, fitness, profissões e hobbies.',
  },
]

export function TargetAudience() {
  return (
    <section className="section-padding bg-muted/30 border-y border-border/40">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Para todas as idades, gêneros e estilos
          </h2>
          <p className="text-lg text-muted-foreground">
            A Uniqee foi feita para atender pessoas e marcas que querem algo com
            personalidade — sem padrão genérico e sem “mais do mesmo”.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl border border-border/50 hover:shadow-subtle transition-shadow flex flex-col items-center text-center"
            >
              <div className="mb-6 p-4 bg-secondary/10 rounded-full text-secondary">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
