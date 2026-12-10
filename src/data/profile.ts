export interface HighlightCard {
  id: string;
  title: string;
  description: string;
  icon: 'home' | 'map' | 'shield' | 'key';
  featured?: boolean;
}

export const brokerProfile = {
  name: 'Heloisa Machado Prudente',
  role: 'Corretora de Imóveis',
  city: 'Caxambu, MG',
  creci: 'CRECI-MG 0043049',
  coverImage: '/heloisa-capa.jpg',
  headline: 'Encontre o imóvel ideal em Caxambu com segurança e atendimento próximo.',
  aboutTitle: 'Sobre Heloisa',
  aboutParagraphs: [
    'Atuando no mercado imobiliário de Caxambu e região, acompanho cada etapa da compra, venda ou avaliação de imóveis com transparência e atenção aos detalhes.',
    'O objetivo é entender o momento de cada família ou investidor para conectar pessoas aos espaços certos, sem burocracia desnecessária.',
  ],
  email: 'heloisamachadocorretora@gmail.com',
  phoneDisplay: '(35) 98853-1464',
  whatsappNumber: '5535988531464',
  whatsappMessage: 'Olá Heloisa, vim pelo seu site e gostaria de conversar sobre imóveis em Caxambu.',
};

export const highlightCards: HighlightCard[] = [
  {
    id: 'atendimento',
    title: 'Atendimento Personalizado',
    description: 'Escuta ativa para filtrar opções que realmente combinam com o seu perfil e orçamento.',
    icon: 'home',
  },
  {
    id: 'regiao',
    title: 'Conhecimento Local',
    description: 'Visão prática dos bairros, potencial de valorização e oportunidades em Caxambu e Circuito das Águas.',
    icon: 'map',
    featured: true,
  },
  {
    id: 'seguranca',
    title: 'Segurança na Negociação',
    description: 'Acompanhamento documental claro do primeiro contato até a assinatura e entrega das chaves.',
    icon: 'shield',
  },
  {
    id: 'compra-venda',
    title: 'Compra, Venda e Avaliação',
    description: 'Assessoria completa tanto para quem busca um novo lar quanto para quem deseja anunciar seu imóvel.',
    icon: 'key',
  },
];

export function getWhatsAppUrl(): string {
  const text = encodeURIComponent(brokerProfile.whatsappMessage);
  return `https://wa.me/${brokerProfile.whatsappNumber}?text=${text}`;
}