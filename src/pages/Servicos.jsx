import { useEffect } from 'react'
import { Check } from 'lucide-react'
import Button from '../components/Button'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { services } from '../data/services'

export default function Servicos() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1)
      const el = document.getElementById(id)
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      }
    }
  }, [])

  return (
    <>
      <Seo
        title="Serviços | RS2 Solutions — Redes, Suporte, CFTV e Contratos"
        description="Conheça os serviços de suporte de informática empresarial, infraestrutura de redes, manutenção de computadores e instalação de câmeras CFTV."
      />

      <section className="border-b border-border-subtle pt-28 pb-16 sm:pt-32 sm:pb-20">
        <Container>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
            Serviços
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Soluções completas em infraestrutura e suporte de TI
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Manutenção de computadores, redes corporativas, CFTV e contratos de suporte contínuo
            para empresas no DF e Entorno.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="space-y-16">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.id} delay={index * 0.05}>
                <article
                  id={service.slug}
                  className="scroll-mt-24 grid gap-8 border-b border-border-subtle pb-16 last:border-0 last:pb-0 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent-soft text-accent-light">
                      <Icon className="h-6 w-6" aria-hidden />
                    </div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-subtle">
                      0{index + 1}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                      {service.description}
                    </p>
                  </div>
                  <div className="lg:col-span-7">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 border border-border bg-surface-elevated px-4 py-3 text-sm text-text-muted"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-light"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Button
                        whatsapp
                        message={`Olá! Tenho interesse no serviço: ${service.title}.`}
                      >
                        Orçamento para este serviço
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </Container>
      </section>
    </>
  )
}
