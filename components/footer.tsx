import Link from "next/link"

export function Footer() {
  return (
    <footer className="px-4 py-12 md:py-16 bg-card border-t border-border/50">
      <div className="mx-auto max-w-5xl">
        <p className="text-center text-sm text-muted-foreground mb-6">
          Сервис информационной поддержки.<br />
          Не является медицинской или психологической помощью.
        </p>
        
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Наставник © 2026
          </p>
          
          <div className="flex items-center gap-4">
            <Link 
              href="#" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Политика
            </Link>
            <span className="text-muted-foreground/50">·</span>
            <Link 
              href="#" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Оферта
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
