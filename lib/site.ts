export const site = {
  name: "MS Catalani",
  legalName: "MS Catalani Contabilidade",
  url: "https://ms-catalani.onrender.com",
  tagline: "Excelência que organiza. Confiança que transforma.",
  slogan: ["Excelência que organiza", "Confiança que transforma"],
  description:
    "Contabilidade no Rio de Janeiro para MEI, Simples Nacional e empresas. Abertura de CNPJ, IR, folha, regularização e consultoria tributária — mais de 20 anos de experiência, com atendimento próximo via WhatsApp.",
  ownerName: "Michelle Catalani",
  instagramUrl: "https://www.instagram.com/ms_catalani/",
  instagramHandle: "@ms_catalani",
  ownerInstagramUrl: "https://www.instagram.com/michellecatalani/",
  ownerInstagramHandle: "@michellecatalani",
  email: "mscatalanic@gmail.com",
  documentsEmail: "mscatalanicontabilidade@gmail.com",
  hours: "Horário comercial, de segunda a sexta",
  /** Schema.org OpeningHoursSpecification */
  openingHours: "Mo-Fr 09:00-18:00",
  phoneDisplay: "(21) 98466-8722",
  /** DDI + DDD + número, só dígitos. Ex.: 5521999999999 */
  whatsappNumber: "5521984668722",
  whatsappPrefill:
    "Olá! Vim pelo site da MS Catalani e gostaria de conversar sobre contabilidade.",
  /** Usado em schema / SEO local — não exibir como única área no UI. */
  locality: "Rio de Janeiro",
  region: "RJ",
  country: "BR",
  areaServedLabel: "Rio de Janeiro e região",
  /** Texto visível: atendimento amplo, não limitado a uma cidade. */
  serviceAreaDisplay: "Atendimento digital em todo o Brasil",
} as const;

/** Keywords principais para metadata (busca local + serviços). */
export const seoKeywords = [
  "contabilidade Rio de Janeiro",
  "contabilidade RJ",
  "contadora RJ",
  "MEI Rio de Janeiro",
  "abertura de empresa RJ",
  "abrir CNPJ Rio de Janeiro",
  "Simples Nacional",
  "contabilidade MEI",
  "troca de contador",
  "Imposto de Renda",
  "folha de pagamento",
  "consultoria tributária",
  "MS Catalani",
] as const;

export type PrimaryCta = {
  href: string;
  label: string;
  shortLabel: string;
  kind: "whatsapp" | "instagram";
};

export function whatsappHref(prefill?: string): string {
  const text = encodeURIComponent(prefill ?? site.whatsappPrefill);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function primaryCta(prefill?: string): PrimaryCta {
  if (site.whatsappNumber) {
    return {
      href: whatsappHref(prefill),
      label: "Falar no WhatsApp",
      shortLabel: "WhatsApp",
      kind: "whatsapp",
    };
  }

  return {
    href: site.instagramUrl,
    label: "Falar no Instagram",
    shortLabel: "Instagram",
    kind: "instagram",
  };
}

/** Âncoras com path absoluto para funcionar a partir de /servicos/... */
export const nav = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#instagram", label: "Instagram" },
  { href: "/#faq", label: "Dúvidas" },
  { href: "/#contato", label: "Contato" },
] as const;

type ServiceItem = { label: string; detail?: string };

export const serviceGroups: {
  title: string;
  body: string;
  items: ServiceItem[];
}[] = [
  {
    title: "Empresa",
    body: "Da abertura ao encerramento, com a estrutura em dia.",
    items: [
      { label: "Abertura de empresa" },
      { label: "Alteração contratual" },
      { label: "Distrato e encerramento de empresa" },
      { label: "Registro de marcas" },
      { label: "Folha e departamento pessoal" },
    ],
  },
  {
    title: "Regularização",
    body: "Pendências resolvidas e situação fiscal clara.",
    items: [
      {
        label: "Regularização de pendências",
        detail: "MEI · Simples Nacional · Lucro Presumido · Lucro Real",
      },
      { label: "Certidões e levantamento de situação fiscal" },
      { label: "Parcelamento e regularização de débitos" },
    ],
  },
  {
    title: "Tributário",
    body: "Imposto certo, no regime certo, no prazo certo.",
    items: [
      { label: "Análise tributária" },
      { label: "Planejamento tributário" },
      { label: "Rotina fiscal e obrigações acessórias" },
      { label: "Imposto de Renda pessoa física e jurídica" },
    ],
  },
];

