# DACOT — landing page

Landing page da DACOT, plataforma modular de otimização para restaurantes.
Visual escuro, acento cobre discreto, tipografia forte e um configurador de módulos
que materializa a proposta comercial: **cada restaurante contrata só o que precisa**.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (`@theme` tokens em `app/globals.css`)
- Componentes no padrão shadcn/ui (variantes com `class-variance-authority`)
- Fontes self-hosted via `next/font`: Archivo, Instrument Sans e JetBrains Mono

## Rodando

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # exporta para out/
npm test         # verifica a montagem do e-mail de demo
node scripts/check-i18n.mts # verifica idiomas e SEO após o build
```

## Onde mexer

| Objetivo | Arquivo |
|---|---|
| Cores, tipografia, texturas, motion | `app/globals.css` |
| Textos PT-BR e EN-US | `lib/i18n/pt.ts`, `lib/i18n/en.ts` |
| Módulos exibidos no configurador | `components/configurator.tsx` |
| E-mail/destino do formulário | `lib/contact-mailto.ts` |
| Navegação e CTA | `components/site-header.tsx` |
| Rotas localizadas e SEO | `app/[[...language]]/` |

O Static Site da Render publica `out/` com `npm ci && npm run build`.
`/pt/` e `/en/` têm HTML e metadados próprios. Na raiz, a escolha salva pelo
seletor tem prioridade sobre o idioma preferido do navegador. Acessos a uma URL
localizada abrem a versão indicada no endereço.

## Formulário de demo

Hoje o formulário monta um `mailto:` com nome, restaurante, WhatsApp e prioridade —
sem backend. `contato@dacot.com.br` é um **placeholder**: troque em
`lib/contact-mailto.ts` e conecte o envio a um endpoint/CRM antes de publicar.
O comportamento é coberto por `npm test`.

## Documentação de design

Estrutura completa, copy deck, paleta, tipografia, motion e inventário de
componentes: [`docs/dacot-landing.md`](docs/dacot-landing.md).
