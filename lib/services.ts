export type ServiceFaq = { q: string; a: string };

export type ServicePage = {
  slug: string;
  title: string;
  shortTitle: string;
  /** Title tag / OG */
  metaTitle: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  sections: { title: string; body: string; bullets?: string[] }[];
  faqs: ServiceFaq[];
  whatsappPrefill: string;
  related: string[];
  keywords: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "mei",
    title: "Contabilidade para MEI",
    shortTitle: "MEI",
    metaTitle: "Contabilidade MEI no Rio de Janeiro",
    description:
      "Acompanhamento de MEI no RJ: DAS, obrigações, desenquadramento e o momento certo de migrar de regime — com atendimento direto no WhatsApp.",
    h1: "Contabilidade para MEI no Rio de Janeiro",
    eyebrow: "MEI",
    intro:
      "O MEI é simples — até deixar de ser. Cuidamos das obrigações do dia a dia e acompanhamos o ponto em que o enquadramento deixa de ser o melhor caminho, para a migração acontecer no tempo certo.",
    sections: [
      {
        title: "O que acompanhamos",
        body: "Rotina objetiva para o MEI ficar regular e com o calendário sob controle.",
        bullets: [
          "DAS e prazos mensais",
          "Declaração anual do MEI (DASN-SIMEI)",
          "Emissão e organização de notas, quando aplicável",
          "Orientação sobre limite de faturamento e contratação",
        ],
      },
      {
        title: "Quando o MEI deixa de caber",
        body: "Faturamento, nota fiscal e contratação de funcionários mudam o jogo. Monitoramos esses sinais para você não descobrir o desenquadramento só na fiscalização.",
        bullets: [
          "Leitura do faturamento ao longo do ano",
          "Sinais de desenquadramento e próximos passos",
          "Planejamento da migração para outro regime",
        ],
      },
      {
        title: "Como começamos",
        body: "Você envia o CNPJ e o contexto do negócio. Fazemos o diagnóstico e alinhamos o que entra na primeira quinzena.",
      },
    ],
    faqs: [
      {
        q: "Vocês atendem MEI no Rio de Janeiro?",
        a: "Sim. Atendemos MEI no RJ e região, com canal principal no WhatsApp e orientação clara sobre prazos e enquadramento.",
      },
      {
        q: "O que acontece se eu passar do limite do MEI?",
        a: "É preciso migrar de regime no tempo certo. Acompanhamos o faturamento e orientamos a transição para evitar multa e imposto no escuro.",
      },
      {
        q: "MEI precisa de contador?",
        a: "Não é obrigatório em todos os casos, mas ajuda quando há nota, crescimento ou dúvida de regime — principalmente perto do limite.",
      },
    ],
    whatsappPrefill:
      "Olá! Vim pelo site (página MEI) e quero conversar sobre contabilidade para MEI.",
    related: ["abertura-de-empresa", "simples-nacional", "troca-de-contador"],
    keywords: [
      "contabilidade MEI",
      "MEI Rio de Janeiro",
      "DAS MEI",
      "desenquadramento MEI",
      "contador MEI RJ",
    ],
  },
  {
    slug: "abertura-de-empresa",
    title: "Abertura de empresa",
    shortTitle: "Abertura",
    metaTitle: "Abrir empresa e CNPJ no Rio de Janeiro",
    description:
      "Abertura de empresa e CNPJ no RJ: CNAE, tipo societário, regime tributário e documentação — com orientação antes de protocolar.",
    h1: "Abertura de empresa e CNPJ no Rio de Janeiro",
    eyebrow: "Abertura",
    intro:
      "Abrir empresa não é só gerar CNPJ. Alinhamos atividade, CNAE, tipo societário e regime tributário para a estrutura nascer adequada ao negócio — não só “rápida”.",
    sections: [
      {
        title: "O que definimos juntos",
        body: "Escolhas no começo evitam retrabalho e custo depois.",
        bullets: [
          "Tipo societário (MEI, LTDA e demais opções cabíveis)",
          "CNAE e atividades principais/secundárias",
          "Regime tributário inicial",
          "Documentação dos sócios e endereço",
        ],
      },
      {
        title: "Passo a passo",
        body: "Do envio dos documentos à empresa regular, com acompanhamento em cada etapa.",
        bullets: [
          "Lista objetiva do que você precisa enviar",
          "Análise antes de protocolar",
          "Acompanhamento dos órgãos e liberações",
          "Orientações finais para começar a operar",
        ],
      },
      {
        title: "Depois da abertura",
        body: "Se quiser, seguimos na rotina: notas, impostos, folha e calendário fiscal — para a empresa não ficar órfã depois do CNPJ.",
      },
    ],
    faqs: [
      {
        q: "Quanto tempo leva para abrir uma empresa no RJ?",
        a: "Depende do tipo societário, da documentação e das liberações municipais/estaduais. Na conversa inicial damos um prazo realista para o seu caso.",
      },
      {
        q: "Posso abrir como MEI ou preciso de LTDA?",
        a: "Depende da atividade, do faturamento previsto e se haverá sócios ou funcionários. Orientamos o enquadramento adequado antes de protocolar.",
      },
      {
        q: "Quais documentos preciso?",
        a: "Em geral: documentos dos sócios, comprovante de endereço, atividade pretendida e definição do tipo societário. Fechamos a lista completa na primeira conversa.",
      },
    ],
    whatsappPrefill:
      "Olá! Vim pelo site (abertura de empresa) e quero abrir um CNPJ / empresa no RJ.",
    related: ["mei", "simples-nacional", "imposto-de-renda"],
    keywords: [
      "abertura de empresa RJ",
      "abrir CNPJ Rio de Janeiro",
      "abrir empresa Rio de Janeiro",
      "contabilidade abertura de empresa",
    ],
  },
  {
    slug: "troca-de-contador",
    title: "Troca de contador",
    shortTitle: "Troca de contador",
    metaTitle: "Troca de contador no Rio de Janeiro",
    description:
      "Troca de contador sem deixar a empresa sem entregas: transferência de responsabilidade técnica, pasta digital e retomada da rotina fiscal.",
    h1: "Troca de contador sem perder a rotina",
    eyebrow: "Transição",
    intro:
      "Trocar de contador não precisa virar buraco de obrigações. Organizamos a transferência da responsabilidade técnica e a pasta da empresa para a rotina continuar no prazo.",
    sections: [
      {
        title: "Como funciona a transição",
        body: "Processo claro, com o mínimo de atrito para você e para o escritório anterior.",
        bullets: [
          "Pedido de transferência da responsabilidade técnica",
          "Recebimento e conferência da pasta digital (ou física)",
          "Levantamento de pendências e prazos abertos",
          "Calendário da primeira quinzena sob o novo atendimento",
        ],
      },
      {
        title: "O que pedimos no início",
        body: "CNPJ, acesso ao e-CAC / GOV quando necessário, e o contato do contador atual — para a transição ser objetiva.",
      },
      {
        title: "O que você ganha",
        body: "Um interlocutor que explica o que está acontecendo, além de cumprir prazo. Canal direto no WhatsApp.",
      },
    ],
    faqs: [
      {
        q: "A troca de contador trava a empresa?",
        a: "Não precisa. Com a pasta e a responsabilidade técnica alinhadas, as entregas seguem. Organizamos a transição para não ficar buraco no meio do caminho.",
      },
      {
        q: "Preciso avisar o contador atual?",
        a: "Sim — a transferência da responsabilidade técnica faz parte do processo. Orientamos o passo a passo na conversa inicial.",
      },
      {
        q: "Vocês assumem empresa com pendência?",
        a: "Sim, após diagnóstico. Mapeamos o que está em aberto e priorizamos o que vence primeiro.",
      },
    ],
    whatsappPrefill:
      "Olá! Vim pelo site (troca de contador) e quero transferir a contabilidade da minha empresa.",
    related: ["mei", "simples-nacional", "abertura-de-empresa"],
    keywords: [
      "troca de contador",
      "trocar de contador RJ",
      "mudar de contador",
      "contabilidade Rio de Janeiro",
    ],
  },
  {
    slug: "simples-nacional",
    title: "Simples Nacional",
    shortTitle: "Simples Nacional",
    metaTitle: "Contabilidade Simples Nacional no RJ",
    description:
      "Rotina e orientação no Simples Nacional: anexos, DAS, obrigações acessórias e leitura do regime certo para o porte da empresa.",
    h1: "Contabilidade no Simples Nacional",
    eyebrow: "Simples Nacional",
    intro:
      "O Simples simplifica a guia — não a decisão. Cuidamos da rotina fiscal e ajudamos a ler se o anexo e o porte ainda fazem sentido para o seu negócio.",
    sections: [
      {
        title: "Rotina no Simples",
        body: "Obrigações em dia, com calendário claro.",
        bullets: [
          "Apuração e DAS",
          "Obrigações acessórias do regime",
          "Organização de notas e documentos",
          "Acompanhamento de sublimites e mudanças de faixa",
        ],
      },
      {
        title: "Orientação de regime",
        body: "Nem sempre o Simples é o melhor caminho para sempre. Analisamos o perfil da empresa sem promessa milagrosa — com base em faturamento, atividade e estrutura.",
      },
      {
        title: "Para quem é",
        body: "Empresas no Simples no Rio de Janeiro e região que querem prazo em dia e conversa direta sobre o que muda no negócio.",
      },
    ],
    faqs: [
      {
        q: "Vocês cuidam da DAS do Simples?",
        a: "Sim. Apuração, guia e prazos fazem parte da rotina — com aviso claro do que vence e do que precisa de documento.",
      },
      {
        q: "Dá para sair do Simples depois?",
        a: "Sim, quando o porte ou a atividade pedem outro regime. Avaliamos o momento certo com base nos números da empresa.",
      },
      {
        q: "Atendem empresa que veio do MEI?",
        a: "Sim. A migração MEI → Simples (ou outro regime) é um dos pontos que mais acompanhamos.",
      },
    ],
    whatsappPrefill:
      "Olá! Vim pelo site (Simples Nacional) e quero conversar sobre a contabilidade da minha empresa.",
    related: ["mei", "abertura-de-empresa", "imposto-de-renda"],
    keywords: [
      "Simples Nacional",
      "contabilidade Simples Nacional",
      "DAS Simples",
      "contador Simples Nacional RJ",
    ],
  },
  {
    slug: "imposto-de-renda",
    title: "Imposto de Renda",
    shortTitle: "Imposto de Renda",
    metaTitle: "Imposto de Renda PF e PJ no Rio de Janeiro",
    description:
      "Imposto de Renda pessoa física e jurídica no RJ: declaração, conferência de rendimentos e documentação — com prazo e orientação clara.",
    h1: "Imposto de Renda pessoa física e jurídica",
    eyebrow: "IR",
    intro:
      "IR sem susto começa com documento em ordem. Fazemos a declaração e a conferência do que realmente entra na apuração — para pessoa física e para a empresa.",
    sections: [
      {
        title: "Pessoa física (IRPF)",
        body: "Declaração com conferência de rendimentos, deduções e o que precisa estar documentado.",
        bullets: [
          "Organização de informes e comprovantes",
          "Conferência de rendimentos e despesas médicas",
          "Entrega no prazo e orientação sobre restituição/débito",
        ],
      },
      {
        title: "Pessoa jurídica (IRPJ)",
        body: "Apuração conforme o regime da empresa, integrada à rotina fiscal — não um arquivo à parte no fim do ano.",
      },
      {
        title: "Época da entrega",
        body: "No Instagram reunimos o que mais gera dúvida na temporada. No atendimento, o foco é a sua pasta e o seu calendário.",
      },
    ],
    faqs: [
      {
        q: "Vocês fazem IRPF e IRPJ?",
        a: "Sim. Pessoa física e jurídica, com conferência de documentos e orientação sobre o que entra na apuração.",
      },
      {
        q: "Preciso guardar quais documentos?",
        a: "Informes de rendimento, recibos médicos, comprovantes de pagamento e extratos relevantes. Na conversa montamos a lista do seu caso.",
      },
      {
        q: "Atendem só no Rio?",
        a: "A base é Rio de Janeiro e região, com atendimento digital pelo WhatsApp. Combinamos o formato conforme a necessidade.",
      },
    ],
    whatsappPrefill:
      "Olá! Vim pelo site (Imposto de Renda) e quero ajuda com a declaração / IR da empresa.",
    related: ["mei", "simples-nacional", "troca-de-contador"],
    keywords: [
      "Imposto de Renda",
      "IRPF Rio de Janeiro",
      "declaração de imposto de renda",
      "contabilidade IRPJ",
    ],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export function getServicePath(slug: string): string {
  return `/servicos/${slug}`;
}
