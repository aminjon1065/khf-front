import type { Metadata } from "next";

import { HeroSlider } from "@/components/home/hero-slider";
import { PresidentCard } from "@/components/home/president-card";
import { NewsSection } from "@/components/home/news-section";
import { ServicesStrip } from "@/components/home/services-strip";
import { StrategyBanner } from "@/components/home/strategy-banner";

import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/routing";
import { getHeroSlides, getLatestNews } from "@/lib/api/news";
import { getHomeExtras } from "@/lib/api/content";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.pages.home.metaTitle,
    description: dict.pages.home.metaDesc,
    alternates: alternates(params.locale, "home"),
  };
}

/**
 * Главная страница. Данные приходят из сервисов (lib/api/*):
 * в mock-режиме — сидеры, при заданном NEXT_PUBLIC_API_URL — Laravel API.
 */
export default async function HomePage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);

  const [slides, latestNews, extras] = await Promise.all([
    getHeroSlides(locale),
    getLatestNews(locale, 3),
    getHomeExtras(locale),
  ]);

  return (
    <>
      <section className="container grid gap-5 py-6 lg:grid-cols-[2.05fr_1fr]">
        <HeroSlider slides={slides} locale={locale} />
        <PresidentCard president={extras.president} />
      </section>

      <NewsSection items={latestNews} locale={locale} dict={dict} />
      <ServicesStrip services={extras.services} locale={locale} />
      <StrategyBanner stats={extras.stats} locale={locale} />
    </>
  );
}
