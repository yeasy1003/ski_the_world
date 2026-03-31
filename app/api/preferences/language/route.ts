import { cookies } from "next/headers";

import { LOCALE_COOKIE_NAME, resolveLocale } from "@/src/lib/locale";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const payload = (await request.json()) as {
    locale?: string;
  };
  const locale = resolveLocale(payload.locale);
  const cookieStore = await cookies();

  cookieStore.set(LOCALE_COOKIE_NAME, locale, {
    httpOnly: false,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24 * 365
  });

  return Response.json({
    ok: true,
    locale
  });
}
