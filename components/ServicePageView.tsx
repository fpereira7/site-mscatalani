import { CtaLink } from "@/components/CtaLink";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IconArrow } from "@/components/Icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  getServicePath,
  servicePages,
  type ServicePage,
} from "@/lib/services";
import { primaryCta, site } from "@/lib/site";

type ServicePageViewProps = {
  page: ServicePage;
};

export function ServicePageView({ page }: ServicePageViewProps) {
  const cta = primaryCta(page.whatsappPrefill);
  const related = page.related
    .map((slug) => servicePages.find((item) => item.slug === slug))
    .filter(Boolean) as ServicePage[];

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    description: page.description,
    url: `${site.url}${getServicePath(page.slug)}`,
    provider: {
      "@type": "AccountingService",
      name: site.legalName,
      url: site.url,
      telephone: `+${site.whatsappNumber}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.locality,
        addressRegion: site.region,
        addressCountry: site.country,
      },
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Rio de Janeiro",
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: site.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Serviços",
        item: `${site.url}/servicos`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.shortTitle,
        item: `${site.url}${getServicePath(page.slug)}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <Header />
      <main id="conteudo" className="bg-cream">
        <section className="border-b border-olive/10 bg-nude px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="text-[0.72rem] tracking-[0.14em] text-olive uppercase"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="transition hover:text-olive-deep">
                    Início
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a
                    href="/servicos"
                    className="transition hover:text-olive-deep"
                  >
                    Serviços
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-olive-deep">{page.shortTitle}</li>
              </ol>
            </nav>
            <p className="eyebrow mt-8">{page.eyebrow}</p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-balance text-olive-deep md:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-muted">
              {page.intro}
            </p>
            <div className="mt-10">
              <CtaLink href={cta.href}>
                {cta.label}
                <IconArrow />
              </CtaLink>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <div className="space-y-14">
            {page.sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-serif text-3xl text-olive-deep">
                  {section.title}
                </h2>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
                  {section.body}
                </p>
                {section.bullets ? (
                  <ul className="mt-6 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.7rem] h-px w-3 shrink-0 bg-bronze"
                        />
                        <span className="text-[0.95rem] leading-snug text-olive-deep">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <section className="mt-16 border-t border-olive/15 pt-14">
            <h2 className="font-serif text-3xl text-olive-deep">
              Perguntas frequentes
            </h2>
            <div className="mt-6 border-t border-olive/15">
              {page.faqs.map((item) => (
                <details
                  key={item.q}
                  className="faq-item group border-b border-olive/15"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-5">
                    <span className="font-serif text-xl text-olive-deep">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="relative size-8 shrink-0 rounded-full border border-bronze/50"
                    >
                      <span className="absolute top-1/2 right-2 left-2 h-px bg-bronze-deep" />
                      <span className="absolute top-2 bottom-2 left-1/2 w-px bg-bronze-deep transition group-open:scale-y-0" />
                    </span>
                  </summary>
                  <p className="pb-5 pr-12 text-[0.95rem] leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {related.length > 0 ? (
            <section className="mt-16 border-t border-olive/15 pt-14">
              <h2 className="font-serif text-3xl text-olive-deep">
                Veja também
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <a
                      href={getServicePath(item.slug)}
                      className="block border border-olive/15 px-4 py-5 transition hover:border-olive/35 hover:bg-nude/40"
                    >
                      <span className="text-[0.7rem] tracking-[0.16em] text-olive uppercase">
                        Serviço
                      </span>
                      <span className="mt-2 block font-serif text-xl text-olive-deep">
                        {item.shortTitle}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mt-16 border border-olive/15 bg-nude px-6 py-10 md:px-10">
            <h2 className="font-serif text-3xl text-olive-deep">
              Quer falar sobre o seu caso?
            </h2>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-muted">
              Chame no WhatsApp com o contexto — respondemos pela conversa, sem
              formulário. Atendimento em {site.areaServedLabel}.
            </p>
            <div className="mt-8">
              <CtaLink href={cta.href}>
                {cta.label}
                <IconArrow />
              </CtaLink>
            </div>
          </section>

          <p className="mt-10 text-sm leading-relaxed text-muted">
            Conteúdo orientativo. Situações fiscais dependem do caso concreto —
            confirme prazos e enquadramento na conversa com a{" "}
            {site.ownerName}.
          </p>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
