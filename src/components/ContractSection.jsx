import Button from './Button'
import Container from './Container'
import Reveal from './Reveal'
import ctaImage from '../assets/gallery/rack-02.png'

export default function ContractSection() {
  return (
    <section id="contrato" className="py-24 sm:py-28">
      <Container>
        <Reveal y={40}>
          <div className="relative overflow-hidden rounded-3xl border border-border">
            <img
              src={ctaImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              aria-hidden
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(115deg, rgba(12,16,23,0.95) 0%, rgba(12,16,23,0.88) 48%, rgba(12,16,23,0.65) 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 60% 80% at 100% 0%, rgba(29,110,245,0.28), transparent 55%)',
              }}
            />

            <div className="relative max-w-2xl px-7 py-14 sm:px-12 sm:py-16 lg:px-16">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-light">
                Contrato mensal
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Tenha suporte de TI quando sua empresa precisar
              </h2>
              <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
                Evite paradas e problemas inesperados. Tenha uma equipe preparada para cuidar da
                tecnologia da sua empresa com prevenção, atendimento remoto e visitas técnicas.
              </p>
              <div className="mt-8">
                <Button
                  whatsapp
                  message="Olá! Gostaria de solicitar uma proposta de contrato mensal de suporte TI."
                >
                  Solicitar proposta
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
