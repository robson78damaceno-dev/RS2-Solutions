import rack1 from '../assets/gallery/rack-1.jpg'
import rack2 from '../assets/gallery/rack-2.jpg'
import cam3 from '../assets/gallery/cam-3.jpg'
import camIp1 from '../assets/gallery/cam-ip1.jpg'
import camIp2 from '../assets/gallery/cam-ip2.jpg'

export const galleryItems = [
  {
    id: 'rack',
    title: 'Organização de racks',
    description: 'Estrutura organizada para estabilidade e manutenção facilitada.',
    category: 'Infraestrutura',
    image: rack1,
  },
  {
    id: 'cameras',
    title: 'Instalação de câmeras',
    description: 'CFTV com cobertura estratégica e acesso remoto.',
    category: 'CFTV',
    image: camIp1,
  },
  {
    id: 'cabeamento',
    title: 'Cabeamento estruturado',
    description: 'Passagem e organização de cabos para redes corporativas.',
    category: 'Redes',
    image: camIp2,
  },
  {
    id: 'equipamentos',
    title: 'Equipamentos instalados',
    description: 'Switches, roteadores e dispositivos em operação.',
    category: 'Infraestrutura',
    image: rack2,
  },
  {
    id: 'monitoramento',
    title: 'Monitoramento empresarial',
    description: 'Ambientes protegidos com visão clara e confiável.',
    category: 'CFTV',
    image: cam3,
  },
]
