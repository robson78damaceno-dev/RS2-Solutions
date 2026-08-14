import rack1 from '../assets/gallery/rack-1.jpg'
import rack2 from '../assets/gallery/rack-2.jpg'
import rack02 from '../assets/gallery/rack-02.png'
import rack03 from '../assets/gallery/rack-03.png'
import cam3 from '../assets/gallery/cam-3.jpg'
import camIp1 from '../assets/gallery/cam-ip1.jpg'
import camIp2 from '../assets/gallery/cam-ip2.jpg'
import cftvMonitoramento from '../assets/gallery/cftv-monitoramento.png'

export const galleryItems = [
  {
    id: 'rack',
    title: 'Organização de racks',
    description: 'Estrutura organizada para estabilidade e manutenção facilitada.',
    category: 'Infraestrutura',
    image: rack1,
  },
  {
    id: 'rack-nvr',
    title: 'Rack com switches e NVR',
    description: 'Infraestrutura de rede e gravadores para monitoramento CFTV.',
    category: 'Infraestrutura',
    image: rack02,
  },
  {
    id: 'cameras',
    title: 'Instalação de câmeras',
    description: 'CFTV com cobertura estratégica e acesso remoto.',
    category: 'CFTV',
    image: camIp1,
  },
  {
    id: 'sala-monitoramento',
    title: 'Sala de monitoramento',
    description: 'Central com múltiplas telas e rack de rede em operação.',
    category: 'CFTV',
    image: rack03,
  },
  {
    id: 'cabeamento',
    title: 'Cabeamento estruturado',
    description: 'Passagem e organização de cabos para redes corporativas.',
    category: 'Redes',
    image: camIp2,
  },
  {
    id: 'cftv-central',
    title: 'Central de CFTV',
    description: 'Estação completa de monitoramento com várias câmeras em tempo real.',
    category: 'CFTV',
    image: cftvMonitoramento,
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
