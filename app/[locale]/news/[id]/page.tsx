import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Eye, MapPin } from "lucide-react";

import { NewsCard } from "@/components/news/news-card";
import { MediaImage } from "@/components/shared/media-image";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { path, alternates } from "@/lib/i18n/routing";
import { cn } from "@/lib/utils";
import { getNewsArticle, getRelatedNews, getNewsParams } from "@/lib/api/news";

export async function generateStaticParams() {
  return getNewsParams();
}

// Новые статьи из CMS рендерятся по запросу (ISR), без пересборки.
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale; id: string };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  const article = await getNewsArticle(params.id, params.locale);
  if (!article) return { title: dict.pages.news.metaTitle };
  return {
    title: `${article.title} — ${dict.pages.news.metaTitle}`,
    description: article.excerpt,
    alternates: alternates(params.locale, "news", params.id),
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: { locale: Locale; id: string };
}) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const article = await getNewsArticle(params.id, locale);
  if (!article) notFound();

  const related = await getRelatedNews(params.id, locale, 3);

  return (
    <>
      <div className="border-b border-line bg-white">
        <div className="container py-8">
          <nav
            aria-label="breadcrumb"
            className="flex flex-wrap items-center gap-1 text-[12.5px] text-ink2"
          >
            <Link href={path(locale, "home")} className="hover:text-brand">
              {dict.common.home}
            </Link>
            <ChevronRight className="size-3.5 text-ink2/60" />
            <Link href={path(locale, "news")} className="hover:text-brand">
              {dict.nav.news}
            </Link>
            <ChevronRight className="size-3.5 text-ink2/60" />
            <span className="font-semibold text-ink">{article.category}</span>
          </nav>

          <div
            className={cn(
              "mt-4 text-[11px] font-bold uppercase tracking-wide",
              article.categoryColor
            )}
          >
            {article.category}
          </div>
          <h1 className="mt-1.5 max-w-3xl font-display text-2xl font-extrabold leading-tight text-ink md:text-[32px]">
            {article.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-ink2">
            <span>{article.date}</span>
            <span>{article.author}</span>
            <span className="flex items-center gap-1">
              <Eye className="size-3.5" />
              {article.views.toLocaleString("ru-RU")}
            </span>
            {article.region && (
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5" />
                {article.region}
              </span>
            )}
          </div>
        </div>
      </div>

      <article className="container py-8">
        <div className="mx-auto max-w-[760px]">
          <MediaImage
            src={article.image?.hero ?? null}
            alt={article.title}
            label="[ фото с места события ]"
            className="h-[320px] rounded-2xl"
            sizes="(max-width: 768px) 100vw, 760px"
            priority
          />
          <div
            className="article-content mt-6 text-[16px] leading-relaxed text-ink/90"
            // Контент из CMS (доверенные редакторы). HTML рендерим как есть.
            dangerouslySetInnerHTML={{ __html: article.body }}
          />
        </div>
      </article>

      {related.length > 0 && (
        <section className="container pb-10">
          <h2 className="mb-4 font-display text-xl font-extrabold text-ink">
            {dict.common.relatedNews}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((n) => (
              <NewsCard key={n.id} item={n} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
