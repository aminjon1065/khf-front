"use client";

import { usePathname, useRouter } from "next/navigation";
import { Volume2, Contrast } from "lucide-react";

import { locales, LOCALE_LABEL, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

/**
 * Верхняя служебная строка: доступность (п.12) + переключатель языков (п.6).
 * Переключение языка меняет префикс локали в текущем пути и пишет cookie.
 */
export function UtilityBar({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: Locale) {
    if (next === locale) return;
    const segments = pathname.split("/");
    segments[1] = next; // segments[0] = "", segments[1] = текущая локаль
    const target = segments.join("/") || `/${next}`;
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000`;
    router.push(target);
  }

  return (
    <div className="border-b border-[#EEF2F7] bg-[#F7F9FC] text-[#6B7A92]">
      <div className="container flex items-center gap-4 py-2 text-xs">
        <button className="flex items-center gap-1 hover:text-ink" aria-label={dict.chrome.textSize}>
          <span className="text-[11px] font-bold text-ink">А</span>
          <span className="text-[13px] font-bold text-ink">А</span>
        </button>
        <button className="flex items-center gap-1.5 hover:text-ink">
          <Volume2 className="size-3.5" />
          {dict.chrome.listen}
        </button>
        <button className="flex items-center gap-1.5 hover:text-ink">
          <Contrast className="size-3.5" />
          {dict.chrome.contrast}
        </button>

        <div className="ml-auto flex items-center gap-3.5">
          {locales.map((l) => (
            <button
              key={l}
              onClick={() => switchTo(l)}
              className={cn(
                "transition-colors hover:text-brand",
                l === locale && "font-bold text-brand"
              )}
            >
              {LOCALE_LABEL[l]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
