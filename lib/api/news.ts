import { env } from "@/lib/env";
import { apiFetch, ApiError } from "./client";
import type { Paginated, Resource, ListParams } from "./types";
import { NEWS, SLIDES, getNewsById, type NewsItem, type Slide } from "@/lib/data";
import type { Locale } from "@/lib/i18n/config";

function paginate<T>(items: T[], page: number, perPage: number): Paginated<T> {
  const total = items.length;
  const last = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage;
  return {
    data: items.slice(start, start + perPage),
    meta: { current_page: page, last_page: last, per_page: perPage, total },
  };
}

/** Лента новостей (с пагинацией/фильтром). GET /news */
export async function getNewsList({
  locale,
  page = 1,
  perPage = 12,
  category,
  search,
}: ListParams): Promise<Paginated<NewsItem>> {
  if (env.useMocks) {
    let items = NEWS;
    if (category) items = items.filter((n) => n.category === category);
    if (search) {
      const q = search.toLowerCase();
      items = items.filter((n) => n.title.toLowerCase().includes(q));
    }
    return paginate(items, page, perPage);
  }
  return apiFetch<Paginated<NewsItem>>("/news", {
    locale,
    params: { page, per_page: perPage, category, search },
    tags: ["news"],
  });
}

/** Несколько свежих новостей для главной. */
export async function getLatestNews(locale: Locale, limit = 3): Promise<NewsItem[]> {
  if (env.useMocks) return NEWS.slice(0, limit);
  const res = await getNewsList({ locale, page: 1, perPage: limit });
  return res.data;
}

/** Одна статья по id/слагу. GET /news/{idOrSlug}. null → 404. */
export async function getNewsArticle(idOrSlug: string, locale: Locale): Promise<NewsItem | null> {
  if (env.useMocks) return getNewsById(Number(idOrSlug)) ?? null;
  try {
    const res = await apiFetch<Resource<NewsItem>>(`/news/${idOrSlug}`, {
      locale,
      tags: ["news", `news:${idOrSlug}`],
    });
    return res.data;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

/** Похожие новости. GET /news/{idOrSlug}/related */
export async function getRelatedNews(
  idOrSlug: string,
  locale: Locale,
  limit = 3
): Promise<NewsItem[]> {
  if (env.useMocks) {
    return NEWS.filter((n) => String(n.id) !== idOrSlug).slice(0, limit);
  }
  try {
    const res = await apiFetch<Paginated<NewsItem>>(`/news/${idOrSlug}/related`, {
      locale,
      params: { limit },
      tags: ["news"],
    });
    return res.data;
  } catch {
    return [];
  }
}

/** Идентификаторы/слаги для generateStaticParams. */
export async function getNewsParams(): Promise<{ id: string }[]> {
  if (env.useMocks) return NEWS.map((n) => ({ id: String(n.id) }));
  const res = await apiFetch<Paginated<{ id: number | string; slug?: string }>>("/news", {
    params: { per_page: 100 },
    tags: ["news"],
  });
  return res.data.map((n) => ({ id: String(n.slug ?? n.id) }));
}

/** Слайды героя на главной. GET /home/slides (fallback — сидеры). */
export async function getHeroSlides(locale: Locale): Promise<Slide[]> {
  if (env.useMocks) return SLIDES;
  try {
    const res = await apiFetch<Resource<Slide[]>>("/home/slides", {
      locale,
      tags: ["home", "news"],
    });
    return res.data;
  } catch {
    return SLIDES;
  }
}
