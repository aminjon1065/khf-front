// ─────────────────────────────────────────────────────────────
//  Конфигурация окружения (frontend ↔ Laravel backend/CMS).
//  Все значения читаются из переменных окружения (.env.local).
//  Пока NEXT_PUBLIC_API_URL не задан — работает режим моков (сидеры).
// ─────────────────────────────────────────────────────────────

function bool(value: string | undefined, fallback: boolean): boolean {
  if (value == null || value === "") return fallback;
  return value === "true" || value === "1";
}

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
const mediaBaseUrl = (process.env.NEXT_PUBLIC_MEDIA_URL ?? "").replace(/\/+$/, "");

export const env = {
  /** Базовый URL Laravel API, напр. https://api.khf.tj/api/v1 */
  apiBaseUrl,
  /** Базовый URL медиа/хранилища (S3/public), если отличается от API. */
  mediaBaseUrl,
  /** Режим моков: включён явным флагом ИЛИ когда не задан адрес API. */
  useMocks: bool(process.env.NEXT_PUBLIC_USE_MOCKS, !apiBaseUrl),
  /**
   * Токен доступа к API (бэкенд отдаёт данные только фронтенду).
   * Только серверная переменная (без NEXT_PUBLIC) — в браузер не попадает.
   */
  apiToken: process.env.API_TOKEN ?? "",
  /** Секрет для вебхука ре-валидации (ISR), вызываемого из CMS при публикации. */
  revalidateSecret: process.env.REVALIDATE_SECRET ?? "",
  /** Время кеширования fetch по умолчанию (сек). */
  defaultRevalidate: Number(process.env.NEXT_PUBLIC_REVALIDATE_SECONDS ?? "300"),
};

export type Env = typeof env;
