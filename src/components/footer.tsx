import { Instagram, Mail, Zap } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto max-w-screen-xl px-4 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center space-y-4 md:items-start">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 shadow-sm">
                <Zap className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">Starter SaaS</span>
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-left max-w-xs">
              Transformando a gestão empresarial com automação inteligente.
            </p>
          </div>
          
          <div className="flex flex-col items-center space-y-4 md:items-end">
            <div className="flex items-center space-x-6 text-sm">
              <Link 
                href="/termos" 
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                Termos de Uso
              </Link>
              <Link 
                href="/privacidade" 
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                Política de Privacidade
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <a 
                href="mailto:contato@startersaas.com" 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a 
                href="https://instagram.com/startersaas" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Starter SaaS. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}