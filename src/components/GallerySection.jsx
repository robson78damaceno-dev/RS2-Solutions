import { galleryItems } from '../data/gallery'
import Container from './Container'
import Reveal, { RevealGroup, RevealItem } from './Reveal'
import SectionHeading from './SectionHeading'

export default function GallerySection() {
  return (
    <section
      id="galeria"
      className="border-y border-border-subtle bg-surface-elevated/50 py-24 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Projetos"
            title="Trabalhos realizados"
            description="Racks, CFTV, salas de monitoramento e infraestrutura de rede em ambientes reais."
          />
        </Reveal>

        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <RevealItem
              key={item.id}
              as="figure"
              className={`group relative overflow-hidden rounded-2xl border border-border bg-surface ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden bg-surface-muted ${
                  index === 0 ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[28rem]' : 'aspect-[4/3]'
                }`}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(12,16,23,0.92) 0%, rgba(12,16,23,0.2) 45%, transparent 70%)',
                  }}
                />
                <figcaption className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-light">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">{item.description}</p>
                </figcaption>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
