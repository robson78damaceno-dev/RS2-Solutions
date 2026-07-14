import Button from './Button'
import Container from './Container'
import Reveal from './Reveal'

export default function ContractSection() {
  return (
    <section id="contrato" className="py-20 sm:py-24">
      <Container>
        <Reveal y={48}>
          <div className="relative overflow-hidden border border-border bg-surface-muted px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{
                background:
                  'radial-gradient(ellipse 70% 80% at 100% 0%, rgba(37,99,235,0.28), transparent 55%)',
              }}
            />
            <div className="relative max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
                Contrato mensal
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Tenha suporte de TI quando sua empresa precisar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                Evite paradas e problemas inesperados. Tenha uma equipe preparada para cuidar da
                tecnologia da sua empresa.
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
