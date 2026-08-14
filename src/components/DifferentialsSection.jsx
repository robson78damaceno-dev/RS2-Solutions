import { differentials } from '../data/services'
import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'

export default function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="border-y border-border-subtle bg-surface-elevated/60 py-24 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Diferenciais"
            title="Por que empresas escolhem a RS2 Solutions"
            description="Atendimento técnico com postura empresarial, priorizando continuidade, organização e confiança."
          />
        </Reveal>

        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item, index) => {
            const Icon = item.icon
            return (
              <RevealItem key={item.title} className="relative pt-2">
                <span className="mb-5 block font-display text-xs font-semibold tracking-[0.2em] text-accent-light/70">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent-light">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.description}</p>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
