import Link from "next/link";

import { StateFlag } from "@/components/shared/state-symbols";
import { SITE_STATS } from "@/lib/data";
import { path } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const USEFUL_LINKS = ["hukumat.tj", "president.tj", "khovar.tj", "mfa.tj"];

/** Подвал по п.31в: статистика, ссылки, защита данных, копирайт. */
export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const sectionLinks = [
    { label: dict.nav.news, href: path(locale, "news") },
    { label: dict.nav.documents, href: path(locale, "documents") },
    { label: dict.nav.forum, href: path(locale, "forum") },
    { label: dict.nav.map, href: path(locale, "map") },
    { label: dict.nav.contacts, href: path(locale, "contacts") },
    { label: dict.nav.sos, href: path(locale, "sos") },
  ];

  return (
    <footer className="bg-ink text-[#9DB0D0]">
      <div className="container">
        <div className="grid gap-6 border-b border-white/10 py-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <StateFlag />
              <span className="font-display text-[13px] font-bold text-white">
                КҲФ Тоҷикистон
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed">
              {dict.footer.addr}
              <br />
              {dict.footer.contactsLine}
            </p>
          </div>

          <div>
            <div className="mb-2.5 text-[12.5px] font-bold text-white">
              {dict.footer.sections}
            </div>
            <ul className="space-y-2 text-xs">
              {sectionLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-2.5 text-[12.5px] font-bold text-white">
              {dict.footer.usefulLinks}
            </div>
            <ul className="space-y-2 text-xs">
              {USEFUL_LINKS.map((l) => (
                <li key={l}>
                  <a
                    href={`https://${l}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-2.5 text-[12.5px] font-bold text-white">
              {dict.footer.statsTitle}
            </div>
            <div className="rounded-[10px] border border-white/10 bg-white/[0.06] p-2.5 text-[11.5px] leading-relaxed">
              {dict.footer.statsToday}: <b className="text-white">{SITE_STATS.today}</b> ·{" "}
              {dict.footer.statsMonth}: <b className="text-white">{SITE_STATS.month}</b>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5 text-[11.5px]">
          <span>{dict.footer.rights}</span>
          <span className="text-[#6C7E9E]">·</span>
          <span>{dict.footer.privacy}</span>
          <span className="text-[#6C7E9E]">·</span>
          <span>{dict.footer.terms}</span>
          <span className="ml-auto text-[#6C7E9E]">Тоҷикӣ · Русский · English</span>
        </div>
      </div>
    </footer>
  );
}
