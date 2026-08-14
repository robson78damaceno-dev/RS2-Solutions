import Button from './Button'
import Container from './Container'
import Reveal from './Reveal'

const stats = [
  { value: '4+', label: 'Áreas de atuação' },
  { value: 'DF', label: 'Atendimento regional' },
  { value: '24/7', label: 'Foco em continuidade' },
]

export default function AboutSection() {
  return (
    <section id="sobre" className="border-y border-border-subtle bg-surface-elevated/40 py-24 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-end">
          <Reveal>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-light">
              Sobre a empresa
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Tecnologia com responsabilidade e padrão empresarial.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
              A RS2 Solutions atua com infraestrutura de TI, redes, suporte empresarial e CFTV.
              Nosso objetivo é entregar estabilidade, organização e segurança para que a tecnologia
              da sua empresa funcione sem surpresas.
            </p>
            <div className="mt-8">
              <Button
                whatsapp
                message="Olá! Quero conhecer melhor a RS2 Solutions e solicitar um orçamento."
              >
                Falar pelo WhatsApp
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-3 gap-4 border-t border-border pt-8 sm:gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs text-text-muted sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
