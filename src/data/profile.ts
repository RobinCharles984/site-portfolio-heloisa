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
  agency: 'Maria Helena Imóveis',
  city: 'Caxambu, MG',
  creci: 'CRECI-MG 0043049',
  coverImage: '/heloisa-capa.jpg',
  headline:
    'Corretora na Maria Helena Imóveis. Encontre o imóvel ideal em Caxambu com segurança e atendimento próximo.',
  aboutTitle: 'Sobre Heloisa',
  aboutParagraphs: [
    'Como corretora de imóveis na Maria Helena Imóveis, em Caxambu, acompanho cada etapa da compra, venda ou avaliação com transparência e atenção aos detalhes.',
    'Unindo atendimento próximo à estrutura e credibilidade da Maria Helena Imóveis, meu objetivo é conectar famílias e investidores aos espaços certos sem burocracia desnecessária.',
  ],
  email: 'heloisamachadocorretora@gmail.com',
  phoneDisplay: '(35) 98853-1464',
  whatsappNumber: '5535988531464',
  whatsappMessage:
    'Olá Heloisa, vim pelo seu portfólio e gostaria de conversar sobre imóveis pela Maria Helena Imóveis em Caxambu.',
};

export const highlightCards: HighlightCard[] = [
  {
    id: 'atendimento',
    title: 'Atendimento Personalizado',
    description: 'Escuta ativa para filtrar opções que realmente combinam com o seu perfil e orçamento.',
    icon: 'home',
  },
  {
    id: 'imobiliaria',
    title: 'Maria Helena Imóveis',
    description: 'Atuação respaldada pela estrutura, carteira selecionada e credibilidade da Maria Helena Imóveis em Caxambu.',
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