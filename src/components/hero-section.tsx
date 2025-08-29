import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="container mx-auto max-w-screen-xl px-4 py-20 md:py-28 lg:py-32">
      <div className="text-center">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium">
            ✨ Transforme sua gestão hoje mesmo
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Automatize, simplifique e{" "}
            <span className="bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">
              acelere
            </span>{" "}
            seu negócio
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
            A plataforma completa que elimina processos manuais e oferece insights em tempo real para impulsionar seu crescimento.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="shadow-lg">
              Começar gratuitamente
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Play className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
              Assistir demo
            </Button>
          </div>
        </div>
        
        <div className="mt-16 flex justify-center">
          <div className="relative w-full max-w-5xl">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20 blur-3xl" />
            <div className="relative aspect-video overflow-hidden rounded-2xl border bg-card/50 backdrop-blur-sm shadow-2xl">
              <iframe
                className="h-full w-full rounded-2xl"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Demo Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}