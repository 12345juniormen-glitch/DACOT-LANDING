import { screenshotCopy, type Locale } from "@/lib/i18n";

const files = [
  "/hero-parallax/pedidos-whatsapp.webp",
  "/hero-parallax/estoque-lista.webp",
  "/hero-parallax/pedidos-dashboard.webp",
  "/hero-parallax/estoque-visao-geral.webp",
  "/hero-parallax/pedidos-novo-pedido.webp",
  "/hero-parallax/estoque-compras.webp",
  "/hero-parallax/pedidos-kds.webp",
  "/hero-parallax/estoque-fichas-lista.webp",
  "/hero-parallax/pedidos-detalhes.webp",
  "/hero-parallax/estoque-perdas.webp",
  "/hero-parallax/pedidos-garcom.webp",
  "/hero-parallax/estoque-contagem.webp",
  "/hero-parallax/pedidos-produtos.webp",
  "/hero-parallax/estoque-insumo.webp",
  "/hero-parallax/pedidos-historico.webp",
];

export function getScreenshots(locale: Locale) {
  return files.map((src, index) => ({ src, ...screenshotCopy[locale][index] }));
}

