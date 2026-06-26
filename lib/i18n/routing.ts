import { type Locale, defaultLocale, locales, LANG_TAG } from "./config";

/**
 * Ключ маршрута → канонический английский слаг (без префикса локали).
 * Слаги язык-нейтральные; локализуются только подписи/заголовки.
 */
export const ROUTES = {
  home: "",
  structure: "structure",
  activities: "activities",
  news: "news",
  documents: "documents",
  forum: "forum",
  map: "map",
  contacts: "contacts",
  report: "report",
  safety: "safety",
  subscribe: "subscribe",
  strategy: "strategy-2030",
  sos: "sos",
} as const;

export type RouteKey = keyof typeof ROUTES;

/** Локализованный путь: /{locale}/{slug}[/{param}] */
export function path(locale: Locale, key: RouteKey, param?: string | number): string {
  const slug = ROUTES[key];
  let p = `/${locale}`;
  if (slug) p += `/${slug}`;
  if (param !== undefined) p += `/${param}`;
  return p;
}

const SITE = "https://khf.tj";

/**
 * Блок alternates для Metadata: canonical + hreflang по всем локалям.
 * Ключ hreflang — валидный языковой тег (LANG_TAG), URL — с сегментом локали.
 */
export function alternates(locale: Locale, key: RouteKey, param?: string | number) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[LANG_TAG[l]] = `${SITE}${path(l, key, param)}`;
  languages["x-default"] = `${SITE}${path(defaultLocale, key, param)}`;
  return {
    canonical: `${SITE}${path(locale, key, param)}`,
    languages,
  };
}
