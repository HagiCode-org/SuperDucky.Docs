import { parseDocsLocale, type DocsLocale } from "@/lib/i18n"

export interface DocsPromoteFallbackConfig {
  id: string
  badgeText: string
  title: string
  description: string
  ctaLabel: string
  link: string
}

// The id only tells Chinese from the rest, so analytics labels stay the same across translations.
const DOCS_PROMOTE_FALLBACKS: Record<DocsLocale, DocsPromoteFallbackConfig> = {
  "root": {
    id: "docs-product-overview-fallback-zh",
    badgeText: "文档",
    title: "查看 SuperDucky 产品概览",
    description: "了解 SuperDucky 能做什么、支持哪些游戏，以及怎么上手。",
    ctaLabel: "查看文档",
    link: "/product-overview/",
  },
  "en-US": {
    id: "docs-product-overview-fallback-en",
    badgeText: "Docs",
    title: "Explore the SuperDucky Product Overview",
    description: "See what SuperDucky can do, which games it supports, and how to get started.",
    ctaLabel: "Open Docs",
    link: "/en-US/product-overview/",
  },
  "zh-Hant": {
    id: "docs-product-overview-fallback-zh",
    badgeText: "文件",
    title: "查看 SuperDucky 產品概覽",
    description: "了解 SuperDucky 能做什麼、支援哪些遊戲，以及怎麼上手。",
    ctaLabel: "查看文件",
    link: "/zh-Hant/product-overview/",
  },
  "ja-JP": {
    id: "docs-product-overview-fallback-en",
    badgeText: "ドキュメント",
    title: "SuperDucky の製品概要",
    description: "SuperDucky でできること、対応ゲーム、使い始め方を紹介します。",
    ctaLabel: "ドキュメントを開く",
    link: "/ja-JP/product-overview/",
  },
  "ko-KR": {
    id: "docs-product-overview-fallback-en",
    badgeText: "문서",
    title: "SuperDucky 제품 개요 보기",
    description: "SuperDucky로 할 수 있는 일, 지원 게임, 시작 방법을 알아보세요.",
    ctaLabel: "문서 열기",
    link: "/ko-KR/product-overview/",
  },
  "de-DE": {
    id: "docs-product-overview-fallback-en",
    badgeText: "Doku",
    title: "SuperDucky im Überblick",
    description: "Erfahren Sie, was SuperDucky kann, welche Spiele unterstützt werden und wie Sie loslegen.",
    ctaLabel: "Dokumentation öffnen",
    link: "/de-DE/product-overview/",
  },
  "fr-FR": {
    id: "docs-product-overview-fallback-en",
    badgeText: "Docs",
    title: "Présentation de SuperDucky",
    description: "Découvrez ce que fait SuperDucky, les jeux pris en charge et comment démarrer.",
    ctaLabel: "Ouvrir la documentation",
    link: "/fr-FR/product-overview/",
  },
  "es-ES": {
    id: "docs-product-overview-fallback-en",
    badgeText: "Docs",
    title: "Descripción general de SuperDucky",
    description: "Descubre qué hace SuperDucky, qué juegos admite y cómo empezar.",
    ctaLabel: "Abrir la documentación",
    link: "/es-ES/product-overview/",
  },
  "pt-BR": {
    id: "docs-product-overview-fallback-en",
    badgeText: "Docs",
    title: "Visão geral do SuperDucky",
    description: "Veja o que o SuperDucky faz, quais jogos ele suporta e como começar.",
    ctaLabel: "Abrir a documentação",
    link: "/pt-BR/product-overview/",
  },
  "ru-RU": {
    id: "docs-product-overview-fallback-en",
    badgeText: "Документация",
    title: "Обзор SuperDucky",
    description: "Что умеет SuperDucky, какие игры поддерживаются и с чего начать.",
    ctaLabel: "Открыть документацию",
    link: "/ru-RU/product-overview/",
  },
}

export function getDocsPromoteFallback(locale: string | null | undefined): DocsPromoteFallbackConfig {
  return DOCS_PROMOTE_FALLBACKS[parseDocsLocale(locale) ?? "en-US"]
}