export const extraServices = {
  lead: "Também ajudamos com",
  text: "emissão e renovação de passaporte e autorizações eletrônicas de viagem internacional (ETA e similares).",
};

export const trustItems = [
  {
    label: "Trajetória",
    title: "Mais de 20 anos de carreira",
    body: "Construída em multinacionais e empresas de grandes nomes do mercado.",
  },
  {
    label: "Regimes",
    title: "Do MEI ao Lucro Real",
    body: "Orientação conforme o porte e a atividade da empresa.",
  },
  {
    label: "Atendimento",
    title: "Próximo e humano",
    body: "Um interlocutor que explica, em vez de só enviar guia.",
  },
  {
    label: "Resultado",
    title: "Números que decidem",
    body: "Clareza fiscal para o negócio crescer com segurança.",
  },
] as const;

export const steps = [
  {
    n: "01",
    title: "Documentação",
    body: "Você encaminha a documentação necessária — identificação, CPF, comprovante de residência e cartão CNPJ, se houver.",
  },
  {
    n: "02",
    title: "Análise",
    body: "Fazemos a análise completa das informações para garantir segurança antes de qualquer procedimento.",
  },
  {
    n: "03",
    title: "Procedimentos",
    body: "Iniciamos os procedimentos conforme a sua necessidade: abertura, regularização, troca de contador ou rotina.",
  },
  {
    n: "04",
    title: "Orientações",
    body: "Ao concluir, você recebe todas as orientações e confirmações — e segue com um canal direto para dúvidas.",
  },
] as const;

export const clientRoutine = [
  {
    day: "02",
    title: "Departamento pessoal",
    body: "Atestados, faltas, horas extras, comissões e férias do mês.",
  },
  {
    day: "05",
    title: "Documentos contábeis",
    body: "XML das notas, serviços tomados, extratos e relatório de despesas, em PDF.",
  },
  {
    day: "20",
    title: "Impostos",
    body: "DAS, INSS, FGTS e ICMS — prazo em dia evita multa.",
  },
] as const;

export const instagramPosts = [
  {
    kicker: "MEI",
    title: "Desenquadramento do MEI",
    body: "Faturamento, nota e contratação mudam o regime. O momento certo evita multa e imposto no escuro.",
  },
  {
    kicker: "IR",
    title: "Imposto de Renda sem susto",
    body: "Declaração, despesas médicas e o que realmente entra na apuração — com prazo e documento em ordem.",
  },
  {
    kicker: "GOV",
    title: "Senha GOV e dois fatores",
    body: "Acesso da empresa não se compartilha no escuro. Verificação em duas etapas é o mínimo de segurança.",
  },
  {
    kicker: "Reforma",
    title: "Regras novas, rotina em dia",
    body: "O que muda no MEI e no IR precisa virar calendário — não um post que você vê e esquece.",
  },
] as const;

export const faqs = [
  {
    q: "Vocês atendem MEI?",
    a: "Sim. Acompanhamos o MEI e, principalmente, o ponto em que ele deixa de ser o melhor enquadramento — para a migração acontecer no tempo certo, não na fiscalização.",
  },
  {
    q: "Vocês fazem Imposto de Renda?",
    a: "Sim, para pessoa física e jurídica. No IRPF: declaração, conferência de rendimentos e o que precisa estar documentado. No IRPJ: apuração conforme o regime da empresa. No Instagram o destaque IR reúne o que mais gera dúvida na época da entrega.",
  },
  {
    q: "Como funciona a troca de contador?",
    a: "Você pede a transferência da responsabilidade técnica e a pasta digital (ou física) da empresa. Organizamos a transição para a rotina não ficar sem entregas no meio do caminho.",
  },
  {
    q: "Quais documentos preciso para abrir uma empresa?",
    a: "Em geral: documentos dos sócios, comprovante de endereço, atividade pretendida e definição do tipo societário. Na conversa inicial alinhamos a lista completa para o seu caso — inclusive CNAE e regime.",
  },
  {
    q: "O atendimento é presencial ou online?",
    a: "O canal principal é o WhatsApp, com conversa direta. Também estamos no Instagram @ms_catalani. Combinamos o formato de trabalho — digital e, quando fizer sentido, presencial — conforme a necessidade da empresa.",
  },
  {
    q: "Em quanto tempo a rotina começa?",
    a: "Depende da documentação e de haver ou não pendências anteriores. Depois do diagnóstico, alinhamos um calendário objetivo: o que entra na primeira quinzena e o que fica para o ciclo seguinte.",
  },
] as const;
