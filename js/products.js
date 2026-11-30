/**
 * PreçoFácil Marketplace - Catálogo de Produtos e Lojas (Demonstração)
 * Contém mais de 30 produtos detalhados em 11 categorias comerciais
 */

const STORES = [
  { id: 'magalu', name: 'Magazine Luiza', logo: '🏬', rating: 4.8, shippingTime: '2 a 4 dias úteis', badge: 'Confiável' },
  { id: 'amazon', name: 'Amazon Brasil', logo: '📦', rating: 4.9, shippingTime: '1 a 2 dias úteis', badge: 'Prime' },
  { id: 'kabum', name: 'KaBuM!', logo: '⚡', rating: 4.7, shippingTime: '2 a 5 dias úteis', badge: 'Especialista' },
  { id: 'mercadolivre', name: 'Mercado Livre', logo: '🤝', rating: 4.8, shippingTime: 'Chega amanhã', badge: 'Full' },
  { id: 'casasbahia', name: 'Casas Bahia', logo: '🏠', rating: 4.6, shippingTime: '3 a 6 dias úteis', badge: 'Tradicional' },
  { id: 'fastshop', name: 'Fast Shop', logo: '✨', rating: 4.9, shippingTime: '1 a 3 dias úteis', badge: 'Premium' }
];

const CATEGORIES = [
  { id: 'celulares', name: 'Celulares', icon: 'fa-mobile-screen-button' },
  { id: 'informatica', name: 'Informática', icon: 'fa-laptop' },
  { id: 'tvs', name: 'TVs', icon: 'fa-tv' },
  { id: 'eletrodomesticos', name: 'Eletrodomésticos', icon: 'fa-kitchen-set' },
  { id: 'eletroportateis', name: 'Eletroportáteis', icon: 'fa-blender' },
  { id: 'games', name: 'Games', icon: 'fa-gamepad' },
  { id: 'audio', name: 'Áudio', icon: 'fa-headphones' },
  { id: 'casa', name: 'Casa e Decoração', icon: 'fa-couch' },
  { id: 'moda', name: 'Moda', icon: 'fa-shirt' },
  { id: 'beleza', name: 'Beleza', icon: 'fa-spray-can-sparkles' },
  { id: 'esportes', name: 'Esportes', icon: 'fa-dumbbell' }
];

