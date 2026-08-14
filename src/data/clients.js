import frangoNoPote from '../assets/clients/frango-no-pote.jpg'
import colegioRenascenca from '../assets/clients/colegio-renascenca.webp'
import abratel from '../assets/clients/abratel.png'
import nasserEmporioArabe from '../assets/clients/nasser-emporio-arabe.png'

export const clients = [
  {
    id: 'frango-no-pote',
    name: 'Frango no Pote',
    description:
      'Instalação de câmeras CFTV, suporte de rede e manutenção de TI para manter a operação do negócio estável e segura.',
    image: frangoNoPote,
  },
  {
    id: 'colegio-renascenca',
    name: 'Colégio Renascença',
    description: 'Infraestrutura e suporte tecnológico em ambiente educacional.',
    image: colegioRenascenca,
  },
  {
    id: 'abratel',
    name: 'ABRATEL',
    description: 'Suporte de TI e infraestrutura tecnológica para operação institucional.',
    image: abratel,
    fill: 'cover',
  },
  {
    id: 'nasser-emporio-arabe',
    name: 'Nasser Empório Árabe',
    description: 'Infraestrutura de rede, suporte técnico e soluções de TI para o comércio.',
    image: nasserEmporioArabe,
    fill: 'cover',
    objectPosition: 'center',
  },
]
