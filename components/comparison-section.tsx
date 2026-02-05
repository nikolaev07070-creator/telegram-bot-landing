import { Check, X } from "lucide-react"

const isItems = [
  "Спокойный диалог",
  "Вопросы по сути",
  "Ясность в голове",
  "Поддержка без давления",
]

const isNotItems = [
  "Не терапия",
  "Не лечение",
  "Не диагнозы",
  "Не замена специалиста",
]

export function ComparisonSection() {
  return (
    <section className="px-4 py-16 md:py-24 bg-card">
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-6 md:grid-cols-2">
          {/* This is */}
          <div className="p-6 md:p-8 rounded-2xl bg-background border border-border/50">
            <h3 className="text-xl font-semibold text-foreground mb-6">Это</h3>
            <ul className="space-y-4">
              {isItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* This is not */}
          <div className="p-6 md:p-8 rounded-2xl bg-background border border-border/50">
            <h3 className="text-xl font-semibold text-foreground mb-6">Это не</h3>
            <ul className="space-y-4">
              {isNotItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                    <X className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
