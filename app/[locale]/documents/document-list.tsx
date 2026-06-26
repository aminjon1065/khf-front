"use client";

import { useState } from "react";
import { Download, FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DocCategory, DocItem } from "@/lib/content/documents";

/** Цвет иконки документа в зависимости от типа файла. */
const TYPE_ICON_COLOR: Record<DocItem["type"], string> = {
  PDF: "text-alert",
  DOCX: "text-brand",
  XLSX: "text-success",
};

/** Вариант бейджа для типа файла. */
const TYPE_BADGE_VARIANT: Record<
  DocItem["type"],
  "alert" | "soft" | "success"
> = {
  PDF: "alert",
  DOCX: "soft",
  XLSX: "success",
};

/** Список документов с фильтром по категориям (клиентский компонент). */
export function DocumentList({
  categories,
  documents,
}: {
  categories: DocCategory[];
  documents: DocItem[];
}) {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? documents
      : documents.filter((d) => d.category === active);

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActive(c.id)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors",
              active === c.id
                ? "border-brand bg-brand text-white"
                : "border-line bg-white text-ink2 hover:border-brand hover:text-brand"
            )}
          >
            {c.label}
            <span
              className={cn(
                "ml-1.5 text-[11px] font-bold",
                active === c.id ? "text-white/70" : "text-ink2/60"
              )}
            >
              {c.count}
            </span>
          </button>
        ))}
      </div>

      <p className="mb-4 text-[13px] text-ink2">
        Ёфт шуд: <span className="font-semibold text-ink">{filtered.length}</span>
      </p>

      <Card className="divide-y divide-line overflow-hidden">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="group flex items-center gap-4 p-4 transition-colors hover:bg-surface"
          >
            <div
              className={cn(
                "flex size-11 flex-none items-center justify-center rounded-xl bg-surface",
                TYPE_ICON_COLOR[doc.type]
              )}
            >
              <FileText className="size-5" />
            </div>

            <div className="min-w-0 flex-1">
              <a
                href="#"
                className="block truncate font-medium text-ink transition-colors hover:text-brand"
                title={doc.title}
              >
                {doc.title}
              </a>
              <div className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[13px] text-ink2">
                <span>{doc.number}</span>
                <span aria-hidden className="text-ink2/50">
                  ·
                </span>
                <span>{doc.date}</span>
                <span aria-hidden className="text-ink2/50">
                  ·
                </span>
                <span>{doc.size}</span>
              </div>
            </div>

            <Badge
              variant={TYPE_BADGE_VARIANT[doc.type]}
              className="hidden flex-none sm:inline-flex"
            >
              {doc.type}
            </Badge>

            <Button
              size="sm"
              variant="outline"
              className="flex-none"
              aria-label={`Боргирии ҳуҷҷат: ${doc.title}`}
            >
              <Download className="size-4" />
              <span className="hidden md:inline">Боргирӣ</span>
            </Button>
          </div>
        ))}
      </Card>
    </div>
  );
}
