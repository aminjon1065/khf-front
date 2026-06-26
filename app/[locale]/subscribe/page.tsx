import type { Metadata } from "next";
import { CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/routing";
import { SubscribeForm } from "./subscribe-form";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.pages.subscribe.metaTitle,
    description: dict.pages.subscribe.metaDesc,
    alternates: alternates(params.locale, "subscribe"),
  };
}

const BENEFITS = [
  {
    title: "Ройгон",
    text: "Подписка полностью бесплатна для всех жителей республики.",
  },
  {
    title: "Аз рӯи минтақа",
    text: "Получайте только те оповещения, что касаются вашего региона.",
  },
  {
    title: "Огоҳиҳои муҳим",
    text: "Важные предупреждения о ЧС приходят в первую очередь.",
  },
];

const CHANNELS = [
  { label: "Email", icon: Mail },
  { label: "SMS", icon: MessageSquare },
  { label: "Telegram", icon: Send },
];

export default function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.subscribe.eyebrow}
        title={dict.pages.subscribe.title}
        subtitle={dict.pages.subscribe.subtitle}
        breadcrumb={[{ label: dict.pages.subscribe.title }]}
      />

      <div className="container py-8">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {/* ЛЕВО: форма подписки */}
          <SubscribeForm />

          {/* ПРАВО: преимущества и каналы */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Чаро бояд обуна шавед?</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <ul className="flex flex-col gap-4">
                {BENEFITS.map((b) => (
                  <li key={b.title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 flex-none text-success" />
                    <div>
                      <div className="font-display text-[15px] font-bold text-ink">{b.title}</div>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-ink2">{b.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl border border-line bg-surface p-4">
                <div className="text-[13px] font-semibold text-ink">Каналҳои дастрас</div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink2">
                  Оповещения доступны по электронной почте, SMS и в Telegram — выберите удобный
                  канал при подписке.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHANNELS.map((c) => {
                    const Icon = c.icon;
                    return (
                      <span
                        key={c.label}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-2.5 py-1 text-[12px] font-semibold text-ink2"
                      >
                        <Icon className="size-3.5 text-brand" />
                        {c.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
