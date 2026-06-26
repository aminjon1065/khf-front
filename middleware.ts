import { NextResponse, type NextRequest } from "next/server";

import { locales, defaultLocale } from "@/lib/i18n/config";

function hasLocalePrefix(pathname: string) {
  return locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
}

/**
 * Локаль-роутинг: если в пути нет префикса локали — редиректим на язык
 * из cookie NEXT_LOCALE либо на язык по умолчанию (таджикский).
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocalePrefix(pathname)) return;

  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  const locale =
    cookieLocale && (locales as readonly string[]).includes(cookieLocale)
      ? cookieLocale
      : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Исключаем _next, api и файлы со статикой (содержащие точку).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
