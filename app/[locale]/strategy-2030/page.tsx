import type { Metadata } from "next";
import {
  Target,
  Bell,
  Building2,
  GraduationCap,
  Network,
  Globe,
} from "lucide-react";

import { PageHero, SectionTitle } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SITE_STATS } from "@/lib/data";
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
    title: dict.pages.strategy.metaTitle,
    description: dict.pages.strategy.metaDesc,
    alternates: alternates(params.locale, "strategy"),
  };
}

const GOALS = [
  {
    icon: Target,
    title: "Камкунии хатари офатҳо",
    text: "Снижение риска бедствий за счёт оценки уязвимости территорий и превентивных мер защиты населения.",
  },
  {
    icon: Bell,
    title: "Огоҳсозии барвақтӣ",
    text: "Развитие систем раннего оповещения о паводках, землетрясениях и сходах селей в режиме реального времени.",
  },
  {
    icon: Building2,
    title: "Зерсохтори устувор",
    text: "Строительство и модернизация устойчивой к бедствиям инфраструктуры в зонах повышенного риска.",
  },
  {
    icon: GraduationCap,
    title: "Омӯзиши аҳолӣ",
    text: "Обучение населения правилам поведения в чрезвычайных ситуациях и регулярные учебные тревоги.",
  },
  {
    icon: Network,
    title: "Ҳамоҳангсозии байниидоравӣ",
    text: "Межведомственная координация служб реагирования для слаженной работы при ликвидации последствий.",
  },
  {
    icon: Globe,
    title: "Ҳамкории байналмилалӣ",
    text: "Международное сотрудничество и обмен опытом со странами региона и профильными организациями ООН.",
  },
];

const MILESTONES = [
  {
    year: "2016",
    label: "Оғози барнома",
    text: "Принятие национальной программы снижения риска бедствий и формирование базовой нормативной базы.",
  },
  {
    year: "2020",
    label: "Системаи огоҳсозӣ",
    text: "Запуск автоматизированных систем мониторинга и раннего оповещения в приоритетных районах.",
  },
  {
    year: "2024",
    label: "Зерсохтори устувор",
    text: "Модернизация спасательных служб и укрепление инфраструктуры в зонах повышенного риска.",
  },
  {
    year: "2030",
    label: "Ҳадафи ниҳоӣ",
    text: "Достижение целевых показателей устойчивости и полное покрытие территорий системами реагирования.",
  },
];

export default function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.strategy.eyebrow}
        title={dict.pages.strategy.title}
        subtitle={dict.pages.strategy.subtitle}
        breadcrumb={[{ label: dict.pages.strategy.title }]}
      />

      <div className="container py-8">
        {/* 1) Hero banner */}
        <section>
          <div className="rounded-2xl bg-gradient-to-br from-brand to-ink p-7 text-white">
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#9DB0D0]">
              НСР-2030
            </div>
            <h2 className="mt-2 max-w-2xl font-display text-2xl font-extrabold leading-tight sm:text-[28px]">
              Безопасность каждого региона — основа национального развития
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/80">
              Стратегия определяет приоритеты Комитета по снижению риска бедствий
              до 2030 года: раннее оповещение, устойчивая инфраструктура и
              готовность населения к чрезвычайным ситуациям.
            </p>

            <div className="mt-6 flex flex-wrap gap-8 border-t border-white/15 pt-6 text-center">
              <div>
                <div className="font-display text-2xl font-extrabold sm:text-3xl">
                  {SITE_STATS.rescued}
                </div>
                <div className="mt-1 text-[11.5px] text-[#9DB0D0]">
                  спасено за год
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-[#7BE3B4] sm:text-3xl">
                  {SITE_STATS.reaction}
                </div>
                <div className="mt-1 text-[11.5px] text-[#9DB0D0]">
                  время реакции
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold sm:text-3xl">
                  68
                </div>
                <div className="mt-1 text-[11.5px] text-[#9DB0D0]">
                  районов охвачено
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2) Goals */}
        <section className="py-10">
          <SectionTitle title="Ҳадафҳои асосӣ" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GOALS.map((goal) => {
              const Icon = goal.icon;
              return (
                <Card
                  key={goal.title}
                  className="transition hover:-translate-y-0.5 hover:shadow-card"
                >
                  <CardContent className="p-5 pt-5">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-4 font-display text-[15px] font-extrabold text-ink">
                      {goal.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink2">
                      {goal.text}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* 3) Milestones timeline */}
        <section className="pb-2">
          <SectionTitle title="Марҳилаҳо" />
          <Card>
            <CardContent className="p-6">
              <ol className="relative ml-3 border-l-2 border-line">
                {MILESTONES.map((m, idx) => {
                  const last = idx === MILESTONES.length - 1;
                  return (
                    <li
                      key={m.year}
                      className={last ? "ml-6" : "mb-8 ml-6"}
                    >
                      <span className="absolute -left-[9px] flex size-4 items-center justify-center rounded-full border-2 border-white bg-brand" />
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-display text-lg font-extrabold text-brand">
                          {m.year}
                        </span>
                        <Badge variant="soft">{m.label}</Badge>
                      </div>
                      <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-ink2">
                        {m.text}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
}
