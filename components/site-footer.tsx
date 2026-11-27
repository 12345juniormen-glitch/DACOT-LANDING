import { messages, type Locale } from "@/lib/i18n";
import { SocialContactLink } from "@/components/social-contact-link";
import { ContactTrigger } from "@/components/contact-modal";
import Link from "next/link";
import { BrandMark, Wordmark } from "@/components/brand";

export function SiteFooter({ locale, homeHref = "" }: { locale: Locale; homeHref?: string }) {
  const t = messages[locale];
  const columns = [
    {
      title: t.platform,
      links: [
        [t.platform, `${homeHref}#plataforma`],
        [t.modules, `${homeHref}#modulos`],
        [t.configure, `${homeHref}#montar`],
        [t.how, `${homeHref}#como-funciona`],
      ],
    },
    {
      title: t.modules,
      links: [
        [t.orders, `${homeHref}#modulos`],
        [t.inventory, `${homeHref}#modulos`],
        [t.analytics, `${homeHref}#modulos`],
      ],
    },
  ];
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-12 py-14 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link prefetch={false} href={`${homeHref}#topo`} className="inline-flex items-center gap-3" aria-label={t.home}>
              <BrandMark className="text-fg" />
              <Wordmark />
            </Link>
            <p className="mt-5 max-w-[30ch] text-[13.5px] leading-relaxed text-faint">
              {t.footerCopy}
            </p>
            <SocialContactLink locale={locale} channel="whatsapp"
              className="mt-6 inline-flex items-center gap-2 border-b border-line pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-copper/60 hover:text-fg"
            >
              {t.whatsappLink}
            </SocialContactLink>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map(([label, href]) => (
                    <li key={label}>
                      <Link prefetch={false}
                        href={href}
                        className="text-[13px] text-muted transition-colors hover:text-fg"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                {t.contact}
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <ContactTrigger
                    className="text-[13px] text-muted transition-colors hover:text-fg"
                  >
                    {t.book}
                  </ContactTrigger>
                </li>
                <li>
                  <ContactTrigger
                    className="text-[13px] text-muted transition-colors hover:text-fg"
                  >
                    {t.team}
                  </ContactTrigger>
                </li>
              </ul>
              <p className="mt-6 max-w-[20ch] text-[11.5px] leading-relaxed text-faint/80">
                {t.brazil}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint/80">
            {t.copyright}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint/80">
            {t.builtFor}
          </p>
          <Link prefetch={false}
            href={`${homeHref}#topo`}
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
          >
            {t.backTop}
            <svg
              viewBox="0 0 16 16"
              className="size-3 transition-transform group-hover:-translate-y-0.5"
              fill="none"
              aria-hidden="true"
            >
              <path d="M8 14V2M3 7l5-5 5 5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="relative -mb-3 flex select-none items-baseline overflow-hidden pt-2 md:-mb-6">
          <span className="font-display text-[clamp(4.5rem,17vw,15rem)] font-semibold leading-[0.72] tracking-[-0.055em] text-fg/[0.07]">
            DACOT
          </span>
        </div>
      </div>
    </footer>
  );
}