const PRODUCTS = [
  // --- CELULARES ---
  {
    id: 1,
    name: 'Smartphone Samsung Galaxy S24 Ultra 5G 256GB Cinza Titânio',
    shortName: 'Samsung Galaxy S24 Ultra 256GB',
    category: 'celulares',
    brand: 'Samsung',
    rating: 4.9,
    reviewsCount: 1420,
    originalPrice: 8999.00,
    currentPrice: 5899.00,
    discount: 34,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 840,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'O Galaxy S24 Ultra eleva o padrão de produtividade e fotografia móvel com o poderoso processador Snapdragon 8 Gen 3 for Galaxy, câmera principal quádrupla de 200MP com Galaxy AI integrado e caneta S-Pen embutida.',
    specs: {
      'Tela': '6.8" Dynamic AMOLED 2X 120Hz QHD+',
      'Processador': 'Snapdragon 8 Gen 3 for Galaxy',
      'Memória RAM': '12 GB',
      'Armazenamento': '256 GB UFS 4.0',
      'Câmeras': '200 MP + 50 MP (5x) + 12 MP + 10 MP (3x)',
      'Bateria': '5.000 mAh (Carga rápida 45W)'
    },
    priceHistory: [
      { date: 'Há 6 meses', price: 8299 },
      { date: 'Há 4 meses', price: 7499 },
      { date: 'Há 2 meses', price: 6499 },
      { date: 'Mês passado', price: 6199 },
      { date: 'Atual', price: 5899 }
    ],
    stores: [
      { storeId: 'amazon', price: 5899.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 6099.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 6149.00, shipping: 19.90, url: '#' },
      { storeId: 'fastshop', price: 6299.00, shipping: 29.90, url: '#' }
    ]
  },
  {
    id: 2,
    name: 'Apple iPhone 15 Pro Max 256GB Titânio Natural',
    shortName: 'iPhone 15 Pro Max 256GB',
    category: 'celulares',
    brand: 'Apple',
    rating: 4.9,
    reviewsCount: 2310,
    originalPrice: 9999.00,
    currentPrice: 7999.00,
    discount: 20,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 1250,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Forjado em titânio aeroespacial com o revolucionário chip A17 Pro, botão de Ação personalizável e o sistema de câmera mais potente já criado em um iPhone com zoom óptico de 5x.',
    specs: {
      'Tela': '6.7" Super Retina XDR OLED ProMotion 120Hz',
      'Processador': 'Apple A17 Pro (3nm)',
      'Memória RAM': '8 GB',
      'Armazenamento': '256 GB',
      'Câmeras': '48 MP principal + 12 MP Teleobjetiva 5x + 12 MP Ultra-angular',
      'Conexão': 'USB-C compatível com USB 3'
    },
    priceHistory: [
      { date: 'Há 6 meses', price: 9299 },
      { date: 'Há 4 meses', price: 8799 },
      { date: 'Há 2 meses', price: 8299 },
      { date: 'Mês passado', price: 8199 },
      { date: 'Atual', price: 7999 }
    ],
    stores: [
      { storeId: 'fastshop', price: 7999.00, shipping: 0, url: '#' },
      { storeId: 'amazon', price: 8149.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 8199.00, shipping: 0, url: '#' },
      { storeId: 'casasbahia', price: 8399.00, shipping: 35.00, url: '#' }
    ]
  },
  {
    id: 3,
    name: 'Smartphone Xiaomi Redmi Note 13 Pro 5G 256GB 8GB RAM Midnight Black',
    shortName: 'Xiaomi Redmi Note 13 Pro 5G',
    category: 'celulares',
    brand: 'Xiaomi',
    rating: 4.7,
    reviewsCount: 890,
    originalPrice: 2499.00,
    currentPrice: 1749.00,
    discount: 30,
    shippingFee: 15.90,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 650,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Excelente custo-benefício com sensor de 200MP estabilizado OIS, tela AMOLED cristalina de 120Hz e carregamento turbo ultrarrápido de 67W.',
    specs: {
      'Tela': '6.67" AMOLED 1.5K 120Hz Dolby Vision',
      'Processador': 'Snapdragon 7s Gen 2',
      'Memória RAM': '8 GB',
      'Armazenamento': '256 GB',
      'Bateria': '5.100 mAh com turbo 67W'
    },
    priceHistory: [
      { date: 'Há 6 meses', price: 2399 },
      { date: 'Há 4 meses', price: 2099 },
      { date: 'Atual', price: 1749 }
    ],
    stores: [
      { storeId: 'mercadolivre', price: 1749.00, shipping: 15.90, url: '#' },
      { storeId: 'amazon', price: 1799.00, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 1899.00, shipping: 18.00, url: '#' }
    ]
  },

  // --- INFORMÁTICA ---
  {
    id: 4,
    name: 'Notebook Gamer Acer Nitro V15 Intel Core i5-13420H RTX 3050 16GB 512GB SSD',
    shortName: 'Acer Nitro V15 RTX 3050 16GB',
    category: 'informatica',
    brand: 'Acer',
    rating: 4.8,
    reviewsCount: 940,
    originalPrice: 5499.00,
    currentPrice: 3899.00,
    discount: 29,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 780,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Máximo desempenho para jogos competitivos e renderização com placa gráfica dedicada NVIDIA GeForce RTX 3050 6GB e tela IPS de 144Hz.',
    specs: {
      'Processador': 'Intel Core i5-13420H (13ª Geração)',
      'Placa de Vídeo': 'NVIDIA GeForce RTX 3050 6GB GDDR6',
      'Memória': '16 GB DDR5 5200MHz',
      'Armazenamento': '512 GB SSD NVMe PCIe 4.0',
      'Tela': '15.6" Full HD IPS 144Hz'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 4799 },
      { date: 'Há 2 meses', price: 4299 },
      { date: 'Atual', price: 3899 }
    ],
    stores: [
      { storeId: 'kabum', price: 3899.00, shipping: 0, url: '#' },
      { storeId: 'amazon', price: 3999.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 4199.00, shipping: 25.00, url: '#' }
    ]
  },
  {
    id: 5,
    name: 'Apple MacBook Air 13" Chip M2 8GB 256GB SSD Meia-Noite',
    shortName: 'MacBook Air 13" M2 256GB',
    category: 'informatica',
    brand: 'Apple',
    rating: 4.9,
    reviewsCount: 1650,
    originalPrice: 9499.00,
    currentPrice: 6799.00,
    discount: 28,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 920,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Design ultraleve e silencioso sem ventoinhas, bateria com autonomia de até 18 horas e a velocidade surpreendente do chip M2 da Apple.',
    specs: {
      'Processador': 'Apple M2 com CPU 8-Core e GPU 8-Core',
      'Memória Unificada': '8 GB',
      'Armazenamento': '256 GB SSD ultrarrápido',
      'Tela': '13.6" Liquid Retina com True Tone',
      'Peso': '1.24 kg'
    },
    priceHistory: [
      { date: 'Há 6 meses', price: 7999 },
      { date: 'Há 3 meses', price: 7299 },
      { date: 'Atual', price: 6799 }
    ],
    stores: [
      { storeId: 'amazon', price: 6799.00, shipping: 0, url: '#' },
      { storeId: 'fastshop', price: 6999.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 7150.00, shipping: 0, url: '#' }
    ]
  },
  {
    id: 6,
    name: 'Monitor Gamer LG UltraGear 27" IPS Full HD 144Hz 1ms HDR10 G-Sync',
    shortName: 'Monitor LG UltraGear 27" 144Hz',
    category: 'informatica',
    brand: 'LG',
    rating: 4.8,
    reviewsCount: 2100,
    originalPrice: 1499.00,
    currentPrice: 999.00,
    discount: 33,
    shippingFee: 19.90,
    isDealOfTheDay: true,
    isFeatured: false,
    salesCount: 1540,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80'],
    description: 'Imersão completa com painel IPS de cores vivas, taxa de 144Hz e tempo de resposta de 1ms MBR para gameplay fluida sem borrões.',
    specs: {
      'Tamanho': '27 Polegadas IPS',
      'Resolução': 'Full HD 1920x1080',
      'Taxa de Atualização': '144Hz',
      'Tempo de Resposta': '1ms MBR',
      'Recursos': 'AMD FreeSync Premium, NVIDIA G-Sync Compatible'
    },
    priceHistory: [
      { date: 'Há 3 meses', price: 1299 },
      { date: 'Há 1 mês', price: 1149 },
      { date: 'Atual', price: 999 }
    ],
    stores: [
      { storeId: 'kabum', price: 999.00, shipping: 19.90, url: '#' },
      { storeId: 'amazon', price: 1049.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 1099.00, shipping: 22.00, url: '#' }
    ]
  },

  // --- TVs ---
  {
    id: 7,
    name: 'Smart TV 55" Samsung OLED 4K 55S90C 144Hz Processador Neural Quantum',
    shortName: 'Smart TV 55" Samsung OLED 4K 144Hz',
    category: 'tvs',
    brand: 'Samsung',
    rating: 4.9,
    reviewsCount: 520,
    originalPrice: 7999.00,
    currentPrice: 4799.00,
    discount: 40,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 410,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&auto=format&fit=crop&q=80'],
    description: 'A perfeição dos pretos absolutos combinada ao brilho intenso dos Pontos Quânticos. Ideal para cinema e para consoles de nova geração com até 144Hz em 4K.',
    specs: {
      'Tela': '55" OLED 4K (3840 x 2160)',
      'Taxa de Atualização': 'Até 144Hz',
      'HDR': 'Quantum HDR OLED, HDR10+ Gaming',
      'Áudio': 'Dolby Atmos 40W RMS 2.1 canais',
      'Conexões': '4x HDMI 2.1, 2x USB, Wi-Fi 5, Bluetooth 5.2'
    },
    priceHistory: [
      { date: 'Há 6 meses', price: 6499 },
      { date: 'Há 3 meses', price: 5499 },
      { date: 'Atual', price: 4799 }
    ],
    stores: [
      { storeId: 'fastshop', price: 4799.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 4899.00, shipping: 49.00, url: '#' },
      { storeId: 'casasbahia', price: 4999.00, shipping: 55.00, url: '#' }
    ]
  },
  {
    id: 8,
    name: 'Smart TV 65" LG 4K NanoCell 65NANO77SRA Inteligência Artificial ThinQ AI',
    shortName: 'Smart TV 65" LG NanoCell 4K',
    category: 'tvs',
    brand: 'LG',
    rating: 4.7,
    reviewsCount: 780,
    originalPrice: 4899.00,
    currentPrice: 3299.00,
    discount: 32,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 520,
    image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&auto=format&fit=crop&q=80'],
    description: 'Cores puras e vivas em resolução 4K real com tecnologia de nanopartículas NanoCell. Controle Smart Magic incluso com comando de voz Alexa.',
    specs: {
      'Tela': '65" 4K NanoCell',
      'Sistema': 'webOS 23 com ThinQ AI',
      'Processador': 'α5 Gen6 AI Processor 4K',
      'Conexões': '3x HDMI, 2x USB, Wi-Fi, Bluetooth'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 3999 },
      { date: 'Há 2 meses', price: 3599 },
      { date: 'Atual', price: 3299 }
    ],
    stores: [
      { storeId: 'casasbahia', price: 3299.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 3399.00, shipping: 39.00, url: '#' },
      { storeId: 'amazon', price: 3450.00, shipping: 0, url: '#' }
    ]
  },

  // --- ELETRODOMÉSTICOS ---
  {
    id: 9,
    name: 'Geladeira Refrigerador Brastemp Frost Free Duplex 375L Inox BRM45JK',
    shortName: 'Geladeira Brastemp Frost Free 375L Inox',
    category: 'eletrodomesticos',
    brand: 'Brastemp',
    rating: 4.8,
    reviewsCount: 1120,
    originalPrice: 3899.00,
    currentPrice: 2899.00,
    discount: 25,
    shippingFee: 49.90,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 880,
    image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=600&auto=format&fit=crop&q=80'],
    description: 'Design sofisticado e grande capacidade com compartimento Latas e Long Necks e tecnologia Freeze Control com controle de temperatura no painel eletrônico externo.',
    specs: {
      'Capacidade': '375 Litros (Freezer 86L / Geladeira 288L)',
      'Acabamento': 'Evox Inox com proteção antiferrugem',
      'Eficiência Energética': 'Classificação A+++',
      'Painel': 'Eletrônico Touch externo'
    },
    priceHistory: [
      { date: 'Há 6 meses', price: 3499 },
      { date: 'Há 2 meses', price: 3199 },
      { date: 'Atual', price: 2899 }
    ],
    stores: [
      { storeId: 'magalu', price: 2899.00, shipping: 49.90, url: '#' },
      { storeId: 'casasbahia', price: 2949.00, shipping: 59.00, url: '#' },
      { storeId: 'mercadolivre', price: 3099.00, shipping: 69.00, url: '#' }
    ]
  },
  {
    id: 10,
    name: 'Lava e Seca Midea Smart 11kg Titanium Conectividade Wi-Fi e Motor Inverter',
    shortName: 'Lava e Seca Midea Smart 11kg Inverter',
    category: 'eletrodomesticos',
    brand: 'Midea',
    rating: 4.7,
    reviewsCount: 650,
    originalPrice: 4299.00,
    currentPrice: 2999.00,
    discount: 30,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: false,
    salesCount: 490,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600&auto=format&fit=crop&q=80'],
    description: 'Controle total na palma da mão via aplicativo MSmartHome e comandos por voz com Alexa. Motor Inverter Quattro garante silêncio e economia de até 70% de energia.',
    specs: {
      'Capacidade': 'Lavagem 11kg / Secagem 7kg',
      'Motor': 'Inverter Quattro BLDC',
      'Conectividade': 'Wi-Fi e App Mobile',
      'Programas': '16 ciclos com vaporizador antialérgico'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 3699 },
      { date: 'Há 2 meses', price: 3299 },
      { date: 'Atual', price: 2999 }
    ],
    stores: [
      { storeId: 'amazon', price: 2999.00, shipping: 0, url: '#' },
      { storeId: 'casasbahia', price: 3099.00, shipping: 45.00, url: '#' },
      { storeId: 'magalu', price: 3199.00, shipping: 50.00, url: '#' }
    ]
  },

  // --- ELETROPORTÁTEIS ---
  {
    id: 11,
    name: 'Fritadeira Elétrica Sem Óleo Air Fryer Philips Walita Série 3000 4.1L',
    shortName: 'Air Fryer Philips Walita 4.1L',
    category: 'eletroportateis',
    brand: 'Philips Walita',
    rating: 4.9,
    reviewsCount: 3200,
    originalPrice: 599.00,
    currentPrice: 349.00,
    discount: 41,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 2800,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&auto=format&fit=crop&q=80'],
    description: 'A pioneira com a exclusiva tecnologia RapidAir que garante crocância por fora e maciez por dentro com até 90% menos gordura. Fácil de limpar com peças laváveis na lava-louças.',
    specs: {
      'Capacidade': '4.1 Litros',
      'Potência': '1400W',
      'Controle': 'Temperatura ajustável de 80°C a 200°C',
      'Timer': 'Até 60 minutos com desligamento automático'
    },
    priceHistory: [
      { date: 'Há 3 meses', price: 499 },
      { date: 'Há 1 mês', price: 399 },
      { date: 'Atual', price: 349 }
    ],
    stores: [
      { storeId: 'amazon', price: 349.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 369.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 379.00, shipping: 12.00, url: '#' }
    ]
  },
  {
    id: 12,
    name: 'Cafeteira Expresso Nespresso Essenza Mini 19 Bar com Kit de Boas-Vindas',
    shortName: 'Cafeteira Nespresso Essenza Mini',
    category: 'eletroportateis',
    brand: 'Nespresso',
    rating: 4.8,
    reviewsCount: 1840,
    originalPrice: 549.00,
    currentPrice: 379.00,
    discount: 30,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 1400,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&auto=format&fit=crop&q=80'],
    description: 'Compacta e elegante, prepara expressos (40ml) e lungos (110ml) com crema densa graças à bomba de alta pressão de 19 bar e sistema de aquecimento rápido.',
    specs: {
      'Pressão': '19 Bar',
      'Reservatório de Água': '0.6 Litro removível',
      'Aquecimento': '25 segundos',
      'Desligamento': 'Automático após 9 minutos'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 479 },
      { date: 'Há 2 meses', price: 419 },
      { date: 'Atual', price: 379 }
    ],
    stores: [
      { storeId: 'mercadolivre', price: 379.00, shipping: 0, url: '#' },
      { storeId: 'amazon', price: 399.00, shipping: 0, url: '#' },
      { storeId: 'fastshop', price: 419.00, shipping: 15.00, url: '#' }
    ]
  },
  {
    id: 13,
    name: 'Aspirador de Pó Robô WAP Robot W100 Bivolt com Função Passa Pano',
    shortName: 'Aspirador Robô WAP Robot W100',
    category: 'eletroportateis',
    brand: 'WAP',
    rating: 4.6,
    reviewsCount: 2450,
    originalPrice: 599.00,
    currentPrice: 399.00,
    discount: 33,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: false,
    salesCount: 1950,
    image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=600&auto=format&fit=crop&q=80'],
    description: 'Varre, aspira e passa pano automaticamente. Conta com sensores antiqueda e anticolisão para limpar cantos e debaixo de sofás com autonomia de até 2 horas.',
    specs: {
      'Bateria': 'Autonomia de até 2 horas',
      'Filtro': 'Lavável com retenção de poeira fina',
      'Sensores': 'Infravermelho antiqueda e de impacto',
      'Recipiente': '250ml coletor'
    },
    priceHistory: [
      { date: 'Há 3 meses', price: 499 },
      { date: 'Atual', price: 399 }
    ],
    stores: [
      { storeId: 'amazon', price: 399.00, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 419.00, shipping: 14.90, url: '#' },
      { storeId: 'magalu', price: 429.00, shipping: 19.90, url: '#' }
    ]
  },

  // --- GAMES ---
  {
    id: 14,
    name: 'Console Sony PlayStation 5 Slim Edição Digital com 2 Jogos',
    shortName: 'PlayStation 5 Slim Edição Digital',
    category: 'games',
    brand: 'Sony',
    rating: 4.9,
    reviewsCount: 3890,
    originalPrice: 3999.00,
    currentPrice: 3299.00,
    discount: 17,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 2400,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80'],
    description: 'Experimente carregamento ultrarrápido com SSD de 1TB, feedback tátil revolucionário e gatilhos adaptáveis no controle DualSense, além de áudio 3D imersivo.',
    specs: {
      'Armazenamento': 'SSD de 1TB de ultra-alta velocidade',
      'Resolução': 'Suporte a 4K 120Hz e até 8K',
      'Controle': 'DualSense sem fio incluso',
      'Tecnologia': 'Ray Tracing acelerado por hardware'
    },
    priceHistory: [
      { date: 'Há 5 meses', price: 3799 },
      { date: 'Há 2 meses', price: 3499 },
      { date: 'Atual', price: 3299 }
    ],
    stores: [
      { storeId: 'amazon', price: 3299.00, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 3349.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 3499.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 3490.00, shipping: 0, url: '#' }
    ]
  },
  {
    id: 15,
    name: 'Console Nintendo Switch OLED 64GB com Joy-Con Branco',
    shortName: 'Nintendo Switch OLED 64GB',
    category: 'games',
    brand: 'Nintendo',
    rating: 4.8,
    reviewsCount: 1980,
    originalPrice: 2699.00,
    currentPrice: 1999.00,
    discount: 25,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 1350,
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&auto=format&fit=crop&q=80'],
    description: 'Tela vibrante OLED de 7 polegadas com cores vivas e alto contraste, suporte ajustável amplo, base com porta LAN com fio e 64GB de memória interna.',
    specs: {
      'Tela': '7.0" OLED Multi-Touch (1280 x 720)',
      'Armazenamento': '64 GB interno (expansível via microSD)',
      'Bateria': 'Autonomia aproximada de 4.5 a 9 horas',
      'Modos de Jogo': 'TV, Semiportátil e Portátil'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 2399 },
      { date: 'Há 2 meses', price: 2199 },
      { date: 'Atual', price: 1999 }
    ],
    stores: [
      { storeId: 'mercadolivre', price: 1999.00, shipping: 0, url: '#' },
      { storeId: 'amazon', price: 2049.00, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 2199.00, shipping: 16.00, url: '#' }
    ]
  },
  {
    id: 16,
    name: 'Controle Sem Fio Xbox Series Robot White com Conexão Bluetooth',
    shortName: 'Controle Sem Fio Xbox Series',
    category: 'games',
    brand: 'Microsoft',
    rating: 4.8,
    reviewsCount: 3120,
    originalPrice: 499.00,
    currentPrice: 349.00,
    discount: 30,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: false,
    salesCount: 2200,
    image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=600&auto=format&fit=crop&q=80'],
    description: 'Design esculpido para maior conforto durante as partidas, gatilhos com textura aderente, botão Compartilhar dedicado e compatibilidade com Xbox, PC e Celular.',
    specs: {
      'Conexão': 'Xbox Wireless e Bluetooth de baixa latência',
      'Compatibilidade': 'Xbox Series X|S, Xbox One, Windows 10/11, Android e iOS',
      'Conector': 'Entrada P3 de 3.5mm para fone de ouvido'
    },
    priceHistory: [
      { date: 'Há 3 meses', price: 429 },
      { date: 'Atual', price: 349 }
    ],
    stores: [
      { storeId: 'amazon', price: 349.00, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 369.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 389.00, shipping: 12.00, url: '#' }
    ]
  },

  // --- ÁUDIO ---
  {
    id: 17,
    name: 'Fone de Ouvido Bluetooth Sony WH-1000XM5 com Cancelamento de Ruído',
    shortName: 'Headphone Sony WH-1000XM5',
    category: 'audio',
    brand: 'Sony',
    rating: 4.9,
    reviewsCount: 1750,
    originalPrice: 2799.00,
    currentPrice: 1999.00,
    discount: 28,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 890,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80'],
    description: 'Líder do setor em cancelamento ativo de ruído inteligente com 8 microfones, processador V1 integrado, áudio Hi-Res sem perdas e autonomia para até 30 horas.',
    specs: {
      'Cancelamento de Ruído': 'Processador integrado V1 + HD QN1',
      'Bateria': 'Até 30 horas com ANC ligado',
      'Carga Rápida': '3 min de carga garantem 3 horas de reprodução',
      'Conexão': 'Bluetooth 5.2 multiponto (conecta 2 aparelhos simultâneos)'
    },
    priceHistory: [
      { date: 'Há 6 meses', price: 2499 },
      { date: 'Há 3 meses', price: 2249 },
      { date: 'Atual', price: 1999 }
    ],
    stores: [
      { storeId: 'amazon', price: 1999.00, shipping: 0, url: '#' },
      { storeId: 'fastshop', price: 2099.00, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 2199.00, shipping: 18.00, url: '#' }
    ]
  },
  {
    id: 18,
    name: 'Caixa de Som Portátil Bluetooth JBL Flip 6 À Prova D\'Água IP67 30W RMS',
    shortName: 'Caixa de Som JBL Flip 6 30W',
    category: 'audio',
    brand: 'JBL',
    rating: 4.8,
    reviewsCount: 3840,
    originalPrice: 849.00,
    currentPrice: 569.00,
    discount: 32,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 2600,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80'],
    description: 'Som arrojado com graves potentes graças ao sistema de alto-falantes de 2 vias. Totalmente resistente a água e poeira com certificação IP67 e 12 horas de som.',
    specs: {
      'Potência': '30W RMS (Tweeter 10W + Woofer 20W)',
      'Proteção': 'IP67 À prova de poeira e água doce',
      'Bateria': 'Até 12 horas de reprodução contínua',
      'Recurso': 'PartyBoost para conectar várias caixas'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 749 },
      { date: 'Há 1 mês', price: 629 },
      { date: 'Atual', price: 569 }
    ],
    stores: [
      { storeId: 'mercadolivre', price: 569.00, shipping: 0, url: '#' },
      { storeId: 'amazon', price: 589.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 619.00, shipping: 15.00, url: '#' }
    ]
  },

  // --- CASA E DECORAÇÃO ---
  {
    id: 19,
    name: 'Cadeira Gamer Ergonômica Reclinável ThunderX3 TGC12 Preta e Vermelha',
    shortName: 'Cadeira Gamer ThunderX3 TGC12',
    category: 'casa',
    brand: 'ThunderX3',
    rating: 4.7,
    reviewsCount: 910,
    originalPrice: 1599.00,
    currentPrice: 1099.00,
    discount: 31,
    shippingFee: 49.00,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 710,
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600&auto=format&fit=crop&q=80'],
    description: 'Estrutura resistente em aço maciço com encosto reclinável em até 180 graus, almofadas para lombar e cervical e rodízios reforçados de nylon.',
    specs: {
      'Revestimento': 'Couro sintético PU de alta durabilidade',
      'Reclinação': '90° a 180° com trava',
      'Peso Máximo Suportado': 'Até 150 kg',
      'Pistão': 'Gás Classe 4 certificado BIFMA'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 1399 },
      { date: 'Atual', price: 1099 }
    ],
    stores: [
      { storeId: 'kabum', price: 1099.00, shipping: 49.00, url: '#' },
      { storeId: 'mercadolivre', price: 1149.00, shipping: 60.00, url: '#' },
      { storeId: 'amazon', price: 1220.00, shipping: 35.00, url: '#' }
    ]
  },
  {
    id: 20,
    name: 'Lâmpada Inteligente Smart LED Wi-Fi RGB 10W Compatível com Alexa e Google',
    shortName: 'Lâmpada Inteligente Wi-Fi RGB 10W',
    category: 'casa',
    brand: 'Positivo Casa Inteligente',
    rating: 4.6,
    reviewsCount: 4200,
    originalPrice: 89.00,
    currentPrice: 49.90,
    discount: 44,
    shippingFee: 9.90,
    isDealOfTheDay: true,
    isFeatured: false,
    salesCount: 3800,
    image: 'https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&auto=format&fit=crop&q=80'],
    description: '16 milhões de cores para transformar qualquer cômodo. Conexão direta ao Wi-Fi sem necessidade de hub e controle por voz intuitivo.',
    specs: {
      'Potência': '10W (equivalente a 60W incandescente)',
      'Fluxo Luminoso': '806 lumens',
      'Cores': '16 milhões de tons RGB + Branco Quente e Frio',
      'Soquete': 'Padrão E27 Bivolt'
    },
    priceHistory: [
      { date: 'Há 3 meses', price: 69.90 },
      { date: 'Atual', price: 49.90 }
    ],
    stores: [
      { storeId: 'amazon', price: 49.90, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 54.90, shipping: 9.90, url: '#' },
      { storeId: 'mercadolivre', price: 58.00, shipping: 10.00, url: '#' }
    ]
  },

  // --- MODA ---
  {
    id: 21,
    name: 'Tênis Esportivo Nike Air Max SC Masculino Casual e Conforto',
    shortName: 'Tênis Nike Air Max SC Masculino',
    category: 'moda',
    brand: 'Nike',
    rating: 4.8,
    reviewsCount: 1450,
    originalPrice: 499.00,
    currentPrice: 329.00,
    discount: 34,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 1200,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80'],
    description: 'Estilo clássico dos anos 90 com amortecimento Air visível, cabedal respirável em mesh combinado com couro ecológico para durabilidade e estilo urbano.',
    specs: {
      'Cabedal': 'Couro sintético, tecido e mesh ventilado',
      'Entressola': 'Espuma com cápsula Air Max visível',
      'Solado': 'Borracha com ranhuras de tração durável',
      'Fechamento': 'Cadarço tradicional'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 449 },
      { date: 'Há 1 mês', price: 379 },
      { date: 'Atual', price: 329 }
    ],
    stores: [
      { storeId: 'mercadolivre', price: 329.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 349.00, shipping: 15.00, url: '#' },
      { storeId: 'amazon', price: 379.00, shipping: 0, url: '#' }
    ]
  },
  {
    id: 22,
    name: 'Relógio Masculino Casio Vintage Digital Dourado A168WG-9WDF em Aço Inox',
    shortName: 'Relógio Casio Vintage Dourado',
    category: 'moda',
    brand: 'Casio',
    rating: 4.9,
    reviewsCount: 2200,
    originalPrice: 389.00,
    currentPrice: 249.00,
    discount: 36,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: false,
    salesCount: 1850,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'],
    description: 'O ícone retrô atemporal da Casio. Possui iluminação eletroluminescente azul-turquesa, cronômetro de precisão, alarme diário e pulseira ajustável dourada.',
    specs: {
      'Material': 'Pulseira em aço inoxidável com caixa em resina dourada',
      'Resistência à água': 'Resistente a respingos do dia a dia (Water Resist)',
      'Funções': 'Cronômetro 1/100s, alarme, sinal horário e calendário automático'
    },
    priceHistory: [
      { date: 'Há 3 meses', price: 299 },
      { date: 'Atual', price: 249 }
    ],
    stores: [
      { storeId: 'amazon', price: 249.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 259.00, shipping: 0, url: '#' },
      { storeId: 'casasbahia', price: 279.00, shipping: 12.00, url: '#' }
    ]
  },

  // --- BELEZA ---
  {
    id: 23,
    name: 'Secador de Cabelo Taiff Tourmaline Íon 2000W Motor Profissional AC',
    shortName: 'Secador Taiff Tourmaline 2000W',
    category: 'beleza',
    brand: 'Taiff',
    rating: 4.8,
    reviewsCount: 1680,
    originalPrice: 389.00,
    currentPrice: 249.90,
    discount: 35,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 1320,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80'],
    description: 'A tecnologia da turmalina potencializa a emissão de íons negativos, selando as cutículas dos fios e deixando os cabelos macios, sedosos e sem frizz.',
    specs: {
      'Potência': '2000W reais com motor AC profissional',
      'Tecnologias': 'Íons negativos e turmalina cerâmica',
      'Velocidades': '2 velocidades e 4 temperaturas + jato de ar frio',
      'Cabo': 'Comprimento profissional de 3 metros'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 329 },
      { date: 'Atual', price: 249.90 }
    ],
    stores: [
      { storeId: 'amazon', price: 249.90, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 259.90, shipping: 9.90, url: '#' },
      { storeId: 'mercadolivre', price: 269.00, shipping: 12.00, url: '#' }
    ]
  },
  {
    id: 24,
    name: 'Perfume Masculino Acqua Di Giò Giorgio Armani Eau de Toilette 100ml',
    shortName: 'Perfume Acqua Di Giò EDT 100ml',
    category: 'beleza',
    brand: 'Giorgio Armani',
    rating: 4.9,
    reviewsCount: 940,
    originalPrice: 699.00,
    currentPrice: 489.00,
    discount: 30,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 790,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80'],
    description: 'Uma fragrância aquática e aromática inspirada no mar mediterrâneo. Combina notas cítricas de bergamota com alecrim aromático e madeira de cedro.',
    specs: {
      'Família Olfativa': 'Aquático Aromático Fresco',
      'Volume': '100 ml com borrifador spray',
      'Concentração': 'Eau de Toilette (EDT)'
    },
    priceHistory: [
      { date: 'Há 5 meses', price: 599 },
      { date: 'Há 2 meses', price: 529 },
      { date: 'Atual', price: 489 }
    ],
    stores: [
      { storeId: 'fastshop', price: 489.00, shipping: 0, url: '#' },
      { storeId: 'amazon', price: 519.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 549.00, shipping: 15.00, url: '#' }
    ]
  },

  // --- ESPORTES ---
  {
    id: 25,
    name: 'Smartwatch Relógio Inteligente Garmin Forerunner 55 com GPS Integrado',
    shortName: 'Smartwatch Garmin Forerunner 55 GPS',
    category: 'esportes',
    brand: 'Garmin',
    rating: 4.9,
    reviewsCount: 680,
    originalPrice: 1699.00,
    currentPrice: 1199.00,
    discount: 29,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 520,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=80'],
    description: 'O relógio de corrida definitivo com GPS de alta precisão, sugestões diárias de treinos com Garmin Coach e bateria que dura até 2 semanas no modo smartwatch.',
    specs: {
      'Bateria': 'Até 2 semanas no modo smartwatch / 20 horas no modo GPS',
      'Sensores': 'GPS, GLONASS, monitor cardíaco de pulso Garmin Elevate',
      'Resistência': '5 ATM (adequado para natação)'
    },
    priceHistory: [
      { date: 'Há 4 meses', price: 1499 },
      { date: 'Há 2 meses', price: 1299 },
      { date: 'Atual', price: 1199 }
    ],
    stores: [
      { storeId: 'amazon', price: 1199.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 1249.00, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 1299.00, shipping: 15.00, url: '#' }
    ]
  },
  {
    id: 26,
    name: 'Kit Par de Halteres Sextavados Emborrachados de 5kg Cada Total 10kg',
    shortName: 'Par de Halteres Emborrachados 5kg',
    category: 'esportes',
    brand: 'Polimet',
    rating: 4.7,
    reviewsCount: 820,
    originalPrice: 189.00,
    currentPrice: 119.00,
    discount: 37,
    shippingFee: 19.00,
    isDealOfTheDay: true,
    isFeatured: false,
    salesCount: 760,
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80'],
    description: 'Halteres sextavados que não rolam no chão, revestimento impermeável e anatômico em borracha virgem que protege o piso e reduz impactos sonoros.',
    specs: {
      'Peso': '5kg cada peça (conjunto totaliza 10kg)',
      'Material': 'Ferro fundido com revestimento emborrachado',
      'Empunhadura': 'Anatômica texturizada e confortável'
    },
    priceHistory: [
      { date: 'Há 3 meses', price: 159 },
      { date: 'Atual', price: 119 }
    ],
    stores: [
      { storeId: 'mercadolivre', price: 119.00, shipping: 19.00, url: '#' },
      { storeId: 'amazon', price: 129.00, shipping: 0, url: '#' },
      { storeId: 'magalu', price: 139.00, shipping: 22.00, url: '#' }
    ]
  },

  // --- PRODUTOS ADICIONAIS PARA FECHAR 32 ITENS COMPLETOS ---
  {
    id: 27,
    name: 'Tablet Apple iPad 10ª Geração 10.9" Wi-Fi 64GB Azul',
    shortName: 'Apple iPad 10ª Geração 64GB',
    category: 'informatica',
    brand: 'Apple',
    rating: 4.9,
    reviewsCount: 1120,
    originalPrice: 3999.00,
    currentPrice: 2899.00,
    discount: 27,
    shippingFee: 0,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 840,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80'],
    description: 'Design de ponta a ponta com tela Liquid Retina de 10.9", chip A14 Bionic veloz, gravação em 4K e compatibilidade com Apple Pencil e Magic Keyboard Folio.',
    specs: {
      'Tela': '10.9" Liquid Retina IPS True Tone',
      'Processador': 'Apple A14 Bionic com Neural Engine',
      'Conexão': 'Wi-Fi 6 e conector USB-C'
    },
    priceHistory: [{ date: 'Há 3 meses', price: 3299 }, { date: 'Atual', price: 2899 }],
    stores: [
      { storeId: 'amazon', price: 2899.00, shipping: 0, url: '#' },
      { storeId: 'fastshop', price: 2999.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 3049.00, shipping: 0, url: '#' }
    ]
  },
  {
    id: 28,
    name: 'Teclado Mecânico Gamer Redragon Kumara Switch Outemu Blue RGB ABNT2',
    shortName: 'Teclado Mecânico Redragon Kumara',
    category: 'informatica',
    brand: 'Redragon',
    rating: 4.8,
    reviewsCount: 4500,
    originalPrice: 289.00,
    currentPrice: 189.00,
    discount: 34,
    shippingFee: 12.00,
    isDealOfTheDay: true,
    isFeatured: false,
    salesCount: 3900,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80'],
    description: 'Formato compacto Tenkeyless (TKL) de alta durabilidade com chassi em metal e ABS, iluminação RGB com efeitos configuráveis e padrão brasileiro ABNT2 com tecla Ç.',
    specs: {
      'Switches': 'Outemu Blue mecânicos com clique tátil audível',
      'Layout': 'ABNT2 com Ç',
      'Conector': 'USB banhado a ouro de alta velocidade'
    },
    priceHistory: [{ date: 'Há 2 meses', price: 229 }, { date: 'Atual', price: 189 }],
    stores: [
      { storeId: 'kabum', price: 189.00, shipping: 12.00, url: '#' },
      { storeId: 'amazon', price: 199.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 209.00, shipping: 15.00, url: '#' }
    ]
  },
  {
    id: 29,
    name: 'Micro-ondas Electrolux 31L Painel Touch Integrado com Função Tira Odor Prata',
    shortName: 'Micro-ondas Electrolux 31L Prata',
    category: 'eletrodomesticos',
    brand: 'Electrolux',
    rating: 4.7,
    reviewsCount: 1530,
    originalPrice: 899.00,
    currentPrice: 629.00,
    discount: 30,
    shippingFee: 29.00,
    isDealOfTheDay: false,
    isFeatured: true,
    salesCount: 1100,
    image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&auto=format&fit=crop&q=80'],
    description: 'Painel moderno oculto no vidro com receitas pré-programadas, função Mudo para silenciar bipes e tecnologia Tira Odor para manter o ambiente sempre limpo.',
    specs: {
      'Capacidade': '31 Litros',
      'Potência': '1000W com 10 níveis de ajuste',
      'Funções': 'Descongelar, Tira Odor, Manter Aquecido e Trava de Segurança'
    },
    priceHistory: [{ date: 'Há 3 meses', price: 749 }, { date: 'Atual', price: 629 }],
    stores: [
      { storeId: 'magalu', price: 629.00, shipping: 29.00, url: '#' },
      { storeId: 'casasbahia', price: 649.00, shipping: 32.00, url: '#' },
      { storeId: 'amazon', price: 679.00, shipping: 0, url: '#' }
    ]
  },
  {
    id: 30,
    name: 'Soundbar JBL Bar 2.1 Deep Bass com Subwoofer Sem Fio 300W RMS Dolby Digital',
    shortName: 'Soundbar JBL Bar 2.1 Deep Bass 300W',
    category: 'audio',
    brand: 'JBL',
    rating: 4.8,
    reviewsCount: 880,
    originalPrice: 2199.00,
    currentPrice: 1499.00,
    discount: 31,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 650,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600&auto=format&fit=crop&q=80'],
    description: 'Transforme sua sala num verdadeiro cinema com graves profundos e estrondosos emitidos pelo subwoofer de 6.5 polegadas sem fios com conexão HDMI ARC.',
    specs: {
      'Potência': '300W RMS totais',
      'Subwoofer': '6.5" Wireless sem fios',
      'Conexões': 'HDMI ARC, Óptica e Bluetooth 4.2'
    },
    priceHistory: [{ date: 'Há 4 meses', price: 1899 }, { date: 'Atual', price: 1499 }],
    stores: [
      { storeId: 'amazon', price: 1499.00, shipping: 0, url: '#' },
      { storeId: 'fastshop', price: 1549.00, shipping: 0, url: '#' },
      { storeId: 'kabum', price: 1599.00, shipping: 20.00, url: '#' }
    ]
  },
  {
    id: 31,
    name: 'Bicicleta Ergométrica Spinning Mecânica Acte Sports com Roda de Inércia 8kg',
    shortName: 'Bicicleta Spinning Acte Sports 8kg',
    category: 'esportes',
    brand: 'Acte Sports',
    rating: 4.7,
    reviewsCount: 420,
    originalPrice: 1899.00,
    currentPrice: 1299.00,
    discount: 31,
    shippingFee: 39.00,
    isDealOfTheDay: false,
    isFeatured: false,
    salesCount: 310,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80'],
    description: 'Excelente para treino aeróbico de alta queima calórica sem sair de casa. Possui volante de inércia de 8kg, assento e guidão com regulagem milimétrica.',
    specs: {
      'Volante de Inércia': '8 kg com sistema de transmissão por correia silenciosa',
      'Painel': 'Monitor digital com tempo, velocidade, distância e calorias',
      'Capacidade': 'Suporta usuários de até 100 kg'
    },
    priceHistory: [{ date: 'Há 3 meses', price: 1549 }, { date: 'Atual', price: 1299 }],
    stores: [
      { storeId: 'mercadolivre', price: 1299.00, shipping: 39.00, url: '#' },
      { storeId: 'magalu', price: 1349.00, shipping: 45.00, url: '#' },
      { storeId: 'amazon', price: 1399.00, shipping: 0, url: '#' }
    ]
  },
  {
    id: 32,
    name: 'Smartwatch Apple Watch SE 2ª Geração GPS 44mm Caixa em Alumínio Estelar',
    shortName: 'Apple Watch SE 2ª Geração 44mm',
    category: 'celulares',
    brand: 'Apple',
    rating: 4.9,
    reviewsCount: 1890,
    originalPrice: 3299.00,
    currentPrice: 2299.00,
    discount: 30,
    shippingFee: 0,
    isDealOfTheDay: true,
    isFeatured: true,
    salesCount: 1450,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80',
    gallery: ['https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80'],
    description: 'Recursos essenciais para se manter conectado, ativo, saudável e seguro. Inclui Detecção de Acidente, métricas de treino aprimoradas no watchOS e notificações de frequência cardíaca.',
    specs: {
      'Tamanho': '44 mm (Tela Retina OLED com até 1000 nits)',
      'Processador': 'Chip S8 SiP com processador de 2 núcleos de 64 bits',
      'Resistência': 'Resistente à água até 50 metros'
    },
    priceHistory: [{ date: 'Há 4 meses', price: 2799 }, { date: 'Atual', price: 2299 }],
    stores: [
      { storeId: 'amazon', price: 2299.00, shipping: 0, url: '#' },
      { storeId: 'fastshop', price: 2399.00, shipping: 0, url: '#' },
      { storeId: 'mercadolivre', price: 2450.00, shipping: 0, url: '#' }
    ]
  }
];

// Utilitários de busca de lojas e produtos
function getStoreById(storeId) {
  return STORES.find(s => s.id === storeId) || { id: storeId, name: storeId, logo: '🏬', rating: 4.5, shippingTime: 'Consulte prazos', badge: 'Loja' };
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}
