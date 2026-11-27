"use client";

import { messages, type Locale } from "@/lib/i18n";
import { SectionLabel } from "@/components/section-label";
import { cn } from "@/lib/utils";

import type { ModuleId } from "@/lib/contact-mailto";
import { ContactTrigger, ContactArrow } from "@/components/contact-modal";
import { SubmoduleDisclosure } from "@/components/submodule-disclosure";
import { getLocalizedSubmodules } from "@/lib/i18n/submodules";
import { useSubmoduleSelection } from "@/components/submodule-selection";

export function Configurator({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const submoduleSelection = useSubmoduleSelection();
  const submodules = getLocalizedSubmodules(locale);
  const modules: {
    id: ModuleId;
    index: string;
    name: string;
    short: string;
    submodules: ReturnType<typeof getLocalizedSubmodules>[ModuleId];
  }[] = [
    {
      id: "pedidos",
      index: "01",
      name: t.orders,
      short: t.ordersShort,
      submodules: submodules.pedidos,
    },
    {
      id: "estoque",
      index: "02",
      name: t.inventory,
      short: t.inventoryCopy,
      submodules: submodules.estoque,
    },
    {
      id: "analise",
      index: "03",
      name: t.analytics,
      short: t.analyticsShort,
      submodules: submodules.analise,
    },
  ];

  const summaries: Record<string, string> = {
    none: t.chooseModules,
    pedidos: t.configOrders,
    estoque: t.configInventory,
    analise: t.configAnalytics,
    "pedidos,estoque": t.configOrdersInventory,
    "pedidos,analise": t.configOrdersAnalytics,
    "estoque,analise": t.configInventoryAnalytics,
    "pedidos,estoque,analise": t.configAll,
  };
  const selected = submoduleSelection.activeModules;

  const activeIds = modules.filter((module) => selected[module.id]).map((module) => module.id);

  const count = activeIds.length;
  const message =
    count === 0 ? summaries.none : summaries[activeIds.join(",")] ?? summaries.none;

  return (
    <section
      id="montar"
      className="relative overflow-hidden border-t border-line bg-ink-soft"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_20%,rgba(185,124,79,0.07),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7" data-reveal>
            <SectionLabel index="03">{t.configLabel}</SectionLabel>
            <h2 className="section-title mt-7 text-fg">
              {t.configTitle}
              <br />
              {t.configMiddle}
              <br />
              <span className="text-muted">{t.configLast}</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2" data-reveal>
            <p className="max-w-[38ch] text-[15.5px] leading-[1.7] text-muted">
              {t.configIntro}
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow mb-4">{t.selectModules}</p>

            <div className="flex flex-col gap-3" role="group" aria-label={t.dacotModules}>
              {modules.map((module) => {
                const isActive = selected[module.id];
                return (
                  <div
                    key={module.id}
                    className={cn(
                      "group relative w-full border transition-all duration-300",
                      isActive
                        ? "border-copper/45 bg-surface"
                        : "border-line bg-ink/40 hover:border-line-strong hover:bg-surface/50",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 w-[2px] bg-copper transition-opacity duration-300",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />

                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => submoduleSelection.toggleModule(module.id)}
                      className="flex w-full items-start gap-5 p-5 text-left md:p-6"
                    >
                      <span
                        className={cn(
                          "mt-1 flex size-5 shrink-0 items-center justify-center border transition-colors",
                          isActive
                            ? "border-copper bg-copper"
                            : "border-line-strong group-hover:border-faint",
                        )}
                      >
                        <svg
                          viewBox="0 0 12 12"
                          className={cn(
                            "size-2.5 text-ink transition-opacity",
                            isActive ? "opacity-100" : "opacity-0",
                          )}
                          fill="none"
                          aria-hidden="true"
                        >
                          <path d="M2 6.2 4.6 8.8 10 3.4" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      </span>

                      <span className="flex-1">
                        <span className="flex items-baseline justify-between gap-4">
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                            {t.module} {module.index}
                          </span>
                          <span
                            className={cn(
                              "font-mono text-[9px] uppercase tracking-[0.14em] transition-colors",
                              isActive ? "text-copper" : "text-faint/70",
                            )}
                          >
                            {isActive ? t.included : t.include}
                          </span>
                        </span>

                        <span className="mt-3 block font-display text-[clamp(1.3rem,2.1vw,1.7rem)] font-medium leading-tight tracking-[-0.025em] text-fg">
                          {module.name}
                        </span>

                        <span className="mt-2 block max-w-[42ch] text-[13.5px] leading-relaxed text-muted">
                          {module.short}
                        </span>
                      </span>
                    </button>
                    <div className="pb-4 pl-14 pr-5 md:pb-5 md:pl-[4.75rem] md:pr-6">
                      <SubmoduleDisclosure
                        id={`config-module-${module.index}`}
                        label={t.submodules}
                        submodules={module.submodules}
                        moduleId={module.id}
                        selectable
                        className="mt-0"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28" data-reveal>
              <div className="relative border border-line bg-[linear-gradient(165deg,#171310_0%,#0c0a09_100%)]">
                <CornerMarks />

                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                    {t.yourConfig}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-copper">
                    {String(count).padStart(2, "0")} / 03
                  </span>
                </div>

                <div className="px-5 py-6">
                  <ul className="space-y-0">
                    {modules.map((module) => {
                      const isActive = selected[module.id];
                      const selectedSubmoduleCount = submoduleSelection.selected[module.id].length;
                      const submoduleProgress = Math.round(
                        (selectedSubmoduleCount / module.submodules.length) * 100,
                      );
                      return (
                        <li
                          key={module.id}
                          className="border-b border-line/70 py-3 first:pt-0"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="flex items-center gap-3">
                              <span
                                className={cn(
                                  "size-1.5 transition-colors",
                                  isActive ? "bg-copper" : "bg-line-strong",
                                )}
                                aria-hidden="true"
                              />
                              <span
                                className={cn(
                                  "text-[13px] transition-colors",
                                  isActive ? "text-fg" : "text-faint/70",
                                )}
                              >
                                {module.name}
                              </span>
                            </span>
                            <span
                              className={cn(
                                "font-mono text-[8px] uppercase tracking-[0.12em]",
                                isActive ? "text-copper/90" : "text-faint/50",
                              )}
                            >
                              {isActive ? "on" : "off"}
                            </span>
                          </div>
                          <div
                            className="mt-2.5 h-[3px] overflow-hidden bg-line"
                            role="progressbar"
                            aria-label={`${module.name} — ${t.selectedSubmodules}`}
                            aria-valuemin={0}
                            aria-valuemax={module.submodules.length}
                            aria-valuenow={selectedSubmoduleCount}
                          >
                            <span
                              className="block h-full bg-copper/75 transition-[width] duration-500 ease-out motion-reduce:transition-none"
                              style={{ width: `${submoduleProgress}%` }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <p
                    aria-live="polite"
                    className="mt-6 min-h-[76px] border-l border-copper/60 pl-4 text-[13.5px] leading-relaxed text-fg/85"
                  >
                    {message}
                  </p>
                </div>

                <div className="border-t border-line px-5 py-5">
                  <ContactTrigger primary interest={activeIds.length === 1 && activeIds[0] !== "analise" ? activeIds[0] : "dacot"} className="w-full !text-[10.5px]">
                    {t.useConfig}<ContactArrow />
                  </ContactTrigger>
                  <p className="mt-3 text-center font-mono text-[8.5px] uppercase tracking-[0.12em] text-faint/80">
                    {t.configFoot}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CornerMarks() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {[
        "left-0 top-0 border-l border-t",
        "right-0 top-0 border-r border-t",
        "left-0 bottom-0 border-l border-b",
        "right-0 bottom-0 border-r border-b",
      ].map((position) => (
        <span key={position} className={cn("absolute size-2 border-copper/50", position)} />
      ))}
    </span>
  );
}
