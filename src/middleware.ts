// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";

const locales = ["th", "en"];
const defaultLocale = "th";

const localeMiddleware = createMiddleware({
  locales,
  defaultLocale,
});

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isPublicFile = pathname.match(/^\/(_next|favicon.ico|api|assets|images|fonts|robots.txt)/);
  if (isPublicFile) return NextResponse.next();

  // ✅ Step 1: Handle `/` → `/th/home`
  if (pathname === "/") {
    return NextResponse.redirect(new URL(`/${defaultLocale}/home`, req.url));
  }

  // ✅ Step 2: If no locale in path, redirect to /th/...
  const isAlreadyLocalized = locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  if (!isAlreadyLocalized) {
    const url = req.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  // ✅ Step 3: Apply next-intl middleware (adds locale config)
  return localeMiddleware(req);
}

export const config = {
  matcher: [
    "/((?!_next|favicon.ico|api|assets|images|fonts|robots.txt).*)",
  ],
};
