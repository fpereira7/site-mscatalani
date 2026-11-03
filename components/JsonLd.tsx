import { faqs, site } from "@/lib/site";

export function JsonLd() {
  const accountingService = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${site.url}/#business`,
    name: site.legalName,
    alternateName: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: `+${site.whatsappNumber}`,
    email: site.email,
    image: `${site.url}/brand/logo-simplificada.png`,
    priceRange: "$$",
    founder: {
      "@type": "Person",
      name: site.ownerName,
      jobTitle: "Contadora",
      sameAs: [site.ownerInstagramUrl],
    },
    sameAs: [site.instagramUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    areaServed: [
      {
        "@type": "City",
        name: site.locality,
      },
      {
        "@type": "AdministrativeArea",
        name: "Rio de Janeiro",
      },
      {
        "@type": "Country",
        name: "Brasil",
      },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+${site.whatsappNumber}`,
      email: site.email,
      availableLanguage: ["Portuguese"],
      areaServed: site.areaServedLabel,
    },
    serviceType: [
      "Abertura de empresa",
      "Alteração contratual",
      "Encerramento de empresa",
      "Contabilidade MEI",
      "Simples Nacional",
      "Regularização fiscal",
      "Parcelamento de débitos",
      "Planejamento tributário",
      "Imposto de Renda pessoa física e jurídica",
      "Registro de marcas",
      "Folha de pagamento",
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const webSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.legalName,
    description: site.description,
    inLanguage: "pt-BR",
    publisher: { "@id": `${site.url}/#business` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(accountingService) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSite) }}
      />
    </>
  );
}
