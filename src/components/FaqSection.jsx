import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const faqs = [
  {
    q: 'Quais serviços a RS2 Solutions oferece?',
    a: 'Atuamos com suporte e manutenção de computadores, infraestrutura de redes, instalação e configuração de CFTV, organização de racks e contratos de suporte contínuo para empresas.',
  },
  {
    q: 'Vocês atendem apenas empresas?',
    a: 'Nosso foco é atendimento empresarial, mas também avaliamos demandas comerciais e institucionais conforme a necessidade do projeto.',
  },
  {
    q: 'Como funciona o contrato mensal de suporte?',
    a: 'O contrato inclui atendimento remoto, visitas técnicas quando necessário e ações preventivas para reduzir falhas e manter a operação mais estável.',
  },
  {
    q: 'Posso acessar as câmeras pelo celular?',
    a: 'Sim, em sistemas compatíveis. Configuramos o acesso remoto para visualização pelo celular, de acordo com o equipamento e a conexão do local.',
  },
  {
    q: 'Vocês fazem organização de rack e cabeamento?',
    a: 'Sim. Realizamos organização de racks, cabeamento estruturado, configuração de switches/roteadores e padronização da infraestrutura de rede.',
  },
  {
    q: 'Como solicito um orçamento?',
    a: 'Pelo WhatsApp ou pelo formulário do site. Descreva a necessidade e retornamos com as próximas etapas para avaliação e proposta.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-24 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              className="mb-0"
              eyebrow="Dúvidas"
              title="Perguntas frequentes"
              description="Respostas objetivas para ajudar sua empresa a entender o processo antes de solicitar um orçamento."
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((item, index) => {
                const open = openIndex === index
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      aria-expanded={open}
                      onClick={() => setOpenIndex(open ? -1 : index)}
                    >
                      <span className="font-display text-base font-semibold text-white sm:text-lg">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-accent-light transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden
                      />
                    </button>
                    {open && (
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-text-muted sm:text-base">
                        {item.a}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
