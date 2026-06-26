import type { Metadata } from "next";
import {
  LifeBuoy,
  ShieldAlert,
  Users,
  Flame,
  CloudRain,
  GraduationCap,
} from "lucide-react";

import { PageHero, SectionTitle } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type ProgramItem } from "@/lib/content/activity";
import { getActivities } from "@/lib/api/content";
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
    title: dict.pages.activities.metaTitle,
    description: dict.pages.activities.metaDesc,
    alternates: alternates(params.locale, "activities"),
  };
}

const ICONS = {
  LifeBuoy,
  ShieldAlert,
  Users,
  Flame,
  CloudRain,
  GraduationCap,
} as const;

const STATUS_VARIANT: Record<
  ProgramItem["status"],
  "success" | "warn" | "outline"
> = {
  "Амалкунанда": "success",
  "Ба нақша": "warn",
  "Анҷомёфта": "outline",
};

export default async function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const { directions, programs } = await getActivities(locale);

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.activities.eyebrow}
        title={dict.pages.activities.title}
        subtitle={dict.pages.activities.subtitle}
        breadcrumb={[{ label: dict.nav.activities }]}
      />

      <section className="container py-8">
        <SectionTitle title="Самтҳои асосӣ" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {directions.map((d) => {
            const Icon = ICONS[d.icon as keyof typeof ICONS];
            return (
              <Card
                key={d.id}
                className="flex h-full flex-col transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <CardContent className="flex flex-1 flex-col p-5">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand">
                    {Icon && <Icon className="size-6" />}
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-extrabold leading-snug text-ink">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink2">
                    {d.description}
                  </p>
                  <div className="mt-auto flex items-baseline gap-2 pt-5">
                    <span className="font-display text-2xl font-extrabold leading-none text-brand">
                      {d.stat.value}
                    </span>
                    <span className="text-[12px] text-ink2">{d.stat.label}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="container py-8">
        <SectionTitle title="Барномаҳо ва стратегияҳо" />
        <div className="flex flex-col gap-4">
          {programs.map((p) => (
            <Card
              key={p.title}
              className="transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <h3 className="font-display text-[16px] font-extrabold leading-snug text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink2">
                    {p.description}
                  </p>
                </div>
                <div className="flex flex-none items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                  <Badge variant={STATUS_VARIANT[p.status]}>{p.status}</Badge>
                  <span className="text-[12.5px] font-semibold text-ink2">
                    {p.period}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
