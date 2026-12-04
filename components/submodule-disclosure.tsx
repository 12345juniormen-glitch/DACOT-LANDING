"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ModuleId } from "@/lib/contact-mailto";
import { useSubmoduleSelection } from "@/components/submodule-selection";

type Submodule = { id: string; name: string; description: string };

export function SubmoduleDisclosure({
  id,
  label,
  submodules,
  className,
  triggerContent,
  buttonClassName,
  showChevron = true,
  moduleId,
  selectable = false,
  variant = "standard",
}: {
  id: string;
  label: string;
  submodules: Submodule[];
  className?: string;
  triggerContent?: ReactNode;
  buttonClassName?: string;
  showChevron?: boolean;
  moduleId?: ModuleId;
  selectable?: boolean;
  variant?: "standard" | "module";
}) {
  const [expanded, setExpanded] = useState(false);
  const selection = useSubmoduleSelection();
  const panelId = `${id}-submodules`;

  return (
    <div className={cn("mt-7 border-t border-line", className)}>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((current) => !current)}
        className={cn(
          "group flex min-h-11 w-full items-center justify-between gap-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper",
          buttonClassName,
        )}
      >
        {triggerContent ?? <span>{label}</span>}
        {showChevron && (
          <svg
            viewBox="0 0 16 16"
            className={`size-3.5 shrink-0 text-copper transition-transform duration-300 ease-out motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
            fill="none"
            aria-hidden="true"
          >
            <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        )}
      </button>

      <div
        id={panelId}
        aria-hidden={!expanded}
        inert={!expanded}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {submodules.map((submodule) => (
              <li
                key={submodule.name}
                className={cn(
                  "border-t border-line",
                  variant === "module" ? "bg-surface/15 px-4 py-4" : "px-2 py-3.5",
                )}
              >
                {selectable && moduleId ? (
                  <label className="group/item flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={selection.selected[moduleId].includes(submodule.id)}
                      onChange={() => selection.toggle(moduleId, submodule.id)}
                      aria-label={`${submodule.name} — ${submodule.description}`}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-4 shrink-0 items-center justify-center border border-line-strong text-ink transition-colors peer-checked:border-copper peer-checked:bg-copper peer-checked:[&>svg]:opacity-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-copper group-hover/item:border-copper/70"
                    >
                      <svg viewBox="0 0 12 12" className="size-2.5 opacity-0" fill="none" aria-hidden="true">
                        <path d="M2 6.2 4.6 8.8 10 3.4" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[13px] font-medium leading-snug text-fg">
                        {submodule.name}
                      </span>
                      <span className="mt-1.5 block text-[12px] leading-[1.55] text-muted">
                        {submodule.description}
                      </span>
                    </span>
                  </label>
                ) : (
                  <>
                    <h4 className={cn("font-display font-medium leading-snug text-fg", variant === "module" ? "text-[14px]" : "text-[13px]")}>
                      {submodule.name}
                    </h4>
                    <p className={cn("mt-1.5 leading-[1.6] text-muted", variant === "module" ? "text-[13px]" : "text-[12px]")}>
                      {submodule.description}
                    </p>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
