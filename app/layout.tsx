import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { seoKeywords, site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Contabilidade MEI e empresas no Rio de Janeiro | MS Catalani",
    template: "%s | MS Catalani",
  },
  description: site.description,
  applicationName: site.legalName,
  keywords: [...seoKeywords],
  authors: [{ name: site.ownerName }, { name: site.legalName }],
  creator: site.ownerName,
  publisher: site.legalName,
  category: "business",
  openGraph: {
    title: "Contabilidade MEI e empresas no RJ | MS Catalani",
    description: site.description,
    locale: "pt_BR",
    type: "website",
    siteName: site.legalName,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contabilidade MEI e empresas no RJ | MS Catalani",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#EDDFD6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${outfit.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream font-sans text-ink">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
