"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { languageTag, messages, type Locale } from "@/lib/i18n";
import { preferenceKey, preferredLocale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

export function LanguageSelector({ locale, pagePath = "", pagePaths }: { locale: Locale; pagePath?: string; pagePaths?: Partial<Record<Locale, string>> }) {
  const router = useRouter();
  const localizedPath = (target: Locale) => {
    const targetPath = pagePaths?.[target] ?? pagePath;
    return `/${target}/${targetPath ? `${targetPath}/` : ""}`;
  };
  return (
    <nav aria-label={messages[locale].language} className="flex shrink-0 items-center font-mono text-[10px]">
      {(["pt", "en"] as const).map((option) => (
        <Link
          key={option}
          href={localizedPath(option)}
          prefetch={false}
          hrefLang={languageTag[option]}
          lang={languageTag[option]}
          aria-label={option === "pt" ? "Português (Brasil)" : "English (United States)"}
          aria-current={locale === option ? "page" : undefined}
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            try { localStorage.setItem(preferenceKey, option); } catch { /* Storage can be unavailable. */ }
          }}
          onNavigate={(event) => {
            if (locale === option) {
              event.preventDefault();
              return;
            }
            const suffix = window.location.search + window.location.hash;
            if (!suffix) return;
            event.preventDefault();
            router.push(`${localizedPath(option)}${suffix}`);
          }}
          className={cn(
            "inline-flex min-h-10 items-center px-1 last:border-l last:border-line sm:px-2",
            locale === option ? "text-copper-soft" : "text-muted hover:text-fg",
          )}
        >
          {option.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}

export function BrowserLocale({ locale, detect }: { locale: Locale; detect: boolean }) {
  const router = useRouter();

  useEffect(() => {
    document.documentElement.lang = languageTag[locale];
    if (!detect) return;

    let saved: string | null = null;
    try { saved = localStorage.getItem(preferenceKey); } catch { /* Use browser preference. */ }
    const preferred = preferredLocale(navigator.languages?.length ? navigator.languages : [navigator.language], saved);
    router.replace(`/${preferred}/${window.location.search}${window.location.hash}`);
  }, [detect, locale, router]);

  return null;
}
