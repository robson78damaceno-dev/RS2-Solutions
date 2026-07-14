import { Server } from 'lucide-react'
import { galleryItems } from '../data/gallery'
import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'

export default function GallerySection() {
  return (
    <section
      id="galeria"
      className="border-y border-border-subtle bg-surface-elevated/70 py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Galeria"
            title="Trabalhos realizados"
            description="Organização de racks, instalação de câmeras CFTV e infraestrutura de rede em ambientes reais."
          />
        </Reveal>

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <RevealItem
              key={item.id}
              as="figure"
              className="group overflow-hidden border border-border bg-surface"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                    style={{
                      background:
                        'linear-gradient(160deg, rgba(37,99,235,0.18) 0%, #111114 60%, #0a0a0b 100%)',
                    }}
                  >
                    <Server className="h-10 w-10 text-accent-light/80" aria-hidden />
                    <span className="rounded border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-text-subtle">
                      Foto em breve
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="border-t border-border-subtle p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-light">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-text-muted">{item.description}</p>
              </figcaption>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
