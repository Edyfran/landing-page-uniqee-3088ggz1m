// Helper to serialize icons for storage (we'll map them back in component)
// For simplicity in this specific "no-backend" task, we will keep icon keys as strings
// and map them in the components.

export const defaultContent = {
  // Branding & Identity
  branding: {
    siteName: 'Uniqee',
    tagline: 'Personalizados com identidade.',
    logo: '', // URL or base64 of logo image
    favicon: '', // URL or base64 of favicon
  },
  // SEO Settings
  seo: {
    title: 'Uniqee - Camisetas e Canecas Personalizadas',
    description:
      'Camisetas e canecas personalizadas para presentes, eventos e empresas. Atendimento rápido, arte aprovada antes de produzir e resultado com acabamento profissional.',
    keywords:
      'camisetas personalizadas, canecas personalizadas, presentes personalizados, brindes corporativos, personalização, eventos, uniformes',
    ogTitle: 'Uniqee - Personalizados com Identidade',
    ogDescription:
      'Crie camisetas e canecas únicas para presentear, marcar eventos ou fortalecer sua marca.',
    ogImage: '/og-image.png',
    siteUrl: 'https://uniqee.com.br',
    twitterHandle: '',
  },
  // Contact & Social Links
  links: {
    whatsappNumber: '5511999999999',
    whatsappDefaultMessage: 'Olá! Gostaria de pedir um orçamento para personalização.',
    instagramUrl: 'https://instagram.com/uniqee',
    instagramHandle: '@uniqee',
    catalogUrl: 'https://example.com/catalogo.pdf',
    email: '',
  },
  // Floating WhatsApp Button
  floatingWhatsApp: {
    enabled: true,
    position: 'right' as 'left' | 'right',
    showAfterScroll: 100, // pixels
    message: 'Olá! Vi o site e gostaria de saber mais.',
    tooltipText: 'Precisa de ajuda? Fale conosco!',
    showTooltipAfter: 3000, // milliseconds
  },
  // Social Proof / Statistics
  socialProof: {
    enabled: true,
    title: '',
    style: 'gradient' as 'gradient' | 'dark' | 'light',
    items: [
      {
        icon: 'Users',
        value: 500,
        suffix: '+',
        prefix: '',
        label: 'Clientes Satisfeitos',
      },
      {
        icon: 'Package',
        value: 2000,
        suffix: '+',
        prefix: '',
        label: 'Produtos Entregues',
      },
      {
        icon: 'Star',
        value: 5,
        suffix: '⭐',
        prefix: '',
        label: 'Avaliação Média',
      },
      {
        icon: 'Clock',
        value: 48,
        suffix: 'h',
        prefix: '',
        label: 'Prazo Médio',
      },
    ],
  },
  header: {
    menu: [
      { label: 'Produtos', href: '#produtos' },
      { label: 'Como funciona', href: '#como-funciona' },
      { label: 'Galeria', href: '#galeria' },
      { label: 'Depoimentos', href: '#depoimentos' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contato', href: '#contato' },
    ],
    primaryButton: 'Pedir orçamento no WhatsApp',
    secondaryButton: 'Ver catálogo',
  },
  hero: {
    title:
      'Personalizados com identidade. <br /> <span class="text-primary">Do seu jeito.</span> <br /> Para qualquer ocasião.',
    subtitle:
      'Na Uniqee, você cria camisetas e canecas personalizadas para presentear, marcar eventos ou fortalecer sua marca. Atendimento rápido, arte aprovada antes de produzir e resultado com acabamento profissional.',
    benefits: [
      'Arte enviada para aprovação antes da produção',
      'Personalização para todas as idades e estilos',
      'Pedidos individuais ou em quantidade (eventos e empresas)',
    ],
    ctaPrimary: 'Quero personalizar agora',
    ctaSecondary: 'Ver modelos',
    image:
      'https://img.usecurling.com/p/600/600?q=custom%20t-shirt%20mug%20gift',
  },
  products: {
    title: 'Escolha o que você quer personalizar',
    description:
      'Do presente único ao pedido em quantidade: você escolhe o produto, o tema e o estilo. A gente transforma sua ideia em algo que dá orgulho de usar e de entregar.',
    items: [
      {
        icon: 'Shirt',
        title: 'Camisetas personalizadas',
        description:
          'Camisetas com frases, nomes, temas, profissões, datas e estampas exclusivas.',
        action: 'Quero minha camiseta',
        message: 'Olá, gostaria de personalizar uma camiseta!',
      },
      {
        icon: 'Coffee',
        title: 'Canecas personalizadas',
        description:
          'Canecas com foto, mensagem, arte temática ou identidade da sua empresa.',
        action: 'Quero minha caneca',
        message: 'Olá, gostaria de personalizar uma caneca!',
      },
      {
        icon: 'Gift',
        title: 'Kits presenteáveis',
        description:
          'Combine camiseta + caneca para surpreender com um presente completo.',
        action: 'Quero um kit',
        message: 'Olá, gostaria de saber mais sobre kits presenteáveis!',
      },
      {
        icon: 'Users',
        title: 'Eventos e turmas',
        description:
          'Aniversários, formaturas, equipes, igrejas e grupos: personalização por tema e quantidade.',
        action: 'Fazer pedido para evento',
        message: 'Olá, gostaria de fazer um pedido para um evento!',
      },
      {
        icon: 'Building',
        title: 'Empresas e brindes',
        description:
          'Canecas e camisetas para ações promocionais, kits internos e lembranças corporativas.',
        action: 'Orçamento para empresa',
        message: 'Olá, gostaria de um orçamento para minha empresa!',
      },
      {
        icon: 'Sparkles',
        title: 'Temas variados',
        description:
          'Geek, gamer, fitness, romântico, minimalista, divertido: do clássico ao criativo.',
        action: 'Escolher um tema',
        message: 'Olá, gostaria de ver opções de temas!',
      },
    ],
  },
  audience: {
    title: 'Para todas as idades, gêneros e estilos',
    description:
      'A Uniqee foi feita para atender pessoas e marcas que querem algo com personalidade — sem padrão genérico e sem “mais do mesmo”.',
    items: [
      {
        icon: 'Heart',
        title: 'Presentes com significado',
        text: 'Aniversários, datas especiais, casal, amigos, família.',
      },
      {
        icon: 'Users',
        title: 'Eventos memoráveis',
        text: 'Turmas, equipes, igrejas, confraternizações, formaturas.',
      },
      {
        icon: 'Briefcase',
        title: 'Empresas que querem presença',
        text: 'Brindes, uniformes, ações e kits personalizados.',
      },
      {
        icon: 'Gamepad2',
        title: 'Quem ama um tema específico',
        text: 'Geek, gamer, fitness, profissões e hobbies.',
      },
    ],
  },
  values: {
    title: 'Por que escolher a Uniqee?',
    image: 'https://img.usecurling.com/p/600/500?q=quality%20t-shirt%20design',
    items: [
      'Personalização de verdade: nome, frase, foto, tema e estilo do seu jeito.',
      'Atendimento consultivo: você não precisa ter a ideia perfeita — a gente te ajuda.',
      'Aprovação antes de produzir: você confere a prévia e só então seguimos.',
      'Qualidade e acabamento: foco em um resultado bonito e durável.',
      'Flexibilidade: fazemos de 1 unidade a pedidos em quantidade, conforme sua necessidade.',
    ],
  },
  howItWorks: {
    title: 'Simples, rápido e sem complicação',
    description:
      'Entenda como transformamos sua ideia em realidade em apenas 4 passos.',
    items: [
      {
        icon: 'MessageSquare',
        title: '1. Contato',
        description:
          'Você chama no WhatsApp e diz o que quer (camiseta, caneca ou kit).',
      },
      {
        icon: 'Lightbulb',
        title: '2. Ideia',
        description:
          'Você envia a ideia (tema, frase, foto, referência, cores, quantidade e data).',
      },
      {
        icon: 'CheckSquare',
        title: '3. Aprovação',
        description:
          'A gente cria a prévia e envia para você aprovar ou ajustar.',
      },
      {
        icon: 'PackageCheck',
        title: '4. Entrega',
        description:
          'Produção e entrega/retirada conforme combinado. Pronto: personalizado do jeito certo.',
      },
    ],
    note: '* Prazos e valores variam conforme quantidade e complexidade da arte.',
  },
  gallery: {
    title: 'Veja alguns estilos e inspirações',
    description:
      'Aqui você encontra ideias de temas, combinações e modelos. Se você não vir exatamente o que imaginou, melhor ainda: a Uniqee cria do zero para você.',
    cta: 'Quero um assim (ou melhor)',
    images: [
      {
        src: 'https://img.usecurling.com/p/600/600?q=custom%20t-shirt%20design',
        alt: 'Camiseta Personalizada 1',
      },
      {
        src: 'https://img.usecurling.com/p/600/600?q=custom%20mug%20gift',
        alt: 'Caneca Personalizada 1',
      },
      {
        src: 'https://img.usecurling.com/p/600/600?q=personalized%20gift%20kit',
        alt: 'Kit Presente',
      },
      {
        src: 'https://img.usecurling.com/p/600/600?q=event%20t-shirts',
        alt: 'Camisetas de Evento',
      },
      {
        src: 'https://img.usecurling.com/p/600/600?q=corporate%20mug',
        alt: 'Caneca Corporativa',
      },
      {
        src: 'https://img.usecurling.com/p/600/600?q=geek%20t-shirt',
        alt: 'Camiseta Geek',
      },
    ],
  },
  testimonials: {
    title: 'Quem compra, recomenda',
    description:
      'Nosso foco é fazer você se sentir seguro(a) desde o primeiro contato até o produto final.',
    items: [
      {
        text: 'Amei o atendimento e a prévia ficou idêntica ao que eu imaginava. Chegou perfeito.',
        author: 'Cliente Satisfeita',
        rating: 5,
      },
      {
        text: 'Fiz para presente e foi um sucesso. Qualidade ótima e entrega no prazo.',
        author: 'Ricardo S.',
        rating: 5,
      },
      {
        text: 'Encomendei para evento e ficou tudo padronizado, bonito e bem feito.',
        author: 'Organização Eventos',
        rating: 5,
      },
    ],
  },
  combos: {
    title: 'Combos e pedidos em quantidade',
    description:
      'Vai presentear ou organizar evento? Temos condições especiais para pedidos em quantidade e sugestões de kits que valorizam ainda mais a entrega.',
    cta: 'Pedir orçamento',
    image: 'https://img.usecurling.com/p/800/600?q=bulk%20t-shirts%20order',
    items: [
      'Kits presenteáveis (camiseta + caneca)',
      'Eventos e turmas (personalização por tema e quantidade)',
      'Empresas (brindes e kits com identidade visual)',
    ],
  },
  faq: {
    title: 'Dúvidas frequentes',
    items: [
      {
        question: '1. Vocês fazem 1 unidade?',
        answer: 'Sim. Fazemos pedidos individuais e também em quantidade.',
      },
      {
        question: '2. Como sei como vai ficar?',
        answer: 'Você recebe uma prévia para aprovar antes da produção.',
      },
      {
        question: '3. Posso enviar uma imagem ou referência?',
        answer:
          'Pode sim. Envie foto, print, frase, tema ou qualquer inspiração.',
      },
      {
        question: '4. Qual o prazo?',
        answer:
          'Depende do volume do pedido e do tipo de personalização. Informamos o prazo no orçamento.',
      },
      {
        question: '5. Vocês entregam?',
        answer:
          'Combinamos entrega ou retirada conforme sua cidade e necessidade.',
      },
      {
        question: '6. Posso pedir para evento/empresa?',
        answer: 'Sim. Organizamos por tema, quantidade e padronização da arte.',
      },
    ],
  },
  contact: {
    title: 'Pronto(a) para criar o seu personalizado?',
    description:
      'Chame agora e diga: produto, tema, quantidade e data. Se você ainda estiver em dúvida, a gente te orienta e monta as melhores opções.',
    buttons: {
      whatsapp: 'Chamar no WhatsApp',
      instagram: 'Falar no Instagram',
      catalog: 'Ver catálogo',
    },
    confidence:
      '✨ Atendimento rápido. Prévia para aprovação. Personalização com identidade.',
  },
  footer: {
    text: 'Camisetas e canecas personalizadas para presentes, eventos e empresas. Atendimento via WhatsApp e Instagram.',
    copyright: '© {year} {siteName}. Todos os direitos reservados.',
    showSocialLinks: true,
  },
  theme: {
    // Main colors
    primary: '0 100% 71%',
    secondary: '176 57% 55%',
    // Background & Text
    background: '210 17% 98%',
    foreground: '210 10% 23%',
    // Muted/Subtle colors
    muted: '210 16% 93%',
    mutedForeground: '208 7% 46%',
    // Card colors
    card: '0 0% 100%',
    cardForeground: '210 10% 23%',
    // Border & Input
    border: '214.3 31.8% 91.4%',
    // Typography
    fontFamily: 'Inter',
    fontFamilyHeading: 'Inter',
    // Border radius
    borderRadius: '0.5rem',
  },
}

export type ContentState = typeof defaultContent
