import type { Metadata } from "next";
import { MapPin, AlertTriangle, Radio } from "lucide-react";

import { PageHero, SectionTitle } from "@/components/shared/page-hero";
import { Placeholder } from "@/components/shared/placeholder";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  RISK_LABEL,
  RISK_STYLE,
  type RiskLevel,
} from "@/lib/content/regions";
import { getMap } from "@/lib/api/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.pages.map.metaTitle,
    description: dict.pages.map.metaDesc,
    alternates: alternates(params.locale, "map"),
  };
}

const RISK_LEVELS: RiskLevel[] = ["low", "medium", "high"];

export default async function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const { regions, stats } = await getMap(locale);

  const STAT_CARDS: { label: string; value: string }[] = [
    { label: "Минтақаҳо", value: Number(stats.regions).toLocaleString("ru-RU") },
    { label: "Истгоҳҳо", value: Number(stats.stations).toLocaleString("ru-RU") },
    {
      label: "Ҳодисаҳои фаъол",
      value: Number(stats.activeIncidents).toLocaleString("ru-RU"),
    },
    { label: "Постҳои мониторинг", value: stats.monitoring },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.map.eyebrow}
        title={dict.pages.map.title}
        subtitle={dict.pages.map.subtitle}
        breadcrumb={[{ label: dict.nav.map }]}
      />

      <div className="container py-8">
        {/* 1) Схематичная карта + мини-статистика */}
        <section className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative">
            <Placeholder
              label="map.svg"
              className="h-[420px] w-full rounded-2xl"
            />
            <div className="absolute left-4 top-4 rounded-xl border border-line bg-white/90 p-3 shadow-card backdrop-blur">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-ink2">
                Сатҳи хатар
              </div>
              <ul className="flex flex-col gap-1.5">
                {RISK_LEVELS.map((level) => (
                  <li key={level} className="flex items-center gap-2 text-[13px] text-ink">
                    <span
                      className={cn(
                        "size-2.5 flex-none rounded-full",
                        RISK_STYLE[level].dot
                      )}
                    />
                    {RISK_LABEL[level]}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {STAT_CARDS.map((stat) => (
              <Card
                key={stat.label}
                className="flex flex-col justify-center p-4 transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <div className="font-display text-3xl font-extrabold text-brand">
                  {stat.value}
                </div>
                <div className="mt-1 text-[13px] text-ink2">{stat.label}</div>
              </Card>
            ))}
          </div>
        </section>

        {/* 2) Вазъият аз рӯи минтақаҳо */}
        <section className="py-8">
          <SectionTitle title="Вазъият аз рӯи минтақаҳо" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((region) => (
              <Card
                key={region.id}
                className="flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[16px] font-extrabold text-ink">
                      {region.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-1.5 text-[13px] text-ink2">
                      <MapPin className="size-3.5 flex-none" />
                      {region.center}
                    </div>
                  </div>
                  <span
                    className={cn(
                      "inline-flex flex-none items-center rounded-md px-2.5 py-1 text-[12px] font-bold",
                      RISK_STYLE[region.risk].chip
                    )}
                  >
                    {RISK_LABEL[region.risk]}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-4 text-[13px] text-ink2">
                  <span className="flex items-center gap-1.5">
                    <AlertTriangle className="size-4 flex-none text-alert" />
                    <span className="font-semibold text-ink">
                      {region.activeIncidents}
                    </span>
                    ҳодиса
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Radio className="size-4 flex-none text-brand" />
                    <span className="font-semibold text-ink">{region.stations}</span>
                    истгоҳ
                  </span>
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-ink2">
                  {region.note}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
