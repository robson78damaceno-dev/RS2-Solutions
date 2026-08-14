import methodImage from '../assets/gallery/rack-03.png'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const points = [
  'Diagnóstico do ambiente e da infraestrutura atual',
  'Planejamento de redes, racks e pontos de CFTV',
  'Execução organizada com documentação básica',
  'Configuração, testes e orientação à equipe',
  'Suporte contínuo quando a empresa precisar',
]

export default function MethodSection() {
  return (
    <section id="metodo" className="py-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              className="mb-8"
              eyebrow="Método de trabalho"
              title="Não basta instalar equipamentos. É preciso entregar estabilidade."
              description="Cada projeto é pensado para reduzir falhas, organizar a infraestrutura e facilitar a manutenção no dia a dia."
            />
            <ul className="space-y-4">
              {points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-text-muted sm:text-base">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-2xl border border-border">
              <img
                src={methodImage}
                alt="Sala de monitoramento e infraestrutura instalada"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(12,16,23,0.75) 0%, transparent 45%)',
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
                  Padrão profissional
                </p>
                <p className="mt-1 text-sm text-white">Infraestrutura organizada e monitorável</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
