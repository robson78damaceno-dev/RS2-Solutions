import Button from '../components/Button'
import Container from '../components/Container'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Página não encontrada | RS2 Solutions"
        description="A página solicitada não existe. Volte ao início ou solicite um orçamento."
      />
      <section className="flex min-h-[70vh] items-center pt-24">
        <Container className="text-center">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent-light">
            404
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white">
            Página não encontrada
          </h1>
          <p className="mx-auto mt-4 max-w-md text-text-muted">
            O endereço acessado não existe ou foi movido.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/">Voltar ao início</Button>
            <Button variant="outline" to="/contato">
              Ir para contato
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
