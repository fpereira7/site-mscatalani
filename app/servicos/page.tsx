import type { Metadata } from "next";
import { CtaLink } from "@/components/CtaLink";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IconArrow } from "@/components/Icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getServicePath, servicePages } from "@/lib/services";
import { primaryCta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Serviços de contabilidade no Rio de Janeiro",
  description:
    "MEI, abertura de empresa, troca de contador, Simples Nacional e Imposto de Renda — contabilidade no RJ com atendimento direto no WhatsApp.",
  keywords: [
    "serviços contabilidade RJ",
    "contabilidade Rio de Janeiro",
    "MEI",
    "abertura de empresa",
    "troca de contador",
    "Simples Nacional",
    "Imposto de Renda",
  ],
  alternates: {
    canonical: "/servicos",
  },
  openGraph: {
    title: "Serviços de contabilidade no RJ | MS Catalani",
    description:
      "Páginas de serviço: MEI, abertura de CNPJ, troca de contador, Simples e IR.",
    url: `${site.url}/servicos`,
  },
};

export default function ServicosIndexPage() {
  const cta = primaryCta(
    "Olá! Vim pelo site (página de serviços) e gostaria de conversar sobre contabilidade.",
  );

  return (
    <>
      <Header />
      <main id="conteudo" className="bg-cream">
        <section className="border-b border-olive/10 bg-nude px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-20">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow">Serviços</p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-balance text-olive-deep md:text-5xl">
              Contabilidade por necessidade
            </h1>
            <p className="mt-6 text-[1.05rem] leading-relaxed text-muted">
              Escolha o tema que combina com a sua busca. Cada página explica o
              que cuidamos, dúvidas comuns e o caminho para falar no WhatsApp —
              com atendimento digital em todo o Brasil.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <ul className="space-y-4">
            {servicePages.map((page) => (
              <li key={page.slug}>
                <a
                  href={getServicePath(page.slug)}
                  className="group block border border-olive/15 px-5 py-6 transition hover:border-olive/35 hover:bg-nude/50 md:px-7"
                >
                  <span className="text-[0.7rem] tracking-[0.16em] text-olive uppercase">
                    {page.eyebrow}
                  </span>
                  <span className="mt-2 flex items-start justify-between gap-4">
                    <span className="font-serif text-2xl text-olive-deep md:text-3xl">
                      {page.title}
                    </span>
                    <IconArrow className="mt-2 size-4 shrink-0 text-bronze-deep transition group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-3 block text-[0.95rem] leading-relaxed text-muted">
                    {page.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <CtaLink href={cta.href}>
              {cta.label}
              <IconArrow />
            </CtaLink>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
