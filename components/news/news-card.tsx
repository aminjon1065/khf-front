import Link from "next/link";
import { Eye } from "lucide-react";

import { Card } from "@/components/ui/card";
import { MediaImage } from "@/components/shared/media-image";
import { cn } from "@/lib/utils";
import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import type { NewsItem } from "@/lib/data";

/** Карточка новости (используется в ленте и в блоке «похожие»). */
export function NewsCard({ item, locale }: { item: NewsItem; locale: Locale }) {
  return (
    <Link href={path(locale, "news", item.slug)} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-card">
        <MediaImage
          src={item.image?.card ?? null}
          alt={item.title}
          className="h-[168px]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="flex flex-1 flex-col p-4">
          <span className={cn("text-[10.5px] font-bold", item.categoryColor)}>
            {item.category}
          </span>
          <h3 className="mt-1.5 font-display text-[15px] font-bold leading-snug text-ink transition-colors group-hover:text-brand">
            {item.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink2">
            {item.excerpt}
          </p>
          <div className="mt-auto flex items-center gap-3 pt-3 text-[11.5px] text-ink2">
            <span>{item.date}</span>
            <span className="flex items-center gap-1">
              <Eye className="size-3.5" />
              {item.views.toLocaleString("ru-RU")}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
