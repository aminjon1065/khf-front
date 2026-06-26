import { UtilityBar } from "@/components/layout/utility-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { MainNav } from "@/components/layout/main-nav";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

/** Единая шапка портала (служебная строка + герб/название + меню). */
export function SiteChrome({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <header className="bg-white">
      <UtilityBar locale={locale} dict={dict} />
      <SiteHeader locale={locale} dict={dict} />
      <MainNav locale={locale} dict={dict} />
    </header>
  );
}
