export type Locale = "pt" | "en";

export const languageTag = { pt: "pt-BR", en: "en-US" } as const;
export const preferenceKey = "dacot-language";

export function isLocale(value: unknown): value is Locale {
  return value === "pt" || value === "en";
}

export function preferredLocale(languages: readonly string[], saved: string | null): Locale {
  if (isLocale(saved)) return saved;
  return /^pt(?:-|$)/i.test(languages[0] ?? "") ? "pt" : "en";
}
