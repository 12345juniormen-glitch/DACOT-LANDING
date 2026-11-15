import type { Viewport } from "next";
import { Archivo, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { languageTag, messages } from "@/lib/i18n";
import { getRouteLocale, type LanguageParams } from "@/lib/i18n/route";
import { BrowserLocale } from "@/components/language-selector";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const viewport: Viewport = {
  themeColor: "#0a0908",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: LanguageParams }>) {
  const { locale, detect } = await getRouteLocale(params);
  return (
    <html
      lang={languageTag[locale]}
      className={`${archivo.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="bg-ink text-fg antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          {messages[locale].skip}
        </a>
        <BrowserLocale locale={locale} detect={detect} />
        {children}
      </body>
    </html>
  );
}
