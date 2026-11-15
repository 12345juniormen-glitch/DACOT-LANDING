import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./locale";

export type LanguageParams = Promise<{ language?: string[] }>;

export async function getRouteLocale(params: LanguageParams): Promise<{ locale: Locale; detect: boolean }> {
  const { language = [] } = await params;
  if (!language.length) return { locale: "en", detect: true };
  if (language.length !== 1 || !isLocale(language[0])) notFound();
  return { locale: language[0], detect: false };
}
