import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/ServicePageView";
import {
  getServicePage,
  getServicePath,
  servicePages,
} from "@/lib/services";
import { site } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};

  const path = getServicePath(page.slug);

  return {
    title: page.metaTitle,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${page.metaTitle} | MS Catalani`,
      description: page.description,
      url: `${site.url}${path}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.metaTitle} | MS Catalani`,
      description: page.description,
    },
  };
}

export default async function ServicoPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  return <ServicePageView page={page} />;
}
