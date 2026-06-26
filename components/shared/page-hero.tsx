import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";

export type Crumb = { label: string; href?: string };

/**
 * Шапка внутренней страницы: «хлебные крошки» + заголовок + подзаголовок.
 * Первая крошка («Асосӣ/Главная/Home») строится из locale + homeLabel.
 */
export function PageHero({
  locale,
  homeLabel,
  title,
  subtitle,
  eyebrow,
  breadcrumb = [],
  actions,
  className,
}: {
  locale: Locale;
  homeLabel: string;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  breadcrumb?: Crumb[];
  actions?: React.ReactNode;
  className?: string;
}) {
  const crumbs: Crumb[] = [{ label: homeLabel, href: path(locale, "home") }, ...breadcrumb];

  return (
    <section className={cn("border-b border-line bg-white", className)}>
      <div className="container py-7 md:py-9">
        <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-1 text-[12.5px] text-ink2">
          {crumbs.map((c, idx) => {
            const last = idx === crumbs.length - 1;
            return (
              <span key={`${c.label}-${idx}`} className="flex items-center gap-1">
                {idx > 0 && <ChevronRight className="size-3.5 text-ink2/60" />}
                {c.href && !last ? (
                  <Link href={c.href} className="transition-colors hover:text-brand">
                    {c.label}
                  </Link>
                ) : (
                  <span className={cn(last && "font-semibold text-ink")}>{c.label}</span>
                )}
              </span>
            );
          })}
        </nav>

        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            {eyebrow && (
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-brand">
                {eyebrow}
              </div>
            )}
            <h1 className="font-display text-2xl font-extrabold leading-tight text-ink md:text-[32px]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink2">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex flex-none items-center gap-2.5">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

/** Заголовок секции внутри страницы. */
export function SectionTitle({
  title,
  action,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-4 flex items-center justify-between gap-4", className)}>
      <h2 className="font-display text-xl font-extrabold text-ink">{title}</h2>
      {action}
    </div>
  );
}
