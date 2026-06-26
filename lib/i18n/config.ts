// Конфигурация локализации портала КҲФ.

// Сегмент локали в URL: tj (соответствует домену .tj и привычнее местным).
export const locales = ["tj", "ru", "en"] as const;
export type Locale = (typeof locales)[number];

/** Язык по умолчанию — государственный (таджикский). */
export const defaultLocale: Locale = "tj";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Сегмент URL → валидный языковой тег BCP-47 для <html lang> и hreflang.
 * tj — код страны, поэтому язык таджикский кодируем как «tg» (ISO 639-1).
 */
export const LANG_TAG: Record<Locale, string> = {
  tj: "tg",
  ru: "ru",
  en: "en",
};

/** Для generateStaticParams страниц под app/[locale]/. */
export function localeParams() {
  return locales.map((locale) => ({ locale }));
}

/** Подписи переключателя языка. */
export const LOCALE_LABEL: Record<Locale, string> = {
  tj: "Тоҷикӣ",
  ru: "Русский",
  en: "English",
};
