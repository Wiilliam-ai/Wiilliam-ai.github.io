import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import { contact, dictionaries, hasLocale, locales, siteUrl } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = dictionaries[lang];
  return {
    metadataBase: new URL(siteUrl),
    title: t.meta.title,
    description: t.meta.description,
    icons: { icon: "/icon.svg" },
    authors: [{ name: contact.fullName, url: siteUrl }],
    alternates: {
      canonical: `/${lang}/`,
      languages: { es: "/es/", en: "/en/", "x-default": "/es/" },
    },
    openGraph: {
      type: "profile",
      url: `/${lang}/`,
      title: t.meta.title,
      description: t.meta.description,
      siteName: contact.name,
      locale: lang === "es" ? "es_PE" : "en_US",
    },
    twitter: { card: "summary", title: t.meta.title, description: t.meta.description },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];

  // Datos estructurados para que Google entienda quién eres.
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: contact.fullName,
    alternateName: contact.name,
    jobTitle: t.hero.role,
    url: `${siteUrl}/${lang}/`,
    email: `mailto:${contact.email}`,
    address: { "@type": "PostalAddress", addressCountry: "PE" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad César Vallejo" },
    knowsAbout: t.tech.groups.flatMap((g) => g.items),
    sameAs: [contact.linkedin, contact.github],
  };

  return (
    <html lang={lang} className={`${fontVariables} antialiased`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
