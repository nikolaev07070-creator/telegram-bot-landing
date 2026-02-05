"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="px-4 pt-12 pb-20 md:pt-20 md:pb-32">
      <div className="mx-auto max-w-4xl">
        <div className="space-y-8">
          <div className="space-y-5">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              Когда внутри каша и некому сказать
            </h1>
            <div className="space-y-3">
              <p className="text-lg leading-loose text-muted-foreground md:text-xl md:leading-loose text-pretty">
                Честный диалог, который помогает разложить мысли<br />
                и понять, что делать дальше.
              </p>
              <p className="text-lg leading-loose text-muted-foreground md:text-xl md:leading-loose text-pretty">
                Без осуждения. Без моралей. Без давления.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center mt-6">
            <Button 
              asChild 
              size="lg" 
              className="h-16 px-10 text-lg font-medium rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <Link href="https://t.me/vladimir_mentor_bot" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Получить поддержку сейчас
              </Link>
            </Button>
            <Link 
              href="#how-it-works" 
              className="text-xs text-muted-foreground/60 hover:text-muted-foreground/80 hover:underline transition-colors text-center sm:text-left py-2"
            >
              Как это работает
            </Link>
          </div>

          <p className="text-base leading-relaxed text-muted-foreground mt-4">
            Можно писать что угодно · Без регистрации · Конфиденциально
          </p>
        </div>
      </div>
    </section>
  )
}
