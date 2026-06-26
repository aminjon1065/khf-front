import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  Waves,
  Flame,
  Mountain,
  Wind,
  HeartPulse,
  CheckCircle2,
  Phone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { alternates, path } from "@/lib/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.pages.safety.metaTitle,
    description: dict.pages.safety.metaDesc,
    alternates: alternates(params.locale, "safety"),
  };
}

type MemoTint = "brand" | "warn" | "alert";

type Memo = {
  icon: LucideIcon;
  title: string;
  tint: MemoTint;
  steps: string[];
};

const MEMOS: Memo[] = [
  {
    icon: Activity,
    title: "Заминҷунбӣ",
    tint: "brand",
    steps: [
      "Сохраняйте спокойствие и не поддавайтесь панике.",
      "Укройтесь под прочным столом или в проёме несущей стены.",
      "Держитесь подальше от окон, шкафов и тяжёлых предметов.",
      "После толчков выйдите на открытое пространство.",
    ],
  },
  {
    icon: Waves,
    title: "Сел ва обхезӣ",
    tint: "brand",
    steps: [
      "Немедленно поднимитесь на возвышенность.",
      "Отключите электричество и газ перед выходом.",
      "Не переходите бурный поток вброд и на транспорте.",
      "Следуйте указаниям спасателей и сигналам оповещения.",
    ],
  },
  {
    icon: Flame,
    title: "Сӯхтор",
    tint: "alert",
    steps: [
      "Позвоните по номеру 112 и сообщите адрес.",
      "Покиньте помещение, пригнувшись ниже дыма.",
      "Закрывайте за собой двери, чтобы сдержать огонь.",
      "Не пользуйтесь лифтом при эвакуации.",
    ],
  },
  {
    icon: Mountain,
    title: "Тарма",
    tint: "warn",
    steps: [
      "Избегайте крутых заснеженных склонов после снегопада.",
      "При сходе лавины двигайтесь к её краю.",
      "Создайте воздушный карман у лица руками.",
      "Подавайте сигналы спасателям, экономя силы.",
    ],
  },
  {
    icon: Wind,
    title: "Шамоли сахт",
    tint: "warn",
    steps: [
      "Закройте окна, двери и уберите предметы с балкона.",
      "Оставайтесь в помещении вдали от стекла.",
      "На улице держитесь подальше от деревьев и ЛЭП.",
      "Не паркуйтесь под рекламными щитами и кранами.",
    ],
  },
  {
    icon: HeartPulse,
    title: "Кӯмаки аввалия",
    tint: "alert",
    steps: [
      "Оцените обстановку и убедитесь в собственной безопасности.",
      "Проверьте сознание и дыхание пострадавшего.",
      "Остановите кровотечение давящей повязкой.",
      "Вызовите скорую по номеру 112 и не оставляйте человека.",
    ],
  },
];

const TINT_STYLES: Record<MemoTint, string> = {
  brand: "bg-brand-50 text-brand",
  warn: "bg-warn-50 text-warn",
  alert: "bg-alert-50 text-alert",
};

export default function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.safety.eyebrow}
        title={dict.pages.safety.title}
        subtitle={dict.pages.safety.subtitle}
        breadcrumb={[{ label: dict.pages.safety.title }]}
      />

      <div className="container py-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MEMOS.map((memo) => {
            const Icon = memo.icon;
            return (
              <Card
                key={memo.title}
                className="flex h-full flex-col transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <CardContent className="flex flex-1 flex-col p-5 pt-5">
                  <div
                    className={cn(
                      "flex size-12 items-center justify-center rounded-xl",
                      TINT_STYLES[memo.tint]
                    )}
                  >
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-ink">
                    {memo.title}
                  </h3>
                  <ul className="mt-3 flex flex-1 flex-col gap-2.5">
                    {memo.steps.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 flex-none text-success" />
                        <span className="text-[13px] leading-relaxed text-ink2">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8 border-line bg-brand-50/60">
          <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex size-12 flex-none items-center justify-center rounded-xl bg-alert-50 text-alert">
                <Phone className="size-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold text-ink">
                  Дар ҳолати хатар зоиле занг занед: 112
                </h3>
                <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-ink2">
                  Единый номер вызова экстренных служб работает круглосуточно и
                  бесплатно. Если вы стали свидетелем чрезвычайной ситуации,
                  сообщите о ней через форму обращения.
                </p>
              </div>
            </div>
            <Button asChild size="lg" variant="default" className="flex-none">
              <Link href={path(locale, "report")}>Сообщить о ЧС</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
