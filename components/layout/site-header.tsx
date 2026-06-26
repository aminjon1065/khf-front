import Image from "next/image";
import Link from "next/link";
import { Search, Phone } from "lucide-react";

import emblemTj from "@/assets/images/emblem-tj.webp";
import emblemRu from "@/assets/images/emblem-ru.webp";
import emblemEn from "@/assets/images/emblem-en.webp";
import { Button } from "@/components/ui/button";
import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

/** Эмблема КҲФ на языке текущей локали (надпись по кольцу). */
const EMBLEMS: Record<Locale, typeof emblemTj> = {
  tj: emblemTj,
  ru: emblemRu,
  en: emblemEn,
};

/**
 * Шапка по п.31а Единых правил №344:
 * госэмблема слева, название по центру, поиск + 112 справа.
 * Название позиционируется абсолютно по центру шапки, чтобы оно
 * визуально центрировалось независимо от ширины боковых блоков.
 */
export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <div className="container py-4">
      <div className="relative flex flex-col items-center gap-3 lg:flex-row lg:justify-between lg:gap-4">
        <Link
          href={path(locale, "home")}
          className="flex items-center gap-3"
          aria-label={dict.nav.home}
        >
          <Image
            src={EMBLEMS[locale]}
            alt={dict.chrome.orgName}
            width={60}
            height={60}
            className="size-[60px] flex-none object-contain"
            priority
          />
        </Link>

        <div className="w-full text-center lg:pointer-events-none lg:absolute lg:left-1/2 lg:top-1/2 lg:w-auto lg:max-w-[40%] lg:-translate-x-1/2 lg:-translate-y-1/2 xl:max-w-[52%]">
          <div className="font-display text-base font-extrabold leading-tight tracking-tight sm:text-lg lg:text-xl">
            {dict.chrome.orgName}
          </div>
          <div className="mt-0.5 text-xs text-ink2">{dict.chrome.orgSub}</div>
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <label className="flex w-[200px] items-center gap-2 rounded-[11px] border border-line bg-surface px-3.5 py-2.5 text-sm text-muted-foreground focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15">
            <Search className="size-3.5" />
            <input
              type="search"
              placeholder={dict.chrome.searchPlaceholder}
              aria-label={dict.chrome.searchAria}
              className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
            />
          </label>
          <Button variant="destructive" asChild>
            <a href="tel:112" aria-label={dict.chrome.emergencyAria}>
              <Phone className="size-4" />
              112
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
