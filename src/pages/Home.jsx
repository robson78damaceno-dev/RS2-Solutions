import Seo from '../components/Seo'
import Hero from '../components/Hero'
import ServicesSection from '../components/ServicesSection'
import DifferentialsSection from '../components/DifferentialsSection'
import ClientsSection from '../components/ClientsSection'
import ContractSection from '../components/ContractSection'
import GallerySection from '../components/GallerySection'
import ContactSection from '../components/ContactSection'

export default function Home() {
  return (
    <>
      <Seo
        title="RS2 Solutions | Infraestrutura, Redes, Suporte e CFTV"
        description="Suporte de informática empresarial, infraestrutura de redes, manutenção de computadores e instalação de câmeras CFTV no Distrito Federal. Solicite um orçamento."
      />
      <Hero />
      <ServicesSection />
      <DifferentialsSection />
      <ClientsSection />
      <ContractSection />
      <GallerySection />
      <ContactSection />
    </>
  )
}
