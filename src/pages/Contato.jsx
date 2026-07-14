import Button from '../components/Button'
import ContactForm from '../components/ContactForm'
import Container from '../components/Container'
import MotionSection from '../components/MotionSection'
import Seo from '../components/Seo'
import { getWhatsAppNumber } from '../utils/whatsapp'

function formatPhone(number) {
  const digits = number.replace(/\D/g, '')
  if (digits.length === 13) {
    return `(${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`
  }
  return number
}

export default function Contato() {
  const phone = formatPhone(getWhatsAppNumber())

  return (
    <>
      <Seo
        title="Contato | RS2 Solutions — Solicite um orçamento"
        description="Solicite orçamento de suporte de informática empresarial, infraestrutura de redes, manutenção e CFTV. Atendimento no Distrito Federal."
      />

      <section className="border-b border-border-subtle pt-28 pb-16 sm:pt-32 sm:pb-20">
        <Container>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
            Contato
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Vamos conversar sobre a TI da sua empresa
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Preencha o formulário ou chame no WhatsApp {phone}. Resposta rápida para orçamentos e
            contratos de suporte.
          </p>
          <div className="mt-8">
            <Button
              whatsapp
              message="Olá! Gostaria de falar sobre um orçamento com a RS2 Solutions."
            >
              Abrir WhatsApp
            </Button>
          </div>
        </Container>
      </section>

      <MotionSection className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl border border-border bg-surface-elevated p-6 sm:p-10">
            <h2 className="mb-6 font-display text-2xl font-semibold text-white">
              Formulário de orçamento
            </h2>
            <ContactForm />
          </div>
        </Container>
      </MotionSection>
    </>
  )
}
