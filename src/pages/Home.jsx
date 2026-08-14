import Seo from '../components/Seo'
import Hero from '../components/Hero'
import ServicesSection from '../components/ServicesSection'
import MethodSection from '../components/MethodSection'
import DifferentialsSection from '../components/DifferentialsSection'
import ProcessSection from '../components/ProcessSection'
import ClientsSection from '../components/ClientsSection'
import GallerySection from '../components/GallerySection'
import ContractSection from '../components/ContractSection'
import AboutSection from '../components/AboutSection'
import FaqSection from '../components/FaqSection'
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
      <MethodSection />
      <DifferentialsSection />
      <ProcessSection />
      <ClientsSection />
      <GallerySection />
      <ContractSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </>
  )
}
