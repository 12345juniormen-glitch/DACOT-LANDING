import Link from "next/link";
import { ContactProvider } from "@/components/contact-modal";
import { LanguageSelector } from "@/components/language-selector";
import { SiteFooter } from "@/components/site-footer";
import { BrandMark, Wordmark } from "@/components/brand";
import { languageTag, messages, type Locale } from "@/lib/i18n";
import { legalDocuments, legalRoutes, type LegalDocumentKey } from "@/lib/legal-content";

export function LegalPage({ locale, documentKey }: { locale: Locale; documentKey: LegalDocumentKey }) {
  const doc = legalDocuments[locale][documentKey];
  const path = legalRoutes[locale][documentKey];
  const homeHref = `/${locale}/`;
  const homeLabel = locale === "pt" ? "Voltar para a DACOT" : "Back to DACOT";
  const updatedLabel = locale === "pt" ? "Última atualização" : "Last updated";

  return (
    <ContactProvider locale={locale}>
      <div className="min-h-screen bg-ink text-fg">
        <header className="border-b border-line">
          <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
            <Link prefetch={false} href={`${homeHref}#topo`} aria-label={messages[locale].home} className="inline-flex items-center gap-3">
              <BrandMark className="text-fg" />
              <Wordmark />
            </Link>
            <div className="flex items-center gap-3">
              <LanguageSelector locale={locale} pagePath={path} pagePaths={{
                pt: legalRoutes.pt[documentKey],
                en: legalRoutes.en[documentKey],
              }} />
              <Link href={`${homeHref}#topo`} className="hidden border-b border-line pb-1 font-mono text-[9px] uppercase tracking-[0.13em] text-muted transition-colors hover:border-copper/60 hover:text-fg sm:inline-flex">
                {homeLabel}
              </Link>
            </div>
          </div>
        </header>

        <main id="conteudo" className="mx-auto max-w-[1000px] px-5 pb-24 pt-16 md:px-10 md:pt-24">
          <div className="mb-10 border-b border-line pb-8 md:mb-14 md:pb-10">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-copper">
              {locale === "pt" ? "DACOT · Informações legais" : "DACOT · Legal information"}
            </p>
            <h1 className="font-display text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.055em]">{doc.title}</h1>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">{updatedLabel} · {doc.updated}</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_230px] lg:gap-16">
            <article className="min-w-0">
              <p className="mb-10 max-w-[70ch] text-[16px] leading-[1.85] text-muted">{doc.intro}</p>
              {doc.reviewNote && <aside className="mb-10 border-l border-copper/70 bg-surface-1/40 px-5 py-4 text-[13px] leading-[1.8] text-muted" aria-label={locale === "pt" ? "Informação a confirmar" : "Information to confirm"}>{doc.reviewNote}</aside>}
              <div className="space-y-10">
                {doc.sections.map((section, index) => (
                  <section id={`legal-section-${index}`} key={section.heading} className="border-t border-line pt-6">
                    <h2 className="font-display text-[21px] font-medium tracking-[-0.025em] text-fg">{section.heading}</h2>
                    <div className="mt-4 space-y-4 text-[14px] leading-[1.85] text-muted">
                      {section.paragraphs.map((paragraph, index) => <LegalParagraph key={index} text={paragraph} />)}
                      {section.bullets && <ul className="list-disc space-y-2 pl-5 marker:text-copper">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
                    </div>
                  </section>
                ))}
              </div>
            </article>

            <aside className="h-fit border-t border-line pt-5 lg:sticky lg:top-8 lg:border-t-0 lg:pt-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-faint">{locale === "pt" ? "Nesta página" : "On this page"}</p>
              <nav className="mt-4 flex flex-col gap-3" aria-label={locale === "pt" ? "Navegação do documento" : "Document navigation"}>
                {doc.sections.map((section, index) => <a key={section.heading} href={`#legal-section-${index}`} className="text-[12px] leading-relaxed text-muted transition-colors hover:text-fg">{section.heading.replace(/^\d+\. /, "")}</a>)}
              </nav>
              <p className="mt-8 border-t border-line pt-5 text-[12px] leading-relaxed text-faint">
                {locale === "pt" ? "Versão em" : "Read in"} {locale === "pt" ? "English" : "Português"}: {" "}
                <Link href={locale === "pt" ? `/en/${legalRoutes.en[documentKey]}/` : `/pt/${legalRoutes.pt[documentKey]}/`} hrefLang={locale === "pt" ? languageTag.en : languageTag.pt} className="text-muted underline decoration-line underline-offset-4 hover:text-fg">
                  {locale === "pt" ? "EN" : "PT"}
                </Link>
              </p>
            </aside>
          </div>
        </main>
        <SiteFooter locale={locale} homeHref={homeHref} />
      </div>
    </ContactProvider>
  );
}

function LegalParagraph({ text }: { text: string }) {
  const parts = text.split(/(https:\/\/www\.instagram\.com\/dacot\.oficial\/)/g);
  return <p>{parts.map((part, index) => part.startsWith("https://")
    ? <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="break-all text-fg underline decoration-line underline-offset-4 hover:decoration-copper">{part}</a>
    : part)}</p>;
}
