import { messages, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { SectionLabel } from "@/components/section-label";
import { SubmoduleDisclosure } from "@/components/submodule-disclosure";
import { getLocalizedSubmodules } from "@/lib/i18n/submodules";
import type { ModuleId } from "@/lib/contact-mailto";

export function Modules({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const submodules = getLocalizedSubmodules(locale);
  const modules: {
    index: string;
    title: string;
    tag: string;
    problem: string;
    submodules: ReturnType<typeof getLocalizedSubmodules>[ModuleId];
  }[] = [
    {
      index: "01",
      title: t.orders,
      tag: t.operations,
      problem: t.ordersCopy,
      submodules: submodules.pedidos,
    },
    {
      index: "02",
      title: t.inventory,
      tag: t.supplies,
      problem: t.inventoryCopy,
      submodules: submodules.estoque,
    },
    {
      index: "03",
      title: t.analytics,
      tag: t.decisions,
      problem: t.analyticsCopy,
      submodules: submodules.analise,
    },
  ];
  return (
    <section id="modulos" className="relative border-t border-line">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <SectionLabel index="01">{t.moduleLabel}</SectionLabel>
            <h2 className="section-title mt-7 text-fg">
              {t.moduleTitle}
              <br />
              {t.moduleTitleMiddle}
              <br />
              <span className="text-muted">{t.moduleTitleLast}</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2" data-reveal>
            <p className="max-w-[38ch] text-[15.5px] leading-[1.7] text-muted">
              {t.moduleIntro}
            </p>
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          {modules.map((module, index) => (
            <article
              key={module.index}
              className="group relative border-t border-line last:border-b"
              data-reveal
              style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-copper/80 transition-transform duration-700 group-hover:scale-y-100"
              />

              <SubmoduleDisclosure
                id={`module-${module.index}`}
                label={t.submodules}
                submodules={module.submodules}
                className="mt-0"
                buttonClassName="block w-full p-0 font-sans normal-case tracking-normal text-fg hover:text-fg"
                showChevron={false}
                triggerContent={
                  <div className="grid w-full gap-8 py-10 text-left md:py-14 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[10px] tracking-[0.18em] text-copper">
                          {module.index}
                        </span>
                        <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                          {module.tag}
                        </span>
                      </div>

                      <h3 className="mt-5 max-w-[14ch] font-display text-[clamp(1.65rem,2.8vw,2.3rem)] font-medium leading-[1.05] tracking-[-0.035em] text-fg">
                        {module.title}
                      </h3>
                    </div>

                    <div className="lg:col-span-7 lg:pt-1">
                      <p className="max-w-[38ch] text-[15px] leading-[1.6] text-muted">
                        {module.problem}
                      </p>
                      <div className="mt-7 flex min-h-11 items-center justify-between gap-4 border-t border-line py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        <span>{t.submodules}</span>
                        <svg
                          viewBox="0 0 16 16"
                          className="size-3.5 shrink-0 text-copper transition-transform duration-300 ease-out motion-reduce:transition-none group-aria-expanded:rotate-180"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                }
              />
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <Link prefetch={false}
            href="#montar"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-copper-soft"
          >
            {t.combine}
            <svg viewBox="0 0 16 16" className="size-3.5 transition-transform group-hover:translate-y-0.5" fill="none" aria-hidden="true">
              <path d="M8 2v11M3.5 9 8 13.5 12.5 9" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
