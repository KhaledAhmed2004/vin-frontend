import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the pathname already has a locale
  const hasLocale = routing.locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // If it has a locale, use normal next-intl handling
  if (hasLocale) {
    const response = intlMiddleware(request);
    // Add original pathname header for canonical URLs
    response.headers.set("x-original-pathname", pathname);
    return response;
  }

  // For paths without locale (/, /pricing, etc.), rewrite to /en/ internally
  // This keeps the URL as-is but serves English content
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;

  const response = NextResponse.rewrite(url);
  // Add original pathname header so we know the actual URL user sees
  response.headers.set("x-original-pathname", pathname);
  return response;
}

export const config = {
  // Match all pathnames except api, api2, _next, and static files
  matcher: [
    "/",
    "/(ar|es|pt|az|hy|ur|fa|ru|en)/:path*",
    "/((?!api|api2|_next|_vercel|.*\\..*).*)",
  ],
};
