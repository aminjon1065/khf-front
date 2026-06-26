import Link from "next/link";
import { Phone, Send, BookOpen, Bell } from "lucide-react";

import { cn } from "@/lib/utils";
import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import type { Service } from "@/lib/data";

const ICONS = {
  "112": Phone,
  report: Send,
  howto: BookOpen,
  subscribe: Bell,
} as const;

/** Компактная строка быстрых сервисов (данные приходят из сервиса). */
export function ServicesStrip({ services, locale }: { services: Service[]; locale: Locale }) {
  return (
    <section className="container grid gap-3.5 pt-[18px] sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s) => {
        const Icon = ICONS[s.id as keyof typeof ICONS];
        const href = s.tel ? `tel:${s.tel}` : s.route ? path(locale, s.route) : "#";
        return (
          <Link
            key={s.id}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-2xl border p-4 transition",
              s.primary
                ? "border-alert bg-alert text-white shadow-[0_8px_20px_rgba(215,38,61,0.25)] hover:bg-alert/90"
                : "border-line bg-white hover:shadow-card"
            )}
          >
            <span
              className={cn(
                "grid size-[34px] flex-none place-items-center rounded-[10px]",
                s.primary ? "bg-white/20" : "bg-brand-50"
              )}
            >
              <Icon className={cn("size-4", s.primary ? "text-white" : "text-brand")} />
            </span>
            <span>
              <span className="block font-display text-[15px] font-extrabold">
                {s.title}
              </span>
              <span
                className={cn(
                  "block text-[11.5px]",
                  s.primary ? "text-white/85" : "text-ink2"
                )}
              >
                {s.subtitle}
              </span>
            </span>
          </Link>
        );
      })}
    </section>
  );
}
