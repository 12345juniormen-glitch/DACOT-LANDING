import type { Metadata } from "next";
import { Landing } from "@/components/landing";
import { languageTag, messages } from "@/lib/i18n";
import { getRouteLocale, type LanguageParams } from "@/lib/i18n/route";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ language: [] }, { language: ["pt"] }, { language: ["en"] }];
}

export async function generateMetadata({ params }: { params: LanguageParams }): Promise<Metadata> {
  const { locale } = await getRouteLocale(params);
  const t = messages[locale];
  const canonical = `/${locale}/`;
  return {
    metadataBase: new URL("https://dacot.com.br"),
    title: t.seoTitle,
    description: t.seoDescription,
    keywords: t.seoKeywords.split(","),
    alternates: {
      canonical,
      languages: { "pt-BR": "/pt/", "en-US": "/en/", "x-default": "/" },
    },
    openGraph: {
      title: t.seoTitle,
      description: t.ogDescription,
      locale: languageTag[locale].replace("-", "_"),
      alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
      type: "website",
      url: canonical,
    },
  };
}

export default async function Page({ params }: { params: LanguageParams }) {
  const { locale } = await getRouteLocale(params);
  return <Landing locale={locale} />;
}
