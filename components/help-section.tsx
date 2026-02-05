import { Brain, Scale, HelpCircle, Activity, Users, MessageSquare } from "lucide-react"

const helpTopics = [
  {
    icon: Brain,
    title: "Мысли крутятся по кругу",
  },
  {
    icon: Scale,
    title: "Тяжело принять решение",
  },
  {
    icon: HelpCircle,
    title: "Накрывает, но непонятно почему",
  },
  {
    icon: Activity,
    title: "Тревога / напряжение",
  },
  {
    icon: Users,
    title: "Конфликт в отношениях",
  },
  {
    icon: MessageSquare,
    title: "Не с кем поговорить честно",
  },
]

export function HelpSection() {
  return (
    <section className="px-4 py-16 md:py-24 bg-card">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-semibold text-center text-foreground mb-12 md:text-3xl">
          С чем помогает
        </h2>
        
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {helpTopics.map((topic) => (
            <div 
              key={topic.title}
              className="flex items-center gap-4 p-5 rounded-2xl bg-background border border-border/50 transition-shadow hover:shadow-sm"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                <topic.icon className="w-6 h-6 text-accent-foreground" />
              </div>
              <p className="text-foreground font-medium">{topic.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
