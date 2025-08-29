import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, BarChart3, Users, Zap } from "lucide-react"

const problemsSolutions = [
  {
    problem: "Gestão complexa e demorada",
    solution: "Automatização inteligente",
    icon: Zap,
    description: "Elimine processos manuais com nossa automação avançada que reduz 80% do tempo gasto em tarefas repetitivas.",
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    problem: "Falta de visibilidade dos dados",
    solution: "Dashboards em tempo real",
    icon: BarChart3,
    description: "Tenha insights instantâneos com painéis intuitivos que mostram métricas importantes de forma clara e acionável.",
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    problem: "Colaboração ineficiente",
    solution: "Trabalho em equipe otimizado",
    icon: Users,
    description: "Conecte sua equipe com ferramentas de colaboração que aumentam a produtividade e melhoram a comunicação.",
    color: "from-green-500/20 to-emerald-500/20"
  }
]

export function ProblemsSolutions() {
  return (
    <section className="container mx-auto max-w-screen-xl px-4 py-20 md:py-28">
      <div className="text-center mb-16">
        <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium mb-8">
          💡 Soluções inteligentes
        </div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
          Transforme desafios em{" "}
          <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
            oportunidades
          </span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Nossa plataforma resolve os problemas mais comuns enfrentados por equipes modernas
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-3">
        {problemsSolutions.map((item, index) => (
          <Card key={index} className="group relative overflow-hidden border-0 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm transition-all hover:shadow-2xl hover:-translate-y-1">
            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
            <CardHeader className="relative">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg font-semibold">
                  {item.solution}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="relative space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Resolve:</span>
                <span className="text-destructive font-medium">{item.problem}</span>
              </div>
              <ArrowRight className="h-4 w-4 text-primary mx-auto" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}