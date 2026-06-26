import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { NewsCard } from "@/components/news/news-card";
import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { NewsItem } from "@/lib/data";

/** Блок «Ахбори охирин» — три карточки (данные приходят из сервиса). */
export function NewsSection({
  items,
  locale,
  dict,
}: {
  items: NewsItem[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className="container pt-6">
      <div className="mb-3.5 flex items-center justify-between">
        <h2 className="font-display text-xl font-extrabold">{dict.common.latestNews}</h2>
        <Link
          href={path(locale, "news")}
          className="flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
        >
          {dict.common.allNews} <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <NewsCard key={item.id} item={item} locale={locale} />
        ))}
      </div>
    </section>
  );
}
