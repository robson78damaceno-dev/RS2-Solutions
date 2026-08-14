import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'

const steps = [
  {
    title: 'Fale conosco',
    text: 'Entre em contato pelo WhatsApp e conte o que sua empresa precisa.',
  },
  {
    title: 'Avaliação',
    text: 'Analisamos o ambiente, a infraestrutura atual e os pontos críticos.',
  },
  {
    title: 'Proposta',
    text: 'Apresentamos uma solução clara, objetiva e alinhada à sua operação.',
  },
  {
    title: 'Execução',
    text: 'Realizamos instalação, configuração e organização com padrão técnico.',
  },
  {
    title: 'Suporte',
    text: 'Mantemos acompanhamento para reduzir falhas e garantir continuidade.',
  },
]

export default function ProcessSection() {
  return (
    <section id="processo" className="border-y border-border-subtle bg-surface-elevated/50 py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Como funciona"
            title="Do primeiro contato à operação estável"
            description="Um fluxo simples, transparente e pensado para empresas que não podem parar."
          />
        </Reveal>

        <RevealGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {steps.map((step, index) => (
            <RevealItem key={step.title} className="relative">
              <span className="font-display text-3xl font-semibold text-accent-light/25">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
