import type { Metadata } from "next";
import {
  Building2,
  Shield,
  Radio,
  Siren,
  LifeBuoy,
  GraduationCap,
  MapPin,
  Phone,
  User,
} from "lucide-react";

import { PageHero, SectionTitle } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getStructure } from "@/lib/api/content";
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
    title: dict.pages.structure.metaTitle,
    description: dict.pages.structure.metaDesc,
    alternates: alternates(params.locale, "structure"),
  };
}

/** Иконки для управлений и служб (по порядку списка departments). */
const DEPT_ICONS = [Siren, LifeBuoy, Shield, Radio, Building2, GraduationCap];

/** Инициалы для аватара руководителя. */
function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default async function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const { leadership, departments, offices } = await getStructure(locale);

  const [chairman, ...deputies] = leadership;

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.structure.eyebrow}
        title={dict.pages.structure.title}
        subtitle={dict.pages.structure.subtitle}
        breadcrumb={[{ label: dict.nav.structure }]}
      />

      {/* 1) Роҳбарият */}
      <section className="container py-8">
        <SectionTitle title="Роҳбарият" />

        <div className="grid gap-4 lg:grid-cols-3">
          {chairman && (
            <Card className="lg:col-span-2 transition hover:-translate-y-0.5 hover:shadow-card">
              <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start">
                <div className="flex size-20 flex-none items-center justify-center rounded-full bg-brand-50 font-display text-2xl font-extrabold text-brand">
                  {initials(chairman.name)}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-extrabold text-ink">
                    {chairman.name}
                  </h3>
                  <p className="mt-0.5 text-[15px] font-semibold text-brand">
                    {chairman.role}
                  </p>
                  {chairman.rank && (
                    <p className="mt-0.5 text-[13px] text-ink2">{chairman.rank}</p>
                  )}
                  <p className="mt-3 text-[14px] leading-relaxed text-ink2">
                    {chairman.bio}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {deputies.map((leader) => (
            <Card
              key={leader.name}
              className="transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <CardContent className="flex flex-col gap-4 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex size-14 flex-none items-center justify-center rounded-full bg-brand-50 font-display text-base font-extrabold text-brand">
                    {initials(leader.name)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] font-bold leading-snug text-ink">
                      {leader.name}
                    </h3>
                    <p className="mt-0.5 text-[13px] font-semibold text-brand">
                      {leader.role}
                    </p>
                    {leader.rank && (
                      <p className="text-[12px] text-ink2">{leader.rank}</p>
                    )}
                  </div>
                </div>
                <p className="text-[13px] leading-relaxed text-ink2">{leader.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 2) Раёсату хадамотҳо */}
      <section className="container py-8">
        <SectionTitle title="Раёсату хадамотҳо" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept, idx) => {
            const Icon = DEPT_ICONS[idx % DEPT_ICONS.length];
            return (
              <Card
                key={dept.title}
                className="h-full transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <CardContent className="flex h-full flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand">
                      <Icon className="size-5" />
                    </span>
                    {dept.head && (
                      <Badge variant="soft" className="uppercase">
                        {dept.head}
                      </Badge>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-bold leading-snug text-ink">
                    {dept.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink2">
                    {dept.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3) Раёсатҳои минтақавӣ */}
      <section className="container py-8">
        <SectionTitle title="Раёсатҳои минтақавӣ" />

        {/* Таблица для широких экранов */}
        <Card className="hidden overflow-hidden md:block">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-line bg-surface text-[12px] uppercase tracking-wide text-ink2">
                  <th className="px-5 py-3 font-bold">Минтақа</th>
                  <th className="px-5 py-3 font-bold">Сардор</th>
                  <th className="px-5 py-3 font-bold">Телефон</th>
                  <th className="px-5 py-3 font-bold">Суроға</th>
                </tr>
              </thead>
              <tbody>
                {offices.map((office, idx) => (
                  <tr
                    key={office.region}
                    className={cn(
                      "border-b border-line last:border-0 transition-colors hover:bg-brand-50/40",
                      idx % 2 === 1 && "bg-surface/40"
                    )}
                  >
                    <td className="px-5 py-3.5 font-display font-bold text-ink">
                      {office.region}
                    </td>
                    <td className="px-5 py-3.5 text-ink2">{office.head}</td>
                    <td className="px-5 py-3.5">
                      <span className="flex items-center gap-2 text-ink2">
                        <Phone className="size-3.5 text-brand" />
                        {office.phone}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="flex items-center gap-2 text-ink2">
                        <MapPin className="size-3.5 text-brand" />
                        {office.address}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Карточки для мобильных экранов */}
        <div className="grid gap-4 md:hidden">
          {offices.map((office) => (
            <Card key={office.region} className="transition hover:shadow-card">
              <CardContent className="p-5">
                <h3 className="font-display text-[15px] font-bold text-ink">
                  {office.region}
                </h3>
                <div className="mt-3 flex flex-col gap-2 text-[13px] text-ink2">
                  <span className="flex items-center gap-2">
                    <User className="size-3.5 text-brand" />
                    {office.head}
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone className="size-3.5 text-brand" />
                    {office.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="size-3.5 text-brand" />
                    {office.address}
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
