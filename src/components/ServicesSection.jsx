import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'

export default function ServicesSection() {
  return (
    <section id="servicos" className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Serviços"
            title="Soluções de TI pensadas para o dia a dia da sua empresa"
            description="Do suporte técnico à infraestrutura de redes e CFTV — atendimento profissional com foco em estabilidade, organização e segurança."
          />
        </Reveal>

        <RevealGroup className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <RevealItem
                key={service.id}
                as="article"
                className="group bg-surface-elevated p-7 transition-colors hover:bg-surface-muted sm:p-9"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-light">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <Link
                    to={`/servicos#${service.slug}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-subtle transition-all group-hover:border-accent/40 group-hover:text-accent-light"
                    aria-label={`Ver detalhes de ${service.shortTitle}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {service.shortTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5">
                  {service.items.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-light" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
