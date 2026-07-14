import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'

export default function ServicesSection() {
  return (
    <section id="servicos" className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Serviços"
            title="Soluções de TI para o dia a dia da sua empresa"
            description="Do suporte técnico à infraestrutura de redes e CFTV — atendimento profissional com foco em estabilidade e segurança."
          />
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <RevealItem
                key={service.id}
                as="article"
                className="group border border-border bg-surface-elevated p-6 transition-colors hover:border-accent/50 sm:p-7"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent-light">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{service.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-text-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/servicos#${service.slug}`}
                  className="mt-6 inline-block text-sm font-medium text-accent-light hover:text-white"
                >
                  Ver detalhes →
                </Link>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
