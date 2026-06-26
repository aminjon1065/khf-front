import type { Metadata } from "next";
import { AlertTriangle, Clock, Phone } from "lucide-react";

import { PageHero, SectionTitle } from "@/components/shared/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/routing";
import { ReportForm } from "./report-form";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.pages.report.metaTitle,
    description: dict.pages.report.metaDesc,
    alternates: alternates(params.locale, "report"),
  };
}

const STEPS = [
  "Заполните форму, указав тип происшествия, регион и место.",
  "Опишите ситуацию как можно подробнее и оставьте контактный телефон.",
  "Заявка попадает дежурному оператору и получает номер для отслеживания.",
  "При необходимости с вами свяжутся для уточнения деталей.",
];

export default function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.report.eyebrow}
        title={dict.pages.report.title}
        subtitle={dict.pages.report.subtitle}
        breadcrumb={[{ label: dict.pages.report.title }]}
      />

      <div className="container py-8">
        {/* Тревожный баннер: при угрозе жизни — 112 */}
        <div className="flex flex-col gap-4 rounded-2xl border border-alert/30 bg-alert-50 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
          <div className="flex items-start gap-3.5">
            <AlertTriangle className="mt-0.5 size-7 flex-none text-alert" />
            <div>
              <h2 className="font-display text-lg font-extrabold text-ink">
                Угроза жизни или здоровью?
              </h2>
              <p className="mt-1 text-[14px] leading-relaxed text-ink2">
                Не заполняйте форму — немедленно звоните на единый номер экстренных служб 112.
                Звонок бесплатный и круглосуточный.
              </p>
            </div>
          </div>
          <Button asChild variant="destructive" size="lg" className="flex-none">
            <a href="tel:112">
              <Phone className="size-4" />
              112
            </a>
          </Button>
        </div>

        {/* Форма + информация */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionTitle title="Маълумоти ҳодиса" />
            <ReportForm />
          </div>

          <div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="font-display font-extrabold text-ink">
                  Чӣ тавр кор мекунад
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {STEPS.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex size-7 flex-none items-center justify-center rounded-full bg-brand-50 font-display text-[13px] font-bold text-brand">
                        {idx + 1}
                      </span>
                      <p className="text-[14px] leading-relaxed text-ink2">{step}</p>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-surface p-4">
                  <Clock className="mt-0.5 size-5 flex-none text-brand" />
                  <p className="text-[13px] leading-relaxed text-ink2">
                    Неэкстренные обращения обрабатываются в течение{" "}
                    <span className="font-semibold text-ink">24 часов</span>. Для срочных случаев
                    пользуйтесь номером 112.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
