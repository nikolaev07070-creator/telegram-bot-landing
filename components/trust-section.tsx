import { Lock, MessageSquareHeart, AlertCircle } from "lucide-react"

const trustPoints = [
  {
    icon: Lock,
    text: "Конфиденциально — сообщения не публикуются",
  },
  {
    icon: MessageSquareHeart,
    text: "Можно говорить прямо — здесь не судят",
  },
  {
    icon: AlertCircle,
    text: "Если есть риск для жизни или здоровья — важно обратиться к специалистам",
  },
]

export function TrustSection() {
  return (
    <section className="px-4 py-16 md:py-24 bg-card">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-semibold text-center text-foreground mb-10 md:text-3xl">
          Доверие и безопасность
        </h2>
        
        <div className="p-6 md:p-8 rounded-2xl bg-background border border-border/50 shadow-sm">
          <ul className="space-y-5">
            {trustPoints.map((point) => (
              <li key={point.text} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent flex items-center justify-center mt-0.5">
                  <point.icon className="w-5 h-5 text-accent-foreground" />
                </div>
                <p className="text-foreground leading-relaxed pt-2">
                  {point.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
