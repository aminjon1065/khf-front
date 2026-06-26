"use client";

import { useMemo, useState } from "react";

import { NewsCard } from "@/components/news/news-card";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";
import type { NewsItem } from "@/lib/data";

/** Лента новостей с фильтром по категориям (клиентский компонент). */
export function NewsList({
  items,
  locale,
  allLabel,
}: {
  items: NewsItem[];
  locale: Locale;
  allLabel: string;
}) {
  const categories = useMemo(() => {
    const set = new Set(items.map((i) => i.category));
    return [allLabel, ...Array.from(set)];
  }, [items, allLabel]);

  const [active, setActive] = useState(allLabel);
  const filtered = active === allLabel ? items : items.filter((i) => i.category === active);

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors",
              active === c
                ? "border-brand bg-brand text-white"
                : "border-line bg-white text-ink2 hover:border-brand hover:text-brand"
            )}
          >
            {c === allLabel ? c : c.charAt(0) + c.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <NewsCard key={item.id} item={item} locale={locale} />
        ))}
      </div>
    </div>
  );
}
