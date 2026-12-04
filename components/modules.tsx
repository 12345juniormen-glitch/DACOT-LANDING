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
    problem: string;
    submodules: ReturnType<typeof getLocalizedSubmodules>[ModuleId];
  }[] = [
    {
      index: "01",
      title: t.orders,
      problem: t.ordersCopy,
      submodules: submodules.pedidos,
    },
    {
      index: "02",
      title: t.inventory,
      problem: t.inventoryCopy,
      submodules: submodules.estoque,
    },
    {
      index: "03",
      title: t.analytics,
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

              <div className="grid gap-6 py-8 md:py-10 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <h3 className="max-w-[18ch] font-display text-[clamp(1.65rem,2.8vw,2.3rem)] font-medium leading-[1.05] tracking-[-0.035em] text-fg">
                    {module.title}
                  </h3>
                </div>

                <div className="lg:col-span-7 lg:pt-1">
                  <p className="max-w-[42ch] text-[16px] leading-[1.65] text-muted">
                    {module.problem}
                  </p>
                  <SubmoduleDisclosure
                    id={`module-${module.index}`}
                    label={t.viewSubmodules}
                    submodules={module.submodules}
                    variant="module"
                    className="mt-6 border-0"
                    buttonClassName="min-h-12 border border-line bg-surface/20 px-4 py-3 font-sans text-[13px] font-medium normal-case tracking-normal text-fg hover:border-copper/45 hover:bg-surface/45 hover:text-fg aria-expanded:border-copper/40 aria-expanded:bg-surface/40"
                    triggerContent={
                      <>
                        <span>{t.viewSubmodules}</span>
                        <span className="ml-auto mr-2 font-mono text-[10px] font-normal uppercase tracking-[0.1em] text-muted group-hover:text-copper-soft group-aria-expanded:text-copper-soft">
                          {t.submoduleCount.replace("{count}", String(module.submodules.length))}
                        </span>
                      </>
                    }
                  />
                </div>
              </div>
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
