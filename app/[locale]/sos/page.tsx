import type { Metadata } from "next";
import {
  Smartphone,
  Siren,
  MapPin,
  BellRing,
  BookOpen,
  Users,
  XCircle,
  QrCode,
  Star,
  AlertTriangle,
} from "lucide-react";

import { PageHero, SectionTitle } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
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
    title: dict.pages.sos.metaTitle,
    description: dict.pages.sos.metaDesc,
    alternates: alternates(params.locale, "sos"),
  };
}

const STORES = [
  { sub: "Загрузить в", name: "App Store" },
  { sub: "Доступно в", name: "Google Play" },
  { sub: "Откройте в", name: "AppGallery" },
];

const STATS = [
  { value: "50 000+", label: "загрузок" },
  { value: "4.8", label: "рейтинг", star: true },
  { value: "8 мин", label: "среднее время реакции" },
];

const FEATURES = [
  { icon: Siren, tint: "bg-alert-50 text-alert", title: "Тревога одним нажатием", desc: "Большая кнопка SOS вызывает помощь мгновенно." },
  { icon: MapPin, tint: "bg-brand-50 text-brand", title: "Геолокация диспетчеру", desc: "Точные координаты уходят оперативному дежурному." },
  { icon: BellRing, tint: "bg-warn-50 text-warn", title: "Оповещения по региону", desc: "Push-предупреждения о ЧС рядом с вами." },
  { icon: BookOpen, tint: "bg-success-50 text-success", title: "Памятки офлайн", desc: "Инструкции по действиям работают без интернета." },
  { icon: Users, tint: "bg-brand-50 text-brand", title: "Уведомление близких", desc: "Сигнал и координаты доверенным контактам." },
  { icon: XCircle, tint: "bg-alert-50 text-alert", title: "Отмена ложного вызова", desc: "Случайную тревогу можно отменить в один тап." },
];

const STEPS = [
  { title: "Установите приложение", desc: "Скачайте из магазина и зарегистрируйтесь по номеру телефона." },
  { title: "Разрешите геолокацию", desc: "Чтобы спасатели сразу видели, где вы находитесь." },
  { title: "Нажмите SOS при опасности", desc: "Дежурная служба примет вызов и направит помощь." },
];

export default function SosPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.sos.eyebrow}
        title={dict.pages.sos.title}
        subtitle={dict.pages.sos.subtitle}
        breadcrumb={[{ label: dict.nav.sos }]}
      />

      {/* Загрузка приложения */}
      <section className="container grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-[26px]">
            Загрузите приложение КҲФ SOS
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink2">
            Экстренный вызов, оповещения о ЧС и памятки безопасности — всегда в вашем
            телефоне. Бесплатно, на трёх языках.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {STORES.map((s) => (
              <a
                key={s.name}
                href="#"
                className="flex items-center gap-3 rounded-xl bg-ink px-4 py-2.5 text-white transition hover:bg-ink/90"
              >
                <Smartphone className="size-6 flex-none" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] text-white/70">{s.sub}</span>
                  <span className="block font-display text-[15px] font-bold">{s.name}</span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="grid size-24 flex-none place-items-center rounded-xl border border-line bg-white text-ink2">
              <QrCode className="size-14" />
            </div>
            <div className="text-[13px] text-ink2">
              <div className="font-semibold text-ink">Наведите камеру телефона</div>
              Бесплатно · Тоҷикӣ · Русский · English
            </div>
          </div>

          <div className="mt-7 flex gap-7">
            {STATS.map((st) => (
              <div key={st.label}>
                <div className="flex items-center gap-1 font-display text-2xl font-extrabold text-brand">
                  {st.star && <Star className="size-5 fill-warn text-warn" />}
                  {st.value}
                </div>
                <div className="text-[11.5px] text-ink2">{st.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Макет телефона */}
        <div className="flex justify-center">
          <div className="relative w-[270px]">
            <div className="rounded-[2.5rem] border-[12px] border-ink bg-ink shadow-float">
              <div className="relative aspect-[9/19] overflow-hidden rounded-[1.7rem] bg-gradient-to-b from-[#0C1A2E] via-brand to-[#0C1A2E]">
                <div className="absolute left-1/2 top-2.5 h-4 w-24 -translate-x-1/2 rounded-full bg-black/40" />

                <div className="absolute inset-x-0 top-12 text-center text-white">
                  <div className="font-display text-sm font-extrabold tracking-wide">КҲФ SOS</div>
                  <div className="mt-1 text-[10px] text-white/70">Хадамоти ягонаи наҷот</div>
                </div>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="grid size-36 place-items-center rounded-full bg-alert text-white shadow-[0_0_0_12px_rgba(215,38,61,0.25),0_0_0_24px_rgba(215,38,61,0.12)]">
                    <span className="font-display text-[40px] font-extrabold leading-none">SOS</span>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-9 text-center text-[11px] text-white/80">
                  Нажмите при опасности
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Возможности */}
      <section className="container py-8">
        <SectionTitle title="Имкониятҳои замима" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card key={f.title} className="p-5 transition hover:-translate-y-0.5 hover:shadow-card">
              <span className={cn("grid size-11 place-items-center rounded-xl", f.tint)}>
                <f.icon className="size-5" />
              </span>
              <div className="mt-3.5 font-display text-[16px] font-bold text-ink">{f.title}</div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink2">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Как это работает */}
      <section className="container py-8">
        <SectionTitle title="Чӣ тавр кор мекунад" />
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <Card key={s.title} className="relative p-5">
              <div className="grid size-9 place-items-center rounded-full bg-brand font-display text-sm font-extrabold text-white">
                {i + 1}
              </div>
              <div className="mt-3 font-display text-[15px] font-bold text-ink">{s.title}</div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink2">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Напоминание о 112 */}
      <section className="container pb-12 pt-2">
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-alert/30 bg-alert-50 p-6 sm:flex-row sm:items-center">
          <span className="grid size-11 flex-none place-items-center rounded-xl bg-alert/15 text-alert">
            <AlertTriangle className="size-6" />
          </span>
          <div className="flex-1">
            <div className="font-display text-[16px] font-bold text-ink">
              Замима занги 112-ро иваз намекунад
            </div>
            <p className="mt-1 text-[13.5px] leading-relaxed text-ink2">
              Приложение дополняет, но не заменяет экстренный вызов. При прямой угрозе
              жизни немедленно звоните 112.
            </p>
          </div>
          <Button variant="destructive" asChild>
            <a href="tel:112" aria-label={dict.chrome.emergencyAria}>
              <Smartphone className="size-4" />
              112
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
