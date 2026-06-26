import Link from "next/link";

import { Button } from "@/components/ui/button";
import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import type { SiteStats } from "@/lib/data";

/** Баннер НСР-2030 (обязателен на главной — п.4 Единых правил №344). */
export function StrategyBanner({ stats, locale }: { stats: SiteStats; locale: Locale }) {
  return (
    <section className="container py-[26px]">
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-gradient-to-br from-brand to-ink p-7 text-white md:flex-row md:items-center">
        <div className="flex-1">
          <div className="text-[11px] font-semibold tracking-wide text-[#9DB0D0]">
            НА ГЛАВНОЙ ПО п.4 №344
          </div>
          <div className="mt-1 font-display text-xl font-extrabold sm:text-[21px]">
            Стратегияи миллии рушд то соли 2030
          </div>
        </div>

        <div className="flex gap-7 text-center">
          <div>
            <div className="font-display text-2xl font-extrabold">
              {stats.rescued}
            </div>
            <div className="text-[11px] text-[#9DB0D0]">спасено за год</div>
          </div>
          <div>
            <div className="font-display text-2xl font-extrabold text-[#7BE3B4]">
              {stats.reaction}
            </div>
            <div className="text-[11px] text-[#9DB0D0]">время реакции</div>
          </div>
        </div>

        <Button asChild className="bg-white text-brand hover:bg-white/90">
          <Link href={path(locale, "strategy")}>Открыть →</Link>
        </Button>
      </div>
    </section>
  );
}
