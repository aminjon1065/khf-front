import type { Metadata } from "next";

import { PageHero } from "@/components/shared/page-hero";
import { NewsList } from "@/components/news/news-list";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/routing";
import { getNewsList } from "@/lib/api/news";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.pages.news.metaTitle,
    description: dict.pages.news.metaDesc,
    alternates: alternates(params.locale, "news"),
  };
}

export default async function NewsPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const { data: items } = await getNewsList({ locale, perPage: 50 });

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.news.eyebrow}
        title={dict.pages.news.title}
        subtitle={dict.pages.news.subtitle}
        breadcrumb={[{ label: dict.nav.news }]}
      />

      <div className="container py-8">
        <NewsList items={items} locale={locale} allLabel={dict.common.filterAll} />
      </div>
    </>
  );
}
