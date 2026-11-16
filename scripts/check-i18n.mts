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
