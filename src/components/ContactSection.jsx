import { Link } from 'react-router-dom'
import Button from './Button'
import ContactForm from './ContactForm'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function ContactSection() {
  return (
    <section id="contato" className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Contato"
              title="Solicite um orçamento"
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
            <p className="mt-6 text-sm text-text-subtle">
              Também atendemos demandas de{' '}
              <Link to="/servicos" className="text-accent-light hover:text-white">
                suporte de informática empresarial
              </Link>
              ,{' '}
              <span className="text-text-muted">instalação de câmeras CFTV</span>,{' '}
              <span className="text-text-muted">manutenção de computadores</span> e{' '}
              <span className="text-text-muted">infraestrutura de redes</span>.
            </p>
          </Reveal>

          <Reveal delay={0.15} y={40}>
            <div className="border border-border bg-surface-elevated p-6 sm:p-8">
              <ContactForm compact />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
