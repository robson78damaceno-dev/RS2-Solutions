import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'
import { clients } from '../data/clients'

export default function ClientsSection() {
  return (
    <section id="clientes" className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Clientes"
            title="Empresas que confiam na RS2 Solutions"
            description="Atendimento em ambientes comerciais, educacionais e institucionais com foco em estabilidade e suporte contínuo."
            align="center"
          />
        </Reveal>

        <RevealGroup className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
          {clients.map((client) => {
            const isCover = client.fill === 'cover'

            return (
              <RevealItem
                key={client.id}
                as="article"
                className="overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-colors hover:border-accent/35"
              >
                <div
                  className={
                    isCover
                      ? 'relative aspect-[16/9] overflow-hidden bg-white'
                      : 'flex aspect-[16/9] items-center justify-center bg-white px-4 py-8 sm:px-6 sm:py-10'
                  }
                >
                  <img
                    src={client.image}
                    alt={`Logo ${client.name}`}
                    className={
                      isCover
                        ? 'h-full w-full object-cover'
                        : 'max-h-40 w-full object-contain sm:max-h-48'
                    }
                    style={
                      isCover && client.objectPosition
                        ? { objectPosition: client.objectPosition }
                        : undefined
                    }
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-border-subtle px-5 py-5">
                  <h3 className="font-display text-lg font-semibold text-white">{client.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{client.description}</p>
                </div>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </Container>
    </section>
  )
}
