import type { Metadata } from "next";
import Link from "next/link";
import {
  MessagesSquare,
  ShieldAlert,
  HeartHandshake,
  HelpCircle,
  Plus,
  Pin,
  MessageSquare,
  Eye,
} from "lucide-react";

import { PageHero, SectionTitle } from "@/components/shared/page-hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getForum } from "@/lib/api/content";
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
    title: dict.pages.forum.metaTitle,
    description: dict.pages.forum.metaDesc,
    alternates: alternates(params.locale, "forum"),
  };
}

const ICONS = { MessagesSquare, ShieldAlert, HeartHandshake, HelpCircle };

export default async function Page({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const { categories, topics: forumTopics, stats } = await getForum(locale);

  const STATS: { label: string; value: string }[] = [
    { label: "Аъзоён", value: stats.members },
    { label: "Мавзӯъҳо", value: stats.topics },
    { label: "Паёмҳо", value: stats.posts },
    { label: "Онлайн", value: stats.online },
  ];

  const CATEGORY_TITLES: Record<string, string> = Object.fromEntries(
    categories.map((c) => [c.id, c.title]),
  );

  const topics = [...forumTopics].sort(
    (a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)),
  );

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.forum.eyebrow}
        title={dict.pages.forum.title}
        subtitle={dict.pages.forum.subtitle}
        breadcrumb={[{ label: dict.nav.forum }]}
        actions={
          <Button asChild>
            <Link href="#">
              <Plus />
              Мавзӯи нав
            </Link>
          </Button>
        }
      />

      {/* 1) Статистика сообщества */}
      <section className="container py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s) => (
            <Card
              key={s.label}
              className="flex flex-col items-center justify-center gap-1 p-5 text-center transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <span className="font-display text-2xl font-extrabold text-brand">
                {s.value}
              </span>
              <span className="text-[13px] text-ink2">{s.label}</span>
            </Card>
          ))}
        </div>
      </section>

      {/* 2) Бахшҳо */}
      <section className="container py-8">
        <SectionTitle title="Бахшҳо" />
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((cat) => {
            const Icon = ICONS[cat.icon as keyof typeof ICONS] ?? MessagesSquare;
            return (
              <Card
                key={cat.id}
                className="flex gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <div className="flex size-12 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <Icon className="size-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[15px] font-bold leading-snug text-ink">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink2">
                    {cat.description}
                  </p>
                  <div className="mt-3 text-[12.5px] font-medium text-ink2">
                    {cat.topics.toLocaleString("ru-RU")} мавзӯъ ·{" "}
                    {cat.posts.toLocaleString("ru-RU")} паём
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3) Мавзӯъҳои фаъол */}
      <section className="container py-8">
        <SectionTitle title="Мавзӯъҳои фаъол" />
        <Card className="divide-y divide-line overflow-hidden">
          {topics.map((t) => (
            <Link
              key={t.id}
              href="#"
              className="group flex flex-col gap-3 p-4 transition-colors hover:bg-brand-50/40 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  {t.pinned && (
                    <Badge variant="soft" className="gap-1">
                      <Pin className="size-3" />
                      Сӯзан
                    </Badge>
                  )}
                  <h3
                    className={cn(
                      "truncate font-display text-[15px] font-bold leading-snug text-ink transition-colors group-hover:text-brand",
                    )}
                  >
                    {t.title}
                  </h3>
                </div>
                <div className="mt-1.5 text-[12.5px] text-ink2">
                  {t.author} · {CATEGORY_TITLES[t.category] ?? t.category}
                </div>
              </div>

              <div className="flex flex-none items-center gap-4 text-[12.5px] text-ink2">
                <span className="flex items-center gap-1">
                  <MessageSquare className="size-3.5" />
                  {t.replies.toLocaleString("ru-RU")}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="size-3.5" />
                  {t.views.toLocaleString("ru-RU")}
                </span>
                <span className="min-w-[88px] text-right text-ink2">
                  {t.lastActivity}
                </span>
              </div>
            </Link>
          ))}
        </Card>
      </section>
    </>
  );
}
