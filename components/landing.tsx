import { languageTag, messages, type Locale } from "@/lib/i18n";
import { LandingPreloader } from "@/components/landing-preloader";
import { ContactProvider } from "@/components/contact-modal";
import { HeroParallax } from "@/components/hero-parallax";
import { getScreenshots } from "@/lib/hero-screenshots";
import { Configurator } from "@/components/configurator";
import { FinalCta } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { Method } from "@/components/method";
import { MobileCta } from "@/components/mobile-cta";
import { Modules } from "@/components/modules";
import { MotionRoot } from "@/components/motion-root";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SubmoduleSelectionProvider } from "@/components/submodule-selection";

export function Landing({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DACOT",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    t.schemaDescription,
  areaServed: "BR",
  inLanguage: languageTag[locale],
  publisher: {
    "@type": "Organization",
    name: "DACOT",
  },
};

  return (
    <SubmoduleSelectionProvider>
    <LandingPreloader locale={locale}>
    <ContactProvider locale={locale}>
    <div className="min-h-screen bg-ink pb-[72px] md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader locale={locale} />
      <MotionRoot />

      <main id="conteudo">
        <HeroParallax screenshots={getScreenshots(locale)}>
        <Hero locale={locale} />
        <section id="plataforma" className="border-t border-line">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
            <h2 className="section-title lg:col-span-7">{t.platformFirst}<br /><span className="text-muted">{t.platformLast}</span></h2>
            <p className="max-w-[40ch] text-[16.5px] leading-[1.7] text-muted lg:col-span-5">{t.platformCopy}</p>
          </div>
        </section>
        <Modules locale={locale} />
        </HeroParallax>
        <Method locale={locale} />
          <Configurator locale={locale} />
          <FinalCta locale={locale} />
      </main>

      <SiteFooter locale={locale} />
      <MobileCta locale={locale} />
    </div>
    </ContactProvider>
    </LandingPreloader>
    </SubmoduleSelectionProvider>
  );
}
