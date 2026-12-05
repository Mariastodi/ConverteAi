const data = {
  heroVideoUrl: '/converteai.mp4?v=2',
  pixKey: 'convertosocial@gmail.com',
  donationEvent: {
    dateTime: '2026-12-12',
    deadlineLabel: 'Recebimento até',
    month: 'Dezembro',
    day: '12',
    weekday: 'Sábado',
    needs: [
      {
        title: 'Ventilador de parede',
        description: 'Mais conforto e bem-estar para o espaço.',
        image: '/items/ventilador-parede.jpg',
      },
      {
        title: 'Berço',
        description: 'Um lugar seguro e acolhedor para o bebê.',
        image: '/items/berco-portatil.webp',
      },
      {
        title: 'Cadeira de balanço para bebê',
        description: 'Aconchego para os momentos de cuidado.',
        image: '/items/cadeira-balanco-bebe.jpg',
      },
      {
        title: 'Fórmula Nestogeno 1',
        description: 'Para bebês de 0 a 6 meses.',
        image: '/items/nestogeno-1-0-a-6-meses.webp',
      },
      {
        title: 'Fórmula Nestogeno 2',
        description: 'Para bebês de 6 a 12 meses.',
        image: '/items/nestogeno-2-6-a-12-meses.jpg',
        imageZoom: true,
      },
    ],
  },
  institution: {
    name: 'Casa do Menor São Miguel Arcanjo Brasil',
    logo: '/casa-do-menor.png',
    description: 'A Casa do Menor São Miguel Arcanjo Brasil é uma fundação sem fins lucrativos que atua em Fortaleza no acolhimento institucional, na proteção integral, no cuidado diário e na garantia dos direitos de bebês, crianças e adolescentes em situação de vulnerabilidade. Oferece um lar seguro, afeto e acompanhamento especializado enquanto suas histórias são reconstruídas.',
  },
  navLinks: [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Como participar', href: '#acoes' },
    { label: 'Doar', href: '#doacoes' },
    { label: 'Parceiros', href: '#parceiros' },
    { label: 'Contato', href: '#participe' },
  ],
  waysToHelp: [
    {
      number: '01',
      type: 'donation',
      title: 'Doe itens ou via PIX',
      description: 'Contribua com os itens prioritários da campanha ou com qualquer valor até o dia 12 de dezembro.',
      action: 'Ver formas de doar',
      href: '#doacoes',
    },
    {
      number: '02',
      type: 'partner',
      title: 'Seja um ponto ou parceiro',
      description: 'Apoie como empresa, coletivo ou ponto de recebimento para multiplicar o alcance das doações.',
      action: 'Quero ser parceiro',
      href: '#participe',
    },
    {
      number: '03',
      type: 'share',
      title: 'Compartilhe a corrente',
      description: 'Divulgue a campanha para amigos e familiares que tenham roupas, brinquedos ou itens infantis em bom estado.',
      action: 'Compartilhar campanha',
      shareText: 'Vamos apoiar a campanha da Casa do Menor São Miguel Arcanjo Brasil? Conheça e contribua:',
    },
  ],
  partners: [
    {
      name: 'Artfy',
      handle: '@artfyshop',
      href: 'https://www.instagram.com/artfyshop/',
      logo: '/partners/artfy.jpg',
    },
    {
      name: 'Lembre-se',
      handle: '@lembrese.momentos',
      href: 'https://www.instagram.com/lembrese.momentos/',
      logo: '/partners/lembrese-momentos.jpg',
    },
  ],
};

export default data;
