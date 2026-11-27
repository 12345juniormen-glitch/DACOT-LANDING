import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { preferredLocale } from "../lib/i18n/locale.ts";

assert.equal(preferredLocale(["pt-BR", "en-US"], null), "pt");
assert.equal(preferredLocale(["pt-PT"], null), "pt");
assert.equal(preferredLocale(["en-GB", "pt-BR"], null), "en");
assert.equal(preferredLocale(["es-AR", "pt-BR"], null), "en");
assert.equal(preferredLocale([], "invalid"), "en");
assert.equal(preferredLocale(["pt-BR"], "en"), "en");
assert.equal(preferredLocale(["en-US"], "pt"), "pt");

for (const [path, language, canonical, headline, login] of [
  ["", "en-US", "en", "Less guesswork.", "Client Login"],
  ["en/", "en-US", "en", "Less guesswork.", "Client Login"],
  ["pt/", "pt-BR", "pt", "Menos improviso.", "Já sou cliente"],
]) {
  const html = readFileSync(new URL(`../out/${path}index.html`, import.meta.url), "utf8");
  assert.ok(html.includes(`<html lang="${language}"`));
  assert.ok(html.includes(`rel="canonical" href="https://dacot.com.br/${canonical}/"`));
  for (const [tag, route] of [["pt-BR", "pt/"], ["en-US", "en/"], ["x-default", ""]]) {
    assert.ok(html.includes(`hrefLang="${tag}" href="https://dacot.com.br/${route}"`));
  }
  // Exclude hydration payloads when checking the rendered copy.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.ok(markup.includes(headline));
  assert.ok(markup.includes(login));
  assert.equal([...markup.matchAll(/href="https:\/\/hub\.dacot\.com\.br"/g)].length, 2);
  if (language === "en-US") {
    assert.doesNotMatch(markup, /Menos improviso|Já sou cliente|Agendar|Falar com|Carregando|Selecione os módulos/);
  }
  assert.ok(existsSync(new URL("../out/icon.png", import.meta.url)));
}

const submoduleExpectations = {
  pt: [
    ["Antifrágil", "Prevenção de riscos."],
    ["Caixa-Preta", "Investigação de falhas."],
    ["Dono Ausente", "Autonomia operacional."],
    ["Teste de Estresse", "Simulação de cenários."],
    ["Guardião de Margem", "Proteção do lucro."],
    ["Escassez Inteligente", "Aproveitamento de insumos."],
    ["Fornecedores &amp; Cotações", "Extensão comercial."],
    ["Compras Inteligentes", "Sugestões de reposição."],
    ["Plano B", "Contingência operacional."],
    ["Organização Inteligente da Cozinha", "Organização do preparo."],
  ],
  en: [
    ["Antifragile", "Risk prevention."],
    ["Black Box", "Failure investigation."],
    ["Absent Owner", "Operational autonomy."],
    ["Stress Test", "Scenario simulation."],
    ["Margin Guardian", "Profit protection."],
    ["Smart Scarcity", "Ingredient utilization."],
    ["Suppliers &amp; Quotes", "Commercial extension."],
    ["Smart Purchasing", "Replenishment suggestions."],
    ["Plan B", "Operational contingency."],
    ["Smart Kitchen Organization", "Prep organization."],
  ],
} as const;

for (const locale of ["pt", "en"] as const) {
  const html = readFileSync(new URL(`../out/${locale}/index.html`, import.meta.url), "utf8");
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.equal((markup.match(/aria-expanded="false" aria-controls="module-0[1-3]-submodules"/g) ?? []).length, 3);
  assert.equal((markup.match(/aria-controls="module-0[1-3]-submodules"/g) ?? []).length, 3);
  assert.equal((markup.match(/aria-expanded="false" aria-controls="config-module-0[1-3]-submodules"/g) ?? []).length, 3);
  assert.equal((markup.match(/aria-controls="config-module-0[1-3]-submodules"/g) ?? []).length, 3);
  assert.equal((markup.match(/aria-hidden="true" inert=""/g) ?? []).length, 6);
  assert.ok(markup.includes(locale === "pt" ? "Submódulos" : "Submodules"));
  for (const [name, description] of submoduleExpectations[locale]) {
    assert.ok(markup.includes(name), `${locale} HTML must include ${name}`);
    assert.ok(markup.includes(description), `${locale} HTML must include ${description}`);
  }
}

const sitemap = readFileSync(new URL("../out/sitemap.xml", import.meta.url), "utf8");
assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
assert.deepEqual(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url),
  ["https://dacot.com.br/pt/", "https://dacot.com.br/en/"],
  "sitemap must list only existing canonical locale routes",
);
assert.doesNotMatch(sitemap, /<html|<!DOCTYPE html>/i, "sitemap must be XML, not the HTML app shell");

const robots = readFileSync(new URL("../out/robots.txt", import.meta.url), "utf8");
assert.match(robots, /^User-Agent: \*\s+Allow: \/\s+Sitemap: https:\/\/dacot\.com\.br\/sitemap\.xml\s*$/);

console.log("i18n/SEO: localized routes, canonicals, hreflang, sitemap XML, robots and Hub links passed");
