import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Crown } from "lucide-react"

const plans = [
  {
    name: "Freemium",
    price: "R$ 0",
    period: "/mês",
    description: "Perfeito para começar",
    features: [
      "Até 3 projetos",
      "5GB de armazenamento",
      "Suporte básico por email",
      "Dashboard básico",
      "Exportação em PDF"
    ],
    cta: "Começar grátis",
    popular: false
  },
  {
    name: "Profissional",
    price: "R$ 49",
    period: "/mês",
    description: "Para times que querem mais",
    features: [
      "Projetos ilimitados",
      "100GB de armazenamento",
      "Suporte prioritário",
      "Dashboards avançados",
      "Exportação em múltiplos formatos",
      "Automações avançadas",
      "Integrações via API",
      "Relatórios personalizados"
    ],
    cta: "Começar teste grátis",
    popular: true
  }
]

export function PricingSection() {
  return (
    <section className="container mx-auto max-w-screen-xl px-4 py-20 md:py-28">
      <div className="text-center mb-16">
        <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium mb-8">
          💰 Preços transparentes
        </div>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
          Planos que crescem com{" "}
          <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
            seu negócio
          </span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Comece gratuitamente e evolua conforme suas necessidades
        </p>
      </div>
      
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 max-w-4xl mx-auto">
        {plans.map((plan, index) => (
          <Card key={index} className={`relative overflow-hidden transition-all hover:shadow-2xl ${
            plan.popular 
              ? 'border-primary/50 bg-gradient-to-br from-primary/5 to-primary/10 scale-105 lg:scale-110' 
              : 'hover:-translate-y-1'
          }`}>
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-1 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-4 py-2 text-sm font-medium rounded-full shadow-lg">
                  <Crown className="h-4 w-4" />
                  Mais Popular
                </div>
              </div>
            )}
            
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
              <CardDescription className="text-base">{plan.description}</CardDescription>
              <div className="mt-6">
                <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
                <span className="text-xl text-muted-foreground ml-1">{plan.period}</span>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            
            <CardFooter className="pt-6">
              <Button 
                size="lg"
                className={`w-full shadow-lg ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary' 
                    : ''
                }`}
                variant={plan.popular ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}