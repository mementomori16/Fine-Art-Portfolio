import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["en", "de", "fr", "ru"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  // Английский живёт без префикса: /en/about ведёт на /about
  if (first === "en") {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const headers = new Headers(request.headers);

  // /de/about внутри превращается в /about, язык передаётся заголовком
  if (LOCALES.includes(first)) {
    headers.set("x-lang", first);
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(first.length + 1) || "/";
    return NextResponse.rewrite(url, { request: { headers } });
  }

  headers.set("x-lang", "en");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};