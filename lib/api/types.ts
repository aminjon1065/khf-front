import type { Locale } from "@/lib/i18n/config";

// ─────────────────────────────────────────────────────────────
//  Контракт API (frontend ↔ Laravel). Эти типы — то, что фронтенд
//  ожидает от backend. Доменные модели (NewsItem, DocItem, …)
//  переиспользуются из lib/data.ts и lib/content/*.
// ─────────────────────────────────────────────────────────────

/** Стандартная пагинация Laravel API Resource (meta + links). */
export type Paginated<T> = {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  links?: {
    first?: string | null;
    last?: string | null;
    prev?: string | null;
    next?: string | null;
  };
};

/** Обёртка одиночного ресурса Laravel: { data: {...} }. */
export type Resource<T> = { data: T };

/** Параметры листинга (передаются в query string). */
export type ListParams = {
  locale: Locale;
  page?: number;
  perPage?: number;
  category?: string;
  search?: string;
};

// ——— Payload форм (POST) ———

export type ReportPayload = {
  type: string;
  region: string;
  location: string;
  description: string;
  phone: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type SubscribePayload = {
  channel: string;
  region: string;
  categories: string[];
  contact: string;
};

/** Унифицированный ответ на отправку формы. */
export type SubmitResult = {
  ok: boolean;
  reference?: string;
  message?: string;
};
