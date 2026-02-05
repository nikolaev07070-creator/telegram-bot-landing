import { Button } from "@/components/ui/button"
import { MessageCircle, Send, Lightbulb } from "lucide-react"
import Link from "next/link"

const steps = [
  {
    icon: MessageCircle,
    number: "1",
    title: "Переходишь в Telegram",
  },
  {
    icon: Send,
    number: "2",
    title: "Пишешь, что происходит",
  },
  {
    icon: Lightbulb,
    number: "3",
    title: "Получаешь вопросы и ясность",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-4 py-16 md:py-24 scroll-mt-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-semibold text-center text-foreground mb-12 md:text-3xl">
          Как это работает
        </h2>
        
        <div className="grid gap-8 md:grid-cols-3 mb-12">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="relative w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-5">
                <step.icon className="w-8 h-8 text-accent-foreground" />
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center">
                  {step.number}
                </div>
              </div>
              <p className="text-foreground font-medium text-lg">
                {step.title}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            asChild 
            size="lg" 
            className="h-14 px-8 text-base font-medium rounded-xl shadow-sm hover:shadow-md transition-shadow"
          >
            <Link href="https://t.me/vladimir_mentor_bot" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              Открыть Наставника
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
