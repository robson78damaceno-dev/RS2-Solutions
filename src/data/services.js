import {
  Monitor,
  Network,
  Camera,
  Handshake,
  Zap,
  Settings2,
  ShieldCheck,
  Wrench,
  Building2,
  Lock,
} from 'lucide-react'

export const services = [
  {
    id: 'suporte',
    slug: 'suporte-manutencao',
    title: 'Suporte e Manutenção de Computadores',
    shortTitle: 'Suporte e Manutenção',
    description:
      'Manutenção preventiva e corretiva para manter os equipamentos da sua empresa estáveis e produtivos.',
    icon: Monitor,
    items: [
      'Manutenção preventiva',
      'Limpeza interna dos equipamentos',
      'Troca de pasta térmica',
      'Formatação e configuração',
      'Correção de problemas de hardware e software',
    ],
  },
  {
    id: 'redes',
    slug: 'infraestrutura-redes',
    title: 'Infraestrutura de Redes',
    shortTitle: 'Infraestrutura de Redes',
    description:
      'Projetos e implantação de redes corporativas com organização, desempenho e segurança.',
    icon: Network,
    items: [
      'Cabeamento estruturado',
      'Organização de rack',
      'Configuração de switches e roteadores',
      'Redes corporativas',
      'Wi-Fi empresarial',
    ],
  },
  {
    id: 'cftv',
    slug: 'cftv-seguranca',
    title: 'CFTV e Segurança Eletrônica',
    shortTitle: 'CFTV e Segurança',
    description:
      'Instalação e configuração de sistemas de monitoramento para proteção do seu negócio.',
    icon: Camera,
    items: [
      'Instalação de câmeras',
      'Configuração DVR/NVR',
      'Acesso remoto',
      'Ajustes e manutenção',
      'Monitoramento empresarial',
    ],
  },
  {
    id: 'contratos',
    slug: 'contratos-suporte',
    title: 'Contratos de Suporte TI',
    shortTitle: 'Contratos de Suporte',
    description:
      'Suporte contínuo com atendimento remoto e visitas técnicas para empresas que não podem parar.',
    icon: Handshake,
    items: [
      'Atendimento remoto',
      'Visitas técnicas',
      'Manutenção preventiva',
      'Suporte contínuo para empresas',
    ],
  },
]

export const differentials = [
  {
    title: 'Atendimento rápido',
    description: 'Resposta ágil para reduzir o tempo de indisponibilidade da sua operação.',
    icon: Zap,
  },
  {
    title: 'Soluções personalizadas',
    description: 'Cada empresa recebe um plano alinhado à sua realidade e infraestrutura.',
    icon: Settings2,
  },
  {
    title: 'Redução de problemas técnicos',
    description: 'Diagnóstico correto e correções que evitam reincidência de falhas.',
    icon: ShieldCheck,
  },
  {
    title: 'Manutenção preventiva',
    description: 'Ações planejadas para antecipar falhas antes que afetem o negócio.',
    icon: Wrench,
  },
  {
    title: 'Experiência empresarial',
    description: 'Atuação em ambientes corporativos com foco em estabilidade e organização.',
    icon: Building2,
  },
  {
    title: 'Segurança e confiabilidade',
    description: 'Práticas seguras em redes, equipamentos e sistemas de monitoramento.',
    icon: Lock,
  },
]

export const serviceOptions = [
  'Suporte e Manutenção de Computadores',
  'Infraestrutura de Redes',
  'CFTV e Segurança Eletrônica',
  'Contratos de Suporte TI',
  'Outro / Consultoria',
]

export const navLinks = [
  { label: 'Início', to: '/' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Contato', to: '/contato' },
]
