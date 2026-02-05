import { Target, LayoutGrid, Shield } from "lucide-react"

const reasons = [
  {
    icon: Target,
    title: "Вопросы по делу",
    description: "Без лишних слов и общих фраз",
  },
  {
    icon: LayoutGrid,
    title: "Помогает структурировать",
    description: "Мысли, шаги и варианты — по полочкам",
  },
  {
    icon: Shield,
    title: "Поддержка без осуждения",
    description: "Здесь не давят и не оценивают",
  },
]

export function WhyItWorksSection() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-semibold text-center text-foreground mb-12 md:text-3xl">
          Почему это работает
        </h2>
        
        <div className="grid gap-6 md:grid-cols-3">
          {reasons.map((reason) => (
            <div 
              key={reason.title}
              className="p-6 rounded-2xl bg-card border border-border/50 shadow-sm text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mx-auto mb-5">
                <reason.icon className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {reason.title}
              </h3>
              <p className="text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
