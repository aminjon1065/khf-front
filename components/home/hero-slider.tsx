"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { MediaImage } from "@/components/shared/media-image";
import { cn } from "@/lib/utils";
import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import type { Slide } from "@/lib/data";

/** Слайдер новостей в герое (автопрокрутка, стрелки, точки). */
export function HeroSlider({ slides, locale }: { slides: Slide[]; locale: Locale }) {
  const n = slides.length;
  const [i, setI] = useState(0);
  const go = useCallback((d: number) => setI((p) => (p + d + n) % n), [n]);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % n), 6000);
    return () => clearInterval(t);
  }, [n]);

  const s = slides[i];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line">
      <MediaImage
        src={s.image?.hero ?? null}
        alt={s.title}
        label="[ слайд · фото с места события ]"
        className="h-[300px] sm:h-[380px]"
        sizes="(max-width: 1024px) 100vw, 66vw"
        priority
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(8,18,34,0.85)] via-[rgba(8,18,34,0.20)] to-transparent" />

      <Link
        href={path(locale, "news", s.newsSlug ?? String(s.id))}
        className="absolute inset-x-0 bottom-0 p-6 text-white animate-fade-up sm:p-7"
        key={s.id}
      >
        <Badge variant="alert">{s.category.toUpperCase()}</Badge>
        <h2 className="mt-3 max-w-xl font-display text-2xl font-extrabold leading-[1.18] sm:text-[27px]">
          {s.title}
        </h2>
        <p className="mt-2 text-[13px] text-[#C5D2EA]">
          {s.date} · {s.source}
        </p>
      </Link>

      <button
        aria-label="Слайди қаблӣ"
        onClick={() => go(-1)}
        className="absolute left-3.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand shadow-md transition hover:bg-white"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        aria-label="Слайди баъдӣ"
        onClick={() => go(1)}
        className="absolute right-3.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand shadow-md transition hover:bg-white"
      >
        <ChevronRight className="size-5" />
      </button>

      <div className="absolute bottom-5 right-6 flex gap-1.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Гузаштан ба слайди ${idx + 1}`}
            onClick={() => setI(idx)}
            className={cn(
              "h-1.5 rounded-full bg-white/50 transition-all",
              idx === i ? "w-5 bg-white" : "w-1.5"
            )}
          />
        ))}
      </div>
    </div>
  );
}
