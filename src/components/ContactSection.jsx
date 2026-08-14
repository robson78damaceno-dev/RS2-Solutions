import Button from './Button'
import ContactForm from './ContactForm'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { getWhatsAppNumber, getWhatsAppUrl } from '../utils/whatsapp'

function formatPhone(number) {
  const digits = number.replace(/\D/g, '')
  if (digits.length === 13) {
    return `(${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`
  }
  return number
}

export default function ContactSection() {
  const phone = formatPhone(getWhatsAppNumber())

  return (
    <section id="contato" className="py-24 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Contato"
              title="Vamos estruturar a TI da sua empresa?"
              description="Preencha o formulário ou fale direto pelo WhatsApp. Atendimento para empresas no DF e Entorno."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                whatsapp
                message="Olá! Prefiro falar pelo WhatsApp sobre um orçamento."
              >
                WhatsApp
              </Button>
              <Button variant="outline" to="/contato">
                Página de contato
              </Button>
            </div>
            <a
              href={getWhatsAppUrl('Olá! Vim pelo site da RS2 Solutions.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-sm text-text-muted transition-colors hover:text-white"
            >
              Telefone: <span className="text-accent-light">{phone}</span>
            </a>
          </Reveal>

          <Reveal delay={0.12} y={40}>
            <div className="rounded-2xl border border-border bg-surface-elevated/80 p-6 backdrop-blur-sm sm:p-8">
              <h3 className="mb-6 font-display text-xl font-semibold text-white">
                Solicitar orçamento
              </h3>
              <ContactForm compact />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
