import type { Metadata } from "next";
import { Manrope, Golos_Text } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";

import { SiteChrome } from "@/components/layout/site-chrome";
import { SiteFooter } from "@/components/layout/site-footer";
import { isLocale, localeParams, LANG_TAG, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-golos",
  display: "swap",
});

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : "tj";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.home.metaTitle,
    description: dict.pages.home.metaDesc,
    metadataBase: new URL("https://khf.tj"),
  };
}

export default function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: { locale: string } }>) {
  if (!isLocale(params.locale)) notFound();
  const locale: Locale = params.locale;
  const dict = getDictionary(locale);

  return (
    <html lang={LANG_TAG[locale]} className={`${manrope.variable} ${golos.variable}`}>
      <body className="min-h-screen bg-white font-sans text-ink antialiased">
        <div className="flex min-h-screen flex-col">
          <SiteChrome locale={locale} dict={dict} />
          <main className="flex-1 bg-surface">{children}</main>
          <SiteFooter locale={locale} dict={dict} />
        </div>
      </body>
    </html>
  );
}
