import type { Metadata } from "next";
import { Search } from "lucide-react";

import { PageHero } from "@/components/shared/page-hero";
import { getDocuments } from "@/lib/api/content";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { alternates } from "@/lib/i18n/routing";

import { DocumentList } from "./document-list";

export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const dict = getDictionary(params.locale);
  return {
    title: dict.pages.documents.metaTitle,
    description: dict.pages.documents.metaDesc,
    alternates: alternates(params.locale, "documents"),
  };
}

export default async function DocumentsPage({ params }: { params: { locale: Locale } }) {
  const { locale } = params;
  const dict = getDictionary(locale);
  const { categories, items } = await getDocuments(locale);

  return (
    <>
      <PageHero
        locale={locale}
        homeLabel={dict.common.home}
        eyebrow={dict.pages.documents.eyebrow}
        title={dict.pages.documents.title}
        subtitle={dict.pages.documents.subtitle}
        breadcrumb={[{ label: dict.nav.documents }]}
        actions={
          <label className="flex w-[200px] items-center gap-2 rounded-[11px] border border-line bg-surface px-3.5 py-2.5 text-sm text-muted-foreground focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15">
            <Search className="size-3.5" />
            <input
              type="search"
              placeholder="Ҷустуҷӯи ҳуҷҷат…"
              aria-label="Ҷустуҷӯи ҳуҷҷат"
              className="w-full bg-transparent outline-none placeholder:text-muted-foreground"
            />
          </label>
        }
      />

      <div className="container py-8">
        <DocumentList categories={categories} documents={items} />
      </div>
    </>
  );
}
