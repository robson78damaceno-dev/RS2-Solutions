import { differentials } from '../data/services'
import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'

export default function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="border-y border-border-subtle bg-surface-elevated/70 py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Diferenciais"
            title="Por que empresas escolhem a RS2 Solutions"
            description="Atendimento técnico com postura empresarial, priorizando continuidade e confiança."
          />
        </Reveal>

        <RevealGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item) => {
            const Icon = item.icon
            return (
              <RevealItem key={item.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-light">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{item.description}</p>
                </div>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
