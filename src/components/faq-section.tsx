const faqs = [
  {
    question: "Como funciona o período de teste gratuito?",
    answer: "Oferecemos 14 dias de teste gratuito do plano Profissional. Não é necessário cartão de crédito e você pode cancelar a qualquer momento."
  },
  {
    question: "Posso alterar meu plano a qualquer momento?",
    answer: "Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. As mudanças são aplicadas imediatamente e o faturamento é ajustado proporcionalmente."
  },
  {
    question: "Os dados são seguros na plataforma?",
    answer: "Absolutamente. Utilizamos criptografia de ponta a ponta, backup automático e seguimos os mais rigorosos padrões de segurança da indústria, incluindo conformidade com a LGPD."
  },
  {
    question: "Existe suporte técnico disponível?",
    answer: "Sim! Oferecemos suporte por email para todos os usuários. Clientes do plano Profissional têm acesso a suporte prioritário com tempo de resposta de até 4 horas."
  },
  {
    question: "Posso integrar com outras ferramentas?",
    answer: "O plano Profissional inclui acesso completo à nossa API e integrações nativas com as principais ferramentas do mercado como Slack, Zapier, e muito mais."
  }
]

export function FAQSection() {
  return (
    <section className="container mx-auto max-w-screen-xl px-4 py-20 md:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium mb-8">
            ❓ Dúvidas frequentes
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
            Perguntas{" "}
            <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              frequentes
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Encontre respostas para as dúvidas mais comuns sobre nossa plataforma
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="overflow-hidden rounded-lg border bg-card shadow-sm">
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-3">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}