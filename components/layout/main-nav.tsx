"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { cn } from "@/lib/utils";

const NAV_KEYS = [
  "home",
  "structure",
  "activities",
  "news",
  "documents",
  "forum",
  "map",
  "contacts",
  "sos",
] as const;

/** Единое горизонтальное меню (локализованные подписи + ссылки с локалью). */
export function MainNav({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const home = path(locale, "home");

  return (
    <nav className="border-y border-[#EEF2F7]" aria-label={dict.chrome.nav}>
      <div className="container flex gap-7 overflow-x-auto text-sm font-semibold text-[#42526B]">
        {NAV_KEYS.map((key) => {
          const href = path(locale, key);
          const active = key === "home" ? pathname === home : pathname.startsWith(href);
          const isSos = key === "sos";
          return (
            <Link
              key={key}
              href={href}
              className={cn(
                "whitespace-nowrap py-[15px] transition-colors",
                isSos ? "font-bold text-alert hover:text-alert/80" : "hover:text-brand",
                active &&
                  (isSos
                    ? "shadow-[inset_0_-2px_0_#D7263D]"
                    : "text-brand shadow-[inset_0_-2px_0_#11489E]")
              )}
            >
              {dict.nav[key]}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
