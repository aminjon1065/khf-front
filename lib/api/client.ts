import { env } from "@/lib/env";
import { LANG_TAG, type Locale } from "@/lib/i18n/config";

/** Ошибка обращения к API с HTTP-статусом и телом ответа. */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public payload?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type Primitive = string | number | boolean | undefined | null;

export type FetchOptions = {
  locale?: Locale;
  params?: Record<string, Primitive>;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  /** Теги кеша Next для точечной ре-валидации (см. /api/revalidate). */
  tags?: string[];
  /** Окно ISR в секундах, либо false — без кеша. */
  revalidate?: number | false;
  /** Bearer-токен (Sanctum), если эндпоинт защищён. */
  token?: string;
};

/**
 * Типизированный fetch к Laravel API.
 * Сервисы (lib/api/*) сами решают mock-vs-real по env.useMocks,
 * поэтому в режиме моков apiFetch не вызывается.
 */
export async function apiFetch<T>(path: string, opts: FetchOptions = {}): Promise<T> {
  if (!env.apiBaseUrl) {
    throw new ApiError(
      0,
      "NEXT_PUBLIC_API_URL не задан (mock-режим). Сервис должен ветвиться по env.useMocks до вызова apiFetch."
    );
  }

  let prefix = "";
  if (opts.locale) {
    prefix = `/${LANG_TAG[opts.locale]}`;
  }
  
  const url = new URL(env.apiBaseUrl + prefix + path);
  if (opts.params) {
    for (const [k, v] of Object.entries(opts.params)) {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
    }
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  if (opts.body !== undefined) headers["Content-Type"] = "application/json";
  // Бэкенд закрыт токеном — шлём его серверно (Next SSR/ISR).
  const token = opts.token ?? env.apiToken;
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const isMutation = !!opts.method && opts.method !== "GET";

  const res = await fetch(url, {
    method: opts.method ?? "GET",
    headers,
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
    // Мутации не кешируем; GET — ISR с тегами.
    cache: isMutation ? "no-store" : undefined,
    next: isMutation
      ? undefined
      : { revalidate: opts.revalidate ?? env.defaultRevalidate, tags: opts.tags },
  });

  if (!res.ok) {
    let payload: unknown;
    try {
      payload = await res.json();
    } catch {
      /* тело может быть пустым */
    }
    throw new ApiError(res.status, `API ${res.status} ${opts.method ?? "GET"} ${path}`, payload);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
