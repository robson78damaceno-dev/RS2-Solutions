import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'
import { clients } from '../data/clients'

export default function ClientsSection() {
  return (
    <section id="clientes" className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Clientes"
            title="Empresas que confiam na RS2 Solutions"
            description="Atendimento em ambientes comerciais e educacionais com foco em estabilidade e suporte contínuo."
            align="center"
          />
        </Reveal>

        <RevealGroup className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {clients.map((client) => (
            <RevealItem
              key={client.id}
              as="article"
              className="overflow-hidden border border-border bg-surface-elevated transition-colors hover:border-accent/40"
            >
              <div className="flex aspect-[16/10] items-center justify-center bg-white px-8 py-6">
                <img
                  src={client.image}
                  alt={`Logo ${client.name}`}
                  className="max-h-28 w-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-border-subtle px-5 py-4">
                <h3 className="font-display text-lg font-semibold text-white">{client.name}</h3>
                <p className="mt-1 text-sm text-text-muted">{client.description}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
